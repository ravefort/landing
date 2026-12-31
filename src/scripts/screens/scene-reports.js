// Reports, Recallers tab: who called, who booked, who came back, and what those visits brought in.
const TEAM = [['TA', 'Tola Adebayo', 36, 22, 18, 412000], ['MB', 'Musa Bello', 29, 14, 11, 248000], ['KA', 'Kemi Alade', 21, 9, 6, 131000]];
const TOTAL = [['Contacted', 86], ['Booked', 45], ['Came back', 35]];
kit.scene('reports', {
  phone: [[0, 225, 1075], [2.900, 225, 1075], [3.500, 552, 856]],
  init(kit) {
    kit.css(W.css + '.rp-head{justify-content:space-between}.rp-tabs{margin:22px 0 26px;padding:0;gap:8px}.rp-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.rp-card{height:196px;padding:26px 30px;border:2px solid var(--ln);border-radius:26px;background:var(--card)}.rp-card .rf-mut{font-size:32px}.rp-card b{display:block;font-size:60px;line-height:72px;letter-spacing:-.02em}.rp-track{height:12px;margin-top:10px;border-radius:9px;background:var(--acc);overflow:hidden}.rp-track i{display:block;height:100%;border-radius:9px;background:#e2ddfc;transform-origin:left}'
      + '.rp-pop{left:560px;top:560px;width:840px;padding:34px 36px}.rp-pop>.rf-row{gap:24px;font-size:48px;font-weight:600}.rp-pop dl{display:grid;grid-template-columns:.8fr 1.100fr 1.600fr;margin:28px 0 0}.rp-pop dt{color:var(--mut);font-size:34px}.rp-pop dd{margin:4px 0 0;font-size:60px;line-height:72px;font-weight:600;letter-spacing:-.02em}.rp-pop div+div{padding-left:28px;border-left:2px solid var(--ln)}.rp-back{color:#e2ddfc}'
      + '.rp-table{margin-top:24px;padding:0}.rp-r{display:grid;grid-template-columns:1fr 140px 128px 168px 216px;align-items:center;height:104px;padding:0 30px;font-size:32px}.rp-r+.rp-r{border-top:2px solid var(--ln)}.rp-r>*:not(:first-child){text-align:right;justify-self:end}.rp-r>.rf-row{gap:18px;white-space:nowrap}.rp-th{height:76px;font-size:27px;color:var(--mut)}');
    const cells = (r) => r.map((x) => '<span class="rp-n">' + x + '</span>').join('');
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--lavender)">' + W.app('reports', '<div class="rf-row rp-head"><h3 class="rf-h">Reports</h3><span class="rf-chip" style="height:64px;padding:0 24px">' + W.icon('calendar', 28) + 'April 2027</span></div><div class="rf-tabs rp-tabs"><span>Summary</span><span>Income</span><span>Sales</span><span class="rf-now">Recallers</span></div>'
      + '<div class="rp-cards">' + TOTAL.map(([l]) => '<div class="rp-card"><span class="rf-mut">' + l + '</span><b class="rp-big">0</b><div class="rp-track"><i></i></div></div>').join('') + '</div>'
      + '<div class="rf-panel rp-table"><p class="rp-r rp-th"><span>Recaller</span><span>Contacted</span><span>Booked</span><span>Came back</span><span>Brought in (₦)</span></p>' + TEAM.map(([a, n, ...r]) => '<div class="rp-r rp-who"><span class="rf-row">' + W.face(a, 60) + n + '</span>' + cells(r) + '</div>').join('') + '<div class="rp-r">' + W.bar(260, 22) + W.bar(60) + W.bar(60) + W.bar(60) + W.bar(130) + '</div></div>') + '<div class="rf rf-pop rp-pop"><p class="rf-row">' + W.face('TA', 84) + 'Tola Adebayo</p><dl><div><dt>Booked</dt><dd class="rp-p"></dd></div><div><dt>Came back</dt><dd class="rp-p rp-back"></dd></div><div><dt>Brought in</dt><dd>₦<span class="rp-p"></span></dd></div></dl></div></div>'));
    const all = (s, el = kit.stage) => [...el.querySelectorAll(s)];
    this.pop = all('.rp-pop')[0]; this.dim = all('.rf-dim')[0]; this.sum = all('.rp-p');
    this.big = all('.rp-big'); this.bars = all('.rp-track i'); this.rows = all('.rp-who'); this.nums = this.rows.map((r) => all('.rp-n', r));
  },
  render(t) {
    W.lift(this.pop, this.dim, t, 3.100); this.sum.forEach((el, i) => W.count(el, TEAM[0][i + 3], t, 3.300 + i * .15, 4.700 + i * .15));
    this.big.forEach((el, i) => { W.count(el, TOTAL[i][1], t, .3 + i * .15, 1.900 + i * .15); this.bars[i].style.transform = 'scaleX(' + TOTAL[i][1] / 86 * W.out(W.part(t, .3 + i * .15, 1.900 + i * .15)) + ')'; });
    this.rows.forEach((el, r) => { const a = 1 + r * .25; W.fade(el, t, a, .3); this.nums[r].forEach((n, i) => W.count(n, TEAM[r][i + 2], t, a, a + 1.700)); });
  },
});
