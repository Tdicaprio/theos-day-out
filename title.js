const heroPal = {};

const EATING = (() => {
  const out = [], add = (t, lift, bites, mood) => out.push([ t, lift, bites, mood ]);
  for (let n = 0; n < 3; n++) {
    add(1.4, 0, n, "calm");
    add(.13, 1, n, "calm");
    add(.42, 2, n, "bite");
    add(.16, 1, n + 1, "chew");
    for (let i = 0; i < 6; i++) add(.26, n < 2 ? 0 : -1, n + 1, i % 2 ? "chew" : "calm");
  }
  add(.2, -1, 3, "calm");
  add(1.1, -1, 3, "roll");
  add(.16, -1, 0, "calm");
  return out;
})(), EAT_T = EATING.reduce((n, f) => n + f[0], 0);

const SNACKS = {
  pizza: {
    cols: [ "#ffb600", "#ffdb49", "#49b66d" ]
  },
  chicken: {
    size: .5,
    grip: [ 0, -2 ],
    at: n => [ -17 + n * 6, -42 ],
    tilt: [ .35, .1, -.35 ],
    cols: [ "#db6d24", "#924924", "#ffb649", "#ffffdb" ]
  },
  chips: {
    size: .52,
    grip: [ 0, -7 ],
    at: n => [ -3, -38 + n * 4 ],
    tilt: [ .1, -.1, -.45 ],
    cols: [ "#ffdb49", "#db9224", "#ffffff", "#db2424" ]
  },
  sandwich: {
    size: .5,
    grip: [ 0, -6 ],
    at: n => [ -23 + n * 13, -22 ],
    tilt: [ .1, 0, -.1 ],
    cols: [ "#ffdb92", "#b66d24", "#6db649", "#db2424", "#ffffdb" ]
  },
  burger: {
    size: .5,
    grip: [ 0, -7 ],
    at: n => [ -25 + n * 14, -19 ],
    tilt: [ .1, 0, -.1 ],
    cols: [ "#db9249", "#6d2424", "#6db649", "#ffdb00", "#ffdb92" ]
  },
  coffee: {
    drink: 1,
    size: .54,
    grip: [ 0, -5 ],
    at: () => [ -14, -34 ],
    tilt: [ 0, -.2, -.85 ],
    cols: [ "#ffffff", "#924924", "#b6b6db", "#ffdb92" ]
  },
  soda: {
    drink: 1,
    size: .52,
    grip: [ 0, -5 ],
    at: () => [ -9, -34 ],
    tilt: [ 0, -.2, -.95 ],
    cols: [ "#6d24b6", "#b66dff", "#ffffff", "#b6b6db" ]
  },
  tea: {
    drink: 1,
    size: .56,
    grip: [ 0, -4 ],
    at: () => [ -15, -24 ],
    tilt: [ 0, -.15, -.7 ],
    cols: [ "#ffffff", "#246ddb", "#92dbff", "#924924" ]
  }
};

let snack = "pizza";

function nextSnack() {
  let was;
  try {
    was = localStorage.getItem("theo-snack");
  } catch {}
  const all = Object.keys(SNACKS).filter(k => k !== was && k !== (was ? "" : snack));
  snack = all[Math.random() * all.length | 0];
  try {
    localStorage.setItem("theo-snack", snack);
  } catch {}
}

const eating = t => {
  t %= EAT_T;
  for (const f of EATING) if ((t -= f[0]) < 0) return f;
  return EATING[0];
};

