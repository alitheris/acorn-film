---
name: acorn-film-style
description: 'Makes bright, colourful 3D cartoon films (MP4 with captions, music and sound) entirely with code: toon characters with thick coloured outlines who really act, painted places, a camera that whips, glides and pushes in, fast YouTube-style editing. Use this skill whenever the user wants an animated video, cartoon, animated story, "what if" or storytelling video, explainer with characters, animatic or storyboard, or wants to turn a story, script, scene list or SHOOTING PLAN into animation, even if they only say "animate this", "make scene 4", "same style as my film", "acorn style" or "make a video like this". The AI writes one short story file; the included engine draws, moves, films, cuts and sounds everything. Works in any AI: with tools it gives a finished MP4, in a plain chat it gives text for the studio page. Not for photo-real video or for editing filmed footage.'
---

# Acorn Toon: bright cartoon films made only of code

A film studio in one file. You write a short **story file**; the finished engine draws the people and places, moves the camera, acts, lights, cuts, adds captions, music and sound, and saves an MP4. No picture AI, no video AI, no downloaded models, no sound files (only the spoken voices come from outside).

## For the person who owns this file

1. Give this file to an AI together with your story or one scene of your plan, and say: **"Use this skill. Make scene 4."**
2. If the AI can run programs on a computer, it gives you the finished film.
3. If the AI can only chat, it gives you a **story text**. Open `studio.html` with a double click (Chrome or Edge), paste the text at the bottom, press **Use this story**, then **Play**, then **Save film**.
4. If the page finds mistakes, it lists them in plain words. Press **Copy this text for the AI**, paste it into the chat, and use the corrected text.
5. Your own voices: press **Voice list**, make one sound file per line with exactly that name (`4.01.wav`), and drop them all on the page. The film takes its timing from them.

---

## 1. Your job (from here on, "you" is the AI)

You are the writer, the director and the editor. You are not the programmer.

1. **Write one story file** (60 to 250 lines). Everything you may write is in sections 3 to 13.
2. **Do not read, retype, shorten or rewrite the engine.** It is about 500 KB long and finished. Reading it fills your memory and gains nothing.
3. **Use only words from the tables.** The engine never guesses: it stops and says which word it does not know, where, and what you probably meant. So: write, check, correct, repeat.
4. **Look before you deliver.** Make the storyboard and look at every picture. If you cannot see pictures, use `check`: it describes every picture in words and numbers.
5. **Never copy** characters, names, jokes or texts of another channel. A style is free, other people's figures are not.
6. **Tell the truth.** Say what you looked at and what you did not. You cannot hear the sound: say so, and ask the person to listen.

| You have | You do | The person gets |
|---|---|---|
| a computer with Python and Chrome or Edge | route A below | the finished MP4 and the story file |
| only a chat | route B below | the story text for `studio.html` |

## 2. Start

**Route A.** Copy the folder `film/` of this skill to your working folder (never work inside the skill folder). Then:

```bash
cd film
python make.py board stories/first.js
```

This draws 17 pictures of the example film into `out/first_board.png`. Look at it: bright cartoon people with thick dark outlines in soft painted places. If you see that, everything works.

| Command (`python make.py ...`) | What it makes |
|---|---|
| `board stories/x.js` | storyboard: one picture per beat, with time and text. Your most important tool |
| `check stories/x.js` | text report: times, who is where in every picture, brightness, colour, and a list of things to look at |
| `still stories/x.js 3.5 7.2` | single pictures at these seconds (separate them with spaces) |
| `sheet stories/x.js 3 5` | 12 pictures between second 3 and 5: check movement here |
| `film stories/x.js` | the MP4 with sound, in the size the story names (1920x1080) |
| `film stories/x.js --size 1280x720 --n 4` | a draft, three times as fast (`--size 640x360 --n 2` is the quickest) |
| `film stories/x.js --from 0 --to 10` | only a part |
| `sound stories/x.js` | only the soundtrack (WAV) |
| `voices stories/x.js` | trial voices from this computer, one file per line, in `stories/voices/x/` |

All results are in `out/`. `--n` is the number of moments averaged into one film frame: 8 is final quality (clean edges, soft shadows, real motion blur; a very fast wing or arm gets up to 24 by itself), 4 is a draft. Needed: Python 3.8 or newer, Chrome or Edge, and `ffmpeg` for the film. Without ffmpeg open `studio.html` and press **Save film**. Speed on an old graphics card (Radeon RX 560): a storyboard takes 15 to 30 seconds, one minute of film about 3 minutes as a 720p draft and about 10 minutes in final full HD. On a computer without a graphics card add `--soft`: the pictures are the same, but the start takes half a minute and one second of film at 960x540 with `--n 2` more than a minute. So make boards and stills there (`--n 1`), and let the person save the film in `studio.html` on their own computer.

