// Soakybara, what the guided tour teaches: the first level, who waits behind the fence, the helpers, decorating the spring. How a step works stands in tour.js.
'use strict';
TOUR = (() => {
  const css = (x0, y0, x1, y1) => { const [a, b] = onScreen(x0, y0), [c, d] = onScreen(x1, y1); return [a, b, c - a, d - b]; }, clear = () => $('#card').hidden && !tab, inside = n => scene === 'level' && clear() && !st.over && now.n >= n, done = () => save.count.build || 0;
  const tube = i => { const w = Math.min(50, L.gx - 7) / 2 + 2, x = tubeX(i); return css(x - w, L.ty - 26, x + w, L.ty + L.gy * 3 + 4); }, best = () => SIM.choose(st, () => .5, 1), empty = () => ORDER.find(i => !((save.built[ART.AREAS[shown]] || 0) >> i & 1)), pool = () => { const r = css(20, -4, 360, 284), y = innerHeight > innerWidth ? Math.max(r[1], $('#cog').getBoundingClientRect().bottom + 9) : r[1]; return [r[0], y, r[2], r[3] + r[1] - y]; }; // on a tall screen the light stays below the buttons
  let aim = null, built = 0; const tap = (k, m) => ({ k, under: true, set: () => { aim = best(); }, at: () => tube(aim), hand: () => onScreen(tubeX(aim), L.ty + 8), can: () => now.n === 1 && taps < 2, done: () => taps > m });
  return Tour({ T, mem: save.tour, keep: persist, tongues: { all: () => Object.keys(LANG).map(k => [k, LANG[k].name]), now: () => save.lang, pick: k => { speak(k); persist(); } }, busy: () => mode !== 'play' || dead || !$('#load').hidden, tap: () => { wake(); sfx.tap(); }, hand: () => icon('hand'), lessons: {
    level: { here: () => inside(1), gone: () => save.lvl > 1, steps: [
      { k: 'u_who', at: pool, wait: 1.5 },
      tap('tap', 0),
      { ...tap('u_same', 1), wait: 1 },
      { k: 'drift', with: () => ({ n: st.cap }), at: () => css(190 - st.cap * 10.5 - 9, 286, 190 + st.cap * 10.5 + 9, 315), wait: 1 },
      { k: 'u_win', at: pool, on: 'u_play' }] },
    line: { here: () => inside(3), gone: () => save.lvl > 3, steps: [{ k: 'line', at: () => css(4, -4, 376, 84), wait: 1.5, on: 'u_play' }] },
    helps: { here: () => inside(5) && !!save.got.net, gone: () => save.lvl > 6, steps: [{ k: 'u_helps', at: '#helps', wait: .6, on: 'u_play' }] },
    home: { here: () => scene === 'home' && clear() && shown === areaNow() && (done() > 0 || save.coins >= price()), gone: () => done() > 1, steps: [
      { k: 'spot', wait: .5, set: () => { built = done(); }, skip: () => empty() === undefined, at: () => { const [x, y] = SPOT[empty() ?? 0]; return css(x - 48, y - 50, x + 48, y + 58); }, can: () => !done() && save.coins >= price(), done: () => done() > built },
      { k: 'u_six', at: '#sign', wait: 1.6 },
      { k: 'u_more', at: '#play', done: () => scene === 'level' }] },
  } });
})();