function heroTheo(rows, [, lift, bites, mood], food = "pizza") {
  const own = SNACKS[food], up = lift < 0 ? 0 : lift;
  if (own.drink && mood === "chew") mood = "calm";
  const tip = own.at ? own.tilt[up] : [ -1.75, -2.05, -2.35, .9 ][lift < 0 ? 3 : lift], [ex, ey] = own.at ? own.at(bites).map((v, i) => v * own.size + own.grip[i]) : [ 0, 0 ], far = 33 - bites * 8, [x, y] = lift === 2 && own.at ? [ 17 - (ex * Math.cos(tip) - ey * Math.sin(tip)), -23 - (ex * Math.sin(tip) + ey * Math.cos(tip)) ] : lift === 2 ? [ 16 - Math.cos(tip) * far, -23 - Math.sin(tip) * far ] : lift === 1 ? [ 48, 4 ] : lift < 0 ? [ 22, 50 ] : [ 42, 14 ];
  const pose = [ -3, -97, -.05, 26, 0, -20, 0, x, y + (lift === 2 ? 6 : 0), 8, 80, lift === 2 ? .1 : mood === "chew" ? -.01 : mood === "roll" ? -.12 : -.04, 0 ];
  const s = rows / 240 / MD, draw = c => {
    c.translate(0, -FLOOR);
    drawFighter(c, {
      ...newFighter(ROSTER[0], 0, 1),
      x: 0,
      y: 0,
      st: "free",
      pose: pose,
      mood: mood,
      arm: bites < 3 && (own.at ? "snack" : "slice"),
      snack: food,
      bites: bites,
      tip: tip
    }, 1);
  };
  const pal = heroPal[food] ||= (() => {
    const p = fifteen(ROSTER[0].look, [ draw ]);
    for (const k of [ ROSTER[0].look.eyes, ...own.cols ]) p.cols.push(md(k));
    return p;
  })();
  return stamp(230 * s, 262 * s, 92 * s, 254 * s, c => {
    c.scale(s, s);
    draw(c);
  }, pal);
}

const DUSK = {
  cols: "#000000 #000024 #242449 #24246d #492492 #6d2492 #b6246d #db4949 #ff6d24 #ff9249 #ffb649 #ffdb92 #ffffff #6d0000 #920000 #b60024 #db2424 #ff4949 #ffdb00 #b66d00 #00496d #246db6 #6db6db #492449 #244924".split(" ").map(h => rgbOf(h)),
  lut: new Int16Array(4096).fill(-1)
};

const WAIT = {
  dunk: [ 30, 44 ],
  nettle: [ 24, 46 ],
  nan: [ 30, 40 ]
}, BUST = 142, BUSTS = {};

function cardArt(r, n) {
  return BUSTS[r.id + n] ||= (() => {
    let v;
    const s = n / BUST / MD;
    if (r.id === "theo") v = heroTheo(Math.round(s * MD * 240), EATING[0]); else {
      const [x, y] = WAIT[r.id] || [ 26, 46 ], pose = [ -3, -97, -.03, 26, 0, -20, 0, x, y, 8, 80, 0, 0 ], draw = c => {
        c.translate(0, -FLOOR);
        drawFighter(c, {
          ...newFighter(r, 0, 1),
          x: 0,
          y: 0,
          st: "free",
          pose: pose,
          mood: "calm"
        }, 1);
      };
      v = stamp(260 * s, 300 * s, 115 * s, 292 * s, c => {
        c.scale(s, s);
        draw(c);
      }, r.cardPal ||= fifteen(r.look, [ draw ]));
    }
    const d = v.getContext("2d").getImageData(0, 0, v.width, v.height).data, on = (x, y) => d[(y * v.width + x) * 4 + 3];
    let top = 0, l = v.width, e = 0;
    find: for (;;top++) for (let x = 0; x < v.width; x++) if (on(x, top)) break find;
    for (let y = top; y < Math.min(v.height, top + n); y++) for (let x = 0; x < v.width; x++) if (on(x, y)) {
      l = Math.min(l, x);
      e = Math.max(e, x);
    }
    const o = document.createElement("canvas");
    o.width = e - l + 1;
    o.height = n;
    o.getContext("2d").drawImage(v, -l, -top);
    return o;
  })();
}

const pix = (w, h, paint, pal = DUSK) => stamp(w / MD, h / MD, 0, 0, c => {
  c.scale(1 / MD, 1 / MD);
  paint(c);
}, pal, false);

