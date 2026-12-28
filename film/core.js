'use strict';
/* core.js - maths, colours, random numbers, easing and mesh building.
   Units are metres. x = right, y = up, an actor with yaw 0 looks along +z (towards the default camera). */
const {sin, cos, abs, min, max, sqrt, floor, hypot, atan2, PI, exp, pow, sign, round, ceil, tan, acos, asin} = Math;
const TAU = PI * 2, DEG = PI / 180;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => sqrt(dot(a, a));
const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
/* b, but never further from a than l: tails, hair and scarf ends stay their own length */
const rope = (a, b, l) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], d = Math.hypot(x, y, z); return d > l ? [a[0] + x * l / d, a[1] + y * l / d, a[2] + z * l / d] : b; };
const mad = (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];

/* ---------- random: same input = same number, on every computer ---------- */
function hash(...k) { let h = 2166136261; for (const v of k) { const s = typeof v === 'string' ? v : String(round(v * 4096)); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= 91; h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function rng(...k) { let a = floor(hash(...k) * 4294967296) | 0; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.r = (a, b) => mix(a, b, f()); f.pick = L => L[floor(f() * L.length)]; f.n = () => (f() + f() + f() - 1.5) * .8165 * 2; return f; }
/* smooth wandering number in -1..1, used for breathing, hand-held camera, wind */
function wander(t, ...k) { const i = floor(t), f = t - i, u = f * f * f * (f * (f * 6 - 15) + 10); return mix(hash(i, ...k), hash(i + 1, ...k), u) * 2 - 1; }

/* ---------- colours: '#rrggbb' or [r,g,b] 0..1 in screen values ---------- */
/* colours are codes (#f4574d) or one of these plain names */
const NAMED = {red: '#ee4b45', orange: '#ff8a3d', yellow: '#ffd23f', gold: '#f2b632', lime: '#a5d84a', green: '#3fb868', mint: '#8fe3c4', teal: '#2bb5a3', cyan: '#4fd0e6', sky: '#7cc8ff', blue: '#3f86e8', navy: '#2b4487', indigo: '#4a4fc4', purple: '#7d5bd6', violet: '#9a6cf0', lilac: '#c7a8f5', magenta: '#d84fb0', pink: '#ff8fb8', rose: '#f0708c', salmon: '#ff9a86', maroon: '#8e2f45', brown: '#8a5a3c', tan: '#d2a679', beige: '#ecd7b4', cream: '#fff3dc', white: '#ffffff', silver: '#c9cfdd', grey: '#98a0b6', gray: '#98a0b6', black: '#2b2140', blonde: '#f3c96b', blond: '#f3c96b', ginger: '#d9662e', auburn: '#8c3f2b', olive: '#8c9440', turquoise: '#3cc9c0', peach: '#ffc09a', hazel: '#8a6a3a', khaki: '#c8b27a', coral: '#ff7a59', plum: '#5a2f6e', aqua: '#5fd8dc', lavender: '#c9b6f7', amber: '#ffb02e', mustard: '#dba52a', apricot: '#ffb37a', crimson: '#d63146', scarlet: '#f0412f', burgundy: '#7d2842', emerald: '#22a873', forest: '#2f7a4a', ivory: '#fff6e0', sand: '#ecd09a', caramel: '#c98a4b', chocolate: '#5e3a2a', coffee: '#6f4a38', copper: '#c96f3f', charcoal: '#3b3550', denim: '#4f7fc4', fuchsia: '#e23fa8', strawberry: '#f2596b', lemon: '#ffe45c', honey: '#f0b040', slate: '#6b7690', bronze: '#a9743a', golden: '#e9a53c', fawn: '#d8a868', rust: '#b8532e'};
const isColor = c => typeof c === 'string' && (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c) || c.toLowerCase() in NAMED);
const hex = c => { if (Array.isArray(c)) return c; if (c[0] !== '#') c = NAMED[c.toLowerCase()] || c; else if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255); };
/* plain colour names inside options become codes, so that every painter understands them. Words that are not colours of something (season: 'gold') stay */
const KEEPWORD = /^(season|time|light|text|title|board|kind|style|pattern|prop|animal|skin|name|voice|age|over)$/;
const codes = o => typeof o === 'string' ? (o.toLowerCase() in NAMED ? NAMED[o.toLowerCase()] : o) : Array.isArray(o) ? o.map(codes) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, KEEPWORD.test(k) ? v : codes(v)])) : o;
const css = (c, a = 1) => { c = hex(c); return `rgba(${c.map(v => round(clamp(v) * 255)).join(',')},${a})`; };
const lin = c => hex(c).map(v => pow(v, 2.2));
const tint = (c, d, t = .5) => lerp3(hex(c), hex(d), t);
const lighter = (c, t = .25) => tint(c, [1, 1, 1], t), darker = (c, t = .25) => tint(c, '#1d1040', t);
function hsv(c) { const [r, g, b] = hex(c), M = max(r, g, b), d = M - min(r, g, b); let h = d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0; return [h / 6, M ? d / M : 0, M]; }
function rgb(h, s, v) { const f = n => { const k = (n + h * 6) % 6; return v - v * s * max(0, min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)]; }
const shift = (c, dh = 0, ds = 0, dv = 0) => { const [h, s, v] = hsv(c); return rgb((h + dh + 1) % 1, clamp(s + ds), clamp(v + dv)); };

