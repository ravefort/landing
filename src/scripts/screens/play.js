// Plays each [data-screen] on the page: it starts when it comes into view, pauses out of view, and holds its last frame.
import { scenes, stageKit } from "./kit.js";
import "./shared.js";
import "./scene-booking.js";
import "./scene-visit.js";
import "./scene-payment.js";
import "./scene-recall.js";
import "./scene-reports.js";
import "./scene-money.js";
import "./scene-hours.js";
import "./scene-import.js";
import "./scene-rules.js";
import "./scene-loop.js";

const still = matchMedia("(prefers-reduced-motion: reduce)");
const DUR = { booking: 7, visit: 6.5, payment: 6, recall: 7.5, reports: 5.2, money: 6.2, hours: 3.2, import: 3.8, rules: 4, loop: 14.2 };

class Screen {
  constructor(el) {
    this.el = el;
    this.id = el.dataset.screen;
    this.loops = this.id === "loop";
    this.wide = this.loops ? 1920 : 1440;
    this.least = Number(el.dataset.least ?? 0); // the smallest scale its words stay readable at
    this.t = 0;
    new ResizeObserver(() => this.stage && this.draw()).observe(el);
    new IntersectionObserver(([e]) => (e.isIntersecting ? this.show() : this.hide()), { threshold: 0.35 }).observe(el);
  }
  async show() {
    this.on = true;
    if (!this.stage) {
      await Promise.all(["400", "500", "600"].map((w) => document.fonts.load(`${w} 28px Inter`))).catch(() => {});
      if (!this.on || this.stage) return;
      this.stage = Object.assign(document.createElement("div"), { className: "stage" });
      this.stage.style.width = `${this.wide}px`;
      this.el.append(this.stage);
      this.scene = scenes[this.id];
      this.scene.init(stageKit(this.stage));
    }
    if (still.matches) this.t = this.loops ? 10.6 : DUR[this.id];
    this.draw();
    this.play();
  }
  hide() {
    this.on = false;
    cancelAnimationFrame(this.raf);
    if (!this.el.offsetParent) this.t = 0; // its tab closed, so it starts again next time
  }
  play() {
    cancelAnimationFrame(this.raf);
    let last;
    const frame = (now) => {
      if (!this.on || this.stopped || still.matches) return;
      this.t += Math.min(0.05, (now - (last ?? now)) / 1000);
      last = now;
      if (this.loops) this.t %= DUR.loop;
      else if (this.t >= DUR[this.id]) { this.t = DUR[this.id]; return this.draw(); }
      this.draw();
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }
  draw() {
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w) return;
    let left = 0, across = this.wide;
    // Where the whole screen would be too small to read, the view follows the action, like a camera.
    // Each stop is [when it gets there, left edge, width], in the scene's own pixels, set so the words in focus are never cut.
    const stops = w / this.wide < this.least && this.scene.phone;
    if (stops) {
      [, left, across] = stops[0];
      for (let i = 1; i < stops.length; i++) {
        const p = W.inOut(W.part(this.t, stops[i - 1][0], stops[i][0]));
        left += (stops[i][1] - left) * p;
        across += (stops[i][2] - across) * p;
      }
    }
    const s = Math.max(w / across, stops ? 0 : this.least);
    const x = stops ? left : (this.wide - w / s) / 2;
    this.stage.style.transform = `translate(${-x * s}px, ${(h - 1080 * s) / 2}px) scale(${s})`;
    this.scene.render(this.t);
  }
}

const screens = [...document.querySelectorAll("[data-screen]")].map((el) => new Screen(el));
const loop = screens.find((s) => s.loops);
const pause = document.querySelector(".loop-pause");
pause?.addEventListener("click", () => {
  loop.stopped = !loop.stopped;
  pause.setAttribute("aria-label", loop.stopped ? "Play animation" : "Pause animation");
  pause.toggleAttribute("data-stopped", loop.stopped);
  if (!loop.stopped) loop.play();
});