function titleScene(w, h, tall, hero) {
  return pix(w, h, c => {
    const base = R0(h * (tall ? .56 : .84)), bands = [ "#000024", "#242449", "#24246d", "#492492", "#6d2492", "#b6246d", "#db4949", "#ff6d24", "#ff9249", "#ffb649" ], tops = [ 0, .16, .3, .44, .56, .67, .76, .84, .91, .96 ];
    const glow = base * (tall ? .8 : .66);
    bands.forEach((k, i) => {
      const y = R0(glow * tops[i]);
      rect(c, 0, y, w, h - y, k);
      if (i) for (let x = 0; x < w; x += 2) {
        rect(c, x, y - 1, 1, 1, k);
        rect(c, x + 1, y - 3, 1, 1, k);
      }
    });
    for (let i = 0; i < w * .3; i++) rect(c, i * 97 % w, i * 53 % R0(base * .5), 1, 1, i % 6 ? "#6db6db" : "#ffffff");
    const rise = h * (tall ? .2 : .36), sx = w * (tall ? .78 : .49), sr = h * (tall ? .1 : .2);
    dot(c, sx, base - rise, sr, "#ffdb92");
    dot(c, sx, base - rise, sr * .8, "#ffffff");
    for (let i = 0; i < 4; i++) rect(c, sx - sr * 1.6, base - rise - sr * (.5 - i * .3), sr * 3.2, 1 + i, bands[6 + (i >> 1)]);
    for (let i = 0; i < 9; i++) {
      const x = i * 83 % (w + 60) - 40, y = base * (.2 + i * 37 % 40 / 100), n = 30 + i * 29 % 50, k = y < base * .4 ? "#492492" : "#db4949";
      for (let j = 0; j < 4; j++) rect(c, x + j * 7 + (j & 1) * 5, y + j * 2, n - j * 9, 2, k);
    }
    rect(c, 0, base, w, h - base, "#242449");
    rect(c, 0, base, w, 2, "#000024");
    for (let i = 0; i < w * (h - base) / 60; i++) {
      const y = base + 3 + R0(speck(i, 5.31) * (h - base)), x = R0(speck(i, 9.17) * w) - 4;
      rect(c, x, y, 4 + i % 9, 1, [ "#6d2492", "#b6246d", "#24246d", "#ff6d24", "#000024" ][i % 5]);
    }
  });
}

function titleSlabs(w, h, tall, hero) {
  return pix(w, h, c => {
    const slab = (pts, a, b) => {
      c.save();
      c.beginPath();
      for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
      c.closePath();
      c.clip();
      rect(c, 0, 0, w, h, "#b60024");
      for (let y = -h; y < h * 2; y += 20) for (let x = -h; x < w; x += 20) {
        const u = x + y * .3, on = (x + y) / 20 & 1;
        if (on) poly(c, "#920000", u, y, u + 20, y, u + 26, y + 20, u + 6, y + 20);
      }
      c.restore();
      mark(c, "#000024", 9, ...a, ...b);
      mark(c, "#ffdb00", 5, ...a, ...b);
      mark(c, "#ffffff", 1, a[0], a[1] - 2, b[0], b[1] - 2);
    };
    if (tall) {
      if (hero) slab([ 0, h * .15, w, h * .02, w, h * .2, 0, h * .42 ], [ -9, h * .425 ], [ w + 9, h * .195 ]);
      slab([ 0, h * .9, w, h * .6, w, h, 0, h ], [ -9, h * .903 ], [ w + 9, h * .597 ]);
    } else {
      if (hero) slab([ 0, 0, w * .56, 0, 0, h * .6 ], [ w * .57, -6 ], [ -9, h * .61 ]);
      slab([ w * .3, h, w, h * .7, w, h ], [ w * .28, h + 6 ], [ w + 9, h * .69 ]);
    }
  });
}

const R0 = Math.round;