/* ---------- easing. Every movement in the film uses one of these ---------- */
const EASE = {
  lin: u => u,
  soft: u => u * u * u * (u * (u * 6 - 15) + 10),
  out: u => 1 - pow(1 - u, 3),
  in: u => u * u * u,
  whip: u => { const s = 1 - pow(1 - u, 4) * (1 + 0 * u); return s + sin(u * PI) * .035 * (u > .45 ? 1 : u / .45); },   // fast leave, tiny run past, soft stop
  act: u => u < .16 ? -.07 * sin(u / .16 * PI) : (v => 1 - exp(-6.2 * v) * cos(7.4 * v))((u - .16) / .84),             // lean back, go, run past, settle
  snap: u => 1 - exp(-9 * u) * cos(10 * u),
  bounce: u => u < .5 ? 8 * u * u * u * u * 0 + 4 * u * u : 1 - pow(2 - 2 * u, 2) * .5 * (1 - .18 * sin((u - .5) * TAU * 2)),
  hold: u => u >= 1 ? 1 : 0
};
const ease = (n, u) => u <= 0 ? 0 : u >= 1 ? 1 : (EASE[n] || EASE.soft)(u);
/* number that changes over time: track([[0,1],[2,5,'whip']])(t) */
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const a = K[i - 1], b = K[i]; if (t <= a[0]) break; const u = ease(b[2] || 'soft', (t - a[0]) / max(1e-6, b[0] - a[0])); v = Array.isArray(b[1]) ? b[1].map((x, j) => mix(a[1][j], x, u)) : mix(a[1], b[1], u); } return v; };

