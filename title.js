let heroPal;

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

const eating = t => {
  t %= EAT_T;
  for (const f of EATING) if ((t -= f[0]) < 0) return f;
  return EATING[0];
};

function heroTheo(rows, [, lift, bites, mood]) {
  const tip = [ -1.75, -2.05, -2.35, .9 ][lift < 0 ? 3 : lift], far = 48 - bites * 12, [x, y] = lift === 2 ? [ 16 - Math.cos(tip) * far, -23 - Math.sin(tip) * far ] : lift === 1 ? [ 48, 4 ] : lift < 0 ? [ 22, 50 ] : [ 42, 14 ];
  const pose = [ -3, -97, -.05, 26, 0, -20, 0, x, y, -14, 46, lift === 2 ? .1 : mood === "chew" ? -.01 : mood === "roll" ? -.12 : -.04, 0 ];
  const s = rows / 240 / MD, draw = c => {
    c.translate(0, -FLOOR);
    drawFighter(c, {
      ...newFighter(ROSTER[0], 0, 1),
      x: 0,
      y: 0,
      st: "free",
      pose: pose,
      mood: mood,
      arm: bites < 3 && "slice",
      bites: bites,
      tip: tip
    }, 1);
  };
  if (!heroPal) {
    heroPal = fifteen(ROSTER[0].look, [ draw ]);
    for (const k of [ ROSTER[0].look.eyes, "#ffb600", "#ffdb49", "#49b66d" ]) heroPal.cols.push(md(k));
  }
  return stamp(230 * s, 262 * s, 92 * s, 254 * s, c => {
    c.scale(s, s);
    draw(c);
  }, heroPal);
}

const DUSK = {
  cols: "#000000 #000024 #242449 #24246d #492492 #6d2492 #b6246d #db4949 #ff6d24 #ff9249 #ffb649 #ffdb92 #ffffff #6d0000 #920000 #b60024 #db2424 #ff4949 #ffdb00 #b66d00 #00496d #246db6 #6db6db #492449 #244924".split(" ").map(h => rgbOf(h)),
  lut: new Int16Array(4096).fill(-1)
};

const pix = (w, h, paint, pal = DUSK) => stamp(w / MD, h / MD, 0, 0, c => {
  c.scale(1 / MD, 1 / MD);
  paint(c);
}, pal, false);

function titleScene(w, h, tall, hero) {
  return pix(w, h, c => {
    const base = R0(h * (tall ? .56 : .84)), bands = [ "#000024", "#242449", "#24246d", "#492492", "#6d2492", "#b6246d", "#db4949", "#ff6d24", "#ff9249", "#ffb649" ], tops = [ 0, .16, .3, .44, .56, .67, .76, .84, .91, .96 ];
    bands.forEach((k, i) => {
      const y = R0(base * tops[i]);
      rect(c, 0, y, w, h - y, k);
      if (i) for (let x = 0; x < w; x += 2) {
        rect(c, x, y - 1, 1, 1, k);
        rect(c, x + 1, y - 3, 1, 1, k);
      }
    });
    for (let i = 0; i < w * .3; i++) rect(c, i * 97 % w, i * 53 % R0(base * .5), 1, 1, i % 6 ? "#6db6db" : "#ffffff");
    const sx = w * (tall ? .74 : .6), sr = h * (tall ? .1 : .2);
    dot(c, sx, base - sr * .7, sr, "#ffdb92");
    dot(c, sx, base - sr * .7, sr * .8, "#ffffff");
    for (let i = 0; i < 4; i++) rect(c, sx - sr * 1.6, base - sr * (1.2 - i * .3), sr * 3.2, 1 + i, bands[6 + (i >> 1)]);
    for (let i = 0; i < 9; i++) {
      const x = i * 83 % (w + 60) - 40, y = base * (.2 + i * 37 % 40 / 100), n = 30 + i * 29 % 50, k = y < base * .4 ? "#492492" : "#db4949";
      for (let j = 0; j < 4; j++) rect(c, x + j * 7 + (j & 1) * 5, y + j * 2, n - j * 9, 2, k);
    }
    for (let i = 0; i * 46 < w; i++) {
      const x = i * 46, bh = 30 + i * 37 % 34;
      rect(c, x, base - bh, 30, bh, "#492449");
      rect(c, x + 25, base - bh, 5, bh, "#242449");
      for (let y = base - bh + 4; y < base - 4; y += 6) for (let n = 0; n < 4; n++) rect(c, x + 3 + n * 6, y, 3, 3, (i * 7 + n * 3 + y) % 5 < 2 ? "#ffb649" : "#242449");
    }
    const K = "#000024", E = "#24246d", house = x => {
      poly(c, K, x, base, x, base - 18, x + 8, base - 27, x + 48, base - 27, x + 56, base - 18, x + 56, base);
      rect(c, x + 8, base - 27, 40, 1, E);
      rect(c, x + 14, base - 35, 7, 10, K);
      rect(c, x + 16, base - 42, 1, 8, K);
      rect(c, x + 13, base - 41, 7, 1, K);
      for (const a of [ 8, 24, 40 ]) rect(c, x + a, base - 13, 6, 6, (x + a) % 3 ? "#ffdb92" : "#ff9249");
    };
    for (let x = -20; x < w; x += 56) house(x);
    const tx = R0(w * (tall ? .1 : .7));
    poly(c, K, tx, base, tx, base - 62, tx + 3, base - 62, tx + 14, base - 76, tx + 25, base - 62, tx + 28, base - 62, tx + 28, base);
    poly(c, K, tx + 28, base - 28, tx + 38, base - 44, tx + 84, base - 44, tx + 92, base - 28, tx + 92, base);
    rect(c, tx + 38, base - 44, 46, 1, "#db4949");
    for (const [x, y] of [ [ 7, 52 ], [ 16, 52 ], [ 7, 34 ], [ 16, 34 ] ]) rect(c, tx + x, base - y, 4, 8, "#ff9249");
    for (let i = 0; i < 5; i++) rect(c, tx + 38 + i * 10, base - 20, 4, 9, "#ffdb92");
    rect(c, 0, base, w, h - base, "#242449");
    rect(c, 0, base, w, 2, K);
    for (let i = 0; i < w * (h - base) / 60; i++) {
      const y = base + 3 + R0(speck(i, 5.31) * (h - base)), x = R0(speck(i, 9.17) * w) - 4;
      rect(c, x, y, 4 + i % 9, 1, [ "#6d2492", "#b6246d", "#24246d", "#ff6d24", "#000024" ][i % 5]);
    }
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
