/* every feeling, pose and move with its name: python make.py board stories/_acting.js --cols 10 */
(() => {
  const mia = {age: 9, hair: {style: 'ponytail', color: '#7a3f2a'}, top: {kind: 'tee', color: '#ffd23f'}, bottom: {kind: 'jeans', color: '#4f7fe0'}}, set = {color: '#6fc7ff', rays: 0};
  const one = (say, act, cam, d = 1.2) => ({say, d, cam: {on: 'a', from: 16, ...cam}, do: {a: 'go 0,0 facing camera; pose stand; feel calm; ' + act}});
  const board = (name, cast, L) => ({name, place: 'stage', set, put: {a: {at: 'middle', face: 'camera'}}, beats: L});
  const P = Object.keys(POSE.person), F = Object.keys(FEEL), G = Object.keys(GESTURE), W = Object.keys(GAIT);
  film({title: 'acting', size: [640, 360], fps: 24, captions: false, cast: {a: mia}, scenes: [
    board('feelings', 0, F.map(n => one(n, 'feel ' + n, {size: 'cu', from: 8}))),
    board('poses', 0, P.map(n => one(n, 'pose ' + n + ' now', {size: 'ls'}))),
    board('moves', 0, G.map(n => one(n, '0.3 ' + n, {size: 'ls'}, .3 + GESTURE[n][0]))),
    board('gaits', 0, W.map(n => ({say: n, d: 1.4, cam: {on: 'a', size: 'ls', from: 'world 0', track: 1}, do: {a: 'go -1.2,0 facing right; pose stand; feel calm; ' + n + ' to 1.6,0'}})))
  ]});
})();