const TOWN = [ {
  s: .14,
  up: .25,
  from: 110,
  go: 2.4,
  haze: .42,
  row: [ [ () => roundabout, 1500, 130, 1500, 1, 1.3 ], [ () => roughwood, 2200, 0, 1240, 5, 1.45 ], [ () => peterPaul, 1700, 40, 1660, 7 ], [ () => quarryGreen, 1700, 0, 1500, 5 ], [ () => parkBrowPub, 1300, 0, 1290, 8 ] ]
}, {
  s: .16,
  up: .13,
  from: 0,
  go: 4.6,
  haze: .2,
  row: [ [ () => theWindmill, 1900, 150, 1500, 7 ], [ () => kirkbySuite, 2060, 0, 2060, 2 ], [ () => terraceA, 1575, 0, 1575, 0 ], [ () => oldWorks, 1300, 0, 1290, 4 ], [ () => kingfisher, 1500, 200, 1500, 8 ] ]
}, {
  s: .2,
  up: 0,
  from: 60,
  go: 8,
  haze: .04,
  row: [ [ () => thePub, 1560, 0, 1560, 0 ], [ () => stationFront, 760, 0, 740, 0 ], [ () => woksParade, 1704, 0, 1704, 0 ], [ () => boatSquare, 1500, 60, 1500, 2 ], [ () => theFantail, 1800, 0, 1800, 0 ], [ () => railwayPub, 2200, 0, 2200, 9 ] ]
} ];

const EVENING = {
  cols: [ ...DUSK.cols, ...GOLD ],
  lut: new Int16Array(4096).fill(-1)
}, HAZE = rgbOf("#49246d"), CROWN = 150;

function landmark([get, W, x0, x1, level, big = 1], s, haze) {
  s *= big;
  const n = 2, w = Math.floor((x1 - x0) * s), h = Math.ceil((452 + CROWN) * s), v = document.createElement("canvas");
  v.width = w * n;
  v.height = h * n;
  const c = v.getContext("2d", {
    willReadFrequently: true
  }), was = WALK, fit = boatFit, paint = get();
  c.scale(s * n, s * n);
  c.translate(-x0, CROWN);
  WALK = {
    ...WALKS[level],
    air: "golden"
  };
  boatFit = .8;
  if (paint === terraceA) {
    const y = -22, O = "#1a1226";
    poly(c, O, x0, y, x0 + 26, y - 92, x1 - 26, y - 92, x1, y);
    poly(c, "#4a3a5c", x0 + 10, y, x0 + 32, y - 84, x1 - 32, y - 84, x1 - 10, y);
    for (let j = 1; j < 6; j++) rect(c, x0 + 30 - j * 3, y - 84 + j * 14, x1 - x0 - 60 + j * 6, 3, O);
    for (let x = x0 + 150; x < x1; x += 392) {
      rect(c, x, y - 134, 62, 66, O);
      rect(c, x + 6, y - 128, 50, 58, "#8a4a3c");
      rect(c, x - 4, y - 134, 70, 12, O);
      for (const u of [ 10, 36 ]) {
        rect(c, x + u, y - 148, 16, 16, O);
        rect(c, x + u + 4, y - 145, 8, 12, "#b66d49");
      }
    }
  }
  try {
    paint(c, W);
    if (paint === theWindmill) for (const [x, y] of DOGS) {
      c.save();
      c.translate(x, y);
      c.scale(x < 900 ? 1.25 : -1.25, 1.25);
      alsatian(c, {
        bark: 0,
        legs: [ 0, 0, 0, 0 ]
      });
      c.restore();
    }
  } finally {
    WALK = was;
    boatFit = fit;
  }
  if (paint === boatSquare) {
    const im = c.getImageData(0, 0, w * n, h * n);
    golden(im.data);
    c.putImageData(im, 0, 0);
    c.save();
    c.translate(206 + 382 - 378 * .8, 444);
    c.scale(.8, .8);
    elephant(c);
    c.restore();
  }
  const d = c.getImageData(0, 0, w * n, h * n).data;
  if (paint !== boatSquare) golden(d);
  const o = document.createElement("canvas");
  o.width = w;
  o.height = h;
  const oc = o.getContext("2d"), im = oc.createImageData(w, h), q = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0, m = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = ((y * n + j) * w * n + x * n + i) * 4;
      if (d[k + 3] < 130) continue;
      r += d[k];
      g += d[k + 1];
      b += d[k + 2];
      m++;
    }
    if (m < 2) continue;
    const t = haze * (r + g > b * 3.4 && r > 215 * m ? .35 : 1);
    r = r / m * (1 - t) + HAZE[0] * t;
    g = g / m * (1 - t) + HAZE[1] * t;
    b = b / m * (1 - t) + HAZE[2] * t;
    const e = x + y & 1 ? 5 : -5;
    r = Math.max(0, Math.min(255, r + e));
    g = Math.max(0, Math.min(255, g + e));
    b = Math.max(0, Math.min(255, b + e));
    const key = r >> 4 << 8 | g >> 4 << 4 | b >> 4;
    let z = EVENING.lut[key];
    if (z < 0) z = EVENING.lut[key] = near(EVENING.cols, r, g, b);
    const u = EVENING.cols[z], k = (y * w + x) * 4;
    q[k] = u[0];
    q[k + 1] = u[1];
    q[k + 2] = u[2];
    q[k + 3] = 255;
  }
  oc.putImageData(im, 0, 0);
  return o;
}

