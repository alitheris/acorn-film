/* The example film: about 30 seconds, four places, one unbroken opening take, jokes, day and night.
   Copy this file, change the words, the cast and the beats: that is all a new film needs. */
film({
  title: 'What if your dog could talk for one day?', size: [1920, 1080], fps: 24, captions: true,
  cast: {
    mia: {name: 'Mia', age: 10, hair: {style: 'ponytail', color: '#8a452c', tie: '#ffd23f'}, eyes: {color: '#4a8a5a'}, top: {kind: 'hoodie', color: '#ff7a63'}, bottom: {kind: 'jeans', color: '#4f7fe0'}, shoes: {kind: 'sneaker', color: '#ffffff'}},
    bo: {animal: 'dog', name: 'Bo', color: '#e8a050'},
    duke: {animal: 'cat', name: 'Duke', color: '#8f8aa8'},
    ali: {name: 'Ali', age: 34, skin: '#d99a6a', beard: true, hair: {style: 'neat', color: '#2f2438'}, top: {kind: 'shirt', color: '#4fc3f7', pattern: 'check', color2: '#c9efff'}, bottom: {kind: 'trousers', color: '#5a4fae'}},
    gran: {name: 'Rosa', age: 70, hair: {style: 'bun', color: '#efe6f0'}, top: {kind: 'cardigan', color: '#a98bff', inner: '#fff3dc'}, bottom: {kind: 'skirt', color: '#5f4aa0'}, extras: [['glasses', '#ff6f91']]},
    phone: {prop: 'phone'}, letter: {prop: 'letter', scale: 1.3}, throne: {prop: 'crate', scale: 1.1}
  },
  scenes: [
    {name: 'The question', place: 'livingroom', music: 'playful', put: {mia: 'at -1.45,.55 face camera hold phone feel neutral look phone', phone: 'at left', bo: 'at .15,.75 face camera feel happy', duke: 'at sofa face camera pose sit'},
      beats: [
        {say: 'You think your dog only says woof.', cam: {on: 'bo', size: 'ls', from: 20, up: 6, move: 'push .3'}, do: {bo: 'wag; 0.9 bark'}},
        {say: 'You think your cat says nothing.', how: 'whip', cam: {on: 'duke', size: 'ls', from: -12, up: 4, move: 'push .3'}, do: {duke: '0.9 blink'}},
        {say: 'But what if they could talk...', how: 'whip', cam: {on: 'mia', size: 'ms', from: 18, move: 'push .3'}, do: {mia: '0.5 look camera; 0.6 feel think; 0.8 pose think'}},
        {say: 'for one single day?', how: 'glide', d: 1.7, cam: {on: [0, .85, -.1], size: 'wide', tall: 3.0, from: 'south', up: 7}, do: {mia: 'pose hold; feel confused; look bo', bo: 'look mia; 0.4 hop', duke: 'look mia'}},
        {say: 'Hello, Mia.', who: 'bo', music: 'stop', lead: .35, cam: {on: 'bo', size: 'mcu', from: 14, move: 'push .3'}, do: {bo: 'look camera; feel happy'}, sfx: '0 scratch'},
        {d: 1.1, cam: {on: 'mia', size: 'mcu', from: 42, move: 'push .35'}, do: {mia: 'look bo; feel surprise; pose gasp; drop phone; 0.12 feel shock; 0.12 hop'}, fx: '0.15 ! mia', sfx: '0.1 stab'},
        {say: 'Good news: he loves you.', music: 'happy', cam: {on: ['bo', 'mia'], size: 'ls', from: 'south', up: 5, tall: 1.75}, do: {bo: 'feel love; jump; 0.6 jump; 1.1 spin', mia: 'pose cheeks; feel joy'}, fx: '0.2 hearts bo'}
      ]},
    {name: 'The street', place: 'street', music: 'playful', crowd: 0, put: {bo: 'at 0,.5 face camera feel happy', ali: 'at -1.05,.15 face bo feel happy look bo', gran: 'at 1.0,.15 face bo feel happy look bo', mia: 'at 3.6,.9 face bo feel worry hide'},
      beats: [
        {say: 'Bad news: he tells everybody everything.', cam: {on: 'bo', size: 'ls', tall: 2.5, y: 1.0, from: 'south', up: 3, move: 'push .3'}, do: {bo: '0.2 bounce; 1.2 nod', ali: '0.5 nod', gran: '0.8 nod'}},
        {say: 'She still sleeps with a teddy bear.', who: 'bo', cam: {on: 'bo', size: 'mls', from: 24, up: 2, move: 'push .3'}, do: {ali: 'feel surprise', gran: 'feel surprise'}},
        {d: 1.3, cam: {on: ['ali', 'gran'], size: 'mls', from: 'south', up: 1, tall: 1.6}, do: {ali: 'feel laugh; laugh', gran: 'feel laugh; laugh; 0.5 pose cheeks'}, sfx: '0 crowdlaugh .7'},
        {say: 'Bo! No!', who: 'mia', how: 'whip', cam: {on: 'mia', size: 'ms', from: 12, move: 'push .5'}, do: {mia: 'show; feel shock; pose stop; 0.8 pose facepalm; 0.8 feel pain'}, fx: '0.3 sweat mia'}
      ]},
    {name: 'The boss', place: 'stage', set: {color: '#ff9f43'}, music: 'sneaky', put: {throne: 'at middle', duke: {at: [0, .47, 0], face: 'camera', pose: 'sit', feel: 'smug'}},
      beats: [
        {say: 'And your cat? She has a list.', cam: {on: 'duke', size: 'ls', tall: 1.35, from: 14, up: -3, move: 'push .4'}, do: {duke: '1.1 blink'}, fx: '0.7 sparkle'},
        {say: 'Number one. You are late. Again.', who: 'duke', cam: {on: 'duke', size: 'cu', from: 6, move: 'push .3'}, do: {duke: 'feel deadpan; look camera'}}
      ]},
    {name: 'Midnight', place: 'bedroom', set: {time: 'night'}, music: 'tender', put: {mia: 'at .15,.25 face bo pose kneel feel tired look bo', bo: 'at 1.32,.35 face mia pose sit feel calm look mia'},
      beats: [
        {say: 'But at midnight he says one more thing.', cam: {on: ['mia', 'bo'], size: 'ls', from: 'south', up: 5, tall: 1.65, move: 'push .3'}, do: {bo: '0.9 look mia'}},
        {say: 'You are my favourite human.', who: 'bo', cam: {on: 'bo', size: 'mcu', from: 38, move: 'push .3'}, do: {bo: 'feel happy'}},
        {d: 2.0, cam: {on: 'mia', size: 'mcu', from: 16, move: 'push .5'}, do: {mia: 'feel awe; 1.2 feel happy'}, snow: '0.1 mia', fx: '1.0 hearts mia', sfx: '0.1 magic .5'},
        {say: 'So go and ask him. Today.', d: 2.8, out: 'fade .8', cam: {on: ['mia', 'bo'], size: 'mls', from: 'south', up: 3, tall: 1.35, move: 'pull .3'}, do: {mia: 'feel happy; 0.4 nod', bo: 'go 1.2,.35 facing mia; pose sit; feel happy; wag'}, fx: '0.7 hearts bo'}
      ]}
  ]
});
