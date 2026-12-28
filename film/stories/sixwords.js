/* Scene 8 of the shooting plan, "Six Words": the smallest wound in the film, and the deepest. The spoken words are placeholders.
   The same camera twice (QUEEN, OVER) is the point of the scene: first the laugh, later the hand in front of it. */
const QUEEN = {on: [0, 1.02, 1.0], tall: 2.25, from: 'south', up: 3, move: 'locked'};
const OVER = {on: 'gran', over: 'her', size: 'ls', move: 'push .12'};
const HERS = 'bangs glasses scarf';
PROPS.teapot = [{tall: .24, hands: 'both', grip: [0, -.06, .02], lie: 0}, (m, o, z) => {
  const c = o.color || '#ff7a59'; m.set({color: c, kind: 'gloss'}).lathe([0, 0, 0], [[.05 * z, 0], [.085 * z, .015 * z], [.115 * z, .075 * z], [.095 * z, .14 * z], [.05 * z, .165 * z]], {n: 26});
  m.set({color: lighter(c, .2), kind: 'gloss'}).lathe([0, .165 * z, 0], [[.055 * z, 0], [.035 * z, .022 * z], [.008 * z, .03 * z]], {n: 20}).ball([0, .205 * z, 0], [.016 * z, .016 * z, .016 * z], {n: 12});
  m.set({color: c, kind: 'gloss'}).tube([[.10 * z, .06 * z, 0], [.155 * z, .09 * z, 0], [.175 * z, .15 * z, 0]], t => (.024 - .010 * t) * z, {n: 12}).tube([[-.09 * z, .13 * z, 0], [-.165 * z, .13 * z, 0], [-.165 * z, .05 * z, 0], [-.10 * z, .045 * z, 0]], () => .011 * z, {n: 10});
}];
PLACES.corridor = (o = {}) => {                                                     // a school corridor, grey-green
  const k = new Kit('corridor');
  k.put(0, -3, 0, 'room', {w: 4.4, d: 12, h: 2.9, front: 7, lowH: 1.15, paper: Paint.wallpaper('#d6e6d8', '#c6dccb', 'none', 4), low: Paint.tiles('#9cc7b6', '#8fbbaa', 8), floor: Paint.tiles('#e0e2cf', '#cfd6c0', 9), trim: '#7fae9f',
    windows: [-3.4, -1, 1.4].map(x => ({wall: 'right', x, y: 1.75, w: 1.3, h: 1.1})), doors: [{wall: 'left', x: 2.4}]});
  for (let i = 0; i < 6; i++) k.put(-1.98, -8.2 + i * .92, 90, 'cabinet', .9, 1.85, .4, i % 2 ? '#6fb0a0' : '#86c2b0', {doors: 2});
  k.mark('middle', 0, 0).mark('near', 0, 2.4).mark('far', 0, -7).mark('left', -1.2, -1).mark('right', 1.2, -1).mark('door', -1.9, 2.4);
  return finish(k, o, 'room', {room: 1, ground: 'tiles', sound: 'crowd .35, room .4', stage: {c: [0, 1, -1.5], r: 6}});
};
const CLASS = {her: 'at 0,1.75 face board pose sit look sloane', sloane: 'at desk face board pose sit look none', ben: 'at deskL face board pose sit look none', kim: 'at deskR face board pose sit look none'};
film({title: 'Six Words', captions: true, size: [1920, 1080], fps: 24, layerColors: {bangs: '#5a3324', glasses: '#8a5a34', scarf: '#f2b632'},
  cast: {
    her: {faceless: 1, age: 11, skin: 'light', hair: {style: 'long', color: '#5a3324', stray: 1, low: .02}, top: 'sweater navy', bottom: 'jeans blue', extras: [['scarf', '#f2b632'], ['glasses', '#8a5a34']]},
    gran: {age: 66, skin: 'light', hair: {style: 'bun', color: 'silver', stray: 1}, eyes: '#7d8fa8', nose: 'ball', top: {kind: 'cardigan', color: '#a4623c', inner: 'cream'}, bottom: 'skirt #5c6fb0', shoes: 'slipper red', extras: [['apron', '#6fb4ea']], keep: {right: 'pocket'}},
    sloane: {age: 11, skin: 'fair', hair: 'ponytail blonde', eyes: 'blue', top: 'shirt white', bottom: 'skirt grey', shoes: 'shoe black'},
    ben: {age: 11, skin: 'brown', hair: 'curls black', eyes: 'brown', top: 'hoodie mint', bottom: 'jeans blue'},
    kim: {age: 11, skin: 'medium', hair: 'braids black', eyes: 'brown', top: 'tee peach', bottom: 'jeans navy', extras: 'glasses'},
    paul: {age: 72, build: 1.25, belly: .4, skin: 'peach', hair: 'bald grey', nose: 'ball', moustache: 'grey', top: 'vest olive', bottom: 'brown'},
    rosa: {age: 70, skin: 'tan', hair: 'curls white', top: 'dress rose', extras: 'glasses'},
    teapot: {prop: 'teapot', color: 'coral'}, soup1: {prop: 'bowl', color: 'sky'}, soup2: {prop: 'bowl', color: 'yellow'}, lunch: {prop: 'gift', color: 'pink', ribbon: 'pink', scale: .8}
  },
  scenes: [
    {name: 'The laugh', no: 8, place: 'kitchen', music: 'playful', put: {gran: 'at -2.3,1 face right pose proud feel proud look ahead hold teapot head', her: 'at 1.75,.7 face left look gran', teapot: 'at middle'}, beats: [
      {say: 'Grandma wore the teapot like a crown.', cam: QUEEN, do: {gran: 'walk to 1.0,1.0 in 3', her: 'hide'}},
      {say: 'And I laughed. With my whole head.', cam: OVER, do: {gran: 'go -1.1,.9 facing right; pose proud; 0.3 look her; 0.4 feel smug; 0.9 bounce', her: 'show; go 1.0,.8 facing left; 0.3 laugh; 1.6 laugh'}, sfx: '0.35 giggle'}]},
    {name: 'Next door', place: 'livingroom', set: {time: 'night'}, music: 'playful', put: {paul: 'at 1.0,-1.35 face camera pose sit hold soup1 look soup1', rosa: 'at 1.8,-1.35 face camera pose sit hold soup2 look soup2', soup1: 'at sofa', soup2: 'at sofa'}, beats: [
      {say: 'Next door they laughed too. They never knew why.', cam: {on: ['paul', 'rosa'], size: 'ls', from: 'south', up: 6, move: 'push .2'}, do: {paul: 'feel calm; 0.3 feel laugh; 0.3 laugh; 1.7 look rosa; 1.8 feel confused', rosa: 'feel calm; 0.55 feel laugh; 0.55 laugh; 1.9 look paul; 2.0 feel confused'}, fx: '2.0 ? paul'}]},
    {name: 'Down the mountain', place: 'bus', music: 'sad', put: {her: 'at seat face right pose sit look ahead', kim: 'at front face left look window'}, beats: [
      {say: 'Then a bus took me down to the big school.', colour: [1, .3], d: 3.4, cam: {eyes: 'her', free: 1, lens: 26}, do: {her: 'look window; 1.9 look kim', kim: 'look window'}}]},
    {name: 'Corridor', place: 'corridor', colour: .4, put: {her: 'at near face north look far', ben: 'at -1.0,-.6 face right look kim', kim: 'at .9,-.9 face left look ben', sloane: 'at .5,-3.6 face camera look none'}, beats: [
      {say: 'Nobody looked at me there. I was a wall.', cam: {eyes: 'her', free: 1, lens: 26}, layers: HERS, do: {her: 'stroll to 0,.9 in 3.4', ben: '0.7 look her; 1.1 look kim', sloane: 'walk to .75,1.4 in 3; 0.8 look her; 1.3 look away', kim: '1.2 yes'}}]},
    {name: 'The joke', place: 'classroom', set: {board: '3 x 8 = 24'}, colour: .4, music: 'playful', put: {...CLASS, lunch: 'at 0,-.25'}, beats: [
      {say: 'A boy told the one about the snail.', cam: {on: ['ben', 'sloane', 'kim'], size: 'ms', from: 'north', up: 4, move: 'locked'}, do: {ben: 'turn kim; look kim; feel joy; pose show; 1.0 pose shrug', kim: 'look ben; 1.3 feel laugh; 1.3 laugh', her: 'go 0,3.2; hide'}},
      {d: 1.5, cam: {eyes: 'her', free: 1, lens: 30}, layers: HERS, do: {her: 'show; go 0,1.75 facing board; pose sit; look ben; 0.15 laugh', ben: 'turn her; look her; feel laugh; 0.2 laugh'}, sfx: '0.1 laugh', shake: [.2, .25]},
      {say: 'Is that how you always laugh?', who: 'sloane', music: 'stop', gap: .7, cam: {on: 'sloane', size: 'mcu', from: 0, move: 'locked'}, do: {sloane: 'turn her; look her; feel calm; 1.0 feel think'}},
      {say: 'She was not being mean. She was only curious.', cam: {eyes: 'her', free: 1, lens: 34}, layers: HERS, do: {her: 'look sloane', sloane: 'look her; 1.5 turn board; 1.6 look lunch'}},
      {say: 'Six words. Then she ate her lunch.', hush: .1, cam: {on: ['ben', 'sloane', 'kim'], size: 'wide', from: 'south', up: 9, move: 'locked'}, do: {her: 'hide', ben: 'turn board; look none; feel calm; pose sit', sloane: 'turn board; pose sit; look lunch', kim: 'pose sit; look none; feel calm'}},
      {d: 3.0, hush: true, colour: [.4, .15], cam: {on: 'sloane', size: 'cu', from: 180, up: 4, move: 'push .35'}, sfx: '0 ringing .6'}]},
    {name: 'The hand', place: 'classroom', set: {board: '3 x 9 = 27'}, colour: .3, put: {...CLASS}, beats: [
      {say: 'The next joke was even better. My hand was faster.', cam: {eyes: 'her', free: 1, lens: 30, blur: .9}, layers: HERS, do: {her: 'look ben; 1.25 look hands; 1.6 pose cover in .7', ben: 'turn her; look her; feel laugh; 0.3 laugh', kim: 'look ben; feel laugh; 0.5 laugh'}}]},
    {name: 'The teapot again', place: 'kitchen', colour: .75, put: {gran: 'at -2.3,1 face right pose proud feel proud look ahead hold teapot head', her: 'at 1.75,.7 face left look gran', teapot: 'at middle'}, beats: [
      {say: 'Grandma tried the teapot again.', cam: QUEEN, do: {gran: 'walk to 1.0,1.0 in 3', her: 'hide'}},
      {say: 'She saw my hand.', d: 2.2, cam: OVER, do: {gran: 'go -1.1,.9 facing right; pose proud; 0.3 look her; 0.9 feel worry', her: 'show; go 1.0,.8 facing left; pose cover; 0.3 laugh .4'}},
      {d: 3.4, hush: .6, cam: {on: 'gran', size: 'mls', from: 'world 28', move: 'push .2'}, do: {gran: 'look her; feel worry; 0.8 hold teapot left; 0.8 pose hold; 1.0 look teapot; 1.0 feel sad; 2.2 look her'}},
      {say: 'I waited for the click. It never came.', hush: true, cam: {on: 'gran', part: 'hips', size: 'cu', tall: .62, high: .06, from: 'world 24', move: 'locked'}, do: {gran: 'hold teapot left; pose hold'}}]},
    {name: 'Too dark', place: 'bedroom', set: {time: 'night'}, colour: .5, put: {her: 'at window face north look window'}, beats: [
      {say: 'After that, I laughed without a sound.', night: 1, hush: true, d: 3.2, out: 'fade 1.2', cam: {eyes: 'her', free: 1, lens: 32}, do: {her: '1.4 look down'}, layers: HERS}]}
  ]
});
