window.W ||= {};
W.inOut = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
W.out = (x) => 1 - Math.pow(1 - x, 4);
W.part = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
W.fade = (el, t, a, d = .25) => { el.style.opacity = W.part(t, a, a + d); };
// Swaps one thing for another in the same spot.
W.swap = (from, to, t, at, d = .3) => { from.style.opacity = 1 - W.part(t, at, at + d / 2); to.style.opacity = W.part(t, at + d / 2, at + d); };
W.count = (el, n, t, a, b) => { el.textContent = Math.round(n * W.out(W.part(t, a, b))).toLocaleString('en-NG'); };
W.press = (el, t, at) => { el.style.transform = 'scale(' + (1 - .04 * Math.sin(Math.PI * W.part(t, at - .08, at + .2))) + ')'; };
// A spot inside an element, in stage pixels, whatever transforms are running.
W.at = (stage, el, fx = .5, fy = .6) => { let x = el.offsetWidth * fx, y = el.offsetHeight * fy; for (let n = el; n && n !== stage; n = n.offsetParent) { const k = n._k ?? 1, w = n.offsetWidth / 2, h = n.offsetHeight / 2; x = (x + n.clientLeft * (n !== el) - w) * k + w + n.offsetLeft; y = (y + n.clientTop * (n !== el) - h) * k + h + n.offsetTop; } return [x, y]; };
// Centres a pop-up on a spot in the window, grown to read on a phone but never so far that it hides the screen, and keeps it (and `below` it, a menu) inside the window.
W.place = (kit, pop, cx, cy, below = 0) => {
  const w = pop.offsetWidth, h = pop.offsetHeight, k = pop._k = Math.min(kit.zoom, Math.max(1, Math.min(1090 / w, kit.H * .74 / (h + below))));
  pop.style.left = Math.min(1216 - w * k / 2, Math.max(32 + w * k / 2, cx)) - w / 2 + 'px';
  pop.style.top = Math.min(kit.H - 32 - (h / 2 + below) * k, Math.max(32 + h * k / 2, cy)) - h / 2 + 'px';
};
// The pointer glides between stops, and dips on each click. A stop is [arrives at, x, y].
W.cursor = (kit, stops, clicks, hide = 99) => {
  const el = kit.h('<svg class="rf-cur" viewBox="0 0 24 24"><path d="M5 2.5 19.5 14l-6.600.700 3.700 7.100-3 1.500-3.600-7.200L5 20.600z" fill="#0c0c0c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
  const big = Math.min(1.6, kit.zoom); el.style.cssText = 'width:' + 58 * big + 'px;height:' + 58 * big + 'px;left:' + -10 * big + 'px;top:' + -6 * big + 'px';
  kit.stage.append(el);
  return (t) => {
    let [, x, y] = stops[0];
    for (let i = 1; i < stops.length; i++) { const p = W.inOut(W.part(t, stops[i][0] - .6, stops[i][0])); x += (stops[i][1] - x) * p; y += (stops[i][2] - y) * p; }
    const dip = clicks.reduce((s, c) => s - .16 * Math.sin(Math.PI * W.part(t, c - .08, c + .16)), 1);
    el.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + dip + ')';
    el.style.opacity = W.part(t, 0, .2) * (1 - W.part(t, hide, hide + .25));
  };
};
// Icons from the Ravefort app.
const I = {
  overview: 'M9.25 3.5h-2.500v2h2.500zM4 3.500h1.250v2H2.500V5A1.500 1.500 0 0 1 4 3.500M2.500 7h2.750v2H2.500zm0 3.500v.5A1.500 1.500 0 0 0 4 12.500h1.250v-2zm4.250 0v2h2.500v-2zm4 0v2H12a1.500 1.500 0 0 0 1.500-1.500v-.5zM13.500 9h-2.750V7h2.750zM9.250 9h-2.500V7h2.500zm1.500-5.500v2h2.750V5A1.500 1.500 0 0 0 12 3.500zM4 2a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3z',
  patients: 'M5.500 6a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3m0 1.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-3.029 2.886c-.777.540-.971 1.063-.971 1.306 0 .446.362.808.808.808h6.384a.810.810 0 0 0 .808-.808c0-.244-.194-.767-.971-1.306C7.792 9.875 6.719 9.500 5.500 9.500s-2.292.375-3.029.886M0 11.692C0 9.846 2.475 8 5.500 8c1.180 0 2.278.281 3.177.734A5.670 5.670 0 0 1 11.500 8c2.475 0 4.500 1.538 4.500 3.077A1.923 1.923 0 0 1 14.077 13h-3.483c-.416.604-1.113 1-1.902 1H2.308A2.310 2.310 0 0 1 0 11.692m10.991-.192h3.086c.234 0 .423-.190.423-.423 0-.103-.096-.472-.688-.890-.554-.393-1.375-.687-2.312-.687-.517 0-.999.090-1.420.236.526.534.854 1.146.911 1.764M12.500 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0M14 5a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0',
  calendar: 'M5.250 5.497a.750.750 0 0 1-.750-.750V4A1.500 1.500 0 0 0 3 5.500v1h10v-1A1.500 1.500 0 0 0 11.500 4v.750a.750.750 0 0 1-1.500 0V4H6v.747a.750.750 0 0 1-.750.750M10 2.500H6v-.752a.750.750 0 1 0-1.500 0V2.500a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3v-.750a.750.750 0 0 0-1.500 0zM3 8v3.500A1.500 1.500 0 0 0 4.500 13h7a1.500 1.500 0 0 0 1.500-1.500V8z',
  recall: 'M8 1.500a6.500 6.500 0 0 1 6.445 5.649.750.750 0 1 1-1.488.194A5.001 5.001 0 0 0 4.430 4.500h1.320a.750.750 0 0 1 0 1.500h-3A.750.750 0 0 1 2 5.250v-3a.750.750 0 1 1 1.500 0v1.060A6.480 6.480 0 0 1 8 1.500m5.250 13a.750.750 0 0 0 .750-.750v-3a.750.750 0 0 0-.750-.750h-3a.750.750 0 1 0 0 1.500h1.320a5.001 5.001 0 0 1-8.528-2.843.750.750 0 1 0-1.487.194 6.501 6.501 0 0 0 10.945 3.840v1.059c0 .414.336.750.750.750',
  payments: 'M12.500 4h-9A1.500 1.500 0 0 0 2 5.500h12A1.500 1.500 0 0 0 12.500 4M2 10.500V7h12v3.500a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 2 10.500m1.500-8a3 3 0 0 0-3 3v5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-5a3 3 0 0 0-3-3zM4.250 9a.750.750 0 0 0 0 1.500h2.500a.750.750 0 0 0 0-1.500z',
  reports: 'M11.500 3.500h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5m-2.500 9a.5.5 0 0 0 .5-.5V7a.5.5 0 0 0-.5-.5H7a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5zm-4.500 0A.5.5 0 0 0 5 12v-2a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 .5.5zm-1 1.500h-1a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2q.260 0 .5.063V7a2 2 0 0 1 2-2h2q.260 0 .5.063V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2z',
  sidebar: 'M6 3.500h6A1.500 1.500 0 0 1 13.500 5v6a1.500 1.500 0 0 1-1.500 1.500H6zm-1.500 0H4A1.500 1.500 0 0 0 2.500 5v6A1.500 1.500 0 0 0 4 12.500h.5zM1 5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z',
  down: 'M2.970 5.470a.750.750 0 0 1 1.060 0L8 9.440l3.970-3.970a.750.750 0 1 1 1.060 1.060l-4.500 4.500a.750.750 0 0 1-1.060 0l-4.500-4.500a.750.750 0 0 1 0-1.060',
};
W.icon = (n, s = 34) => '<svg class="rf-i" width="' + s + '" height="' + s + '" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="' + I[n] + '"/></svg>';
W.line = (d, s = 30, w = 1.500) => '<svg class="rf-i" width="' + s + '" height="' + s + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
W.clock = (s) => W.line('M8 1.800a6.200 6.200 0 1 0 0 12.400A6.200 6.200 0 0 0 8 1.800M8 4.600V8l2.200 1.400', s);
W.close = (s) => W.line('M4 4l8 8M12 4l-8 8', s);
W.tick = (s) => '<svg class="rf-i" width="' + s + '" height="' + s + '" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7.500" fill="var(--ok)"/><path class="rf-tick" d="m5 8.200 2.100 2.100L11 6.200" stroke="#fff" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/></svg>';
// Wireframe: a soft bar where the app has words that don't matter here.
W.bar = (w, h = 18) => '<i class="rf-sk" style="width:' + w + 'px;height:' + h + 'px"></i>';
W.dot = (c) => '<i class="rf-dot" style="background:' + c + '"></i>';
W.face = (who, s = 76) => '<span class="rf-face" style="width:' + s + 'px;height:' + s + 'px;font-size:' + Math.round(s * .36) + 'px">' + (who || '') + '</span>';
W.app = (on, body) => '<div class="rf rf-win rf-app"><div class="rf-side"><i class="rf-sk rf-clinic"></i>'
  + ['overview', 'patients', 'calendar', 'recall', 'payments', 'reports'].map((n) => '<span class="rf-nav' + (n === on ? ' rf-on' : '') + '">' + W.icon(n) + '</span>').join('')
  + '</div><div class="rf-main"><div class="rf-top">' + W.icon('sidebar') + '<div class="rf-find">' + W.line('M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M10.400 10.400 13.500 13.500', 32) + W.bar(180) + '</div><span class="rf-push"></span>' + W.bar(190, 64).replace('rf-sk', 'rf-sk rf-pill') + W.face('', 68) + '</div><div class="rf-body">' + body + '</div></div><div class="rf-dim" style="opacity:0"></div></div>';
// The focus: one piece of the screen lifts out in front while the rest dims. `lift` is 0 at rest and 1 when it is up.
W.lift = (pop, dim, t, up, down = 99) => { const p = W.out(W.part(t, up, up + .45)) * (1 - W.inOut(W.part(t, down, down + .35))); pop.style.opacity = Math.min(1, p * 2.5); pop.style.transform = 'translateY(' + 26 * (1 - p) + 'px) scale(' + (pop._k ?? 1) * (.88 + .12 * p) + ')'; dim.style.opacity = p; };
W.css = '.film-ground{position:absolute;inset:0}.film-ground *{box-sizing:border-box}.rf h3{font-family:inherit}'
  + '.rf-pop{position:absolute;z-index:5;border:2px solid rgba(255,255,255,.24);border-radius:32px;background:#242424;box-shadow:0 50px 90px -20px rgba(0,0,0,.65)}.rf-dim{position:absolute;inset:0;z-index:4;background:rgba(10,10,10,.55)}'
  + '.rf-none{border-style:dashed!important;background:none!important}.rf{--bg:#0a0a0a;--fg:#f2f2f2;--mut:#cfcfcf;--pri:#e5e5e5;--prf:#171717;--ln:rgba(255,255,255,.1);--ln2:rgba(255,255,255,.2);--sur:#141414;--frm:#1b1b1b;--card:#232323;--acc:rgba(255,255,255,.08);--sk:rgba(255,255,255,.11);--ok:#00c967;--warn:#f6b84f;--care:#8fb8ff;--info:#a78bfa;color:var(--fg);font:400 30px/1.4 var(--sans,Inter,system-ui,sans-serif);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}'
  + '.rf *{box-sizing:border-box}:where(.rf) :where(p,h3){margin:0}:where(.rf) b{font-weight:600}'
  + '.rf-light{--bg:#fff;--fg:#0a0a0a;--mut:#565656;--pri:#171717;--prf:#fafafa;--ln:#e5e5e5;--ln2:#d4d4d4;--sur:#fafafa;--card:#fff;--acc:#f1f1f1;--sk:#e6e6e8}'
  + '.rf-win{position:absolute;inset:0;overflow:hidden;border-radius:var(--r);background:var(--bg);box-shadow:0 30px 70px -30px rgba(18,22,47,.45)}'
  + '.rf-app{display:flex;padding:14px 14px 14px 0}.rf-side{flex:none;width:112px;padding-top:22px;display:flex;flex-direction:column;align-items:center;gap:12px;color:var(--mut)}'
  + '.rf-nav{display:grid;place-items:center;width:76px;height:76px;border-radius:18px}.rf-on{background:#262626;color:var(--fg)}'
  + '.rf-main{position:relative;flex:1;min-width:0;border:2px solid var(--ln);border-radius:20px;background:var(--sur);overflow:hidden}'
  + '.rf-top{display:flex;align-items:center;gap:26px;height:104px;padding:0 36px;border-bottom:2px solid var(--ln);color:var(--mut)}.rf-find{display:flex;align-items:center;gap:18px;width:400px;height:68px;padding:0 22px;border:2px solid var(--ln2);border-radius:16px}'
  + '.rf-push{flex:1}.rf-body{padding:34px 36px 0}'
  + '.rf-i{display:block;flex:none}.rf-sk{display:block;flex:none;border-radius:9px;background:var(--sk)}.rf .rf-pill{border-radius:99px}.rf-clinic{width:60px;height:60px;border-radius:14px;margin-bottom:14px}'
  + '.rf-dot{display:block;flex:none;width:16px;height:16px;border-radius:50%}.rf-face{display:grid;place-items:center;flex:none;border-radius:50%;border:2px solid var(--ln2);background:var(--bg);color:var(--fg);font-weight:600}'
  + '.rf .rf-h{font-size:64px;line-height:72px;font-weight:600;letter-spacing:-.021em}.rf-row{display:flex;align-items:center}.rf-mut{color:var(--mut)}'
  + '.rf-seg{display:flex;padding:6px;border:2px solid var(--ln);border-radius:99px;color:var(--mut);font-weight:500}.rf-seg span{padding:10px 26px;border-radius:99px}.rf-seg .rf-now{background:#333;color:var(--fg)}'
  + '.rf-panel{border:2px solid var(--ln);border-radius:28px;background:var(--frm);padding:0 6px}.rf-phead{display:flex;align-items:center;height:82px;padding:0 32px;font-size:36px;font-weight:600}.rf-phead .rf-mut{font-size:28px;font-weight:400;margin-left:auto}'
  + '.rf-in{position:relative;border:2px solid var(--ln);border-radius:24px;background:var(--card)}'
  + '.rf-tabs{display:flex;gap:16px;padding:0 20px;height:80px;border-bottom:2px solid var(--ln);color:var(--mut);font-weight:500}.rf-tabs span{display:flex;align-items:center;padding:0 22px}.rf-tabs .rf-now{color:var(--fg);box-shadow:inset 0 -4px 0 var(--fg)}'
  + '.rf-chip{display:inline-flex;align-items:center;gap:12px;height:46px;padding:0 16px;border:2px solid var(--ln);border-radius:12px;font-size:26px;white-space:nowrap}'
  + '.rf-btn{display:grid;place-items:center;height:72px;padding:0 32px;border-radius:20px;background:var(--pri);color:var(--prf);font-weight:500;white-space:nowrap}.rf-round{border-radius:99px}'
  + '.rf-menu{position:absolute;z-index:3;padding:10px;border:2px solid var(--ln2);border-radius:22px;background:#2b2b2b;box-shadow:0 24px 50px rgba(0,0,0,.5);transform-origin:top}.rf-menu p{display:flex;align-items:center;gap:18px;height:68px;padding:0 20px;border-radius:14px;white-space:nowrap}'
  + '.rf-stack{display:grid;align-items:center}.rf-stack>*{grid-area:1/1}.rf-cur{position:absolute;left:-10px;top:-6px;z-index:9;width:58px;height:58px;transform-origin:22% 12%;overflow:visible}';
W.menu = (el, t, open, shut) => { const p = W.out(W.part(t, open, open + .2)) * (1 - W.part(t, shut, shut + .15)); el.style.opacity = p; el.style.transform = 'scale(' + (.95 + .05 * p) + ')'; };
// The three set-up steps: one big card fills the page, so it still reads at a third of a page's width.
W.setup = '.su{padding:0 10px 10px;font-size:45px}.su-h{display:flex;align-items:center;justify-content:space-between;height:118px;padding:0 30px;font-size:46px;font-weight:600}.su-h .rf-mut{font-size:38px;font-weight:400}.su-r{display:flex;align-items:center;justify-content:space-between;height:195px;padding:0 30px;line-height:1.3}.su-r+.su-r{border-top:2px solid var(--ln)}.su small{font-size:38px}';
