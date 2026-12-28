# The person's own film

## 16. The person's own film: 23 scenes, 35 minutes

Use this section only for **their** film ("the shooting plan", the girl whose face stops people, Grandma, Linda the goose). For every other story skip it. Their shooting plan is always right; this table only translates it. The plan holds the numbers of the voice lines, not the words: ask for the words, or write placeholders and **say that they are placeholders**.

**Six rules, and how to write them**

| Rule | In the story file |
|---|---|
| 1. Her face is never shown: hands, back, shadow, closed smile, laugh as a shape against light. Never eyes and mouth together | cast `faceless: 1`; camera `from: 180`, `145`, `part: 'hands'`; the checker warns |
| 2. The picture is her disguise: bangs top 15%, glasses 12% each side, scarf bottom 15%. From outside in those years: black bars | `layers: 'bangs glasses scarf'` with `cam: {eyes: 'her', free: 1}`; `bars: 1` from outside |
| 3. Snow light: when somebody sees her, soft white light rises on the face, eyebrows up, mouth a little open, hands forget their job, 2 seconds | `snow: '.2 baker'`, `do: {baker: 'feel awe; pose hold'}`, `d: 2.2`; Oscar: `snow: 'oscar stay'` |
| 4. One, two, three: whole person, face, the small true thing | recipe 3 |
| 5. The click stops the world: all sound gone .5 s before. Grandma's right hand is always in her apron pocket. Never point at it | `hush: .5, sfx: '1 click'`; cast `keep: {right: 'pocket'}` |
| 6. The theme is G A B C, only three notes play; C first arrives in scene 18 | `sfx: '0 noteG .8; 0.7 noteA .8; 1.4 noteB .8'` whenever the theme is meant, with the music low or off; `noteC` only from scene 18 on |

**Words of the plan → words of the engine:** insert = `size: 'xcu'` or `cu` with `part` or on the thing; push in = `move: 'push .4'`; handheld = `move: 'hand .6'`; locked = `move: 'locked'`; her view = `cam: {eyes: 'her', free: 1}`; focus slides = `focus: ['mug', 'gran', 1.2]`; cut to black = `{black: 1, d: 3}`; white fills the screen = `out: 'white .5'`; the same shot again = keep the `cam` in a constant (`const WIDE = {...}`) and use it again; the camera sinks = `move: 'crane -14'`; from above = `up: 60`.

**Cast** (bright version of their figures)
```js
her:     {faceless: 1, age: 12, skin: 'light', hair: {style: 'bangs', color: '#5a3324', stray: 1, low: .02}, top: 'sweater navy', bottom: 'jeans blue', extras: [['scarf', 'gold']]},   // scarf only from scene 6
grandma: {age: 74, skin: 'light', hair: {style: 'bun', color: 'silver', stray: 1}, eyes: '#7d8fa8', nose: 'ball', top: {kind: 'cardigan', color: '#a4623c', inner: 'cream'}, bottom: 'skirt #5c6fb0', shoes: 'slipper red', extras: [['apron', '#6fb4ea']], keep: {right: 'pocket'}},
linda:   {animal: 'goose', black: 'left'},
baker:   {age: 50, build: 1.4, belly: .6, moustache: 1, hair: 'short brown', top: 'shirt cream', bottom: 'navy', extras: {apron: 'white', chef: 'white'}},
mailman: {age: 45, build: .82, height: 1.8, hair: 'short black', top: 'jacket navy', bottom: 'trousers navy', extras: [['cap', 'navy'], ['bag', 'brown']]},
oscar:   {age: 16, height: 1.76, build: .9, hair: 'curls black', top: 'hoodie grey', bottom: 'jeans blue'},
frankie: {age: 15, height: 1.48, hair: 'choppy black', top: {kind: 'shirt', color: 'magenta', pattern: 'zigzag', color2: 'yellow'}, bottom: 'jeans black'},
sloane:  {age: 11, hair: 'ponytail blonde', top: 'shirt white', bottom: 'skirt grey'},
child:   {age: 8, hair: 'braids brown', top: 'tee yellow', bottom: 'jeans blue', extras: [['glasses', 'brown']]},
photographer: {age: 85, hair: 'short white', top: 'jacket brown', bottom: 'trousers grey', extras: ['hat']}
```

