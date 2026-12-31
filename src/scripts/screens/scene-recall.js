// The recall board: open Bola, message on WhatsApp, and the card moves to Follow up.
kit.scene('recall', {
  phone: [[0, 225, 715], [1.300, 225, 715], [1.900, 776, 700], [5.100, 776, 700], [5.700, 225, 715]],
  init(kit) {
    kit.css(W.css + '.rc-sub{margin:4px 0 26px;color:var(--mut)}.rc-lanes{position:relative;display:grid;grid-template-columns:repeat(4,340px);gap:20px}.rc-lane{height:700px;padding:0 14px;border:2px solid var(--ln);border-radius:26px;background:var(--frm)}.rc-lh{display:flex;align-items:center;gap:14px;height:78px;padding:0 10px;font-size:30px;font-weight:600}.rc-lh .rf-stack{justify-items:end;margin-left:auto;color:var(--mut);font-weight:400}'
      + '.rc-ring{width:26px;height:26px;border:4px solid var(--mut);border-radius:50%}.rc-half{border-color:var(--warn);background:linear-gradient(90deg,var(--warn) 50%,transparent 50%)}'
      + '.rc-card{height:216px;margin-bottom:14px;padding:22px;border:2px solid var(--ln);border-radius:22px;background:var(--card);display:grid;align-content:space-between}.rc-card>.rf-row{gap:16px}.rc-card b{font-size:30px;white-space:nowrap}.rc-card .rc-meta{font-size:25px;color:var(--mut);white-space:nowrap}.rc-due{height:42px;padding:0 14px;border:0;border-radius:99px;background:rgba(246,184,79,.14);color:var(--warn);font-size:25px}'
      + '.rc-bola{position:absolute;left:16px;top:80px;z-index:2;width:308px}.rc-side{left:790px;top:176px;width:584px;padding:34px 36px 36px}.rc-side .rc-top{gap:18px;padding-bottom:24px;margin-bottom:12px;border-bottom:2px solid var(--ln);font-size:32px}.rc-side .rc-x{margin-left:auto;color:var(--mut)}'
      + '.rc-kv{display:grid;grid-template-columns:200px 1fr;align-items:center;height:64px;white-space:nowrap}.rc-kv>:first-child{color:var(--mut)}.rc-msg{margin:18px 0 20px;padding:24px;border:2px solid var(--ln);border-radius:20px;background:var(--card);line-height:40px}.rc-wa{gap:16px;display:flex;justify-content:center;align-items:center}.rc-log{gap:16px;margin-top:26px;color:var(--mut)}');
    const body = (n, a, due, last) => '<p class="rc-meta">Last visit ' + last + '</p><div class="rf-row">' + a + '<b>' + n + '</b></div><div class="rf-row">' + due + '</div>';
    const wire = '<div class="rc-card">' + W.bar(200, 16) + '<div class="rf-row">' + W.face('', 52) + W.bar(150, 22) + '</div>' + W.bar(120, 28).replace('rf-sk', 'rf-sk rf-pill') + '</div>';
    const lane = (icon, n, cards, c) => '<div class="rc-lane"><p class="rc-lh">' + icon + n + '<span class="rf-stack">' + c.map((x) => '<span>' + x + '</span>').join('') + '</span></p>' + cards + '</div>', gap = '<div style="height:230px"></div>';
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--violet)">' + W.app('recall', '<h3 class="rf-h">Recall</h3><p class="rc-sub">See who’s due back and who’s calling them.</p><div class="rc-lanes">'
      + lane('<i class="rc-ring"></i>', 'To call', gap + '<div class="rc-up"><div class="rc-card">' + body('Kola Bello', W.face('MB', 52), '<span class="rf-chip rc-due">Due 5 Apr</span>', '5 Oct') + '</div>' + wire + wire + '</div>', [24, 23]) + lane('<i class="rc-ring rc-half"></i>', 'Follow up', '<div class="rc-shift">' + wire + wire + '</div>', [9, 10]) + lane(W.dot('var(--info)'), 'Booked', wire + wire + wire, [18]) + lane('', '', '', [''])
      + '<div class="rc-card rc-bola">' + body('Bola Johnson', '<span class="rf-stack">' + W.face('', 52).replace('rf-face', 'rf-face rf-none') + '<span class="rc-ta">' + W.face('TA', 52) + '</span></span>', '<span class="rf-chip rc-due">Due today</span>', '2 Oct') + '</div></div>'
      ) + '<div class="rf rf-pop rc-side"><p class="rf-row rc-top">' + W.face('BJ', 60) + '<b>Bola Johnson</b><span class="rc-x">' + W.close(32) + '</span></p><p class="rc-kv"><span>Service</span><span>Scaling and polishing</span></p><p class="rc-kv"><span>Last visit</span><span>2 Oct 2026</span></p><p class="rc-kv"><span>Picked up by</span><span class="rf-row" style="gap:14px">' + W.face('TA', 44) + 'Tola Adebayo</span></p>'
      + '<p class="rc-msg">Good morning Bola. It’s six months since your last cleaning. Would you like to book a visit?</p><p class="rf-btn rf-round rc-wa">' + W.line('M2.500 13.500l.800-2.700A5.800 5.800 0 1 1 5.400 12.800z', 32) + 'Message on WhatsApp</p><p class="rf-row rc-log">' + W.tick(34) + 'Tola opened WhatsApp</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s), at = (s, x, y) => W.at(kit.stage, q(s), x, y);
    Object.assign(this, { card: q('.rc-bola'), ta: q('.rc-ta'), shift: q('.rc-shift'), up: q('.rc-up'), side: q('.rc-side'), wa: q('.rc-wa'), log: q('.rc-log'), dim: q('.rf-dim'), tick: q('.rf-tick'), n: [...kit.stage.querySelectorAll('.rc-lh .rf-stack')].slice(0, 2).map((x) => [...x.children]) });
    this.cur = W.cursor(kit, [[0, 700, 930], [1.100, ...at('.rc-bola')], [3.400, ...at('.rc-wa', .700)], [4.900, ...at('.rc-x')], [6.400, 860, 985]], [1.200, 3.500, 5]);
  },
  render(t) {
    W.lift(this.side, this.dim, t, 1.300, 5.050);
    W.fade(this.ta, t, 2); W.press(this.wa, t, 3.500); W.fade(this.log, t, 3.700); this.tick.style.strokeDashoffset = 1 - W.out(W.part(t, 3.850, 4.150));
    const p = W.inOut(W.part(t, 5.500, 6.300)), up = Math.sin(Math.PI * p);
    this.card.style.transform = 'translate(' + 360 * p + 'px,' + -14 * up + 'px) rotate(' + 2.500 * up + 'deg)';
    this.shift.style.transform = 'translateY(' + 230 * W.inOut(W.part(t, 5.500, 6.200)) + 'px)';
    this.up.style.transform = 'translateY(' + -230 * W.inOut(W.part(t, 5.900, 6.600)) + 'px)';
    this.n.forEach(([a, b]) => W.swap(a, b, t, 6.100, .200));
    this.cur(t);
  },
});
