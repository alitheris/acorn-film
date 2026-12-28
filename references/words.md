# Words: cast, places, signs, sound, own things

Contents: 9 Cast, 10 Places, light, weather, 11 Signs, 12 Sound, 13 Things of your own

## 9. Cast

Colours everywhere: a code (`'#ff7a59'`) or a plain name: red orange yellow gold lime green mint teal cyan sky blue navy indigo purple violet lilac magenta pink rose salmon maroon rust golden fawn brown tan beige cream white silver grey black blonde ginger auburn olive turquoise peach hazel khaki coral plum aqua lavender amber mustard apricot crimson scarlet burgundy emerald forest ivory sand caramel chocolate coffee copper charcoal denim fuchsia strawberry lemon honey slate bronze.

### 9.1 People

```js
mia:  {age: 10, hair: 'ponytail auburn', eyes: 'green', top: 'hoodie salmon', bottom: 'jeans blue', shoes: 'sneaker white'},
gran: {age: 74, skin: 'fair', hair: {style: 'bun', color: 'silver', stray: 1}, top: {kind: 'cardigan', color: 'lilac', inner: 'cream'}, bottom: 'skirt purple', extras: [['glasses', 'red']], keep: {right: 'pocket'}},
baker:{age: 52, build: 1.35, belly: .55, skin: 'peach', moustache: true, hair: 'bald grey', nose: 'ball', top: {kind: 'shirt', color: 'cream', pattern: 'stripes', color2: 'sky'}, bottom: 'navy', extras: {chef: 'white', apron: 'white'}}
```

| Word | Values |
|---|---|
| `age` | a number, or baby (.74 m) toddler (.95) kid (1.22) teen (1.60) adult (1.72) old (1.46). Children have bigger heads |
| `height`, `build`, `belly`, `headSize` | metres; width 1 = normal (.8 thin, 1.4 wide); 0 to 1; 1 = normal |
| `skin` | pale fair light rosy medium golden tan olive caramel brown dark chocolate deep, or a colour code |
| `hair` | style short neat bangs bun curls choppy ponytail braids long bob babycurl bald, and a colour. Long form: `{style, color, stray: 1` (one piece sticks out on the left)`, length, bangs, high, tie}` |
| `eyes` | a colour, or `{color, size: 1.1}`; `lashes: 1` |
| `nose` | button, ball, long, none |
| `headShape` | round wide tall square slim heart |
| `beard`, `moustache` | `true` (hair colour), or a colour |
| `freckles`, `blush` | `1` / `true`, or a colour |
| `top` | sweater hoodie tee shirt cardigan coat jacket vest dress overall none. Long form: `{kind, color, color2, pattern, sleeves: 'short'|'long'|'none', inner, print, collar, buttons}` |
| `bottom` | trousers jeans shorts skirt none (`length`, `flare`) |
| `shoes` | sneaker shoe boot slipper bare |
| `pattern` | plain stripes pin dots check plaid flower zigzag knit denim |
| `extras` | glasses apron scarf strings tie cap beanie hat chef helmet bow earring bag: `'glasses scarf'`, `{glasses: 'red'}` or `[['glasses', 'red']]` |
| `keep` | a hand that never leaves its place: `{right: 'pocket'}` |
| `faceless: 1` | the face must never be seen: the checker warns when it is turned to us |
| `voice` | height of the cartoon mumble in Hz (baby 420, kid 330, adult 200, old 175) |

**Design rules.** One strong colour per person, and no two people with the same one. Different shapes: tall thin, small round, wide. One thing you can recognise in a black shadow (bun, ponytail, cap). Different skins and hair. The hero has the brightest colour in the film; villains are allowed to be cute.

### 9.2 Animals

`{animal: 'cat', color: 'grey', eyes: 'green', scale: 1.2}`. Birds: goose duck hen crow penguin owl (extra words `body belly wing beak legs`, goose `black: 'left'` = one black feather). Four legs: dog cat goat sheep fox rabbit squirrel bear mouse pig horse (`belly`, `socks`, `stripes`, `collar: 'red'`).

### 9.3 Things (props)

`{prop: 'cup', color: 'sky', scale: 1.2}`: bowl cup book open (an open book) phone ball tumbleweed football acorn letter flower balloon spoon pan bread apple clock key ticket sign broom suitcase car bus crate gift feather photo lantern basket trophy cake.

Extra words: ticket and sign `text`, sign `ink`, book `title`, gift `ribbon`, phone `screen`, clock `time: 7, fast: 20`. A thing in a hand: put it in the cast and write `hold cup`. A thing that also stands somewhere needs a place in `put`; it lies on the floor or on the mark you name (`at tabletop`). People can sit on crate, suitcase and gift. Cars and buses drive with `slide to right in 2`.

