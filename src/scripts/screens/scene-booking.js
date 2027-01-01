// The clinic's public booking page: pick a day, pick a time, give a name, done.
const TIMES = ['9:00am', '9:30am', '10:00am', '11:30am', '2:00pm', '3:30pm'];
kit.scene('booking', {
  init(kit) {
    kit.css('.bk{display:flex;flex-direction:column}.bk-top{display:flex;align-items:center;justify-content:space-between;height:88px;padding:0 40px;border-bottom:2px solid var(--ln)}'
      + '.bk-page{flex:1;padding:36px;background:var(--sur)}.bk-card{display:flex;height:100%;border:2px solid var(--ln);border-radius:20px;background:var(--bg)}'
      + '.bk-l{flex:none;width:352px;padding:40px 26px 40px 30px;border-right:2px solid var(--ln);color:var(--fg)}.rf.bk .rf-h{font-size:46px;line-height:56px;margin-bottom:34px}.bk-l .rf-row{gap:14px;height:62px;font-size:28px;white-space:nowrap}.bk-l svg{color:var(--mut)}'
      + '.bk-r{position:relative;flex:1}.bk-step{position:absolute;inset:0;padding:40px 34px}.bk-r h3{font-size:36px;line-height:44px;font-weight:600}'
      + '.bk-month{display:flex;align-items:center;justify-content:space-between;width:504px;margin:26px 0 16px;font-size:30px;font-weight:600}.bk-cal{display:grid;grid-template-columns:repeat(7,72px);row-gap:12px;width:504px}.bk-cal>*{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;font-size:28px}'
      + '.bk-dow{height:44px!important;color:var(--mut);font-size:25px!important}.bk-open{background:var(--acc);font-weight:500}.bk-shut{color:#b0b0b0}.bk-pick{position:relative}.bk-pick i{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;background:var(--pri);color:var(--prf);font-style:normal}'
      + '.bk-times{position:absolute;right:30px;top:114px;width:208px;display:grid;gap:14px}.bk-t{position:relative;height:74px}.bk-t>*{position:absolute;inset:0;display:grid;place-items:center;border:2px solid var(--ln2);border-radius:16px;font-weight:500;background:var(--bg)}'
      + '.bk-t .bk-set{right:98px;background:#e5e5e5;border-color:#e5e5e5;font-size:25px}.bk-t .bk-next{left:116px;background:var(--pri);border-color:var(--pri);color:var(--prf);font-size:26px}'
      + '.bk-f{margin-top:28px;font-weight:500}.bk-in{display:flex;align-items:center;height:80px;margin-top:12px;padding:0 24px;border:2px solid var(--ln2);border-radius:16px;font-weight:400;font-size:30px}.bk-go{margin-top:38px;font-size:30px;height:84px}'
      + '.bk .rf-dim{background:rgba(18,22,47,.4)}.small .bk-box{display:none}.bk-done{width:720px;padding:48px 44px 44px;border-color:var(--ln);background:var(--bg);display:grid;justify-items:center;align-content:center;gap:26px;text-align:center}.bk-done h3{font-size:44px;line-height:56px}.bk-box{width:100%;margin-top:10px;padding:14px 32px;border:2px solid var(--ln);border-radius:22px}.bk-box .rf-row{justify-content:space-between;height:74px}.bk-box .rf-row+.rf-row{border-top:2px solid var(--ln)}');
    const cal = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => '<span class="bk-dow">' + d + '</span>').join('') + '<span></span>'.repeat(4)
      + Array.from({ length: 31 }, (_, i) => i + 1).map((d) => { const wd = (d + 3) % 7; return d === 2 ? '<span class="bk-open bk-pick">2<i>2</i></span>' : '<span class="' + (wd === 0 || d === 1 ? 'bk-shut' : 'bk-open') + '">' + d + '</span>'; }).join('');
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--violet)"><div class="rf rf-light rf-win bk"><div class="bk-top">' + W.bar(210, 24) + W.bar(170) + '</div><div class="bk-page"><div class="bk-card">'
      + '<div class="bk-l"><h3 class="rf-h">Book a visit</h3><p class="rf-row">' + W.clock(32) + '30 min</p><p class="rf-row">' + W.line('M8 14.300C5 11.300 3 9.200 3 6.700a5 5 0 0 1 10 0c0 2.500-2 4.600-5 7.600M8 8.300a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400', 32) + W.bar(200) + '</p><p class="rf-row bk-when">' + W.icon('calendar', 32) + '<span>Fri 2 Oct<span class="bk-at">, 10:00am</span></span></p></div>'
      + '<div class="bk-r"><div class="bk-step bk-1"><h3>Pick a day and time</h3><p class="bk-month">October 2026 <span class="rf-row rf-mut" style="gap:22px">' + W.line('M10 3.500 5.500 8l4.500 4.500', 30) + W.line('M6 3.500 10.500 8 6 12.500', 30) + '</span></p><div class="bk-cal">' + cal + '</div><div class="bk-times">'
      + TIMES.map((x, i) => '<div class="bk-t"><span>' + x + '</span>' + (i === 2 ? '<span class="bk-set">10:00</span><span class="bk-next">Next</span>' : '') + '</div>').join('') + '</div></div>'
      + '<div class="bk-step bk-2"><h3>Your details</h3><p class="bk-f">Your name<span class="bk-in bk-name"></span></p><p class="bk-f">Phone number<span class="bk-in">' + W.bar(230, 20) + '</span></p><p class="rf-btn bk-go">Book</p></div>'
      + '</div></div></div><div class="rf-dim" style="opacity:0"></div></div><div class="rf rf-light rf-pop bk-done">' + W.tick(112) + '<h3>You’re booked for<br>Fri 2 Oct at 10:00am.</h3><div class="bk-box"><p class="rf-row"><span class="rf-mut">Name</span><b>Bola Johnson</b></p><p class="rf-row"><span class="rf-mut">Clinic</span>' + W.bar(190) + '</p></div></div></div>'));
    const q = (s) => kit.stage.querySelector(s), at = (s, x, y) => W.at(kit.stage, q(s), x, y);
    Object.assign(this, { pick: q('.bk-pick i'), when: q('.bk-when'), hour: q('.bk-at'), rows: [...kit.stage.querySelectorAll('.bk-t')], plain: q('.bk-t:nth-child(3)>span'), set: q('.bk-set'), next: q('.bk-next'), one: q('.bk-1'), two: q('.bk-2'), name: q('.bk-name'), go: q('.bk-go'), done: q('.bk-done'), dim: q('.rf-dim'), check: q('.rf-tick') });
    W.place(kit, this.done, 624, kit.H / 2);
    this.cur = W.cursor(kit, [[0, 1000, 880], [1.100, ...at('.bk-pick')], [2.400, ...at('.bk-t:nth-child(3)')], [3.200, ...at('.bk-next')], [5, ...at('.bk-go')]], [1.200, 2.500, 3.300, 5.100], 5.400);
  },
  render(t) {
    W.fade(this.pick, t, 1.200, .15); W.fade(this.when, t, 1.250); W.fade(this.hour, t, 2.500);
    this.rows.forEach((el, i) => { const p = W.out(W.part(t, 1.300 + i * .05, 1.700 + i * .05)); el.style.opacity = p; el.style.transform = 'translateY(' + 16 * (1 - p) + 'px)'; });
    W.fade(this.set, t, 2.500, .15); W.fade(this.next, t, 2.500, .15); this.plain.style.opacity = 1 - W.part(t, 2.500, 2.650); this.next.style.transform = 'translateX(' + 20 * (1 - W.out(W.part(t, 2.500, 2.800))) + 'px)';
    this.one.style.opacity = 1 - W.part(t, 3.350, 3.500);
    const two = W.out(W.part(t, 3.500, 3.850)); this.two.style.opacity = two; this.two.style.transform = 'translateX(' + 30 * (1 - two) + 'px)';
    this.name.textContent = 'Bola Johnson'.slice(0, Math.round(12 * W.part(t, 3.900, 4.600)));
    W.press(this.go, t, 5.100);
    W.lift(this.done, this.dim, t, 5.300);
    this.check.style.strokeDashoffset = 1 - W.out(W.part(t, 5.550, 5.950));
    this.cur(t);
  },
});