**Route B (chat only).** Write the complete story file as **one code block**, starting with `film({` and ending with `});`. Then tell the person: *open studio.html, paste this at the bottom, press "Use this story", then Play.* If they paste back a list of mistakes, correct exactly those and give the **whole** file again, never only a piece.

## 3. The work, in order

| # | Do this | It is done when |
|---|---|---|
| 1 | Understand the story: who wants what, what is in the way, what turns around, what is the last picture | you can say it in two sentences |
| 2 | Write the spoken words (section 5) | every sentence is short, and the first one makes people curious |
| 3 | Cut the words into **beats**: one sentence = one action = one picture | no beat holds two ideas |
| 4 | Choose places (section 10) and cast (section 9); give every person one strong colour | you could tell all figures apart by their shape and colour alone |
| 5 | Write the story file. Copy the nearest recipe (section 7) for each beat instead of inventing | the file is complete |
| 6 | `board`: look at every picture and ask the five questions below | every picture answers them |
| 7 | `check` | it ends with "0 things to look at" and the numbers are inside the ranges |
| 8 | `sheet` for every beat with running, jumping, falling or a whip | the movement reads, nothing jumps |
| 9 | Voices: real files, or `voices` for a trial | the film takes its times from them; run `board` once more |
| 10 | `film` as a draft, make a `sheet` of the whole film, look at it | nothing surprises you |
| 11 | `film` in full size; look at the length and at some stills | the file plays, picture and sound have the same length |
| 12 | Give the person the MP4 and the story file, and say what is a placeholder and what you could not check | |

**Five questions for every picture**
1. Do I know within half a second where to look?
2. Can I see the eyes of the one who matters?
3. Does the body say the same as the words, or something funnier?
4. Is this picture clearly different from the one before: size, side or colour?
5. Is something alive besides the speaker: camera, hair, leaves, somebody reacting behind?

## 4. The story file

### 4.1 A complete small film

```js
film({
  title: 'The cake', size: [1920, 1080], fps: 24,
  cast: {
    mia: {age: 10, hair: 'ponytail auburn', eyes: 'green', top: 'hoodie salmon', bottom: 'jeans blue'},
    bo: {animal: 'dog', color: 'gold'},
    plate: {prop: 'bowl', color: 'sky'}
  },
  scenes: [
    {name: 'The crime', place: 'kitchen', music: 'sneaky',
      put: {mia: 'at right face bo pose hips feel angry look bo', bo: 'at left face mia pose sit feel proud', plate: 'at -.9,.95'},
      beats: [
        {say: 'Somebody ate the cake.', cam: {on: 'bo', size: 'ls', from: 20, move: 'push .3'}, do: {bo: '0.6 look camera; 0.7 feel worry'}},
        {say: 'Somebody with four legs.', cam: {on: 'mia', size: 'mcu', from: 25}, do: {mia: '0.8 look camera; 0.9 feel deadpan'}},
        {d: 1.4, cam: {on: ['bo', 'mia'], size: 'ls', from: 'south', move: 'push .2'}, do: {bo: '0.1 shiver; 0.5 look plate'}, fx: '0.4 sweat bo', sfx: '0.4 gulp'}
      ]}
  ]
});
```

Read it like this: a **film** has a **cast** and **scenes**. A scene is one place, with everybody **put** somewhere. A scene has **beats**. A beat is one spoken sentence (`say`) or a silent moment (`d` seconds), one camera (`cam`), and what everybody does (`do`).

### 4.2 Space

Metres. **x** goes to the right, **z** comes toward the camera, **y** goes up. The camera normally stands in the south and looks north, so an actor who faces `camera` or `south` looks at us. Every place has named spots ("marks", section 10): use those first. `at 1.2,.5` means x 1.2 and z .5.

A direction (after `face` or `turn`) can be: `camera`, the name of an actor, a mark, `x,z`, `left` and `right` (toward that mark; if there is none, that side of the picture), `south north east west`, `screen-left`, `screen-right`, `around` (half a turn), or degrees (0 = toward the camera, 90 = to the right of the picture).

### 4.3 Time

