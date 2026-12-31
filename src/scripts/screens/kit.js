// Stands in for the Motion player, so the page runs the same scene files as the two films:
//   https://claude.ai/artifact/PZYDfU9UJF7U4dkWNWCe9Q (every screen)  https://claude.ai/artifact/Up1wdhANN23bZruoA3hF4G (scene-loop.js)
// Change a scene in one place and copy it to the other.
export const scenes = {};
globalThis.kit = { scene: (id, scene) => { scenes[id] = scene; } };
const added = new Set();
export const stageKit = (stage) => ({
  stage,
  css(text) {
    if (added.has(text)) return;
    added.add(text);
    document.head.append(Object.assign(document.createElement("style"), { textContent: text }));
  },
  h: (html) => Object.assign(document.createElement("template"), { innerHTML: html }).content.firstElementChild,
});