## 10. Places, light, weather

| place | Options in `set` | Marks (x,z) |
|---|---|---|
| `yard` (stone yard in the mountains) | `season`: gold summer frost mud flowers hay; `gate` (how far open, 0 to 1) | left -4.1,.5; middle 0,.5; right 4,.5; gate -6.4,.65; bench 2.6,-2.6; door 7.6,-.45; window 8.25,-2.26 (stand inside with `pose sill`) |
| `kitchen` | `time: 'night'` (one lamp) | table 0,1.05; left; right; middle; counter; window; stove; door; tin (blue tin on the shelf); tabletop; chairL -1.05,.15; chairR 1.05,.15; a chair behind the table at 0,-.62 |
| `livingroom` | `time: 'night'` | sofa 1.35,-1.35; left; middle; right; window; door; chair -2.4,-.3; rug |
| `bedroom` | `time: 'night'` | bed -1.35,-.9; left; middle; right; window; door; rug |
| `hallway` | `time: 'night'` | near 0,2.2; middle 0,0; far 0,-3; left; right; door; picture |
| `bathroom` | `time: 'night'` | mirror 0,-.85; middle; left; right; tub; door |
| `classroom` | `board: '2 + 2 = 5'` | teacher 1.5,-2.1; board; left; right; middle 0,2; desk 0,.25; deskL -2.4,.25; deskR 2.4,.25; door |
| `hospital` | `time: 'night'` | bed -1,-.9; left; middle; right; window; chair 1.7,-1; door |
| `shop` | | middle 0,1.2; left; right; aisle; aisle2; shelf; till 2.3,.9; door |
| `street` | `season: 'snow'`, `time`: dusk night | left -2.2,.6; middle; right 2.2,.6; farleft -10,.6; farright 10,.6; bench -1,-1.7; door; lamp |
| `forest` | `season`: autumn snow | middle 0,0; left; right; far -1,-9; near .85,4; tree |
| `meadow` | `time`: dusk night | middle 0,0; left; right; tree; far 0,-7; hill -4,-5 |
| `bridge` | `time`: dusk night | middle 0,0; left -1.6; right 1.6; farleft; farright; rail |
| `stadium` | `time: 'day'`, `crowd` 0 to 1, `screen` (text on the giant screen) | middle 0,2; left -3,2; right 3,2; farleft -12,2; farright 12,2; wall 0,-11.4; screen |
| `bus` (driving, the world passes outside) | `time`: dusk night; `speed` (0 = it stands), `color`, `wall` | seat -.45,-.62 (free view from the front); seat2, seat3 behind it; middle; left; right; front; back; door; driver |
| `stage` (plain colour with rays, for explanations, lists, dreams) | `color`, `color2`, `rays: 0` | middle; left -1.4; right 1.4; farleft -4; farright 4 |

**Sitting and lying.** `'at sofa pose sit'`, `'at desk face board pose sit'`, `'at bed pose lie feel sleep'`: hips land on the seat and long legs reach the floor by themselves; several people at `sofa` or `bench` share it side by side, and they move up when somebody joins them (`'walk to sofa in 1; 1.05 pose sit'`); who walks to a seat turns round while sitting down; without a seat nearby `sit` becomes sitting on the floor. **Whoever sits, kneels or crouches stays down while the hands act** (`'pose sit; 1.0 pose think'`, or both at once: `'at sofa pose sit read'`); `pose stand` or walking gets up.

**Light:** morning noon golden autumn western dusk night cloudy snow room roomnight. Every place has its own good light; change it only for the story.

**Weather:** rain = `light: 'cloudy', air: 'rain', sound: 'rain .7'`; night rain `air: 'rain 1.5'`; snow = `set: {season: 'snow'}`; party = `air: 'confetti'`; summer night = `air: 'fireflies'`; fire = `air: 'sparks'`.

## 11. Signs on the picture

`fx: '0.2 ! mia; 0.6 hearts bo'`. Around an actor's head: `!` `?` sweat drop anger stars hearts notes zzz sparkle. Over the whole picture: rays (joy, praise), speed (running), flash (a photo, a hit), title. Use at most one sign per beat and three or four per minute; they lose their power quickly.

`title: 'IT WAS BO'` writes big coloured letters. Captions appear by themselves in groups of three to four words; the spoken word lights up.

## 12. Sound

**Music styles** (all composed by code): playful happy western tender sad lullaby sneaky suspense adventure chase magic victory. Change it with every scene. `music: 'low'` under important words, `music: 'stop'` before a joke or a shock: the hole in the music is the joke.