- With words, a beat lasts as long as its voice file (or words ÷ 4.2 seconds), plus .08 s before and .22 s after, but at least .9 s. Without words it lasts 1.2 s. `d: 2` sets the length yourself.
- A beat **with** `cam` is a new picture (a cut). A beat **without** `cam` stays in the same picture and goes on acting.
- In `do`, `fx` and `sfx` a number in front is the second inside the beat: `'0.6 look camera'`. `50%` means half of the beat. Separate orders with `;`.
- **The most important rule of acting:** in the first beat of a new picture, an order **without** a time is already true when the picture appears. An order **with** a time is something we **see happen**. Put the starting pose without a time and the reaction with a time.

### 4.4 All words

**film**: `title`, `size` ([1920, 1080]; for phones [1080, 1920]: boards, stills and film are tall then, and one person per picture works best), `fps` (24), `cast`, `scenes`, `captions` (true / false / `{per: 3, size: 1, y: .84, color: '#fff'}`), `pace` (words per second without voice files, 4.2), `mumble` (true: everybody without a voice file speaks cartoon mumble; false: nobody; normally only characters do, the narrator stays silent), `levels` (`{voice: 1, fx: .75, air: .5, music: .52}`), `voiceFolder`, `layerColors` (`{bangs: 'brown', glasses: 'brown', scarf: 'gold'}`), `shutter` (motion blur, .4).

**scene**

| Word | Meaning |
|---|---|
| `name`, `no` | a name for you; `no: 4` makes the voice lines count 4.01, 4.02 ... |
| `place`, `set` | where (section 10) and its options: `place: 'yard', set: {season: 'frost'}` |
| `put` | who is there: `{mia: 'at left face bo pose hips feel angry look bo hold cup'}`; add `hide` for somebody who comes later. A thing that is only ever held in a hand need not be in `put` |
| `beats` | the list of beats |
| `music`, `sound` | music style; background noise `'wind .5, birds .3'` (section 12) |
| `light` | another light than the place's own: morning noon golden autumn western dusk night cloudy snow room roomnight |
| `air` | what floats in the picture: dust snow rain leaves petals confetti fireflies sparks sparkles, with amount: `'rain 1.5'`, `'none'` |
| `colour` | strength of colour: 1 normal, .1 nearly grey, `[1, .1]` drains away during each beat |
| `marks` | own spots: `{hill: [2, -3]}` |
| `crowd`, `layers`, `bars`, `puffs: 0` | see beats; `puffs: 0` = no dust under running feet |

An actor in `put` can also be written long: `{at: [1, .4, 0], face: 'camera', pose: 'sit', feel: 'smug', scale: 1.2, life: .5}` (three numbers in `at` = with height; `life` = how much he breathes and sways, 1 normal, 0 like a photo).

**beat**

| Word | Meaning |
|---|---|
| `say`, `who` | the spoken words and who speaks. Without `who` it is the narrator |
| `cam` | the camera (section 6). No `cam` = the picture goes on |
| `how` | how we get to this camera: `cut` (normal), `whip` (a very fast pan, about .4 s), `glide` (a calm move, about .9 s). Whip and glide keep it one unbroken take |
| `do` | `{mia: 'feel shock; 0.3 jump', bo: 'wag'}` (4.5) |
| `d`, `lead`, `gap` | length; silence before and after the words |
| `fx` | drawn signs: `'0.2 ! mia; 0.5 hearts bo'` (section 11) |
| `sfx` | sounds: `'0.3 thud; 0.8 ding .5'` (number after = loudness) |
| `music` | change the music here: a style, `low`, `normal` or `stop` |
| `title` | big colourful letters over the picture |
| `black: 1` | a black picture |
| `in`, `out` | start or end softly: `'fade .5'`, `'white .4'`, `'iris .6'` |
| `snow` | "snow light": soft white light rises on a face: `'0.2 mia'`, `'mia stay'` |
| `hush` | the world goes silent from this second (`hush: .5`); only words and written `sfx` stay. Hush beats in a row are one unbroken silence. A very soft empty room stays under it by itself, so nobody thinks the film is broken |
| `quiet: 1` | no automatic sounds for signs and movements |
| `light`, `air`, `colour`, `crowd` | as in the scene, only for this beat; `crowd: 1` = the stadium jumps |
| `shake` | camera shock: `.4` or `[second, strength]`. Boom, crash, thud, slam and stomp shake by themselves |
| `layers` | things on our own eyes: `'bangs glasses scarf'`; `blow: 2` lets them fly away in 2 s; `layerTime: 1` how long they take to arrive |
| `bars: 1` | black bars above and below |
| `night: 1` | tells the checker that this picture is meant to be dark |
| `voice` | another file name for this line |

### 4.5 What actors can do (`do`)