function townRow(row) {
  const all = row.done ||= [];
  if (all.length < row.row.length) {
    all.push(landmark(row.row[all.length], row.s, row.haze));
    return null;
  }
  return row.pic ||= (() => {
    const v = document.createElement("canvas");
    v.width = all.reduce((n, a) => n + a.width, 0);
    v.height = Math.max(...all.map(a => a.height));
    const c = v.getContext("2d");
    let x = 0;
    for (const a of all) {
      c.drawImage(a, x, v.height - a.height);
      x += a.width;
    }
    const d = c.getImageData(0, 0, v.width, v.height).data;
    let top = 0;
    while (top < v.height * v.width && !d[top * 4 + 3]) top++;
    top = Math.floor(top / v.width);
    const o = document.createElement("canvas");
    o.width = v.width;
    o.height = v.height - top;
    o.getContext("2d").drawImage(v, 0, -top);
    return o;
  })();
}

const GLYPHS = {
  T: [ "#########", "#########", "#########", "...###...", "...###...", "...###...", "...###...", "...###...", "...###..." ],
  H: [ "###...###", "###...###", "###...###", "#########", "#########", "#########", "###...###", "###...###", "###...###" ],
  E: [ "########", "########", "###.....", "######..", "######..", "###.....", "###.....", "########", "########" ],
  O: [ "..#####..", ".#######.", "####.####", "###...###", "###...###", "###...###", "####.####", ".#######.", "..#####.." ],
  S: [ ".#######", "########", "###.....", "#######.", "########", ".#######", ".....###", "########", "#######." ],
  D: [ "#######..", "########.", "###..####", "###...###", "###...###", "###...###", "###..####", "########.", "#######.." ],
  A: [ "...###...", "..#####..", "..#####..", ".###.###.", ".###.###.", "#########", "#########", "###...###", "###...###" ],
  Y: [ "###...###", "###...###", ".###.###.", ".#######.", "..#####..", "...###...", "...###...", "...###...", "...###..." ],
  U: [ "###...###", "###...###", "###...###", "###...###", "###...###", "###...###", "####.####", ".#######.", "..#####.." ],
  "'": [ "###", "###", ".##", ".#.", "...", "...", "...", "...", "..." ],
  " ": Array(9).fill("...")
};

const LOGO_W = 78, LOGO_H = 30;

