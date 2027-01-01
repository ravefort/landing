// Stands in for the Motion player, so the page runs the same scene files as the two films:
//   https://claude.ai/artifact/PZYDfU9UJF7U4dkWNWCe9Q (every screen)  https://claude.ai/artifact/Up1wdhANN23bZruoA3hF4G (scene-loop.js)
// The films still show the older, closer framing; here every scene but the loop is one whole window, 1248 wide and kit.H tall.
export const scenes = {};
globalThis.kit = { scene: (id, scene) => { scenes[id] = scene; } };
const added = new Set();
// zoom is how much pop-ups grow to stay readable when the window is drawn small.
export const stageKit = (stage, { H = 1080, zoom = 1 } = {}) => ({
  stage, H, zoom,
  css(text) {
    if (added.has(text)) return;
    added.add(text);
    document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
  },
  h: (html) => Object.assign(document.createElement("template"), { innerHTML: html }).content.firstElementChild,
});
