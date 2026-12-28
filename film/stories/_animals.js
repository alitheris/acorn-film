/* every animal: standing, sitting, running, happy - for a quick look */
(() => {
  const A = ['dog', 'cat', 'goat', 'sheep', 'fox', 'rabbit', 'squirrel', 'bear', 'mouse', 'pig', 'horse', 'goose', 'duck', 'hen', 'crow', 'penguin', 'owl'], cast = {}, scenes = [];
  for (const a of A) { for (const n of [1, 2, 3]) cast[a + n] = {animal: a}; const H = {horse: 2.3, bear: 2.0, goat: 1.5, sheep: 1.45, pig: 1.3, dog: 1.35}[a] || 1.05, w = H * .52; scenes.push({name: a, place: 'meadow', put: {[a + 1]: `at ${-w},0 face 35`, [a + 2]: `at 0,0 face 20 pose sit`, [a + 3]: `at ${w},0 face 50 feel happy`}, beats: [{d: 1, title: '', cam: {on: 'middle', size: 'ls', tall: H, y: H * .40, from: 'south', up: 6, move: 'still', blur: .2}, do: {[a + 3]: `walk to ${w + .3},.1 in 1.0`}}]}); }
  film({title: 'Animals', size: [1280, 720], cast, scenes});
})();
