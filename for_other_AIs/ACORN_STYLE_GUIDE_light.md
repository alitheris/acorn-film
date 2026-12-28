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

**This is the light version: the guide without the engine.** It is made for chats, so work by route B. If you do have a computer with Python, ask the person for the full file `ACORN_STYLE_SKILL.md` (it also holds the engine), or use the folder `film/` if it is already there. Then:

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

## 14. The look in numbers

You need this section only to explain the style, to judge a picture, or to build the same style with other tools.

**The idea in one sentence:** the *place* is a soft painting without outlines; the *characters* are flat, bright and sharp with thick coloured outlines; both stand in the same light and the same air.

| Part | Numbers |
|---|---|
| Picture | 1920x1080, 24 frames per second, each frame the average of 8 moments (up to 24 when a limb flies fast) inside a shutter of .4 frame: soft edges, soft shadows, true motion blur. A frame never mixes two pictures at a cut |
| Bodies | head 1/2 of the height (baby) to 1/3.3 (adult); eyes wide apart and low in the face; hands big; no realistic noses |
| Eyes | iris in two tones, dark ring, big white light upper left, small one lower right, glow at the bottom; pupils grow with love and awe, shrink with shock |
| Outline | not black: plum `#2a1247` mixed with 30% of the object's own colour; .0125 m thick in space, but never under 1.1 and never over 11 pixels at 1080p; thinner on small parts |
| Character shading | two tones only: light = colour x lamp; shadow = colour x violet (`#a883d8` to `#b9b6ea`, by place); the step is .13 wide (soft but clear); skin gets a warm red band exactly on the step; edges in the light get a clean rim of light; hair one zigzag shine |
| Character lamp | its own lamp 30 to 58 degrees beside the lens and 24 to 46 degrees high, always on the same side as the sun; only characters throw shadows on characters |
| Place | painted textures, warm sun, blue sky light from above, warm light from below, violet in the corners, a brush filter that turns small details into strokes, everything behind the actor softly out of focus, sun beams, light fog in the distance |
| Colour | the palest colours are lifted ("vivid" .30), white never burns out, shadows go to violet, never to grey or black |
| Air | something always floats: dust, petals, snow; hair, scarfs and leaves move in the wind |
| Camera | always moves a little; starts and stops softly; whips overshoot a little |

**Light moods** (sun colour / shadow colour / sky): morning `#fff0c8` / `#b7a6ee` / `#3fa3f5`; noon `#fffaf0` / `#a9a8f0` / `#2f97f5`; golden `#ffc878` / `#a883d8`; snow `#ffeeda` / `#a9b4f4` / `#7fb2f2`; room `#ffe3a6` / `#b69be6`; room at night `#ffd08a` / `#a884dc` / `#1c2370`.

**A palette that always works:** coral `#ff7a59`, sun `#ffd23f`, mint `#5fc2b0`, sky `#4fc3f7`, violet `#7c5cff`, cream `#fff3dc`, plum `#2a1247` for lines. Give the hero coral or yellow and the place mint, blue or violet, so that the hero jumps out.

**If you must use a picture or video AI instead** (for a thumbnail, for example), paste this before the description: *"Bright 3D cartoon film still, soft painted background without outlines and slightly out of focus, characters with big round heads, large shiny eyes, flat bright colours with one clean violet shadow step, thick dark plum outlines, thin warm rim light, light rays, floating dust, coral, yellow, mint, sky blue and violet, cheerful, 16:9, no text."*

## 15. When something looks wrong

| You see | Reason | Do this |
|---|---|---|
| "unknown word", "I do not know the spot" | a word that is not in the tables | take the word it suggests |
| Everybody stands stiffly | poses without reactions | add one timed `feel` and one gesture per beat |
| The change of pose is not visible | it has no time, so it was already true at the cut | give it a time: `0.4 pose gasp` |
| We see the back of a head | `from` counts from the actor's own face, or he looks away | `from: 20`, or `look camera`, or `from: 'south'` |
| Somebody stands in the way | two people in one line, or a table in front | `from` 25 degrees more, or move him in `put`. (Walls, empty chairs, plants and railings step aside by themselves) |
| Two pictures feel like a mistake | the size and side hardly change | two sizes closer, or 30 degrees to the side |
| It feels slow | pictures over 2.5 s without a change | split the sentence, or add a reaction |
| It feels hectic | everything moves and shouts | one locked picture of 1.2 s, music `low` |
| "dark picture" | night place, hero in the dark | a lamp near him, or `night: 1` if it is wanted |
| Too grey | grey clothes in a grey place | stronger clothes, or another `light` |
| Too warm (over 75%) | wood, skin, sunset together | mint, blue or violet place or clothes |
| "too fast to say" | too many words for `d` | remove `d`, or cut words |
| Feet slide | the distance does not fit the time | leave out `in ...` and let the gait decide |
| A person is far too big in front | he walks past the lens | keep 1.5 m away from the camera's side, or use `ls` |
| The film stops with an error | a mistake in the story file | read the message: it names scene and beat |
| Nothing is drawn at all | the browser has no WebGL2 | a current Chrome or Edge, or `--soft` |

`check` also warns: behind the camera, outside the picture, a head that leaves the picture for a moment (with the second), head cut at the top, face turned away, very small for such a short beat, a face that must not be seen.

**What this engine cannot do** (say it honestly and plan around it): real people, real brands, photo look; fingers that knit or write exactly; fighting or hugging with real contact (show it with a cut and a sound); water with splashes, cloth simulation; crowds that walk as single persons (the stadium crowd bounces and turns, about ten full actors per picture are fine); lips that form exact letters (the mouth follows the loudness of the voice).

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
