/* Camera, cutting and acting recipes. Every example of the guide, in one film that runs: python make.py board stories/_recipes.js --cols 6 */
film({
  title: 'Recipes', size: [1920, 1080], fps: 24,
  cast: {
    mia: {age: 10, hair: 'ponytail auburn', eyes: 'green', top: 'hoodie salmon', bottom: 'jeans blue'},
    tom: {age: 11, skin: 'brown', hair: 'curls black', top: {kind: 'tee', color: 'yellow', pattern: 'stripes', color2: 'white'}, bottom: 'shorts teal'},
    gran: {age: 74, hair: 'bun silver', top: {kind: 'cardigan', color: 'lilac'}, bottom: 'skirt purple', extras: [['glasses', 'red']]},
    bo: {animal: 'dog'}, hen: {animal: 'hen'}, letter: {prop: 'letter'}, cup: {prop: 'cup', color: 'sky'}, cake: {prop: 'cake'}
  },
  scenes: [
    /* 1 one unbroken opening take: cut, whip, whip, glide */
    {name: 'one take', place: 'kitchen', music: 'playful', put: {gran: 'at stove face camera feel calm', tom: 'at left face camera feel happy hold cup', cup: 'at left', bo: 'at right face camera pose sit', mia: 'at middle face camera feel worry hide'}, beats: [
      {say: 'This is Gran.', cam: {on: 'gran', size: 'mls', from: 14, move: 'push .3'}, do: {gran: '0.2 nod'}},
      {say: 'This is Tom.', how: 'whip', cam: {on: 'tom', size: 'ms', from: 18, move: 'push .3'}, do: {tom: '0.3 look camera; 0.4 hop'}},
      {say: 'This is Bo.', how: 'whip', cam: {on: 'bo', size: 'ls', from: -16, move: 'push .3'}, do: {bo: '0.3 wag'}},
      {say: 'And one of them ate the cake.', how: 'glide', cam: {on: ['tom', 'gran', 'bo'], size: 'ls', from: 'south', up: 7}, do: {gran: 'look tom', tom: 'look bo', bo: '0.4 look camera; 0.5 feel shock'}}]},
    /* 2 talk: over the shoulder, back, both */
    {name: 'talk', place: 'livingroom', music: 'tender', put: {mia: 'at -.6,.8 face tom look tom', tom: 'at .6,.8 face mia look mia'}, beats: [
      {say: 'Did you eat it?', who: 'mia', cam: {on: 'mia', over: 'tom', size: 'ms'}, do: {mia: 'feel angry; pose hips'}},
      {say: 'Eat what?', who: 'tom', cam: {on: 'tom', over: 'mia', size: 'ms'}, do: {tom: 'feel sly; pose shrug'}},
      {d: 1.2, cam: {on: ['mia', 'tom'], size: 'ls', from: 'south', move: 'push .15'}, do: {mia: 'feel deadpan; 0.5 look camera', tom: '0.6 feel worry'}, fx: '0.5 sweat tom'}]},
    /* 3 one, two, three: the whole person, the face, the small true thing */
    {name: 'one two three', place: 'street', music: 'happy', put: {gran: 'at middle face camera pose hold hold letter feel think', letter: 'at middle'}, beats: [
      {say: 'One.', d: .9, cam: {on: 'gran', size: 'ls', from: 20}, sfx: '0 ding .5'},
      {say: 'Two.', d: .9, cam: {on: 'gran', size: 'cu', from: 8}, do: {gran: 'feel love'}, sfx: '0 ding .6'},
      {say: 'Three.', d: 1.3, cam: {on: 'letter', size: 'cu', from: 14, up: 18, move: 'push .3'}, sfx: '0 ding .7'}]},
    /* 4 reveal: the detail first, then up, then the whole place */
    {name: 'reveal', place: 'forest', music: 'magic', put: {mia: 'at middle face camera feel awe look up'}, beats: [
      {say: 'She was not lost.', cam: {on: 'mia', part: 'feet', size: 'cu', from: 25, up: 6, tall: .5}},
      {say: 'She was exactly where she wanted to be.', cam: {on: 'mia', size: 'mcu', from: 20, move: 'rise'}, do: {mia: '1.0 feel joy'}},
      {d: 2.0, cam: {on: 'mia', size: 'els', from: 'south', up: 12, move: 'crane 14'}, do: {mia: '0.3 pose tada'}}]},
    /* 5 chase: wide and locked, then beside them, then low in front */
    {name: 'chase', place: 'yard', music: 'chase', put: {tom: 'at -5.6,.7 face right feel shock', hen: 'at -7.2,.5 face right feel furious pose attack'}, beats: [
      {d: 1.7, cam: {on: [0, 1.5, .5], size: 'wide', tall: 5.2, from: 'south', move: 'locked'}, do: {tom: 'dash to 5.4,.6 in 1.9', hen: 'dash to 4.2,.4 in 1.9'}},
      {say: 'Never argue with a hen.', cam: {on: 'tom', size: 'ls', from: 70, track: 1, move: 'hand .5'}, do: {tom: 'go -4,.7 facing right; run to 5.6,.7 in 2.6', hen: 'go -5.6,.5 facing right; pose attack; run to 4.2,.5 in 2.6'}},
      {d: 1.3, cam: {on: 'tom', size: 'ms', from: 12, up: -4, track: 1, move: 'hand .7'}, do: {tom: 'go -3,.6 facing right; dash to 6,.6 in 1.8; feel scared', hen: 'go -4.5,.5 facing right; pose attack; dash to 4.6,.5 in 1.8'}, fx: '0 speed'}]},
    /* 6 joke: a big sentence, a small dry answer, one beat too long */
    {name: 'joke', place: 'classroom', set: {board: '2 + 2 = 5'}, music: 'sneaky', put: {gran: 'at teacher face camera pose pointup feel proud', tom: 'at desk face board pose sit look gran'}, beats: [
      {say: 'Mathematics never lies.', who: 'gran', cam: {on: 'gran', size: 'ls', from: 'south', place: 'right', move: 'push .15'}, do: {gran: '0.8 pose show'}},
      {d: 1.4, music: 'stop', cam: {on: 'tom', size: 'mcu', from: 25}, do: {tom: 'feel deadpan; look gran; 0.5 look camera; 1.0 blink'}, sfx: '0.35 crickets'}]},
    /* 7 the heart: slow push, snow light, no words */
    {name: 'heart', place: 'bridge', light: 'dusk', music: 'tender', put: {gran: 'at -.6,0 face mia feel calm look mia', mia: 'at .6,0 face gran feel sad look gran'}, beats: [
      {say: 'Then she said it.', cam: {on: ['gran', 'mia'], size: 'ms', from: 'south', up: 12, move: 'push .2'}, do: {gran: '0.4 pose offer'}},
      {d: 2.4, cam: {on: 'mia', size: 'mcu', from: 14, move: 'push .45'}, do: {mia: 'feel awe; 1.3 feel happy'}, snow: '.2 mia', sfx: '0.2 magic .5'}]},
    /* 8 through somebody's eyes */
    {name: 'eyes', place: 'hallway', music: 'suspense', put: {mia: 'at near face north look far', bo: 'at far face camera feel plead pose sit'}, beats: [
      {say: 'What I saw first...', d: 2.0, cam: {eyes: 'mia', free: 1, lens: 20}, do: {mia: 'look door; 0.9 look bo'}},
      {d: 1.0, cam: {on: 'bo', size: 'cu', from: 4, punch: [.35, 1.5]}, do: {bo: 'feel plead'}, sfx: '0.35 squeak'}]},
    /* 9 the focus slides from one thing to the other */
    {name: 'focus', place: 'kitchen', set: {time: 'night'}, music: 'sneaky', put: {cake: 'at tabletop', mia: 'at 0,-.62 face camera pose sit feel sly look cake'}, beats: [
      {say: 'The cake was there. So was she.', d: 2.8, cam: {on: 'mia', size: 'mls', from: -8, up: 10, focus: ['cake', 'mia', 1.0], blur: .9}, do: {mia: '1.5 look camera'}}]},
    /* 10 black before the answer, then a title */
    {name: 'answer', place: 'stage', set: {color: 'teal'}, music: 'suspense', put: {tom: 'at middle face camera feel worry pose hold'}, beats: [
      {say: 'And the answer is...', cam: {on: 'tom', size: 'ms', from: 0, move: 'push .5'}},
      {black: 1, d: .8, music: 'stop', sfx: '0.1 click'},
      {say: 'Bo.', d: 1.6, title: 'IT WAS BO', music: 'victory', cam: {on: 'tom', size: 'ls', from: 0}, do: {tom: 'pose victory; feel joy; 0.2 jump'}, fx: '0 rays'}]}
  ]
});