function titleLogo(k) {
  const w = LOGO_W * k, h = LOGO_H * k, v = document.createElement("canvas");
  v.width = w;
  v.height = h;
  const c = v.getContext("2d"), cells = [];
  const word = (s, x, y, m) => {
    for (const ch of s) {
      const g = GLYPHS[ch];
      if (ch === "0") {
        cells.push([ x, y, m, 0, 0, 1 ]);
        x += 10 * m;
        continue;
      }
      g.forEach((row, j) => [ ...row ].forEach((q, i) => q === "#" && cells.push([ x, y, m, i, j ])));
      x += (g[0].length + 1) * m;
    }
  };
  word("THEO'S", 4, 2, 1);
  word("DAY 0UT", 6, 14, 1);
  const lean = y => R0((LOGO_H - y) * k * .16), sq = (dx, dy, g, col) => {
    for (const [x, y, m, i, j, pie] of cells) {
      if (pie) {
        dot(c, (x + 4.5) * k + lean(y + 4.5) + dx, (y + 4.5) * k + dy, 5 * k + g, typeof col === "function" ? "#db9249" : col);
        continue;
      }
      c.fillStyle = typeof col === "function" ? col(j) : col;
      c.fillRect((x + i * m) * k + lean(y + j * m) + dx - g, (y + j * m) * k + dy - g, m * k + g * 2, m * k + g * 2);
    }
  };
  const o = Math.max(1, R0(k * .5));
  sq(o * 2, o * 3, o * 2, "#000024");
  sq(0, 0, o * 2, "#000024");
  for (let i = 3; i > 0; i--) sq(R0(o * i * .5), o * i, 0, i > 1 ? "#6d0000" : "#b60024");
  sq(0, 0, o, "#ffffff");
  sq(0, 0, 0, j => [ "#ffffb6", "#ffff6d", "#ffdb24", "#ffdb00", "#ffb600", "#ff9200", "#ff6d00", "#ff4900", "#db2400" ][j]);
  for (const [x, y, , , , pie] of cells) if (pie) {
    const X = (x + 4.5) * k + lean(y + 4.5), Y = (y + 4.5) * k;
    dot(c, X, Y, 4.9 * k, "#b66d24");
    dot(c, X, Y, 4 * k, "#ffb600");
    dot(c, X - k * .4, Y - k * .5, 3.1 * k, "#ffdb49");
    for (const [a, b] of [ [ -2, -1.6 ], [ 1.4, -2.2 ], [ 2.2, 1 ], [ -1, 2 ], [ .1, -.1 ] ]) {
      dot(c, X + a * k, Y + b * k, .95 * k, "#920000");
      dot(c, X + a * k - k * .15, Y + b * k - k * .15, .66 * k, "#ff4924");
    }
  }
  const im = c.getImageData(0, 0, w, h), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0;
  for (let i = 0; i < d.length; i++) if (i % 4 < 3) d[i] = snap(d[i]);
  c.putImageData(im, 0, 0);
  return v;
}

const picURL = (w, h, paint) => {
  const v = document.createElement("canvas");
  v.width = w;
  v.height = h;
  const c = v.getContext("2d");
  paint((x, y, col) => {
    c.fillStyle = col;
    c.fillRect(x, y, 1, 1);
  });
  return `url(${v.toDataURL()})`;
};

const roundPic = (n, [hi, mid, low]) => picURL(n, n, put => {
  const r = n / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = x + .5 - r, b = y + .5 - r, q = Math.hypot(a, b);
    if (q > r) continue;
    const t = a + b * 1.6;
    put(x, y, q > r - 1.6 ? "#000024" : q > r - 2.7 && t < 0 ? "#ffffff" : q > r - 4 ? t < 0 ? hi : low : t < -r * .75 ? hi : t > r * 1.05 || t > r * .8 && x + y & 1 ? low : mid);
  }
});

const drawnPic = (rows, cols) => picURL(rows[0].length, rows.length, put => rows.forEach((r, y) => [ ...r ].forEach((k, x) => cols[k] && put(x, y, cols[k]))));

