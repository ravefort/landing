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
const DUR = { booking: 7, visit: 6.5, payment: 7.6, recall: 7.5, reports: 6.9, money: 7.7, hours: 3.2, import: 3.8, rules: 4, loop: 14.2 };

class Screen {
  constructor(el) {
    this.el = el;
    this.id = el.dataset.screen;
    this.loops = this.id === "loop";
    this.least = Number(el.dataset.least ?? 0); // the smallest scale the loop's words stay readable at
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
      this.el.append(this.stage);
      this.scene = scenes[this.id];
      stageKit(this.stage).css(W.css); // the shared styles go in once, first, so each scene's own always win
      if (this.loops) { this.stage.style.width = "1920px"; this.scene.init(stageKit(this.stage)); }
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
    if (this.loops) {
      const s = Math.max(w / 1920, this.least);
      this.stage.style.setProperty("--px", `${1 / s}px`); // one pixel on the page, for the phone text sizes
      this.stage.style.transform = `translate(${(w - 1920 * s) / 2}px, ${(h - 1080 * s) / 2}px) scale(${s})`;
    } else if (w !== this.w || h !== this.h) this.fit(w, h);
    this.scene.render(this.t);
  }
  // The whole window sits inside the frame, with the frame's padding as the gap on every side.
  fit(w, h) {
    Object.assign(this, { w, h });
    const gap = parseFloat(getComputedStyle(this.el).paddingLeft), s = (w - 2 * gap) / 1248, H = (h - 2 * gap) / s;
    this.stage.replaceChildren();
    this.stage.classList.toggle("small", s < 0.35);
    this.stage.style.cssText = `width:1248px;height:${H}px;--r:${8 / s}px;transform:translate(${gap}px,${gap}px) scale(${s})`;
    this.scene.init(stageKit(this.stage, { H, zoom: Math.max(1, 0.45 / s) }));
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
