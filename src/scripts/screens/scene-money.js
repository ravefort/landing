// The owner's Summary report, then the money HMOs still owe: one is marked paid and the total comes down.
const SUMS = [['Visits', 84, ''], ['Billed', 4144000, '₦'], ['Paid', 3744000, '₦'], ['Still owed', 400000, '₦']];
const PAYERS = [['Self-pay', 2870000], ['HMOs', 1000000], ['Shop items', 274000]];
const OWED = [122000, 108000, 80000];
kit.scene('money', {
  init(kit) {
    kit.css('.mn-tabs{margin:18px 0 24px;padding:0}.mn-cards{display:grid;grid-template-columns:1fr 1fr;gap:18px}.mn-card .rf-mut{font-size:32px}.mn-card{height:136px;padding:13px 28px;border:2px solid var(--ln);border-radius:24px;background:var(--card)}.mn-card b{display:block;font-size:50px;line-height:62px;letter-spacing:-.02em}'
      + '.mn-by{margin-top:22px}.mn-by .rf-phead{font-size:40px}.mn-by .rf-in{padding:8px 26px}.mn-r{padding:9px 0 13px;font-size:32px}.mn-r .rf-row{justify-content:space-between}.mn-t{height:12px;margin-top:10px;border-radius:9px;background:var(--acc)}.mn-t i{display:block;height:100%;border-radius:9px;background:var(--pri);transform-origin:left}'
      + '.mn-pop{width:760px;padding:38px 42px 22px}.mn-pop .rf-mut{font-size:42px;font-weight:600;color:var(--fg)}.mn-pop .mn-big{display:block;margin:2px 0 22px;font-size:88px;line-height:100px;letter-spacing:-.025em}.mn-o{display:flex;align-items:center;gap:22px;height:112px;border-top:2px solid var(--ln);font-size:38px}.mn-o b{margin-left:auto}'
      + '.small .mn-pop{padding:28px 42px 8px}.small .mn-o{height:96px}.mn-s{display:grid;place-items:center;width:172px;height:58px;border-radius:99px;font-size:30px;font-weight:500}.mn-sent{background:rgba(143,184,255,.14);color:var(--care)}.mn-paid{background:rgba(0,201,103,.16);color:#3ddc8c}');
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--lavender)">' + W.app('reports', '<div class="rf-row" style="justify-content:space-between"><h3 class="rf-h">Reports</h3><span class="rf-chip" style="height:64px;padding:0 24px">' + W.icon('calendar', 28) + 'This month</span></div><div class="rf-tabs mn-tabs"><span class="rf-now">Summary</span><span>Income</span><span>Sales</span><span>Recallers</span></div>'
      + '<div class="mn-cards">' + SUMS.map(([l, , c]) => '<div class="mn-card"><span class="rf-mut">' + l + '</span><b>' + c + '<span class="mn-n"></span></b></div>').join('') + '</div>'
      + '<div class="rf-panel mn-by"><p class="rf-phead" style="height:72px">Billing breakdown</p><div class="rf-in">' + PAYERS.map(([l, n]) => '<div class="mn-r"><p class="rf-row"><span>' + l + '</span><b>₦' + n.toLocaleString('en-NG') + '</b></p><div class="mn-t"><i></i></div></div>').join('') + '</div></div>')
      + '<div class="rf rf-pop mn-pop"><span class="rf-mut">Owed by HMOs</span><b class="mn-big">₦<span class="mn-total"></span></b>' + OWED.map((n, i) => '<p class="mn-o">' + W.face('', 60) + W.bar(170 - i * 24, 24) + '<b>₦' + n.toLocaleString('en-NG') + '</b><span class="rf-stack"><span class="mn-s mn-sent">Submitted</span>' + (i ? '' : '<span class="mn-s mn-paid">Paid</span>') + '</span></p>').join('') + '</div></div>'));
    const all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { nums: all('.mn-n'), bars: all('.mn-t i'), pop: all('.mn-pop')[0], dim: all('.rf-dim')[0], total: all('.mn-total')[0], sent: all('.mn-sent')[0], paid: all('.mn-paid')[0] });
    W.place(kit, this.pop, 820, 540);
    this.cur = W.cursor(kit, [[0, 700, 960], [4.500, ...W.at(kit.stage, this.sent, .700)], [6, 660, 990]], [4.600]);
  },
  render(t) {
    this.nums.forEach((el, i) => W.count(el, SUMS[i][1], t, .3 + i * .15, 1.900 + i * .15));
    this.bars.forEach((el, i) => { el.style.transform = 'scaleX(' + PAYERS[i][1] / PAYERS[0][1] * W.out(W.part(t, .8 + i * .15, 2.200 + i * .15)) + ')'; });
    W.lift(this.pop, this.dim, t, 2.800, 7.200); W.swap(this.sent, this.paid, t, 4.600, .25);
    this.total.textContent = Math.round(310000 - OWED[0] * W.inOut(W.part(t, 4.700, 5.500))).toLocaleString('en-NG');
    this.cur(t);
  },
});
