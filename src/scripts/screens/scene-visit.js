// Appointments, day list: Bola goes from Arrived to In Care to Completed while the counts keep up.
const STATUS = { Scheduled: 'var(--info)', Arrived: 'var(--ok)', 'In Care': 'var(--care)', Completed: '#8c8c8c' };
const DAY = [['NA', 'Ngozi Adeyemi', '9:00am', ['Completed'], []], ['BJ', 'Bola Johnson', '10:00am', ['Arrived', 'In Care', 'Completed'], [2.100, 4.700]], ['TB', 'Tunde Bakare', '10:30am', ['Scheduled', 'Arrived'], [3.300]], ['KB', 'Kola Bello', '11:30am', ['Scheduled'], []], ['', '', '', ['Scheduled'], []]];
kit.scene('visit', {
  init(kit) {
    kit.css('.vs-head{justify-content:space-between;margin-bottom:20px}.vs-tab b{margin-left:14px;padding:2px 14px;border-radius:99px;background:var(--acc);font-size:24px;font-weight:500}.vs-tab{font-size:27px;white-space:nowrap}.vs-tabs{gap:0;padding:0 8px}.vs-tab .rf-stack{display:inline-grid;margin-left:14px;padding:2px 14px;border-radius:99px;background:var(--acc);font-size:24px;text-align:center}'
      + '.vs-row{display:flex;align-items:center;gap:24px;height:104px;padding:0 20px}.vs-row+.vs-row{border-top:2px solid var(--ln)}.vs-row .vs-who{display:grid;gap:12px;width:264px}.vs-row b{font-size:31px;line-height:36px;white-space:nowrap}.vs-hot{background:rgba(255,255,255,.045)}'
      + '.vs-sel{position:relative;display:flex;align-items:center;justify-content:space-between;width:264px;height:72px;margin-left:auto;padding:0 18px;border:2px solid var(--ln2);border-radius:16px;background:var(--bg);font-weight:500}.vs-sel .rf-row{gap:16px;white-space:nowrap}.vs-pop{width:840px;display:flex;align-items:center;gap:24px;height:196px;padding:0 32px}.vs-pop .vs-who{display:grid;gap:8px;flex:1}.vs-pop b{font-size:46px;line-height:54px}.vs-pop .rf-mut{font-size:30px;white-space:nowrap}.vs-pop .vs-sel{width:312px;height:104px;padding:0 24px;border-radius:24px;font-size:36px}.vs-pop .rf-dot,.vs-menu .rf-dot{width:22px;height:22px}.vs-menu{right:32px;top:164px;width:312px;font-size:36px}.vs-panel .rf-phead{height:74px}.vs-panel .rf-tabs{height:72px}.vs-lit{background:var(--acc)}.small .vs-pop .rf-face{width:72px!important;height:72px!important}.small .vs-pop .rf-mut{font-size:33px}');
    const count = (a) => '<span class="rf-stack">' + a.map((n) => '<span>' + n + '</span>').join('') + '</span>';
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--amber)">' + W.app('calendar', '<div class="rf-row vs-head"><h3 class="rf-h">Appointments</h3><div class="rf-seg"><span class="rf-now">Day list</span><span>Calendar</span></div></div>'
      + '<div class="rf-panel vs-panel"><p class="rf-phead">Today’s Visits <span class="rf-mut">Fri 2 Oct</span></p><div class="rf-in"><div class="rf-tabs vs-tabs"><span class="vs-tab rf-now">All' + count([5]) + '</span><span class="vs-tab">Scheduled' + count([3, 2]) + '</span><span class="vs-tab">Arrived' + count([1, 0, 1]) + '</span><span class="vs-tab">In Care' + count([0, 1, 0]) + '</span></div>'
      + DAY.map(([a, n, at, s], i) => '<div class="vs-row' + (i === 1 ? ' vs-hot' : '') + '">' + W.face(a) + '<span class="vs-who">' + (n ? '<b>' + n + '</b>' : W.bar(220, 24)) + W.bar(170 + (i * 37) % 70, 16) + '</span><span class="rf-chip">' + W.clock(28) + (at || W.bar(90)) + '</span><span class="vs-sel"><span class="rf-stack">' + s.map((x) => '<span class="rf-row vs-s">' + W.dot(STATUS[x]) + x + '</span>').join('') + '</span>' + W.icon('down', 26) + '</span></div>').join('')
      + '</div></div>') + '<div class="rf rf-pop vs-pop">' + W.face('BJ', 96) + '<span class="vs-who"><b>Bola Johnson</b><span class="rf-mut">Scaling and polishing</span></span><span class="vs-sel"><span class="rf-stack">' + DAY[1][3].map((x) => '<span class="rf-row vs-s">' + W.dot(STATUS[x]) + x + '</span>').join('') + '</span>' + W.icon('down', 34) + '</span><div class="rf-menu vs-menu">' + Object.entries(STATUS).map(([s, c]) => '<p>' + W.dot(c) + s + '</p>').join('') + '</div></div></div>'));
    const all = (s) => [...kit.stage.querySelectorAll(s)];
    this.rows = all('.vs-row').map((r) => [...r.querySelectorAll('.vs-s')]);
    this.big = all('.vs-pop .vs-s'); this.pop = all('.vs-pop')[0]; this.dim = all('.rf-dim')[0];
    this.counts = all('.vs-tab .rf-stack').map((r) => [...r.children]);
    this.menu = all('.vs-menu')[0]; this.items = [...this.menu.children];
    W.place(kit, this.pop, 884, 440, this.menu.offsetTop + this.menu.offsetHeight - this.pop.offsetHeight);
    const sel = W.at(kit.stage, all('.vs-pop .vs-sel')[0], .600), item = (i) => W.at(kit.stage, this.items[i], .600);
    this.cur = W.cursor(kit, [[0, 700, 940], [1.300, ...sel], [2, ...item(2)], [3.900, ...sel], [4.600, ...item(3)], [6, 960, 940]], [1.400, 2.100, 4, 4.700]);
  },
  render(t) {
    const roll = (els, times) => els.forEach((el, i) => { el.style.opacity = (i ? W.part(t, times[i - 1] + .1, times[i - 1] + .25) : 1) * (1 - W.part(t, times[i] ?? 99, (times[i] ?? 99) + .1)); });
    this.rows.forEach((els, i) => roll(els, DAY[i][4]));
    roll(this.counts[1], [3.300]); roll(this.counts[2], [2.100, 3.300]); roll(this.counts[3], [2.100, 4.700]);
    roll(this.big, DAY[1][4]); W.lift(this.pop, this.dim, t, .5, 5.300);
    t < 3 ? W.menu(this.menu, t, 1.400, 2.150) : W.menu(this.menu, t, 4, 4.750);
    this.items.forEach((el, i) => el.classList.toggle('vs-lit', (i === 2 && t > 1.800 && t < 3) || (i === 3 && t > 4.400)));
    this.cur(t);
  },
});