**Background** (`sound`): wind birds crickets room city rain crowd sea fire leaves clock fridge creak river hum, each with a strength: `'wind .5, creak .3'`. Every place brings its own.

**Automatic:** footsteps, jumps, landings, whips, signs, animal voices with their gestures. You add what the story needs with `sfx`.

**Effects:** whoosh swish gust pop boop bloop plop boing spring stretch thud slam boom stomp punch crash rattle clank clonk crunch munch snap click tick tock ding bell sparkle magic riser slidedown slideup creak squeak door knock gate splash drip pour gulp sizzle paper page rip type camera scratch buzzer coin ring notify heart thunder zip flap bounce jump land horn engine clock alarm whistle drum cymbal tada fail stab hit applause cheer crowdgasp crowdlaugh honk quack cluck caw hoot chirp bark yip growl meow purr hiss baa moo oink neigh peep ribbit crickets gasp sigh laugh giggle cry hmm hey yay grunt sneeze snore sniff ringing (in the ears, after a bang) noteG noteA noteB noteC (four soft piano notes for a tiny theme: `'0 noteG .8; 0.7 noteA .8; 1.4 noteB .8'`)

**Real silence** is the strongest effect: `hush: .5` half a second before the important sound.

**Voices.** `python make.py voices` makes trial voices with the computer's own speaker. For the real film the person makes one file per line, named by its number (`python make.py check` and the button **Voice list** show them): `stories/voices/<story>/1.01.wav` (mp3 works too). Then the beats take their length from the files; never set `d` shorter than the voice. Finished loudness is about -16 LUFS, right for YouTube.
Instructions for a voice AI, one per line: feeling + speed + one body word, under 100 characters: *"whispers, very fast, trying not to laugh"*. No words in capitals. Make the pauses with `gap`, not with dots.

## 13. Things of your own

If a place, thing, pose or movement is missing, define it **in the story file, above `film({`**. The engine stays untouched. This complete example runs (`stories/own.js`):

```js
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
```

**Pieces for places** (`k.put(x, z, degrees, 'piece', ...)`, `k.hang(x, y, z, degrees, 'piece', ...)`):
`land({x: 60, z: 60, height: (x, z) => 0, tex: Paint.lawn()})` ground, sizes in metres; `road(points, width, {tex, color})`; `patch(x, z, rx, rz, {color})`; `grass(number, [x0, x1], [z0, z1], {h, root, tip})`; `tree({h: 4, kind: 'round'|'pine', color})`; `bush(size, {flowers: [colours]})`; `flower(h, colour)`; `rock(size, colour)`; `hills(distance, height, colour)`; `cloud(x, y, z, size)`; `plankFence(length, h)`; `stoneWall(points, h)`; `gate(w, h, {open})`; `house({w, d, h, rise, wall, roof, door: {x: -.8}, windows: [{x: .7, y: 1.3, w: .8, h: .8}], chimney})`; `townhouse({w, floors, wall, shop, sign})`; `streetlamp(h, on)`; `haystack(r)`; `room({w, d, h, paper, low, floor, windows: [...], doors: [...], front})` (every window and door may say `wall: 'back'`, `'left'`, `'right'` or `'south'`; a fourth wall is added by itself); `table(w, d, h, colour, {round, cloth})`; `chair(colour)`; `sofa(w, colour)`; `bed(w, l, colour)`; `bench(w)`; `busseat(colour)`; `shelf(w, h, d, colour)`; `cabinet`; `fridge`; `stove(colour)`; `lampHang(y, colour)`; `floorlamp`; `rug(w, d, texture)`; `picture(w, h, drawing, frame)`; `clock(r, hour, minute)`; `plant(size)`; `blackboard`; `jar`; `window`; `door`.
**Textures:** `Paint.planks boards wallpaper stones roof lawn dirt cobble tiles cloth leaves bark rug drawing words plain`. **Free shapes:** `k.s({color, kind: 'matte'|'gloss'|'glow'}).box([x, y, z], [w, h, d], {r: round corner})`, `.ball(centre, radius)`, `.tube(points, t => radius)`, `.lathe(centre, [[radius, height], ...])`. Finish with `k.mark('name', x, z)` and `return finish(k, o, 'room' | 'noon' | ..., {stage: {c: [0, 1, 0], r: 4}})`. Chairs, sofas, beds and benches become seats by themselves.

**A pose** is a set of body numbers: `p: {bend, twist, lean, nod, turn, tilt, y (down), shrug}` in radians or metres, `A` both arms, `L` / `R` one arm: `{to: 'chin' | 'hip' | 'pocket' | 'cheek' | 'chest' | {o: out, u: up, f: forward}, hand: relax open flat fist point grip cup pinch peace thumb claw}`.
