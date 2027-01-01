// Four pieces of the app stand on one line. The last looks like the first, so the film loops without a seam.
const STOPS = [960, 5000, 6900, 8800];
const TRIPS = [[2.3, 5.1], [8.3, 9.6], [11.5, 12.8]];
const MONTHS = ['1 month', '2 months', '3 months', '4 months', '5 months'];
const stop = (i, head, card) => '<div class="lp-stop" style="left:' + STOPS[i] + 'px"><div class="lp-head">' + head + '</div><div class="rf rf-panel lp-card">' + card + '</div></div>';
const today = (states) => '<p class="rf-phead">Today’s Visits' + W.bar(130, 22) + '</p><div class="rf-in">'
  + '<div class="lp-row">' + W.face('', 88) + '<span class="lp-who">' + W.bar(250, 26) + W.bar(170) + '</span>' + W.bar(250, 76) + '</div>'
  + '<div class="lp-row lp-hot">' + W.face('BJ', 88) + '<span class="lp-who"><b>Bola Johnson</b><span class="rf-mut">10:00am</span></span><span class="lp-sel"><span class="rf-stack">' + states.map(([c, s]) => '<span class="rf-row">' + W.dot(c) + s + '</span>').join('') + '</span>' + W.icon('down', 32) + '</span></div></div>';
