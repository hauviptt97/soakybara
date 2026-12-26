// Soakybara: the pictures. Everything was modelled in 3D and baked by ../hinh3d into img/*.webp; ATLAS (atlas.js) says where each picture sits.
// A picture is copied once at the size of the screen and kept; a sheet that has not arrived yet gives an empty picture and is fetched.
const ART = (() => {
'use strict';
const INK = '#47303a', PI = Math.PI, TAU = PI * 2;

// ---------- a few plain shapes for the scenery ----------
const P = f => { const p = new Path2D(); f(p); return p; };
const circle = (x, y, r) => P(p => p.arc(x, y, r, 0, TAU)), oval = (x, y, a, b, t = 0) => P(p => p.ellipse(x, y, a, b, t, 0, TAU)), box = (x, y, w, h, r = 4) => P(p => p.roundRect(x, y, w, h, r));
const flat = (g, p, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fill(p); g.globalAlpha = 1; };
const line = (g, pts, c, w) => { g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.lineWidth = w; g.strokeStyle = c; g.lineJoin = g.lineCap = 'round'; g.stroke(); };
const mix = (a, b, k) => { const p = v => [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const fade = (g, x0, y0, x1, y1, ...cs) => { const q = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const glow = (g, x, y, r, c, a = 'cc', sy = 1) => { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, c + a); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
const ink = (g, p, fill, o = {}) => { g.fillStyle = fill; g.fill(p); if (o.w !== 0) { g.lineWidth = o.w ?? 2.6; g.strokeStyle = o.line || INK; g.lineJoin = 'round'; g.stroke(p); } };

// ---------- who and where ----------
const LOOK = [ // name, coat, what it wears, how much higher the fruit has to sit
  ['Mochi', 'brown'], ['Biscuit', 'cream', 'towel', 6], ['Pip', 'gold', 'glasses'], ['Hana', 'brown', 'flower'], ['Clove', 'dark', 'scarf'], ['Bruno', 'dark', 'mous'], ['Skipper', 'brown', 'goggles'], ['Regina', 'gold', 'crown', 11], ['Alfie', 'cream', 'tie'], ['Bebop', 'grey', 'phones', 5], ['Grandpa Oat', 'grey', 'old'], ['Peony', 'pink', 'star'],
  ['Cutlass', 'red', 'patch'], ['Paprika', 'red', 'band'], ['Sonny', 'brown', 'shades'], ['Flurry', 'blue', 'muffs', 5], ['Jester', 'freck', 'ruff'], ['Bubba', 'pink', 'dummy'], ['Baron', 'dark', 'monocle'], ['Sprout', 'mint', 'sprout', 13], ['Dozer', 'blue', 'cap', 10], ['Bamboo', 'panda'], ['Tiger Tom', 'tiger'], ['Angelo', 'white', 'halo', 3],
  ['King Yuzu', 'white', 'royal', 13], // sold in the shop of the app only: no level ever deals him out
];
const AREA = { // ground, water, wood; sky from top to bottom, the light in it, far and near hills
  grove: { ground: '#8ccb6a', spot: '#6fb650', water: '#7fe0dc', deep: '#45b7c6', wood: '#c98f55', wood2: '#8a5530', air: 'leaf', sky: ['#7fcbff', '#cdf0ff', '#fff3d2'], sun: '#fffbe0', far: '#c4eab0', near: '#a2da88' },
  cherry: { ground: '#f3b3c8', spot: '#e694b2', water: '#93dcf2', deep: '#55b2dc', wood: '#c06a50', wood2: '#813c2e', air: 'petal', sky: ['#a4d2ff', '#ffe0f0', '#fff3de'], sun: '#fff8ea', far: '#fad3e2', near: '#f5bdd1' },
  beach: { ground: '#f6d898', spot: '#e6bf74', water: '#6fe6de', deep: '#2fb4c8', wood: '#d6a269', wood2: '#96683c', air: 'bubble', sky: ['#55c0ff', '#bdeeff', '#fff6d8'], sun: '#fffde0', far: '#58cfe0', near: '#3dbcd4', sea: 1 },
  maple: { ground: '#eaa65c', spot: '#d48a3e', water: '#86d8d2', deep: '#46aab2', wood: '#a8623f', wood2: '#6b3622', air: 'maple', sky: ['#ffac70', '#ffd9a4', '#fff1d2'], sun: '#fff6cc', far: '#f3bb7e', near: '#ecab68' },
  snow: { ground: '#e8f2fb', spot: '#c6d9ec', water: '#92e2f6', deep: '#50b6e0', wood: '#b17d53', wood2: '#724a2e', air: 'snow', sky: ['#93c2ee', '#d2e8fa', '#f6fbff'], sun: '#ffffff', far: '#dbe9f6', near: '#e6f0fa' },
  town: { ground: '#63578f', spot: '#4b4175', water: '#76cde4', deep: '#3f94c0', wood: '#cc5550', wood2: '#7e2c38', air: 'spark', sky: ['#2a2256', '#5a3f88', '#c96f92'], sun: '#ffeec4', far: '#54468a', near: '#5b4e8c', night: 1 },
  jungle: { ground: '#54b26e', spot: '#3a965a', water: '#74e6c6', deep: '#34b49c', wood: '#997044', wood2: '#5c4125', air: 'fly', sky: ['#66ccb0', '#b6efc6', '#f4f8cc'], sun: '#fcffd8', far: '#8fd69c', near: '#6cc480' },
  cloud: { ground: '#d5dafc', spot: '#b9c1f4', water: '#aed6ff', deep: '#72acf4', wood: '#ecc068', wood2: '#a87e30', air: 'twinkle', sky: ['#a5b4ff', '#dccfff', '#ffe8f3'], sun: '#fffbe8', far: '#ece6ff', near: '#dfe0fd' },
};
const AREAS = Object.keys(AREA), HAS = { fruit: ['tangerine', 'melon', 'grape', 'lemon', 'berry', 'blue', 'peach', 'coco', 'egg'], extra: ['wrap', 'ice', 'key', 'padlock', 'duck'], icon: Object.keys(ATLAS.chung).filter(k => k.startsWith('i-')).map(k => k.slice(2)) };

// ---------- the sheets ----------
const sheets = {}, asked = {}, hooks = [], where = (n, k) => n === 'acc' ? ['acc-' + k, ATLAS.acc[k]] : n.startsWith('c-') ? [n + '-' + k, ATLAS.c[k]] : [n, ATLAS[n][k]]; // guests and what they wear: one small file for each picture, so a tablet unpacks only what is on the screen
function load(n) { return asked[n] ||= new Promise(done => { let k = 0; const go = () => { const i = new Image(); i.onload = () => { const end = () => { sheets[n] = i; for (const f of hooks) f(n); done(); }; /^(c|acc)-/.test(n) && i.decode ? i.decode().then(end, end) : end(); }; i.onerror = () => setTimeout(go, Math.min(4000, 300 * ++k)); i.src = `img/${n}.webp`; }; go(); }); }
function spr(g, n, k, x = 0, y = 0, z = 1, flip = 1) { // one picture with its own origin at x, y; false while the sheet is still on its way
  const [file, [a, b, w, h, u, v, s]] = where(n, k), i = sheets[file]; if (!i) { load(file); return false; } const q = z / s; if (flip < 0) { g.save(); g.translate(x, y); g.scale(-1, 1); g.drawImage(i, a, b, w, h, u * q, v * q, w * q, h * q); g.restore(); } else g.drawImage(i, a, b, w, h, x + u * q, y + v * q, w * q, h * q); return true;
}

// ---------- the store of ready pictures ----------
const store = new Map(), DIP = 21; let S = 2, guests = 0; // DIP: the water line of a guest lies this far below the middle of its picture
const pic = {
  icon: k => [g => spr(g, 'chung', 'i-' + k), 37, 37], fruit: k => [g => spr(g, 'chung', k), 40, 40], extra: k => [g => { if (k === 'ice') g.globalAlpha = .68; return spr(g, 'chung', k); }, 56, 48], decor: (a, i) => [g => spr(g, 'v-' + a, 'd' + i), 124, 122],
  capy: (l, m) => [g => { const [, coat, wears] = LOOK[l]; if (!has(l, m)) return false; spr(g, 'c-' + coat, m, 0, DIP); if (wears) spr(g, 'acc', wears, 0, DIP); return true; }, 120, 124],
  wet: (l, m) => [g => { if (!pic.capy(l, m)[0](g)) return false; g.globalCompositeOperation = 'destination-in'; g.drawImage(water(), -60, -62, 120, 124); return true; }, 120, 124], // the same guest sitting in the water: a faint shape below the line
};
const files = (l, m) => [`c-${LOOK[l][1]}-${m}`, ...(LOOK[l][2] ? ['acc-' + LOOK[l][2]] : [])], has = (l, m) => files(l, m).map(f => sheets[f] || (load(f), 0)).every(Boolean); let mask = null; const FINE = 2.4; // guests are drawn a little smaller than life, so their pictures need no more than this
const water = () => { const s = Math.min(S, FINE); if (mask && mask.s === s) return mask; const [c, g] = paper(120, 124, s), q = g.createLinearGradient(0, DIP, 0, DIP + 23); q.addColorStop(0, '#00000058'); q.addColorStop(1, '#00000000'); g.fillStyle = q; g.fillRect(-60, DIP - 1, 120, 90); g.fillStyle = '#000'; g.beginPath(); g.moveTo(-60, -62); g.lineTo(-60, DIP); g.lineTo(-45, DIP); g.quadraticCurveTo(0, DIP + 13, 45, DIP); g.lineTo(60, DIP); g.lineTo(60, -62); g.fill(); return mask = c; };
const paper = (w, h, s, fine = 1) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); c.w = w; c.h = h; c.s = s; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = fine ? 'high' : 'low'; g.setTransform(s, 0, 0, s, w / 2 * s, h / 2 * s); return [c, g]; }, none = {};
const FIX = typeof OffscreenCanvas === 'function' && !!OffscreenCanvas.prototype.transferToImageBitmap, still = c => { if (!FIX) return c; const o = new OffscreenCanvas(c.width, c.height); o.getContext('2d').drawImage(c, 0, 0); return Object.assign(o.transferToImageBitmap(), { w: c.w, h: c.h, s: c.s }); }; // a still picture stays on the graphics card, a canvas is copied there again and again
function get(k, ...a) {
  const key = k + a.join('_'), old = store.get(key); if (old) { if (k === 'capy' || k === 'wet') { store.delete(key); store.set(key, old); } return old; } const [draw, w, h] = pic[k](...a), [o, g] = paper(w, h, k === 'capy' || k === 'wet' ? Math.min(S, FINE) : S, h !== 124 || S < 1.7); if (!draw(g)) return none[k + S] ||= paper(w, h, S)[0]; const c = still(o); store.set(key, c);
  if ((k === 'capy' || k === 'wet') && ++guests > 48) for (const q of store.keys()) if (/^(capy|wet)/.test(q)) { store.delete(q); guests--; break; } return c;
}
function fresh() { guests = 0; for (const k of [...store.keys()]) if (!k.startsWith('url')) store.delete(k); } // the phone may throw the pictures away while the game sleeps
function scale(s) { s = Math.min(4, Math.max(1, s)); if (Math.abs(s - S) > .002) { S = s; fresh(); } }
function url(k, ...a) { const id = 'url' + k + a.join('_'); let u = store.get(id); if (u) return u; const z = k === 'capy' ? a[2] || 2.7 : 3, [draw, w, h] = pic[k](...a), [c, g] = paper(w, h, z); if (!draw(g)) return 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; store.set(id, u = c.toDataURL()); return u; }
return { INK, AREA, AREAS, LOOK, DIP, MOODS: Object.keys(ATLAS.c), FRUITS: HAS.fruit, EXTRAS: HAS.extra, ICONS: HAS.icon, get S() { return S; }, load, has, files, ripe: (k, ...a) => store.has(k + a.join('_')), onload: f => hooks.push(f), still, scale, fresh, get, url, spr, raw: (k, ...a) => pic[k](...a)[0], draw: { P, circle, oval, box, flat, line, ink, mix, fade, glow } };
})();
