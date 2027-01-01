// Set-up, step 2: the patient list is checked row by row, and staff settle the possible duplicate.
const FILE = [['Ngozi Adeyemi', 1], ['Tunde Bakare', 1], ['Kola Bello', 0], ['Bola Johnson', 1]];
kit.scene('import', {
  init(kit) {
    kit.css(W.setup + '.im .su-r{height:149px}.im .su-r>span:first-child{display:grid;gap:14px}.im-s{display:grid;place-items:center;height:66px;padding:0 26px;border-radius:99px;font-size:36px;font-weight:500;justify-self:end}.im-ok{background:rgba(0,201,103,.16);color:#3ddc8c}.im-dup{background:rgba(246,184,79,.16);color:var(--warn)}.im .rf-stack{justify-items:end}');
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--violet)">' + W.app('patients', '<div class="rf-panel su im"><p class="su-h">patients.xlsx <span class="rf-mut"><span class="im-n"></span> of 248 ready</span></p><div class="rf-in">'
      + FILE.map(([n, ok]) => '<div class="su-r"><span><b>' + n + '</b>' + W.bar(260, 24) + '</span><span class="rf-stack im-x">' + (ok ? '' : '<span class="im-s im-dup">Possible duplicate</span>') + '<span class="im-s im-ok">Ready</span></span></div>').join('') + '</div></div>') + '</div>'));
    const all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { n: all('.im-n')[0], ok: all('.im-ok'), dup: all('.im-dup')[0] });
    this.cur = W.cursor(kit, [[0, 900, 880], [2.900, ...W.at(kit.stage, this.dup, .600)]], [3]);
  },
  render(t) {
    this.n.textContent = t < 3.050 ? Math.round(247 * W.out(W.part(t, .3, 1.800))) : 248;
    FILE.forEach(([, ok], i) => { if (ok) W.fade(this.ok[i], t, .5 + i * .35); });
    this.dup.style.opacity = W.part(t, 1.200, 1.450) * (1 - W.part(t, 3.050, 3.200)); W.fade(this.ok[2], t, 3.200);
    this.cur(t);
  },
});
