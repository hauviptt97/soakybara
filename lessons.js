// Soakybara, what the guided tour teaches: the first level, who waits behind the fence, the helpers, decorating the spring. How a step works stands in tour.js.
'use strict';
TOUR = (() => {
  const css = (x0, y0, x1, y1) => { const [a, b] = onScreen(x0, y0), [c, d] = onScreen(x1, y1); return [a, b, c - a, d - b]; }, clear = () => $('#card').hidden && !tab, inside = n => scene === 'level' && clear() && !st.over && now.n >= n, done = () => save.count.build || 0;
  const tube = i => { const w = Math.min(50, L.gx - 7) / 2 + 2, x = tubeX(i); return css(x - w, L.ty - 26, x + w, L.ty + L.gy * 3 + 4); }, best = () => SIM.choose(st, () => .5, 1), empty = () => ORDER.find(i => !((save.built[ART.AREAS[shown]] || 0) >> i & 1));
  const room = () => { if (innerWidth < innerHeight) return [0, innerHeight * .86, innerWidth, innerHeight * .14]; const [x, y, w, h] = css(-6, -8, 386, 92), u = Math.max(w, Math.min(300, innerWidth * .4)); return [Math.max(0, x + w - u), y, u, h]; }; // for the first words: over the fence, or below the tubes where the helpers still sleep
  let aim = null, built = 0; const tap = (k, m) => ({ k, soft: true, room, set: () => { aim = best(); }, at: () => tube(aim), hand: () => onScreen(tubeX(aim), L.ty + 8), can: () => now.n === 1 && taps < 2, done: () => taps > m });
  return Tour({ T, mem: save.tour, keep: persist, tongues: { all: () => Object.keys(LANG).map(k => [k, LANG[k].name]), now: () => save.lang, pick: k => { speak(k); persist(); } }, busy: () => mode !== 'play' || dead || !$('#load').hidden, tap: () => { wake(); sfx.tap(); }, left: leftTour, hand: () => icon('hand'), lessons: {
    level: { here: () => inside(1), gone: () => save.lvl > 1, steps: [
      { ...tap('tap', 0), wait: .3 },
      { ...tap('u_same', 1), wait: .6 },
      { k: 'u_win', soft: true, leave: true, room, here: () => inside(1) && (save.count.guest || 0) > 0, wait: .4 },
      { k: 'drift', soft: true, leave: true, room, here: () => inside(1) && st.basket.length > 0, with: () => ({ n: st.cap }), wait: .8 }] },
    line: { here: () => inside(3), gone: () => save.lvl > 3, steps: [{ k: 'line', at: () => css(4, -4, 376, 84), wait: 1.5, on: 'u_play' }] },
    helps: { here: () => inside(5) && !!save.got.net, gone: () => save.lvl > 6, steps: [{ k: 'u_helps', at: '#helps', wait: .6, on: 'u_play' }] },
    home: { here: () => scene === 'home' && clear() && shown === areaNow() && (done() > 0 || save.coins >= price()), gone: () => done() > 1, steps: [
      { k: 'spot', wait: .5, set: () => { built = done(); }, skip: () => empty() === undefined, at: () => { const [x, y] = SPOT[empty() ?? 0]; return css(x - 48, y - 50, x + 48, y + 58); }, can: () => !done() && save.coins >= price(), done: () => done() > built },
      { k: 'u_six', at: '#sign', wait: 1.6 },
      { k: 'u_more', at: '#play', done: () => scene === 'level' }] },
  } });
})();