/* ---------- frames and matrices (frames are [right, up, forward] unit vectors) ---------- */
const turn = (yaw = 0, pitch = 0, roll = 0) => { const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll); const X = [cy, 0, -sy], Y = [sy * sp, cp, cy * sp], Z = [sy * cp, -sp, cy * cp]; return [add(mul(X, cr), mul(Y, sr)), add(mul(X, -sr), mul(Y, cr)), Z]; };   // pitch > 0 looks down
const into = (F, p) => [F[0][0] * p[0] + F[1][0] * p[1] + F[2][0] * p[2], F[0][1] * p[0] + F[1][1] * p[1] + F[2][1] * p[2], F[0][2] * p[0] + F[1][2] * p[1] + F[2][2] * p[2]];
const at = (o, F, p) => add(o, into(F, p));
const chain = (A, B) => B.map(v => into(A, v));            // A after B
const out = (F, v) => [dot(F[0], v), dot(F[1], v), dot(F[2], v)];
const facing = (f, up = [0, 1, 0]) => { const Z = unit(f); let X = cross(up, Z); X = len(X) < 1e-4 ? [1, 0, 0] : unit(X); return [X, cross(Z, X), Z]; };
const mulM = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const viewM = (p, F) => { const X = mul(F[0], -1), Y = F[1], Z = mul(F[2], -1); return new Float32Array([X[0], Y[0], Z[0], 0, X[1], Y[1], Z[1], 0, X[2], Y[2], Z[2], 0, -dot(X, p), -dot(Y, p), -dot(Z, p), 1]); };
const perspM = (fov, asp, n, f, jx = 0, jy = 0) => { const s = 1 / tan(fov / 2); return new Float32Array([s / asp, 0, 0, 0, 0, s, 0, 0, jx, jy, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
const orthoM = (hw, hh, n, f) => new Float32Array([1 / hw, 0, 0, 0, 0, 1 / hh, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (f + n) / (n - f), 1]);
const bez = (P, t) => { const q = 1 - t, a = q * q * q, b = 3 * q * q * t, c = 3 * q * t * t, d = t * t * t; return [0, 1, 2].map(i => a * P[0][i] + b * P[1][i] + c * P[2][i] + d * P[3][i]); };
/* smooth curve through points */
const curve = (P, t) => { const n = P.length - 1, x = clamp(t) * n, i = min(floor(x), n - 1), f = x - i, a = P[max(i - 1, 0)], b = P[i], c = P[i + 1], d = P[min(i + 2, n)]; return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f)); };
/* profile through stops: along([0,1],[.5,2],[1,0])(t) */
const along = (...S) => t => { let i = 0; while (i < S.length - 2 && t > S[i + 1][0]) i++; const a = S[i], b = S[i + 1] || a, u = clamp((t - a[0]) / max(1e-6, b[0] - a[0])); return mix(a[1], b[1], u * u * (3 - 2 * u)); };

/* ---------- noise ---------- */
const noise2 = (x, y, k = 0) => { const i = floor(x), j = floor(y), u = x - i, v = y - j, s = q => q * q * (3 - 2 * q), h = (a, b) => { let n = Math.imul(a + 7919 * k | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }; return mix(mix(h(i, j), h(i + 1, j), s(u)), mix(h(i, j + 1), h(i + 1, j + 1), s(u)), s(v)) * 2 - 1; };
const fbm = (x, y, k = 0, o = 4) => { let a = .5, s = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y, k + i); x *= 2.03; y *= 2.03; a *= .5; } return s; };

