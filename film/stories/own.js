/* Things of your own, all in the story file: two places, a thing, a pose and a movement. The engine stays untouched. */
PLACES.bakery = (o = {}) => {                                                      // a room
  const k = new Kit('bakery'), night = o.time === 'night';
  k.put(0, 0, 0, 'room', {w: 6.4, d: 4.8, h: 2.8, front: 1.6, lowH: 1.1, paper: Paint.wallpaper('#ffc9a8', '#ffb48c', 'dots', 8), low: Paint.tiles('#fff6e6', '#ff9f8a', 6), floor: Paint.planks('#d99a5c'),
    windows: [{wall: 'left', x: .2, y: 1.6, w: 1.4, h: 1.25, curtain: '#5fc2b0'}], doors: [{wall: 'right', x: .7}]});
  k.put(0, .1, 0, 'table', 2.6, .9, .86, '#e8b070');                                // x, z, turned by, piece, its measures
  k.put(-1.7, -2.0, 0, 'shelf', 1.5, 1.9, .34, '#c98a4e', {empty: 1, rows: 4}); k.put(1.55, -2.0, 0, 'stove', '#ff7a5c'); k.put(2.75, -1.9, 0, 'plant', .9);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) k.s({color: ['#e8a24e', '#d98a3a', '#f0b868'][(r + i) % 3], kind: 'matte'}).ball([-2.2 + i * .33, .52 + r * .48, -1.98], [.14, .075, .09], {n: 12});   // loaves
  k.hang(.3, 1.95, -2.36, 0, 'clock', .2, night ? 4 : 7, 20); k.put(-.1, .1, 0, 'lampHang', 1.95, '#5fc2b0', 1, 2.8);
  k.mark('table', 0, .85).mark('behind', 0, -.65).mark('left', -1.9, .7).mark('right', 1.9, .7).mark('middle', 0, 1.3).mark('oven', 1.55, -1.35).mark('shelf', -1.7, -1.4).mark('door', 2.7, .7).mark('tabletop', .35, .15, .875);
  return finish(k, o, night ? 'roomnight' : 'room', {room: 1, ground: 'wood', sound: 'room .5, clock .3', stage: {c: [0, 1.1, -.2], r: 4.4}, air: 'dust .4'});
};
PLACES.village = (o = {}) => {                                                     // outdoors: land first, then road, houses, trees, hills
  const k = new Kit('village'), R = k.R, dark = o.time === 'dusk' || o.time === 'night', bend = z => 2.6 * Math.sin(z * .11);
  k.land({x: 90, z: 90, height: (x, z) => -.05 * Math.min(0, z + 4) + .8 * Math.sin(x * .09) * Math.min(1, Math.abs(x) / 14), tex: Paint.lawn()});
  k.road(Array.from({length: 9}, (_, i) => [bend(14 - i * 6), 14 - i * 6]), 2.8, {tex: Paint.dirt()});
  for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, z = 3 - Math.floor(i / 2) * 3.7; k.put(bend(z) + s * R.r(3.4, 4.6), z, -s * 78 + R.r(-8, 8), 'house', {w: 3.4, d: 3, h: 2.1, rise: 1.5, wall: R.pick(['#ffe3b8', '#ffd0a6', '#d8ecff', '#ffe9ef']), roof: R.pick(['#e8694a', '#d9553f', '#c9704a', '#8f6fd0']), door: {x: -.8}, windows: [{x: .7, y: 1.3, w: .8, h: .8}]}); }
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = R.r(-44, 4); k.put(bend(z) + s * R.r(9, 24), z, 0, 'tree', {h: R.r(3, 5.4), kind: i % 3 ? 'round' : 'pine'}); }
  if (dark) k.s({color: '#ffdf8a', kind: 'glow'}).box([bend(-38) - .2, 4.0, -39.4], [1.5, 1.2, .1], {r: .05});                                                     // the one lit window
  k.put(bend(-38) - 1, -39.5, 0, 'house', {w: 4.6, d: 3.6, h: 2.8, wall: '#fff0cf', roof: '#e8694a'}); k.hills(52, 14, '#7fc98f', {seed: 5, base: -4, trees: 40}); k.hills(90, 40, '#8f9fe8', {seed: 8, base: -6, snow: .6});
  k.mark('middle', 0, 2).mark('left', -1.2, 2).mark('right', 1.2, 2).mark('farleft', -6, 0).mark('farright', 6, 0).mark('house', bend(-34), -34);
  return finish(k, o, o.time || 'morning', {ground: 'dirt', sound: dark ? 'crickets .4' : 'birds .5', stage: {c: [0, 1, 0], r: 10}});
};
PROPS.croissant = [{tall: .10, hands: 'right', grip: [0, -.03, .03], lie: 0}, (m, o, z) => {
  const c = o.color || '#e09a44'; for (let i = 0; i < 7; i++) { const a = mix(-1.15, 1.15, i / 6), r = (.052 - Math.abs(a) * .022) * z; m.set({color: i % 2 ? c : lighter(c, .10), kind: 'matte', line: .8}).ball([Math.sin(a) * .11 * z, .045 * z, (1 - Math.cos(a)) * .10 * z], [r * .9, r, r], {n: 12}); }
}];
POSE.person.knead = {p: {bend: .30, nod: .10, lean: .06}, A: {to: {o: -.02, u: -.38, f: .56}, hand: 'fist', dir: [-.2, -.5, 1], elbow: .3}};
GESTURE.press = [1.2, (u, a, t) => ({bend: .10 * a * hump(u * 2 % 1), y: -.05 * a * hump(u * 2 % 1), nod: .05 * a * Math.sin(u * TAU * 2)})];
film({title: 'The bakery', size: [1280, 720], fps: 24, cast: {
    goose: {animal: 'goose'}, bun: {prop: 'croissant', scale: 1.5},
    baker: {age: 52, build: 1.35, belly: .55, skin: 'peach', moustache: true, hair: 'bald grey', nose: 'ball', top: {kind: 'shirt', color: 'cream', pattern: 'stripes', color2: 'sky'}, bottom: 'navy', extras: {chef: 'white', apron: 'white'}},
    girl: {age: 7, skin: 'brown', hair: {style: 'pigtails', color: 'black'}, top: 'overalls red', shoes: 'boots yellow', extras: ['bow']}},
  scenes: [
    {name: 'one lit window', place: 'village', set: {time: 'dusk'}, music: 'lullaby', put: {goose: 'at farleft face right'}, beats: [
      {say: 'One village. One window with light.', d: 3.2, cam: {on: [0, 2.2, -8], tall: 12, from: 'south', up: 17, move: 'crane -8'}, do: {goose: 'walk to 3,0 in 4'}}]},
    {name: 'the baker', place: 'bakery', music: 'playful', put: {baker: 'at behind face camera pose knead feel focus', girl: 'at right face baker feel plead look baker', bun: 'at tabletop'}, beats: [
      {say: 'The baker never sleeps.', cam: {on: ['baker', 'girl'], size: 'ls', from: 'south', up: 6}, do: {baker: 'press; 1.2 press'}},
      {say: 'He never talks either.', cam: {on: 'baker', size: 'ms', from: 12, move: 'push .3'}, do: {baker: 'press; 0.6 look girl; 0.7 feel smug'}},
      {say: 'But he always knows.', cam: {on: 'bun', size: 'mcu', from: 20, up: 18, move: 'push .3'}, fx: '0.3 sparkle'}]}]});
