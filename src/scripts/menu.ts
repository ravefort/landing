// Behaviour for the dropdown headers on /v6 and /v7: panels, clear-to-white bar, and the phone menu.
const header = document.getElementById("jn")!;
const scrim = document.getElementById("jn-scrim")!;
const tabs = [...header.querySelectorAll<HTMLButtonElement>("button.jn-tab")];
const panelOf = (tab: HTMLButtonElement) => document.getElementById(tab.getAttribute("aria-controls")!)!;

const show = (open: HTMLButtonElement | null) => {
  for (const tab of tabs) {
    const on = tab === open;
    tab.setAttribute("aria-expanded", String(on));
    panelOf(tab).hidden = !on;
  }
  scrim.hidden = !open;
  paint();
};
const current = () => tabs.find((t) => t.getAttribute("aria-expanded") === "true") ?? null;

// Clear while the bar still sits on the hero, which main starts with.
const main = document.querySelector("main")!;
const paint = () => header.classList.toggle("is-over", main.getBoundingClientRect().top > -header.offsetHeight && !current());
addEventListener("scroll", paint, { passive: true });
paint();

tabs.forEach((tab) => tab.addEventListener("click", () => show(current() === tab ? null : tab)));
scrim.addEventListener("click", () => show(null));
header.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) show(null); });
header.addEventListener("focusout", (e) => {
  const next = (e as FocusEvent).relatedTarget as Node | null;
  if (next && !header.contains(next)) show(null);
});
addEventListener("keydown", (e) => {
  const tab = current();
  if (e.key === "Escape" && tab) { show(null); tab.focus(); }
});

const sheet = document.getElementById("jn-sheet") as HTMLDialogElement;
const opener = header.querySelector<HTMLButtonElement>(".jn-open")!;
opener.addEventListener("click", () => { sheet.showModal(); opener.setAttribute("aria-expanded", "true"); });
sheet.addEventListener("close", () => opener.setAttribute("aria-expanded", "false"));
sheet.addEventListener("click", (e) => { if ((e.target as Element).closest("a, .jn-close")) sheet.close(); });
// Each layout closes the other's menu when the window crosses the breakpoint.
matchMedia("(min-width: 960px)").addEventListener("change", () => { if (sheet.open) sheet.close(); show(null); });

export {};
