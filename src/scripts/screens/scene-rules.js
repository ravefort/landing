// Set-up, step 3: which treatments need a return visit, and after how long.
const RULES = [['Scaling and polishing', 6], ['Braces check', 1], ['Check-up', 12]];
kit.scene('rules', {
  init(kit) {
    kit.css(W.setup + '.ru-m{display:flex;align-items:center;gap:20px;height:84px;padding:0 26px;border:3px solid var(--ln2);border-radius:24px;background:var(--bg);font-weight:500;white-space:nowrap}.ru-sum{display:flex;align-items:center;gap:26px;padding:26px 30px 18px;font-size:40px}.ru .su-r{height:160px}');
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--amber)">' + W.app('recall', '<div class="rf-panel su ru"><p class="su-h">Return visits</p><div class="rf-in">' + RULES.map(([n]) => '<div class="su-r"><span>' + n + '</span><span class="ru-m"><span class="ru-n"></span>' + W.icon('down', 40) + '</span></div>').join('') + '</div><p class="ru-sum">' + W.tick(60) + 'Added to the list when due</p></div>') + '</div>'));
    const all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { rows: all('.su-r'), n: all('.ru-n'), sum: all('.ru-sum')[0], tick: all('.rf-tick')[0] });
  },
  render(t) {
    RULES.forEach(([, m], i) => { const a = .3 + i * .7, k = Math.max(1, Math.round(m * W.out(W.part(t, a + .1, a + 1)))); W.fade(this.rows[i], t, a - .1, .3); this.n[i].textContent = k + (k > 1 ? ' months' : ' month'); });
    W.fade(this.sum, t, 3); this.tick.style.strokeDashoffset = 1 - W.out(W.part(t, 3.200, 3.600));
  },
});