| # | Scene (length) | place and options | Light, camera, sound | Watch out |
|---|---|---|---|---|
| 1 | Four Minutes Old (1:20) | `hospital`; flashes `stadium` | baby's view `eyes: 'baby', blur: .95`; locked wide for the people who freeze; drip | first snow light; white from the window = `out: 'white .5'`; title on black |
| 2 | The Oath (1:10) | `village` dusk (section 13), own hall, `kitchen` | crane down to the lit window; formal, centred, `locked`; creak | `layers: 'bangs'` arrive at the end; one `noteG` |
| 3 | Shyest Village (1:25) | `street`, `shop`, `kitchen` | morning; camera at 1 m height, `up: -4` | first one-two-three; first click with `hush` |
| 4 | Linda (0:50) | `yard` gold, then frost mud flowers hay | `western`; only `wide` or `xcu`; wind, creak | finished example: `stories/linda.js` |
| 5 | Eye Doctor (0:55) | own road or `meadow`; `livingroom` as practice | fast outside, `locked` inside; tick | `layers: 'bangs glasses'`; a pepper mill stands by the chart, never mention it |
| 6 | Picture Day (0:55) | `stage` with clouds (gym), `kitchen` night, `yard` through the seasons | `fx: 'flash'`, `out: 'white .4'` | she laughs from behind, against the lamp; scarf arrives |
| 7 | The Goats (1:05) | `yard`, `light: 'night'`, `air: 'rain 1.5'` | `hand .8`, still when Grandma comes; thunder, rain | 8 to 10 goats are enough; keep the five angles for scene 16 |
| 8 | Six Words (1:20) | `kitchen`, `livingroom`, `bus`, own corridor, `classroom` | colour drains; her own view with all layers; no camera movement in the class | sketch of 17 beats: `stories/sixwords.js`; the click does **not** come |
| 9 | The List (1:20) | `bedroom` night, `hallway`, `bridge` | `locked`, centred, like evidence photos; type, clock | recipe 9 from the mug to Grandma's eyes |
| 10 | That's Just His Face (1:35) | `bathroom`, `classroom`, `kitchen` | the camera begins to float: `orbit 8`, `push .2` | Oscar's snow light stays: `snow: 'oscar stay'` |
| 11 | Why Can I See? (1:30) | `meadow`, `light: 'cloudy'` | `blow: 2.5` with all layers; wind, then `hush` | widest picture of the film right after it |
| 12 | The Cookie Tin (3:20) | `kitchen` night | nearly no movement; clock loud | photo only in parts; clock silent for 2 s |
| 13 | One Day (2:25) | `street`, `shop`, `stage` white | gliding: `truck`, `glide`; too bright by the end | hold faces too long |
| 14 | Where Are Your Glasses? (1:35) | `street` night, steps = two `crate` | quiet, `alive`; fridge hum | real snow: `air: 'snow'` near the end |
| 15 | You're in Front of Her (0:50) | `kitchen`, `shop` | layers come back: `layers`, `layerTime: 1` | cardboard figure = `sign` seen from behind |
| 16 | Gate 4 (2:25) | `stadium`, `crowd: 1` | after the bang `hand .9`, close, no sky; riser | the same angles as scene 7 |
| 17 | One by One (1:10) | `stadium` | each layer goes with one note | end in total silence |
| 18 | The Fourth One (2:40) | `stadium`, `kitchen` | nothing moves until she laughs; `hush: true` | honk; laugh from behind; C arrives with full music |
| 19 | Before Lunch (1:25) | `stadium` day, `stage` | child's height; then a quick silly montage | rims back: `layers: 'glasses'` |
| 20 | What She Was Looking At (2:10) | `yard`, `bridge` golden | one long move from the mug to the real hair | photo gets wider: `move: 'pull .6'` |
| 21 | One Short (1:15) | `yard`, `light: 'golden'` | very close, sun behind; click like music | never show the number on the counter |
| 22 | The Mirror (1:40) | `hallway` | almost still; the house switches off one sound at a time | focus comes toward her and is interrupted by the goose |
| 23 | You (0:40) | `hallway`, then `bathroom` | slow `push .6`, darker and darker | black on "Help her.", `{black: 1, d: 3, hush: true}`, click, no music |

**Order for a long film:** one story file per scene (`no: 7` gives the lines 7.01, 7.02 ...), all scenes with the **same cast text**. Make the boards of all scenes first, then the voices, then the films, and join the MP4 files at the end:
```bash
ffmpeg -f concat -safe 0 -i list.txt -c copy film.mp4      # list.txt: one line per scene: file 'out/scene_01.mp4'
```