/* ---------- MESH. Kinds decide how the surface is lit ---------- */
const KIND = {matte: 0, skin: 1, hair: 2, gloss: 3, ink: 4, glow: 5, metal: 6, leaf: 7, face: 8, water: 9, screen: 10, grass: 11, puff: 12};
const NOTEX = 255;
/* a target behind the back: the head gives up smoothly instead of jumping from one shoulder to the other */
const inFront = y => y * (1 - smooth(1.75, 2.75, Math.abs(y)));
class Mesh {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.t = []; this.i = []; this.brush = {part: 0, color: [1, 1, 1], kind: 0, tex: NOTEX, line: 1, sway: 0, frame: null, pos: null}; this.stack = []; }
  /* set the "brush": colour, material kind, texture layer, part number, outline strength */
  set(o) { Object.assign(this.brush, o); if (o.color) this.brush.color = hex(o.color); if (typeof o.kind === 'string') this.brush.kind = KIND[o.kind]; return this; }
  /* everything built inside fn is moved by pos + yaw (or a full frame) */
  move(pos, yaw, fn, s = 1) { const F = Array.isArray(yaw) ? yaw : turn(yaw || 0), a = this.p.length / 3; fn(this); for (let k = a; k < this.p.length / 3; k++) { const q = at(pos, F, [this.p[3 * k] * s, this.p[3 * k + 1] * s, this.p[3 * k + 2] * s]), m = into(F, [this.n[4 * k], this.n[4 * k + 1], this.n[4 * k + 2]]); this.p[3 * k] = q[0]; this.p[3 * k + 1] = q[1]; this.p[3 * k + 2] = q[2]; this.n[4 * k] = m[0]; this.n[4 * k + 1] = m[1]; this.n[4 * k + 2] = m[2]; } return this; }
  vert(p, n, u = 0, v = 0, c, line, sway) { const b = this.brush, k = this.p.length / 3; this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2], (line ?? b.line) * .5); this.u.push(u, v); c = c || b.color; this.c.push(c[0], c[1], c[2], sway ?? b.sway); this.t.push(b.part, b.kind, b.tex, 0); return k; }
  tri(a, b, c) { this.i.push(a, b, c); }
  /* sheet of points f(u,v) -> [x,y,z]; the outside is where dP/du x dP/dv points */
  grid(nu, nv, f, o = {}) {
    const s = this.p.length / 3, N = [], P = [], us = o.us || 1, vs = o.vs || 1;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(f(i / nu, j / nv)); N.push([0, 0, 0]); }
    const w = nu + 1, T = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i; T.push([a, a + 1, a + w], [a + 1, a + w + 1, a + w]); }
    for (const t of T) { const n = cross(sub(P[t[1]], P[t[0]]), sub(P[t[2]], P[t[0]])); for (const k of t) { N[k][0] += n[0]; N[k][1] += n[1]; N[k][2] += n[2]; } }
    if (o.close) for (let j = 0; j <= nv; j++) { const a = j * w, b = a + nu, n = add(N[a], N[b]); N[a] = n; N[b] = [...n]; }
    for (const j of [0, nv]) { const a = j * w; if (len(sub(P[a], P[a + (nu >> 1)])) < 1e-6) { let n = [0, 0, 0]; for (let i = 0; i <= nu; i++) n = add(n, N[a + i]); for (let i = 0; i <= nu; i++) N[a + i] = [...n]; } }
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const k = j * w + i; let n = unit(N[k]); if (o.flip) n = mul(n, -1); this.vert(P[k], n, i / nu * us, j / nv * vs, o.col && o.col(i / nu, j / nv), o.line && o.line(i / nu, j / nv)); }
    for (const t of T) o.flip ? this.tri(s + t[0], s + t[2], s + t[1]) : this.tri(s + t[0], s + t[1], s + t[2]);
    return this;
  }
  /* ball or egg. sq > 2 makes it squarer. shape(p) can push points */
  ball(c, r, o = {}) { r = Array.isArray(r) ? r : [r, r, r]; const n = o.n || 20, F = o.frame, q = o.sq || 2; return this.grid(n, max(6, n * .6 | 0), (u, v) => { const a = u * TAU, e = (v - .5) * PI, d = [sin(a) * cos(e), sin(e), cos(a) * cos(e)]; const k = q === 2 ? 1 : pow(pow(abs(d[0]), q) + pow(abs(d[1]), q) + pow(abs(d[2]), q), -1 / q); let p = [d[0] * k * r[0], d[1] * k * r[1], d[2] * k * r[2]]; if (o.shape) p = o.shape(p, d); return F ? at(c, F, p) : add(c, p); }, {close: 1, col: o.col, us: o.us, vs: o.vs}); }
  /* pipe along points, radius r(t). flat < 1 squeezes it */
  tube(P, r, o = {}) { const k = o.k || max(4, (P.length - 1) * 5), n = o.n || 8, R = typeof r === 'function' ? r : () => r, C = [], T = []; for (let j = 0; j <= k; j++) C.push(o.straight ? lerp3(P[0], P[1], j / k) : curve(P, j / k)); for (let j = 0; j <= k; j++) T.push(unit(sub(C[min(j + 1, k)], C[max(j - 1, 0)]))); let X = o.side ? unit(o.side) : abs(T[0][1]) > .9 ? [1, 0, 0] : [0, 1, 0]; const fr = T.map(t => { X = unit(mad(X, t, -dot(X, t))); return [X, cross(X, t)]; }); const f = o.flat || 1;
    return this.grid(n, k + (o.open ? 0 : 2), (u, v) => { let j = round(v * (k + (o.open ? 0 : 2))), cap = 0; if (!o.open) { if (j === 0) cap = 1; if (j === k + 2) cap = 1; j = clamp(j - 1, 0, k); } const a = u * TAU, rr = cap ? 0 : R(j / k), e = R(j / k) * (cap ? .5 : 0) * (v < .5 ? -1 : 1) * (o.cap ?? 1), p = C[j]; return [0, 1, 2].map(i => p[i] + fr[j][0][i] * sin(a) * rr + fr[j][1][i] * cos(a) * rr * f + T[j][i] * e); }, {close: 1, us: o.us, vs: o.vs, col: o.col}); }
  /* box with soft edges. size = [w,h,d], c = centre */
  box(c, s, o = {}) { const r = min(o.r ?? .012, s[0] / 2.01, s[1] / 2.01, s[2] / 2.01), h = s.map(v => v / 2), F = o.frame, us = o.uv || 1; const faces = [[0, 1, 2, 1], [0, 1, 2, -1], [2, 1, 0, 1], [2, 1, 0, -1], [0, 2, 1, 1], [0, 2, 1, -1]]; faces.forEach(([a, b, w, d], fi) => { if (o.skip && o.skip.includes(fi)) return; const L = [-1, -1 + 1e-9, 1 - 1e-9, 1], st = this.p.length / 3; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const p = [0, 0, 0], q = [0, 0, 0]; const cu = i === 0 ? -h[a] : i === 1 ? -h[a] + r : i === 2 ? h[a] - r : h[a], cv = j === 0 ? -h[b] : j === 1 ? -h[b] + r : j === 2 ? h[b] - r : h[b]; p[a] = cu; p[b] = cv; p[w] = d * h[w]; for (let k = 0; k < 3; k++) q[k] = clamp(p[k], -h[k] + r, h[k] - r); let n = sub(p, q); n = len(n) < 1e-9 ? [0, 0, 0].map((_, k) => k === w ? d : 0) : unit(n); let P = mad(q, n, r); const U = (P[a] + (o.at ? o.at[0] : 0)) / us, V = (P[b] + (o.at ? o.at[1] : 0)) / us; if (F) { P = into(F, P); n = into(F, n); } this.vert(add(c, P), n, U, V, o.col); }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const k = st + j * 4 + i, good = (dot(cross([+(a === 0), +(a === 1), +(a === 2)], [+(b === 0), +(b === 1), +(b === 2)]), [+(w === 0), +(w === 1), +(w === 2)]) * d) > 0; good ? (this.tri(k, k + 1, k + 4), this.tri(k + 1, k + 5, k + 4)) : (this.tri(k, k + 4, k + 1), this.tri(k + 1, k + 4, k + 5)); } }); return this; }
  /* flat rectangle: corner o, edges a and b, texture repeats every uv metres */
  quad(o, a, b, uv = 1, off = [0, 0]) { const n = unit(cross(a, b)), A = len(a) / uv, B = len(b) / uv, k = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => this.vert(mad(mad(o, a, s), b, t), n, off[0] + s * A, off[1] + t * B)); this.tri(k[0], k[1], k[2]); this.tri(k[0], k[2], k[3]); return this; }
  /* picture on a rectangle: texture fills it once */
  sticker(o, a, b, r = [0, 0, 1, 1]) { const n = unit(cross(a, b)), k = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => this.vert(mad(mad(o, a, s), b, t), n, mix(r[0], r[2], s), mix(r[1], r[3], t))); this.tri(k[0], k[1], k[2]); this.tri(k[0], k[2], k[3]); return this; }
  /* turned shape (vase, pot, lamp): profile [[radius, height], ...] from bottom to top */
  lathe(c, P, o = {}) { const n = o.n || 20, k = o.k || P.length * 3; return this.grid(n, k, (u, v) => { const q = o.sharp ? (x => { const i = min(floor(x), P.length - 2); return P[i].map((a, j) => mix(a, P[i + 1][j], x - i)); })(v * (P.length - 1)) : curve(P, v), a = u * TAU; return add(c, [sin(a) * max(q[0], 0), q[1], cos(a) * max(q[0], 0)]); }, {close: 1, us: o.us, vs: o.vs, col: o.col}); }
  /* bendable limb: part rows of type "bend" move it. rx, rz = half width and half depth at t. L = length in rest */
  limb(L, rx, rz, o = {}) { const n = o.n || 14, k = o.k || 12, a0 = o.t0 ?? 0, a1 = o.t1 ?? 1, s = this.p.length / 3; this.grid(n, k, (u, v) => { const e = o.even ? v : .5 - .5 * cos(v * PI), t = mix(a0, a1, e), a = u * TAU, q = o.sq || 2, S = sin(a), C = cos(a), m = q === 2 ? 1 : pow(pow(abs(S), q) + pow(abs(C), q), -1 / q); return [S * m * rx(t, a) + (o.ox ? o.ox(t) : 0), t * L, C * m * rz(t, a) + (o.oz ? o.oz(t) : 0)]; }, {close: 1, us: o.us, vs: o.vs, col: o.col, line: o.line}); for (let j = s; j < this.p.length / 3; j++) this.p[3 * j + 1] /= L; return this; }
  /* thin ink line on a surface */
  ink(P, w = .004, color = INK) { const b = {...this.brush}; this.set({color, kind: 'ink', line: 0, tex: NOTEX}); this.tube(P, t => w * (.35 + .65 * sin(clamp(t, .02, .98) * PI)), {n: 5, k: max(6, P.length * 4)}); this.brush = b; return this; }
  /* flat cut-out with thickness from 2D points (counter-clockwise, seen from +z) */
  plate(P, th, o = {}) { const F = o.frame || [[1, 0, 0], [0, 1, 0], [0, 0, 1]], c = o.pos || [0, 0, 0], m = P.reduce((a, q) => [a[0] + q[0] / P.length, a[1] + q[1] / P.length], [0, 0]), n = P.length, rim = o.rim ?? .8, S = o.scale || 1; const put = (q, z, nn) => this.vert(at(c, F, [q[0] * S, q[1] * S, z]), into(F, unit(nn)), q[0], q[1]); const ring = (z, k, nz) => P.map(q => { const d = unit([q[0] - m[0], q[1] - m[1], 0]); return put([m[0] + (q[0] - m[0]) * k, m[1] + (q[1] - m[1]) * k], z, [d[0] * (1 - abs(nz)) + 1e-4, d[1] * (1 - abs(nz)), nz]); }); const a = put(m, th / 2, [0, 0, 1]), A = ring(th / 2, rim, .75), B = ring(0, 1, 0), C = ring(-th / 2, rim, -.75), b = put(m, -th / 2, [0, 0, -1]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.tri(a, A[i], A[j]); this.tri(A[i], B[i], B[j]); this.tri(A[i], B[j], A[j]); this.tri(B[i], C[i], C[j]); this.tri(B[i], C[j], B[j]); this.tri(b, C[j], C[i]); } return this; }
}
const INK = '#2a1247';   // the outline colour: dark plum, never black
/* 'a; b; c' or ['a', 'b', 'c']: several orders in one line */
const several = v => [].concat(v ?? []).flatMap(q => typeof q === 'string' ? q.split(/\s*;\s*/).filter(Boolean) : [q]);
