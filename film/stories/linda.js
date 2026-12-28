/* Scene 4 of the shooting plan: "Linda". A western. The goose is the gunslinger. Very wide or very close, nothing between.
   HER face is never shown. The spoken words are placeholders: put your real voice files into stories/voices/linda/ as 4.01.wav, 4.02.wav ... */
(() => {
  const her = (height, extra = {}) => ({faceless: 1, age: height < 1.0 ? 'toddler' : height < 1.35 ? 'kid' : 'teen', height, skin: '#fbd3b2', hair: {style: 'bangs', color: '#5a3324', stray: 1, low: .02}, eyes: {color: '#6b4430'}, lashes: 1, top: {kind: 'sweater', color: '#2f55b8'}, bottom: {kind: 'jeans', color: '#4b79c9'}, shoes: {kind: 'boot', color: '#f2b632'}, ...extra});
  const WIDE = {on: 'middle', size: 'wide', from: 'south', up: 2.5, tall: 5.3, y: 1.75, move: 'locked'};
  const year = (season, n, say, h, run, chase, d, more = {}) => ({name: 'The year: ' + season, no: 4, place: 'yard', set: {season}, music: 'chase', sound: season === 'frost' ? 'wind .6' : 'wind .2, birds .3',
    put: {[n]: 'at 4.4,.9 face screen-left hold bowl2 pose holdup look off', bowl2: 'at 4.4,.9', linda: 'at 6.3,.6 face screen-left feel furious pose attack'},
    marks: {off: [-9, -6]}, beats: [{say, d, how: 'cut', cam: WIDE, do: {[n]: run, linda: chase}, ...more}]});
  film({
    title: 'Linda', size: [1920, 1080], fps: 24, captions: true,
    cast: {
      linda: {animal: 'goose', black: 'left'}, her: her(.95), frost: her(1.04), mud: her(1.16), spring: her(1.28), hay: her(1.40), big: her(1.56),
      grandma: {age: 'old', skin: '#f6c9a6', hair: {style: 'bun', color: '#d9d6e6', stray: 1}, eyes: {color: '#7d8fa8'}, nose: 'ball', top: {kind: 'cardigan', color: '#a4623c', inner: '#fff0d4'}, bottom: {kind: 'skirt', color: '#5c6fb0', length: .72}, shoes: {kind: 'slipper', color: '#d85c6b'}, extras: [['apron', '#6fb4ea']], keep: {right: 'pocket'}},
      bowl: {prop: 'bowl', color: '#ff7a59'}, bowl2: {prop: 'bowl', color: '#ff7a59'}, weed: {prop: 'tumbleweed'}
    },
    scenes: [{
      name: 'The duel', no: 4, place: 'yard', set: {season: 'gold'}, music: 'western', sound: 'wind .5, creak .5', marks: {off: [-9, -5.5], off2: [9, -4.5]},
      put: {linda: 'at left face right feel deadpan pose stare', her: 'at right face off hold bowl feel worry', bowl: 'at right', weed: 'at -7.4,-.9', grandma: {at: 'window', face: 'middle', pose: 'sill', feel: 'calm', hide: 1}},
      beats: [
        {say: 'Every hero has an enemy.', in: 'fade .4', cam: {on: 'linda', part: 'beak', size: 'xcu', from: 58, move: 'pull .42', tall: .40}},
        {say: 'Mine had feathers.', cam: {on: 'linda', part: 'eyes', size: 'xcu', from: 40, move: 'push .2', tall: .22}, do: {linda: '0.25 feel angry; 0.9 blink'}},
        {say: 'Her name was Linda.', d: 3.0, cam: WIDE, do: {weed: '0.1 walk to 7,-.6 in 3.6'}, sfx: '0.3 creak'},
        {d: .95, puffs: 0, cam: {on: 'linda', part: 'foot', size: 'cu', from: 40, up: 4, tall: .44}, do: {weed: 'hide', linda: '0.1 stomp'}, sfx: '0.3 thud'},
        {d: .85, cam: {on: 'her', part: 'foot', size: 'cu', from: 130, up: 6, tall: .36}, do: {her: '0.1 shiver'}},
        {d: .75, cam: {on: 'linda', part: 'eyes', size: 'xcu', from: 0, move: 'push .3', tall: .17}, do: {linda: 'feel furious'}},
        {d: .70, cam: {on: 'bowl', size: 'cu', from: 200, up: 20, tall: .34}, do: {her: 'shiver'}, sfx: '0 rattle'},
        {say: 'Chin up! Hands up! Eyes on the goose!', who: 'grandma', music: 'low', cam: {on: 'grandma', size: 'ms', tall: 1.35, from: 8, move: 'push .35'}, do: {grandma: 'show; feel brave; pose coach; 0.2 punch; 1.0 punch; 1.8 point'}},
        {say: 'Grandma called it training.', cam: {on: 'grandma', size: 'mcu', from: -18, move: 'pull .2'}, do: {grandma: 'pose sill; feel proud; 0.4 nod; 1.2 nod'}},
        {say: 'I called it survival.', d: 2.3, music: 'low', cam: {eyes: 'her', free: 1, on: 'linda', lens: 20}, do: {her: 'feel scared; pose shield; look 2.9,.5; 0.1 shiver for 2.2; 0.7 look linda', linda: 'go 0.9,0.5; 0.9 walk to 1.7,0.5 in 1.4'}},
        {say: 'And then she moved.', cam: {on: 'linda', size: 'cu', from: 35, move: 'push .25'}, music: 'stop', do: {linda: 'pose attack; feel furious; 0.45 honk 1.2'}, shake: .3},
        {d: 2.5, music: 'chase', cam: {...WIDE, move: 'locked'}, do: {her: 'go -4.6,1.5; turn off2; pose holdup; look off2; dash to 6.4,-.7 in 2.1', linda: 'go -6.8,1.7; turn screen-right; pose attack; feel furious; 0.35 dash to 5.4,-.4 in 2.15'}},
        {say: 'Look at her.', d: 1.05, music: 'stop', cam: {on: 'linda', size: 'ls', from: 25, up: 3, move: 'push .2'}, do: {linda: 'go 0,.4 facing camera; pose proud; feel smug'}, sfx: '0 ding'},
        {say: 'That face.', d: .95, cam: {on: 'linda', size: 'cu', from: 12, move: 'push .2'}, do: {linda: '0.3 blink'}, sfx: '0 ding'},
        {say: 'One fine feather.', d: 1.35, cam: {on: 'linda', part: 'feather', size: 'cu', from: 108, up: 8, move: 'push .3', tall: .34}, do: {linda: 'pose stare'}, sfx: '0 ding 0.5 sparkle'},
        {black: 1, d: 1.7, sfx: '0.35 crunch 0.75 gasp', music: 'stop'},
        {say: 'She never lost.', d: 1.7, cam: {on: 'linda', size: 'mcu', from: 18, up: -2, move: 'push .2'}, do: {linda: 'turn camera; feel smug; pose proud; 0.6 nod'}, fx: '0.9 sparkle'}
      ]
    },
    year('frost', 'frost', 'So I trained in the frost.', 1.04, 'dash to -5.6,.2 in 1.9', '0.1 dash to -4.9,.1 in 1.95', 1.75),
    year('mud', 'mud', 'In the mud.', 1.16, 'run to -4.6,.2 in 2.2', '0.1 run to -3.4,.1 in 2.2', 1.45, {sfx: '0.2 splash 0.7 splash', puffs: 0}),
    year('flowers', 'spring', 'In the spring.', 1.28, 'jog to -2.2,.4 in 2.2', '0.1 run to -.4,.3 in 2.2', 1.45),
    year('hay', 'hay', 'Until one day...', 1.40, 'pose stand; walk to 1.6,.6 in 2.4', 'pose stand; feel confused; 0.2 walk to 4.2,.6 in 2.0', 2.0, {music: 'stop'}),
    {
      name: 'The walk', no: 4, place: 'yard', set: {season: 'summer', light: 'golden'}, music: 'tender', sound: 'wind .25, birds .3', marks: {ahead: [-9, -2]},
      put: {big: 'at 4.6,.7 face screen-left hold bowl2 pose stand look ahead', bowl2: 'at 4.6,.7', linda: 'at -.6,.75 face screen-right feel angry pose stare', grandma: {at: 'window', face: 'middle', pose: 'sill', feel: 'calm'}},
      beats: [
        {say: 'I did not run.', d: 2.4, cam: {on: 'big', part: 'chest', size: 'mls', tall: 1.9, from: 142, up: 5, track: 1, place: 'right', move: 'alive'}, do: {big: 'walk to -4.6,.7 straight in 7.4'}},
        {say: 'I walked. And Linda moved.', d: 3.4, cam: {on: 'big', part: 'chest', size: 'ls', from: 112, up: 3, track: 1, move: 'alive', tall: 2.3, place: 'right'}, do: {linda: '0.3 feel surprise; 0.9 feel worry; walk to -.8,-1.3 in 1.6; 2.7 turn big; 2.8 bow'}},
        {say: 'Good, said Grandma.', d: 2.6, cam: {on: 'grandma', size: 'ms', from: 14, move: 'push .35'}, do: {grandma: 'feel proud; look big; 0.5 nod'}},
        {say: 'You will need that walk.', d: 4.2, out: 'fade 1.1', cam: {on: 'grandma', size: 'mcu', from: 22, move: 'push .4'}, do: {grandma: '0.3 look ahead; 0.6 feel think; 1.9 feel neutral; 2.6 blink'}}
      ]
    }]
  });
})();