| Order | Example |
|---|---|
| go somewhere: walk stroll march sneak run dash waddle tiptoe limp back slide skip + `to` | `walk to door`, `run to 2,.5 in 1.2`, `dash to mia`, `walk to gate via 1,2`, `walk to left x1.3`. People walk around each other by themselves (`walk to left straight` = they don't) |
| be somewhere at once (only at a cut) | `go -4,1.5 facing right` |
| jump or fly to a place | `jumpto sofa in .7`, `fly to bench` |
| feeling, pose | `feel shock`, `pose crossed`, `pose cover in .7` (slowly), `pose sit read` (two in one) (section 8) |
| look | `look mia`, `look camera`, `look up down left right away ahead none`, `look hands` (down at the own hands) |
| turn the body | `turn camera`, `turn bo` |
| a small movement ("gesture") | `nod`, `jump`, `shiver for 2`, `honk 1.2` (number = strength); animals also `bark`, `meow`, `baa`, `moo`, `quack`, `hoot` ... |
| things | `hold cup`, `hold key left`, `hold cake both`, `hold basket head` (balanced on the head), `give letter to mia`, `drop phone`. A thing glides from place to place by itself |
| others | `point bo`, `blink`, `spin`, `hide`, `show`, `wait` |

A shorthand works too: every pose, feeling and gesture may stand alone (`'shock; 0.3 facepalm'`). When a word is both a feeling and a pose, write `feel` or `pose`.

## 5. What makes people stay

These numbers were measured on a successful 22-minute cartoon talking film of this kind (every cut of the first three minutes, every pause, the colours of the whole film). Left: what it does. Right: what you aim for, because the engine can do more.

| | Measured | Your target |
|---|---|---|
| The opening | one unbroken camera take of 6.6 s that swings to every thing the narrator names; moves .3 to .6 s, stops .5 to 1.5 s | the same: `cut`, `whip`, `whip`, `glide` (recipe 1) |
| Length of a picture afterwards | mean 1.74 s, middle 1.48 s, one in ten under .9 s, longest 6.8 s | mean 1.6 to 2.2 s, longest under 7 s, and never three equal lengths in a row |
| Camera | a third of all pictures stand still, slow pushes in 29% | always a little alive; still only on purpose, for a dry joke |
| Speech | 250 words a minute, pauses of .3 to .4 s | the same (4.2 words per second) |
| First secret | the promise and the danger are clear after 9 s | under 8 s |
| Jokes | every 10 to 15 s | every 8 to 12 s, most of them silent reactions |
| Acting | heads, eyes and mouths; bodies nearly still | whole bodies: pose, reaction, weight, hair that follows |
| Sound | almost only the voice; an effect on one cut in four | music that changes with every scene, an effect on every action, real silence before the important thing |
| Brightness, colour | light .51, colour .40, 63% warm | light .50 to .68, colour .38 to .60, under 8% dark, under 75% warm, 2.5 or more colour families in one picture (average) |

### 5.1 The story

- **Speak to one person.** "You think your dog only says woof." Use *you*, present tense, simple words.
- **The first eight seconds** have three steps: something everybody believes; "but"; the secret and what is at stake. *Everybody thinks X. But Y. And if Z finds out, ...*
- **One sentence, one action, one picture.** 4 to 9 words. If a sentence has "and" or "because", make two beats.
- **Show the reaction, not the thing.** The face that sees the monster is stronger than the monster.
- **Promise, delay, pay.** Show a strange thing early (a key, a pepper mill, a hand always in the pocket), never explain it, and use it near the end.
- **Every 20 to 30 seconds something changes:** place, light, music, or who is winning.
- **Rule of three:** normal, normal, broken. The third one comes earlier or later than expected.
- **After every loud part a quiet one.** A joke needs a still picture that lasts half a second too long.
- **The last picture answers the first one:** same place, same camera, but something is different.

### 5.2 A plan for the first minute

| Second | What | How |
|---|---|---|
| 0 to 7 | the belief, the "but", the question | one unbroken take, 4 stops |
| 7 to 9 | the shock | a face, `mcu`, one sign (`!`), the music stops |
| 9 to 20 | what it means, first joke | cuts of 1.2 to 2.2 s, a wide picture first |
| 20 to 24 | dry reaction | locked camera, no words, 1.2 s |
| 24 to 45 | it gets worse: three steps, each faster | recipe 5 or 9 |
| 45 to 52 | silence, the true small thing | `hush` or `music: 'stop'`, slow push, recipe 7 |
| 52 to 60 | the new question | widest picture of the minute, new music |

## 6. Camera and cutting

`cam: {on: 'mia', size: 'ms', from: 20, move: 'push .3'}`

**on**: an actor, a thing, a mark, a list (`['mia', 'bo']` keeps all in the picture) or a point `[x, y, z]`. **part**: eyes face head mouth beak chest belly hips hands feet knees feather body.

| size | You see | Use it for | Lens |
|---|---|---|---|
| `xcu` | eyes or a detail | a secret, a threat | 70 |
| `cu` | the face | a feeling | 58 |
| `mcu` | head and chest | talking, the normal reaction | 50 |
| `ms` | to the hips | talking with hands | 42 |
| `mls` | nearly the whole body | standing jokes | 38 |
| `ls` | whole body and some floor | action, meeting | 34 |
| `wide` | the place, body small | "where are we", loneliness | 27 |
| `els` | the person as a dot | awe | 24 |

`tall: 2.4` sets the visible height in metres instead. `y: 1.2` sets the height the camera looks at (for marks and points). `lens`: a number, or `long` (flat, far away), `normal`, `wide`, `ultra`.

**from** = where the camera stands around the actor: `front` 0, `3q` 32, `side` 90, `back` 180, `backl`, `backr`, or degrees (0 = in front of the face, + = toward the actor's own left hand). For groups and places use the compass: `south` (the normal side of every place), `east`, `west`, `north`, or `'world 30'`. **up** = degrees above the eyes: 3 is normal, -4 makes somebody mighty, 20 makes somebody small, 60 is nearly from above.

**No room has a wrong side.** Put the camera wherever the story needs it: walls behind the camera vanish, and an empty chair, a plant or a railing between the lens and the person steps aside. Seen from the north, a room has a fourth wall with a door and pictures. A camera `on` a thing follows the hand that holds it.

**The camera never loses the actor.** However suddenly a head flies up, it stays in the picture. When a `push` gets very close, the hair may be cut at the top, chin and mouth never. A picture of a group (`on: ['tom', 'mia']`) opens until every face fits, also a tall man beside a small child, so `cu` with two people simply means "as close as possible". For a reveal start close on a detail and use `pull .4`: the beak first, then the angry eye (first shot of `stories/linda.js`).

| move | What it does | Number |
|---|---|---|
| (none) | `alive`: a hand-held breath, always good | |
| `push .3` | slowly closer: importance | part of the size |
| `pull .3` | slowly away: loneliness, the end | part of the size |
| `orbit 24` | around the person: a decision, a hero | degrees |
| `truck .35` | sideways: things in front slide past | part of the width |
| `crane 28` | up and over: the big picture opens | degrees |
| `rise .5`, `drop .5` | the frame climbs or sinks by this part of its height | part of the height |
| `vertigo 1.9` | the room stretches behind a still face: horror | strength |
| `hand .7` | shaky: chase, panic | strength |
| `locked` | absolutely still: dry jokes, "evidence" | |

More: `track: 1` moves along with a runner (automatic for big moves), `place: 'left'` puts the person on the left third (`right center farleft farright`), `over: 'tom'` looks over Tom's shoulder, `eyes: 'mia'` sees through Mia's eyes (`free: 1` = she looks around freely with her `look` orders), `focus: ['cake', 'mia', 1.0]` slides the sharpness from the cake to Mia at second 1.0, `blur: .9` softer background, `tilt: 8` crooked, `punch: [.35, 1.5]` a sudden zoom at .35 s, `time: .3` seconds of a whip or glide, `pos: [x, y, z]` a fixed camera position, `lag` how softly it follows, `clean: 0` and `cheat: 0` switch off two helpers (people step out of the way; heads turn a little toward us in side views).

**Rules of cutting**
1. The first picture of every new place is `ls` or `wide`, so we know where we are. Then go close.
2. From one picture to the next change the **size by two steps** or the **side by 30 degrees or more**. Otherwise it looks like a mistake.
3. Two people who talk: stay on one side of them. A looks right, B looks left.
4. Cut **on** a movement or right after the last word, never in the middle of nothing.
5. Fast things go left to right in a locked wide picture; then cut close.
6. The bigger the feeling, the closer and the calmer the camera.
7. When you repeat a place later, repeat the same `cam`. People feel it.
8. `whip` only 1 to 4 times per minute. `shake` only for real hits.

## 7. Recipes to copy

All of these run: see `stories/_recipes.js`. Change names, words and places.

**1. One unbroken opening take.** Cut, whip, whip, glide.
```js
{name: 'one take', place: 'kitchen', music: 'playful', put: {gran: 'at stove face camera feel calm', tom: 'at left face camera feel happy hold cup', cup: 'at left', bo: 'at right face camera pose sit'}, beats: [
  {say: 'This is Gran.', cam: {on: 'gran', size: 'mls', from: 14, move: 'push .3'}, do: {gran: '0.2 nod'}},
  {say: 'This is Tom.', how: 'whip', cam: {on: 'tom', size: 'ms', from: 18, move: 'push .3'}, do: {tom: '0.3 look camera; 0.4 hop'}},
  {say: 'This is Bo.', how: 'whip', cam: {on: 'bo', size: 'ls', from: -16, move: 'push .3'}, do: {bo: '0.3 wag'}},
  {say: 'And one of them ate the cake.', how: 'glide', cam: {on: ['tom', 'gran', 'bo'], size: 'ls', from: 'south', up: 7}, do: {gran: 'look tom', tom: 'look bo', bo: '0.4 look camera; 0.5 feel shock'}}]}
```
**2. Two people talk.** Over the shoulder, back, then both.
```js
{name: 'talk', place: 'livingroom', music: 'tender', put: {mia: 'at -.6,.8 face tom look tom', tom: 'at .6,.8 face mia look mia'}, beats: [
  {say: 'Did you eat it?', who: 'mia', cam: {on: 'mia', over: 'tom', size: 'ms'}, do: {mia: 'feel angry; pose hips'}},
  {say: 'Eat what?', who: 'tom', cam: {on: 'tom', over: 'mia', size: 'ms'}, do: {tom: 'feel sly; pose shrug'}},
  {d: 1.2, cam: {on: ['mia', 'tom'], size: 'ls', from: 'south', move: 'push .15'}, do: {mia: 'feel deadpan; 0.5 look camera', tom: '0.6 feel worry'}, fx: '0.5 sweat tom'}]}
```
**3. One, two, three.** The whole person, the face, the small true thing.
```js
{name: 'one two three', place: 'street', music: 'happy', put: {gran: 'at middle face camera pose hold hold letter feel think', letter: 'at middle'}, beats: [
  {say: 'One.', d: .9, cam: {on: 'gran', size: 'ls', from: 20}, sfx: '0 ding .5'},
  {say: 'Two.', d: .9, cam: {on: 'gran', size: 'cu', from: 8}, do: {gran: 'feel love'}, sfx: '0 ding .6'},
  {say: 'Three.', d: 1.3, cam: {on: 'letter', size: 'cu', from: 14, up: 18, move: 'push .3'}, sfx: '0 ding .7'}]}
```
**4. Reveal.** The detail first, then up, then the whole place.
```js
{name: 'reveal', place: 'forest', music: 'magic', put: {mia: 'at middle face camera feel awe look up'}, beats: [
  {say: 'She was not lost.', cam: {on: 'mia', part: 'feet', size: 'cu', from: 25, up: 6, tall: .5}},
  {say: 'She was exactly where she wanted to be.', cam: {on: 'mia', size: 'mcu', from: 20, move: 'rise'}, do: {mia: '1.0 feel joy'}},
  {d: 2.0, cam: {on: 'mia', size: 'els', from: 'south', up: 12, move: 'crane 14'}, do: {mia: '0.3 pose tada'}}]}
```
**5. Chase.** Wide and locked, then beside them, then low in front. (`go` puts the runners back at the start of each picture.)
```js
{name: 'chase', place: 'yard', music: 'chase', put: {tom: 'at -5.6,.7 face right feel shock', hen: 'at -7.2,.5 face right feel furious pose attack'}, beats: [
  {d: 1.7, cam: {on: [0, 1.5, .5], size: 'wide', tall: 5.2, from: 'south', move: 'locked'}, do: {tom: 'dash to 5.4,.6 in 1.9', hen: 'dash to 4.2,.4 in 1.9'}},
  {say: 'Never argue with a hen.', cam: {on: 'tom', size: 'ls', from: 70, track: 1, move: 'hand .5'}, do: {tom: 'go -4,.7 facing right; run to 5.6,.7 in 2.6', hen: 'go -5.6,.5 facing right; pose attack; run to 4.2,.5 in 2.6'}},
  {d: 1.3, cam: {on: 'tom', size: 'ms', from: 12, up: -4, track: 1, move: 'hand .7'}, do: {tom: 'go -3,.6 facing right; dash to 6,.6 in 1.8; feel scared', hen: 'go -4.5,.5 facing right; pose attack; dash to 4.6,.5 in 1.8'}, fx: '0 speed'}]}
```
**6. Dry joke.** A big sentence, a small answer, half a second too long.
```js
{name: 'joke', place: 'classroom', set: {board: '2 + 2 = 5'}, music: 'sneaky', put: {gran: 'at teacher face camera pose pointup feel proud', tom: 'at desk face board pose sit look gran'}, beats: [
  {say: 'Mathematics never lies.', who: 'gran', cam: {on: 'gran', size: 'ls', from: 'south', place: 'right', move: 'push .15'}, do: {gran: '0.8 pose show'}},
  {d: 1.4, music: 'stop', cam: {on: 'tom', size: 'mcu', from: 25}, do: {tom: 'feel deadpan; look gran; 0.5 look camera; 1.0 blink'}, sfx: '0.35 crickets'}]}
```
**7. The heart.** Slow push, snow light, no words.
```js
{name: 'heart', place: 'bridge', light: 'dusk', music: 'tender', put: {gran: 'at -.6,0 face mia feel calm look mia', mia: 'at .6,0 face gran feel sad look gran'}, beats: [
  {say: 'Then she said it.', cam: {on: ['gran', 'mia'], size: 'ms', from: 'south', up: 12, move: 'push .2'}, do: {gran: '0.4 pose offer'}},
  {d: 2.4, cam: {on: 'mia', size: 'mcu', from: 14, move: 'push .45'}, do: {mia: 'feel awe; 1.3 feel happy'}, snow: '.2 mia', sfx: '0.2 magic .5'}]}
```
**8. Through somebody's eyes**, then a sudden zoom.
```js
{name: 'eyes', place: 'hallway', music: 'suspense', put: {mia: 'at near face north look far', bo: 'at far face camera feel plead pose sit'}, beats: [
  {say: 'What I saw first...', d: 2.0, cam: {eyes: 'mia', free: 1, lens: 20}, do: {mia: 'look door; 0.9 look bo'}},
  {d: 1.0, cam: {on: 'bo', size: 'cu', from: 4, punch: [.35, 1.5]}, do: {bo: 'feel plead'}, sfx: '0.35 squeak'}]}
```
**9. The focus slides** from the thing to the person behind it.
```js
{name: 'focus', place: 'kitchen', set: {time: 'night'}, music: 'sneaky', put: {cake: 'at tabletop', mia: 'at 0,-.62 face camera pose sit feel sly look cake'}, beats: [
  {say: 'The cake was there. So was she.', d: 2.8, cam: {on: 'mia', size: 'mls', from: -8, up: 10, focus: ['cake', 'mia', 1.0], blur: .9}, do: {mia: '1.5 look camera'}}]}
```
**10. Black before the answer**, then the title.
```js
{name: 'answer', place: 'stage', set: {color: 'teal'}, music: 'suspense', put: {tom: 'at middle face camera feel worry pose hold'}, beats: [
  {say: 'And the answer is...', cam: {on: 'tom', size: 'ms', from: 0, move: 'push .5'}},
  {black: 1, d: .8, music: 'stop', sfx: '0.1 click'},
  {say: 'Bo.', d: 1.6, title: 'IT WAS BO', music: 'victory', cam: {on: 'tom', size: 'ls', from: 0}, do: {tom: 'pose victory; feel joy; 0.2 jump'}, fx: '0 rays'}]}
```
**11. The same picture through a year.** Keep one camera, change `set`.
```js
{name: 'frost', place: 'yard', set: {season: 'frost'}, music: 'chase', put: {tom: 'at 4,.8 face screen-left feel scared', hen: 'at 6,.6 face screen-left feel furious pose attack'}, beats: [
  {say: 'So he trained in the frost.', d: 1.6, cam: {on: 'middle', size: 'wide', from: 'south', up: 2.5, tall: 5.3, y: 1.75, move: 'locked'}, do: {tom: 'dash to -5.4,.3 in 1.8', hen: '0.1 dash to -4.6,.1 in 1.9'}}]}
```
**12. The colour leaves the world**, in a bus.
```js
{name: 'colour', place: 'bus', music: 'sad', put: {mia: 'at seat face right pose sit feel happy', tom: 'at seat2 face right pose sit look mia'}, beats: [
  {say: 'It was only six words.', cam: {on: ['mia', 'tom'], size: 'ms', from: 'south'}, do: {mia: 'look tom; 0.9 feel worry'}},
  {d: 2.6, colour: [1, .1], cam: {on: 'mia', size: 'mcu', from: 20, move: 'push .3'}, do: {mia: 'look ahead; feel worry; 0.8 feel sad'}},
  {d: 1.4, colour: .1, hush: .3, cam: {on: 'mia', size: 'ls', from: 'south', move: 'pull .3'}}]}
```

## 8. Acting

A good moment has three parts: **before** (a clear pose), **the hit** (a feeling and a movement within .1 s of each other), **after** (hold it, look at somebody). Write them in this order.

| Moment | Copy this |
|---|---|
| Hides a laugh behind the hand | `'feel laugh; 0.2 laugh .5; 0.6 pose cover; 1.1 look away'`; seen through his own eyes: `'look hands; 0.4 pose cover in .7'` |
| Sudden shock | `'feel calm; 0.4 feel shock; 0.4 take; 0.5 pose gasp'` and `fx: '0.45 !'` with the name |
| Slow understanding | `'look down; feel think; 0.6 look camera; 0.9 feel awe'` |
| Proud, then caught | `'pose proud; feel smug; 0.9 look mia; 1.1 feel worry; 1.1 pose stand'` |
| Sad | `'pose sad; feel sad; look down; 0.6 sigh'` with a slow `push` |
| Rage | `'pose angry; feel furious; 0.2 stomp; 0.6 shiver for .8'` |
| Joy | `'feel joy; pose cheer; 0.1 jump; 0.9 jump'` |
| Laughing together | `'feel laugh; laugh'`, the second person `'0.3 feel laugh; 0.3 laugh'` |
| Dry look at us | `'feel deadpan; 0.4 look camera; 0.9 blink'`, camera `locked` |
| Fear | `'pose scared; feel scared; shiver for 1.5; look door'` |
| Whispering a secret | `'pose whisper; feel sly; look bo'` |
| Falling in love | `'feel awe; 0.5 feel love; 0.6 sway'`, `snow` on the face |
| Sits up in bed | put `'at bed pose lie feel sleep'`, then `'0.3 pose sitfloor; 0.3 feel shock'` |
| Sits down | go there first: `'walk to sofa in 1; 1.1 pose sit'`; seats are found by themselves, he turns round and leaves room for others |
| Animal jumps on the sofa | `'0.2 jumpto sofa in .7; 1.0 pose sit'` |

- **Everybody in the picture acts.** The listener matters more than the speaker: give him a `look` and one reaction, .2 to .4 s later.
- **Eyes move first**, then the head, then the body. Order the `look` .1 s before the `turn`.
- One big movement per beat. Two make mud.
- Keep every person's own way: one always crosses the arms, one always leans forward.
- The body already breathes, blinks, follows through and squashes by itself. Do not order that.

**Feelings:** calm neutral deadpan happy joy laugh love awe wow proud smug sly sad cry plead worry scared shock surprise angry furious brave tired sleep think confused disgust pain dizzy focus

**Poses of people:** stand easy proud hips think crossed shrug cheer victory stop wave point pointup show offer shock gasp cover scared cheeks facepalm headhold sad angry fight coach call whisper listen lookout sneak hold shield holdup hug read phone sit sitfloor lie crouch kneel lean pocket sill write eat superhero tada sleep salute run brace

**Poses of birds:** stand proud stare sad scared attack wings honk sit sleep bow eat aside run think shock

**Poses of four-legged animals:** stand proud sad scared shock sit beg sleep play attack think eat rear happy cheer hold run

**Gestures (with their length in seconds):** nod .7, yes 1, no 1, jump .85, hop .36, bounce .55, take .9 (shock jump), double 1.15 (looks twice), gasp .75, sigh 1.5, laugh 1.4, shiver 1.2, stomp .5, clap 1, dodge .7, bow 1.3, lunge .6, recoil .6, lookaround 2, sneeze 1.1, punch .4, tap .9, sway 2.4, swell .8; animals: honk .62, flap 1, peck .55, hiss 1, bark .34, wag 1.5, sniff .8, shakeoff .9

**Ways to walk (metres per second):** walk 1.3, stroll .85, march 1.3, sneak .55, run 3.6, dash 6.2, waddle .8, tiptoe .6, limp .8, back .8 (backwards), slide 1.2 (no steps: also for cars), skip 1.9

## Where the other sections are

| Section | File | Read it when |
|---|---|---|
| 9 cast, 10 places, 11 signs, 12 sound and voices, 13 things of your own | `references/words.md` | always, before you write the story file |
| 14 the look in numbers, 15 when something looks wrong | `references/look_and_trouble.md` | a picture looks wrong, or somebody asks about the style |
| 16 the person's own film, 23 scenes | `references/film_bible.md` | only for their shooting plan (the girl, Grandma, Linda the goose) |
| the engine | `film/` | never read it; copy it and use it |
