// Checkout: the HMO's part, two ways to pay, then the receipt.
kit.scene('payment', {
  phone: [[0, 225, 1075], [2.900, 225, 1075], [3.500, 380, 780]],
  init(kit) {
    kit.css(W.css + '.py-panel{padding:0 0 6px;margin-top:24px}.py-t{display:grid;grid-template-columns:1fr 160px 230px 230px;align-items:center;height:62px;padding:0 32px;border-top:2px solid var(--ln)}.py-t>*:not(:first-child){text-align:right}.py-th{height:58px;font-size:25px;color:var(--mut)}.py-t.py-main{height:92px;font-size:30px}'
      + '.py-m{display:grid;grid-template-columns:250px 1fr 190px;align-items:center;gap:20px;margin:0 24px 14px}.py-f{display:flex;align-items:center;justify-content:space-between;height:76px;padding:0 22px;border:2px solid var(--ln2);border-radius:16px;background:var(--card);white-space:nowrap}.py-end{display:flex;align-items:center;justify-content:space-between;padding:12px 24px 24px;color:var(--ok);font-weight:500}.py-end .rf-row{gap:14px}'
      + '.py-veil{position:absolute;inset:-150px -36px -900px;background:rgba(0,0,0,.6)}.py-body{position:relative}.py-dlg{position:absolute;left:151px;top:22px;width:744px;padding:36px 44px 32px;border:2px solid var(--ln2);border-radius:32px;background:var(--frm);box-shadow:0 40px 80px rgba(0,0,0,.6)}.py-dlg h3{font-size:42px;line-height:52px;font-weight:600;letter-spacing:-.02em}'
      + '.py-r{display:flex;align-items:center;justify-content:space-between;height:86px;border-top:2px solid var(--ln);font-size:32px}.py-r b{font-weight:500}.py-r.py-tot,.py-r.py-tot b{font-weight:600;font-size:40px}.py-r .rf-row{gap:18px}.py-pend{height:44px;padding:0 16px;border-radius:99px;border:0;background:rgba(246,184,79,.14);color:var(--warn)}.py-tools{gap:14px;margin:18px 0 26px}.py-tools span{height:56px;font-size:26px}');
    const m = (a, b, c) => '<div class="py-m"><span class="py-f">' + a + W.icon('down', 26) + '</span><span class="py-f"><span><span class="rf-mut">Paid into</span> ' + b + '</span>' + W.icon('down', 26) + '</span><span class="py-f">' + c + '</span></div>';
    const r = (a, b, c = '') => '<p class="py-r ' + c + '"><span class="rf-row">' + a + '</span><b>' + b + '</b></p>';
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--green)">' + W.app('payments', '<div class="py-body"><h3 class="rf-h">Check out Bola Johnson</h3>'
      + '<div class="rf-panel py-panel"><p class="rf-phead">Charges</p><p class="py-t py-th"><span>Item or service</span><span>Price (₦)</span><span>HMO covers (₦)</span><span>Patient pays (₦)</span></p><p class="py-t py-main"><span>Scaling and polishing</span><span>35,000</span><span class="py-hmo">15,000</span><b class="py-pays">20,000</b></p></div>'
      + '<div class="rf-panel py-panel"><p class="rf-phead">Payment</p>' + m('POS (card)', 'Main ••4821', '10,000') + m('Transfer', 'Savings ••0917', '10,000') + '<p class="py-end"><span class="rf-row py-ok">' + W.tick(36) + 'Covers what’s due today</span><span class="rf-btn rf-round py-go">Confirm payment</span></p></div>'
      + '<div class="py-veil"></div><div class="py-dlg"><p class="rf-mut">Fri 2 Oct 2026</p><h3>Receipt for Bola Johnson</h3><div class="rf-row py-tools"><span class="rf-chip">Print</span><span class="rf-chip">Download PDF</span><span class="rf-chip">Email</span></div>'
      + r('Scaling and polishing', '₦35,000') + r('Covered by HMO', '−₦15,000') + r('Paid by card', '₦10,000') + r('Paid by transfer <span class="rf-chip py-pend">Pending</span>', '₦10,000') + r('Total', '₦20,000', 'py-tot') + '</div></div>') + '</div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { hmo: q('.py-hmo'), pays: q('.py-pays'), ways: [...kit.stage.querySelectorAll('.py-m')], ok: q('.py-ok'), tick: q('.rf-tick'), go: q('.py-go'), veil: q('.py-veil'), dlg: q('.py-dlg'), lines: [...kit.stage.querySelectorAll('.py-r')] });
    this.cur = W.cursor(kit, [[0, 560, 930], [2.800, ...W.at(kit.stage, this.go)]], [2.900], 3.200);
  },
  render(t) {
    W.fade(this.hmo, t, .400); W.fade(this.pays, t, .800);
    this.ways.forEach((el, i) => { const a = 1.100 + i * .350, p = W.out(W.part(t, a, a + .4)); el.style.opacity = p; el.style.transform = 'translateY(' + 16 * (1 - p) + 'px)'; });
    W.fade(this.ok, t, 1.900); this.tick.style.strokeDashoffset = 1 - W.out(W.part(t, 2, 2.300)); W.press(this.go, t, 2.900);
    W.fade(this.veil, t, 3.100); const d = W.out(W.part(t, 3.150, 3.500)); this.dlg.style.opacity = d; this.dlg.style.transform = 'translateY(' + 24 * (1 - d) + 'px) scale(' + (.97 + .03 * d) + ')';
    this.lines.forEach((el, i) => W.fade(el, t, 3.500 + i * .320, .300));
    this.cur(t);
  },
});