const STAR = [ "....#....", "....#....", "...###...", "#########", ".#######.", "..#####..", "..#####..", ".##...##.", ".#.....#." ], SLICE = [ ".###..........", "#ccc###.......", "#cyyyyy###....", "#cyrryyyyy##..", "#cyrryyrryyy#.", "#cyyyyyrryy##.", "#cyrryyyy##...", "#cyrryy##.....", "#cyyy##.......", "#cc##.........", ".##..........." ];

PROPS.snack = (c, f) => {
  const K = "#1a1226", s = ramp("#ecb997"), n = f.bites, round = (x, y, a, b, q, l = 5) => {
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, TAU);
    if (l) {
      c.strokeStyle = K;
      c.lineWidth = l;
      c.stroke();
    }
    c.fillStyle = q;
    c.fill();
  };
  const {size: size, grip: grip} = SNACKS[f.snack];
  c.rotate(f.tip);
  c.save();
  c.translate(...grip);
  c.scale(size, size);
  const bitten = (edge, y) => {
    if (!n) return;
    c.beginPath();
    c.rect(edge - 1, -80, 120, 160);
    c.clip();
    c.beginPath();
    c.rect(-99, -99, 240, 240);
    for (const o of [ -26, -13, 0, 13 ]) c.moveTo(edge + 6.4, y + o), c.arc(edge, y + o, 6.4, 0, TAU, true), 
    c.closePath();
    c.clip("evenodd");
  };
  ({
    chicken() {
      mark(c, K, 13, 2, 14, 0, -14);
      mark(c, "#ffffdb", 7, 2, 14, 0, -14);
      for (const x of [ -2, 6 ]) round(x, 16, 4.5, 4, "#ffffdb", 4);
      bitten2();
      shape(c, "#db6d24", K, -8, -12, -24, -26, -17, -44, -4, -58, 12, -46, 24, -28, 10, -12, 2, -6, -8, -12);
      shape(c, "#ffb649", null, -10, -24, -16, -36, -8, -46, 0, -50, 2, -44, -8, -36, -10, -24);
      for (const [x, y] of [ [ 4, -38 ], [ 10, -28 ], [ 0, -24 ], [ 8, -46 ] ]) rect(c, x, y, 5, 4, "#924924");
    },
    chips() {
      for (let i = 0; i < 9; i++) {
        const l = 22 + i * 7 % 13 - n * 7 * (i % 3 ? 1 : .5), x = -14 + i * 3.6;
        if (l < 6) continue;
        mark(c, K, 8, x, -10, x + (i - 4) * 1.4, -12 - l);
      }
      for (let i = 0; i < 9; i++) {
        const l = 22 + i * 7 % 13 - n * 7 * (i % 3 ? 1 : .5), x = -14 + i * 3.6;
        if (l < 6) continue;
        mark(c, i % 2 ? "#ffdb49" : "#db9224", 4.4, x, -10, x + (i - 4) * 1.4, -12 - l);
      }
      poly(c, K, -23, -16, 23, -16, 10, 20, -8, 20);
      poly(c, "#ffffff", -19, -13, 19, -13, 7, 17, -5, 17);
      poly(c, "#db2424", -15, -6, 16, -6, 14, 0, -13, 0);
    },
    sandwich() {
      bitten(-24 + n * 13, -20);
      poly(c, K, -28, -8, 26, -8, 26, -50);
      poly(c, "#b66d24", -22, -11, 23, -11, 23, -45);
      poly(c, "#ffdb92", -12, -14, 20, -14, 20, -38);
      poly(c, K, -30, -14, 28, -14, 28, 3, -30, 3);
      rect(c, -26, -12, 51, 4, "#6db649");
      rect(c, -26, -8, 51, 4, "#db2424");
      rect(c, -26, -4, 51, 4, "#ffdb92");
    },
    burger() {
      bitten(-26 + n * 14, -18);
      c.beginPath();
      c.roundRect(-27, -12, 54, 15, 6);
      c.fillStyle = K;
      c.fill();
      c.beginPath();
      c.roundRect(-24, -9, 48, 9, 4);
      c.fillStyle = "#db9249";
      c.fill();
      rect(c, -29, -21, 58, 11, K);
      rect(c, -26, -18, 52, 7, "#6d2424");
      for (let i = 0; i < 6; i++) dot(c, -23 + i * 9.2, -21, 4.5, "#6db649");
      poly(c, "#ffdb00", -12, -20, 12, -20, 2, -10);
      c.beginPath();
      c.ellipse(0, -23, 27, 20, 0, Math.PI, TAU);
      c.closePath();
      c.strokeStyle = K;
      c.lineWidth = 6;
      c.stroke();
      c.fillStyle = "#db9249";
      c.fill();
      mark(c, "#ffdb92", 4, -17, -30, -12, -38, 0, -39);
      for (const [x, y] of [ [ 4, -34 ], [ 12, -30 ], [ -4, -31 ] ]) rect(c, x, y, 4, 3, "#ffdb92");
    },
    coffee() {
      steam(-44);
      poly(c, K, -17, -36, 17, -36, 13, 18, -13, 18);
      poly(c, "#ffffff", -13, -30, 13, -30, 10, 15, -10, 15);
      poly(c, "#b6b6db", 5, -30, 13, -30, 10, 15, 4, 15);
      poly(c, "#924924", -12, -20, 12, -20, 10.5, 4, -10.5, 4);
      rect(c, -18, -39, 36, 9, K);
      rect(c, -15, -37, 30, 5, "#ffffff");
    },
    soda() {
      c.beginPath();
      c.roundRect(-14, -36, 28, 54, 6);
      c.fillStyle = K;
      c.fill();
      rect(c, -11, -29, 22, 41, "#6d24b6");
      rect(c, -11, -29, 6, 41, "#b66dff");
      rect(c, -9, -33, 18, 4, "#b6b6db");
      rect(c, -9, 12, 18, 3, "#b6b6db");
      for (const [x, y] of [ [ 0, -21 ], [ 6, -21 ], [ 3, -16 ] ]) dot(c, x, y, 3.6, "#ffffff");
      mark(c, "#ffffff", 2.5, 3, -25, 5, -28);
      mark(c, K, 4, -2, -36, 5, -39);
    },
    tea() {
      steam(-34);
      c.beginPath();
      c.arc(17, -6, 9, 0, TAU);
      c.strokeStyle = K;
      c.lineWidth = 10;
      c.stroke();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 5;
      c.stroke();
      rect(c, -18, -26, 36, 42, K);
      rect(c, -15, -23, 30, 36, "#ffffff");
      rect(c, -15, -23, 30, 4, "#924924");
      rect(c, -15, -12, 30, 6, "#246ddb");
      rect(c, -15, -3, 30, 6, "#246ddb");
      rect(c, -15, 6, 30, 4, "#92dbff");
    }
  })[f.snack]();
  function bitten2() {
    if (!n) return;
    c.beginPath();
    c.rect(-60, -90, 120, 130);
    c.arc(-27 + n * 6, -38, 11, 0, TAU, true);
    c.closePath();
    c.moveTo(-10 + n * 6, -58 + n * 3);
    c.arc(-20 + n * 6, -58 + n * 3, 10, 0, TAU, true);
    c.clip("evenodd");
  }
  function steam(y) {
    if (f.tip < -.5) return;
    for (const x of [ -6, 6 ]) mark(c, "#ffffff", 3, x, y, x - 5, y - 8, x + 1, y - 17);
  }
  c.restore();
  for (let i = 0; i < 3; i++) {
    rect(c, -5, -5 + i * 4.6, 10, 4.8, s[0]);
    rect(c, -4, -4.2 + i * 4.6, 8, 3.4, s[3]);
  }
};
