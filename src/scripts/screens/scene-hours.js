// Set-up, step 1: opening hours, then public holidays are switched to closed.
kit.scene('hours', {
  init(kit) {
    kit.css(W.setup + '.hr-t{position:relative;flex:none;width:132px;height:76px;border-radius:99px;background:#444}.hr-t::before,.hr-on{content:"";position:absolute;inset:0;border-radius:99px;background:#6a45ee}.hr-t::before{display:none}.hr-k{position:absolute;left:8px;top:8px;width:60px;height:60px;border-radius:50%;background:#fff}');
    const row = (a, b, on) => '<div class="su-r"><span>' + a + '<br><small class="rf-mut">' + b + '</small></span><span class="hr-t"><i class="hr-on"' + (on ? '' : ' data-late') + '></i><i class="hr-k"></i></span></div>';
    kit.stage.append(kit.h('<div class="film-ground" style="background:var(--lavender)">' + W.app('', '<div class="rf-panel su"><p class="su-h">Opening hours</p><div class="rf-in">' + row('Mon to Fri', '9:00am to 5:00pm', 1) + row('Saturday', '10:00am to 2:00pm', 1) + row('Close on public holidays', '<span class="rf-stack" style="justify-items:start"><span class="hr-a">Open as usual</span><span class="hr-b">No bookings on 1 Oct</span></span>') + '</div></div>') + '</div>'));
    const all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { on: all('.hr-on'), knobs: all('.hr-k'), a: all('.hr-a')[0], b: all('.hr-b')[0] });
    this.cur = W.cursor(kit, [[0, 900, 880], [2.400, ...W.at(kit.stage, this.knobs[2], .700, .800)]], [2.500]);
  },
  render(t) {
    [.4, .9, 2.500].forEach((a, i) => { const p = W.inOut(W.part(t, a, a + .3)); this.on[i].style.opacity = p; this.knobs[i].style.transform = 'translateX(' + 56 * p + 'px)'; });
    W.swap(this.a, this.b, t, 2.550, .25); this.cur(t);
  },
});
