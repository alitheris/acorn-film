# The look in numbers, and when something looks wrong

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
