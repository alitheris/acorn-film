/* words.js - checks a story file without a browser and without drawing:   node words.js stories/x.js
   It lists every wrong word, then all beats with their times and the spoken lines. For computers that have Node but no Chrome. */
const fs = require('fs'), vm = require('vm'), path = require('path'), file = process.argv[2];
if (!file) { console.log('Use: node words.js stories/x.js'); process.exit(1); }
const C = new Proxy(function () { }, {get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'width' || k === 'height' ? 16 : k === 'data' ? new Uint8ClampedArray(4096) : C, apply: () => C, construct: () => C, set: () => true});   // stands in for the page
const box = {console, performance, Math, setTimeout, URLSearchParams, window: {}, location: {search: ''}, document: {createElement: () => C, getElementById: () => C}, OffscreenCanvas: function (w, h) { this.width = w; this.height = h; this.getContext = () => C; }};
box.globalThis = box; vm.createContext(box);
{ const story = fs.readFileSync(file, 'utf8'); try { new vm.Script(story, {filename: 'story'}); } catch (e) { const n = +(/story:(\d+)/.exec(e.stack) || [0, 1])[1]; console.log(`The story file has a typing mistake: ${e.message}, near line ${n}: ${(story.split('\n')[n - 1] || '').trim().slice(0, 90)}  (look there and one line above for a missing comma, bracket or quote)`); process.exit(1); } }
let src = ''; for (const f of ['core', 'paint', 'engine', 'face', 'people', 'animals', 'props', 'kit', 'places', 'places2', 'moves', 'director', 'sound']) src += fs.readFileSync(path.join(__dirname, f + '.js'), 'utf8').replace(/^'use strict';/, '') + '\n;';
src += fs.readFileSync(file, 'utf8') + `
;Engine.upload = m => m; Engine.rows = () => 0; Engine.instances = () => ({}); Engine.setRigid = Engine.setBend = () => {};
{ const M = new Movie(STORY), P = M.problems(); console.log(P.length + ' problems'); P.forEach((s, i) => console.log((i + 1) + '. ' + s)); if (M.notes.length) console.log('Notes:\\n- ' + M.notes.join('\\n- '));
  if (!P.length) { let n = 0; for (const b of M.beats) { const c = b.def.cam, on = c && [].concat(c.on || (c.eyes ? 'eyes of ' + c.eyes : '')).join('+'); console.log(b.t0.toFixed(2).padStart(7) + 's +' + b.d.toFixed(2) + '  ' + (c ? (b.def.how || 'cut') + ' ' + (c.size || '') + ' ' + on : b.def.black ? 'black' : 'goes on').padEnd(26) + '  ' + (b.def.say ? (b.def.who || 'narrator') + ': ' + b.def.say : '')); } console.log('Length ' + M.length.toFixed(2) + ' s, ' + M.beats.length + ' beats, ' + M.shots.length + ' shots, mean shot ' + (M.length / M.shots.length).toFixed(2) + ' s (without voice files)'); } }`;
try { vm.runInContext(src, box, {timeout: 30000}); } catch (e) { console.log('The story file cannot be read: ' + e.message); process.exit(1); }
