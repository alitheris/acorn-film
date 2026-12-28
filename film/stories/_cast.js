/* a line-up to check looks: python make.py board stories/_cast.js */
(() => {
  const P = {
    mia: {name: 'Mia', age: 9, hair: {style: 'ponytail', color: '#7a3f2a'}, top: {kind: 'tee', color: '#ffd23f'}, bottom: {kind: 'jeans', color: '#4f7fe0'}},
    leo: {name: 'Leo', age: 11, skin: '#b9764e', hair: {style: 'curls', color: '#2f2438'}, top: {kind: 'hoodie', color: '#ff6b57'}, bottom: {kind: 'shorts', color: '#3f5fb8'}},
    ana: {name: 'Ana', age: 28, hair: {style: 'long', color: '#d9803a', bangs: 1}, top: {kind: 'dress', color: '#35c9b0', pattern: 'dots', color2: '#ffffff'}, bottom: {kind: 'none'}, extras: [['earring', '#ffd23f']]},
    tom: {name: 'Tom', age: 38, skin: '#e8a878', belly: .6, hair: {style: 'short', color: '#4a2f3a'}, beard: 1, moustache: 1, top: {kind: 'shirt', color: '#ff9f43', pattern: 'check', color2: '#ffe0a0'}, bottom: {kind: 'trousers', color: '#5a4fae'}},
    zoe: {name: 'Zoe', age: 16, skin: '#8a5338', hair: {style: 'braids', color: '#2a2036'}, top: {kind: 'jacket', color: '#ff8fc0', inner: '#ffffff'}, bottom: {kind: 'skirt', color: '#7c5cff'}, extras: [['glasses', '#ffd23f']]},
    kim: {name: 'Kim', age: 5, hair: {style: 'bob', color: '#2f2438', bangs: 1}, top: {kind: 'overall', color: '#ff7a63', inner: '#fff3dc'}, bottom: {kind: 'none'}},
    baby: {name: 'Baby', age: 1, hair: {style: 'babycurl', color: '#d99a3f'}, top: {kind: 'tee', color: '#8fdcff'}, bottom: {kind: 'shorts', color: '#ffffff'}},
    gran: {name: 'Gran', age: 72, hair: {style: 'bun', color: '#e9dfe8'}, top: {kind: 'cardigan', color: '#a98bff', inner: '#fff3dc'}, bottom: {kind: 'skirt', color: '#5f4aa0'}, extras: [['glasses', '#ff6f91']]},
    ali: {name: 'Ali', age: 30, skin: '#d99a6a', hair: {style: 'neat', color: '#2f2438'}, top: {kind: 'sweater', color: '#4fc3f7', pattern: 'stripes', color2: '#ffffff'}, bottom: {kind: 'jeans', color: '#3f4f9a'}, extras: [['scarf', '#ff5f57']]},
    dog: {animal: 'dog', color: '#e8a050'}, cat: {animal: 'cat', color: '#8f8aa8'}, fox: {animal: 'fox'}
  };
  const C = ['#ffc93f', '#7ed0ff', '#ff9fb8', '#8fe07a', '#ffb05c', '#b8a0ff'], N = Object.keys(P);
  film({title: 'cast', size: [1280, 720], fps: 24, captions: false, cast: P, scenes: N.map((n, i) => ({name: n, place: 'stage', set: {color: C[i % 6]}, put: {[n]: 'middle face 12 feel happy'}, beats: [{d: 1, cam: {on: n, size: P[n].animal ? 'ls' : 'mcu', from: 'front', up: 3}}]}))});
})();