const wire = '<div class="lp-tile">' + W.bar(210) + '<div class="rf-row">' + W.face('', 60) + W.bar(180, 24) + '</div></div>';
kit.scene('loop', {
  init(kit) {
    kit.css('.lp-world{position:absolute;inset:0;width:10400px;font-family:var(--sans,Inter,sans-serif)}.lp-rail{position:absolute;left:-2000px;width:12800px;top:637px;height:6px;background:#fff}.lp-stop{position:absolute;top:0;width:1000px;margin-left:-500px;height:1080px}'
      + '.lp-line{margin:0;font:400 124px/1.05 var(--display,Newsreader,Georgia,serif);letter-spacing:-.02em;color:#fff;text-align:center}.lp-head{position:absolute;left:-200px;right:-200px;top:140px;height:130px;display:grid;align-items:center}.lp-head>*{grid-area:1/1}'
      + '.lp-card{position:absolute;left:0;right:0;top:640px;height:470px;margin-top:-235px;padding:0 8px;font-size:36px;box-shadow:0 30px 60px -30px rgba(12,12,12,.5);overflow:hidden}.lp-card .rf-phead .rf-mut{font-size:34px}.lp-card .rf-phead{justify-content:space-between;height:104px;font-size:40px}'
      + '.lp-row{display:flex;align-items:center;gap:28px;height:172px;padding:0 32px}.lp-row+.lp-row{border-top:2px solid var(--ln)}.lp-hot{height:180px;background:rgba(255,255,255,.05)}.lp-who{display:grid;gap:10px;flex:1}.lp-who b{font-size:42px;line-height:50px}.lp-sel{display:flex;align-items:center;justify-content:space-between;width:352px;height:92px;padding:0 26px;border:2px solid var(--ln2);border-radius:20px;background:var(--bg);font-size:38px;font-weight:500}.lp-sel .rf-row{gap:18px;white-space:nowrap}.lp-sel .rf-dot{width:20px;height:20px}'
      + '.lp-lanes{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:0 14px}.lp-lane .rf-phead{justify-content:flex-start;gap:16px;padding:0 12px}.lp-lane .rf-phead .rf-stack{justify-items:end;margin-left:auto;color:var(--mut);font-weight:400}.lp-ring{width:30px;height:30px;border:5px solid var(--mut);border-radius:50%}.lp-half{border-color:var(--warn);background:linear-gradient(90deg,var(--warn) 50%,transparent 50%)}'
      + '.lp-tile{display:grid;align-content:space-between;height:196px;margin-bottom:16px;padding:28px;border:2px solid var(--ln);border-radius:24px;background:var(--card)}.lp-tile .rf-row{gap:20px}.lp-tile b{font-size:40px;white-space:nowrap}.lp-bola{position:absolute;left:14px;top:104px;width:458px;height:290px;z-index:2}.lp-due{height:58px;padding:0 20px;border:0;border-radius:99px;background:rgba(246,184,79,.14);color:var(--warn);font-size:34px;justify-self:start}'
      + '.lp-week{display:grid;grid-template-columns:repeat(4,1fr) 1.700fr;height:364px;border:2px solid var(--ln);border-radius:24px;background:var(--card);overflow:hidden}.lp-day{padding:20px 14px;display:grid;align-content:start;gap:16px}.lp-day+.lp-day{border-left:2px solid var(--ln)}.lp-day>p{text-align:center;color:var(--mut);font-size:32px;margin-bottom:6px}.lp-day .rf-sk{width:100%!important}.lp-fri{background:rgba(255,255,255,.05)}.lp-fri>p{color:var(--fg);font-weight:600}'
      + '.lp-new{display:grid;gap:4px;padding:20px 22px;border-radius:18px;border-left:8px solid var(--info);background:rgba(139,92,246,.24);font-size:34px;line-height:44px}.lp-new b{white-space:nowrap}'
      + '.lp-month{position:absolute;top:470px;width:600px;margin-left:-300px;font-size:84px}.lp-tick{position:absolute;top:616px;width:6px;margin-left:-3px;height:48px;background:#fff}.lp-dot{position:absolute;left:0;top:640px;width:132px;height:132px;margin:-66px 0 0 -66px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#12162f;font-size:48px;font-weight:600}'
      + '@media(max-width:700px){.lp-line{font-size:calc(24*var(--px))}.lp-month{font-size:calc(18*var(--px))}}');
    const care = ['var(--care)', 'In Care'], months = [...MONTHS.map((m, i) => [m, STOPS[0] + 760 + i * 630]), [MONTHS[0], STOPS[3] + 760]].map(([m, x]) => '<div class="lp-tick" style="left:' + x + 'px"></div><p class="lp-line lp-month" style="left:' + x + 'px">' + m + '</p>').join('');
    const lane = (icon, n, c, tiles) => '<div class="lp-lane"><p class="rf-phead">' + icon + n + '<span class="rf-stack">' + c.map((x) => '<span>' + x + '</span>').join('') + '</span></p>' + tiles + '</div>';
    const day = (n, body, c = '') => '<div class="lp-day ' + c + '"><p>' + n + '</p>' + body + '</div>', b = (h) => W.bar(90, h);
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--violet);overflow:hidden"><div class="lp-world"><div class="lp-rail"></div>' + months + '<div class="lp-dot">BJ</div>'
      + stop(0, '<h2 class="lp-line lp-h1">Today’s visit</h2><h2 class="lp-line lp-h2">Visit finished</h2>', today([care, ['#8c8c8c', 'Completed']]))
      + stop(1, '<h2 class="lp-line">Due back at six months</h2>', '<div class="lp-lanes">' + lane('<i class="lp-ring"></i>', 'To call', [24, 23], '<div style="height:306px"></div><div class="lp-up">' + wire + wire + '</div>') + lane('<i class="lp-ring lp-half"></i>', 'Follow up', [9, 10], '<div class="lp-down">' + wire + wire + '</div>')
        + '<div class="lp-tile lp-bola"><span class="rf-mut">Last visit 2 Oct</span><div class="rf-row"><span class="rf-stack">' + W.face('', 68).replace('rf-face', 'rf-face rf-none') + '<span class="lp-ta">' + W.face('TA', 68) + '</span></span><b>Bola Johnson</b></div><span class="rf-stack" style="justify-items:start"><span class="rf-chip lp-due">Due today</span><span class="lp-called">Called by Tola</span></span></div></div>')
      + stop(2, '<h2 class="lp-line">Booked again</h2>', '<p class="rf-phead">April 2027<span class="rf-mut">Week</span></p><div class="lp-week">' + day('5', b(70) + b(110)) + day('6', b(120)) + day('7', b(50) + b(80) + b(50)) + day('8', b(90) + b(60)) + day('Fri 9', '<div class="lp-new"><span>10:00am</span><b>Bola Johnson</b></div>' + b(70), 'lp-fri') + '</div>')
      + stop(3, '<h2 class="lp-line">Today’s visit</h2>', today([['var(--ok)', 'Arrived'], care])) + '</div></div>'));
    const q = (s) => kit.stage.querySelector(s), sel = kit.stage.querySelectorAll('.lp-sel .rf-stack');
    Object.assign(this, { world: q('.lp-world'), who: q('.lp-dot'), h1: q('.lp-h1'), h2: q('.lp-h2'), first: [...sel[0].children], last: [...sel[1].children], bola: q('.lp-bola'), ta: q('.lp-ta'), due: q('.lp-due'), called: q('.lp-called'), up: q('.lp-up'), down: q('.lp-down'), fresh: q('.lp-new'), n: [...kit.stage.querySelectorAll('.lp-lane .rf-phead .rf-stack')].map((x) => [...x.children]) });
  },
  render(t) {
    const at = (s) => TRIPS.reduce((x, [a, b], i) => x + (STOPS[i + 1] - STOPS[i]) * W.inOut(W.part(s, a, b)), STOPS[0]);
    this.world.style.transform = 'translateX(' + (960 - at(t)) + 'px)';
    this.who.style.transform = 'translateX(' + at(t + .12) + 'px)';
    W.swap(this.first[0], this.first[1], t, .8); W.swap(this.h1, this.h2, t, .9, .5);
    W.fade(this.ta, t, 5.7); W.swap(this.due, this.called, t, 6.1);
    const p = W.inOut(W.part(t, 6.8, 7.5)), lift = Math.sin(Math.PI * p);
    this.bola.style.transform = 'translate(' + 488 * p + 'px,' + -12 * lift + 'px) rotate(' + 2 * lift + 'deg)';
    this.down.style.transform = 'translateY(' + 306 * W.inOut(W.part(t, 6.8, 7.4)) + 'px)'; this.up.style.transform = 'translateY(' + -306 * W.inOut(W.part(t, 7.1, 7.8)) + 'px)';
    this.n.forEach(([a, b]) => W.swap(a, b, t, 7.3, .2));
    const f = W.out(W.part(t, 9.7, 10.1)); this.fresh.style.opacity = f; this.fresh.style.transform = 'scale(' + (.94 + .06 * f) + ')';
    W.swap(this.last[0], this.last[1], t, 13.3);
  },
});
