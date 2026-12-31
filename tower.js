AIR.storm = {
  ...AIR.dusk,
  id: "storm",
  dusk: 0,
  dry: 0,
  rain: 1,
  storm: 1
};

const INK8 = "#0a0c22", stormSky = c => {
  [ [ "#000024", 0 ], [ "#0c0c30", 90 ], [ "#242449", 190 ], [ "#34305c", 280 ], [ "#49496d", 350 ] ].forEach(([k, y]) => rect(c, 0, y, 1400, 470 - y, k));
  for (let i = 0; i < 34; i++) {
    const x = i * 397 % 1500 - 90, y = 20 + i * 83 % 330, w = 150 + i * 71 % 230;
    for (let j = 0; j < 4; j++) rect(c, x + j * 26 + (j & 1) * 18, y + j * 7.5, w - j * 26, 7.5, y > 230 ? j ? "#34305c" : "#5a5a80" : j ? "#1a1a40" : "#34345c");
  }
  for (let i = 0; i < 4; i++) {
    const x = 150 + i * 330, h = 150 + i % 2 * 26;
    pylon8(c, x, 430, h, "#141436", 3);
    for (const u of [ -.3, .3 ]) for (const v of [ .72, .86 ]) {
      c.strokeStyle = "#141436";
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x + h * u, 430 - h * v);
      c.quadraticCurveTo(x + h * u + 165, 430 - h * v + 40, x + h * u + 330, 430 - h * v);
      c.stroke();
    }
  }
  for (let i = 0; i < 20; i++) {
    const x = i * 73 - 20, y = 388 + i * 37 % 20;
    poly(c, "#0d0d2c", x, 470, x, y + 20, x + 36, y, x + 74, y + 20, x + 74, 470);
    if (i % 3) rect(c, x + 26, y + 26, 10, 12, i % 2 ? "#ffb84a" : "#ffe2a0");
  }
};

const pylon8 = (c, x, base, h, col, w, hi) => {
  const L = (a, b, p, q, k = w) => {
    mark(c, col, k, x + a * h, base - b * h, x + p * h, base - q * h);
    if (hi) mark(c, hi, k * .35, x + a * h - k * .25, base - b * h, x + p * h - k * .25, base - q * h);
  };
  for (const s of [ -1, 1 ]) {
    L(s * .16, 0, s * .06, .55);
    L(s * .06, .55, s * .03, 1);
    for (const [y, r] of [ [ .6, .27 ], [ .74, .32 ], [ .88, .24 ] ]) {
      L(s * .05, y, s * r, y + .015);
      L(s * .04, y + .07, s * r, y + .015, w * .7);
      L(s * r, y + .015, s * r, y - .035, w * .8);
    }
  }
  for (let i = 0; i < 6; i++) {
    const y0 = i * .092, y1 = y0 + .092, a = .16 - y0 * .182, b = .16 - y1 * .182;
    L(-a, y0, b, y1, w * .6);
    L(a, y0, -b, y1, w * .6);
    L(-b, y1, b, y1, w * .6);
  }
  for (let i = 0; i < 4; i++) {
    const y0 = .56 + i * .11;
    L(-.05, y0, .04, y0 + .1, w * .5);
    L(.05, y0, -.04, y0 + .1, w * .5);
  }
  L(-.03, 1, .03, 1);
};

const YARN = [ [ "#ffffff", "#db2424" ], [ "#db2449", "#ffffff" ], [ "#2449b6", "#ffdb49" ], [ "#ffb600", "#6d2449" ], [ "#499249", "#ffffff" ], [ "#b6b6db", "#24496d" ], [ "#db926d", "#924949" ], [ "#6d2449", "#ffb66d" ] ];

const oneSock = (c, x, y, k, [a, z], tip = 0) => {
  c.save();
  c.translate(x, y);
  c.rotate(tip);
  c.scale(k, k);
  shape(c, a, INK8, -9, 0, -9, 18, -8, 34, -9, 44, 2, 47, 16, 48, 23, 44, 24, 34, 12, 32, 8, 28, 9, 14, 9, 0, 0, -2, -9, 0);
  rect(c, -8, 3, 16, 5, z);
  rect(c, -8, 12, 16, 4, z);
  dot(c, 19, 40, 4.6, z);
  mark(c, z, 3, -7, 38, -4, 43);
  c.restore();
};

const pegged = (c, x0, x1, y, sag, n, k = 1, seed = 0) => {
  const at = t => [ x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t) ];
  c.lineWidth = 6;
  c.strokeStyle = INK8;
  for (const [w, s] of [ [ 6, INK8 ], [ 2.5, "#b6b6db" ] ]) {
    c.lineWidth = w;
    c.strokeStyle = s;
    c.beginPath();
    c.moveTo(x0, y);
    for (let i = 1; i <= 16; i++) c.lineTo(...at(i / 16));
    c.stroke();
  }
  for (let i = 0; i < n; i++) {
    const [a, b] = at((i + .6) / (n + .2));
    oneSock(c, a, b + 3, k, YARN[(i * 3 + seed) % 8], .12 + speck(i, seed + 2.3) * .16);
    rect(c, a - 4 * k, b - 8 * k, 8 * k, 15 * k, INK8);
    rect(c, a - 2 * k, b - 6 * k, 4 * k, 11 * k, "#ffb66d");
  }
};

const puddles = (c, W, seed, n = 6) => {
  for (let i = 0; i < n; i++) {
    const x = 60 + speck(i, seed) * (W - 120), w = 40 + speck(i, seed + 4) * 70;
    c.beginPath();
    c.ellipse(x, 443, w, 5, 0, 0, TAU);
    c.fillStyle = "#24496d";
    c.fill();
    rect(c, x - w * .5, 440, w * .7, 2.5, "#6d92db");
  }
};

const wetLamp = (c, x, y, f = 1) => {
  const u = x + 52 * f, g = 2.5;
  sodium(c, x, y, f, 1);
  mark(c, INK8, 9, x, y + 8, x + 8 * f, y - 2, u, y + 2);
  mark(c, "#6d6d92", 4, x, y + 8, x + 8 * f, y - 2, u, y + 2);
  for (let j = 0; j < 54; j++) {
    const t = j / 84, v = Math.round((y + 16) / g) * g + j * g, r = 24 + t * 96;
    for (let i = -Math.ceil(r / g); i <= r / g; i++) {
      const a = Math.round(u / g) * g + i * g, k = Math.round(a / g), m = Math.round(v / g), e = Math.abs(i * g) / r, d = t + e * e * .35;
      if (d < .3 ? k + m & 1 : k & 1 || m & 1 || d > .62) continue;
      rect(c, a, v, g, g, d < .14 ? "#ffdb92" : d < .36 ? "#db926d" : "#6d4949");
    }
  }
  rect(c, u - 24, y + 11, 48, 5, "#ffdb92");
};

const stander = (c, x, y, {holds: holds, ...look}, d = 1, s = .84, arms = (holds ? [ 26, 14, -14, 46 ] : [ 16, 44, -14, 46 ])) => {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.translate(0, -FLOOR);
  c.lineCap = "round";
  drawFighter(c, {
    def: {
      id: "stood",
      size: .95,
      build: 1,
      look: {
        neat: 1,
        hair: "crop",
        hairCol: "#241a20",
        shoes: "#24243f",
        legs: "#34344e",
        trim: "#ffffff",
        ...look
      }
    },
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    walk: 0,
    face: d,
    arm: holds,
    st: "free",
    mv: null,
    mt: 0,
    t: 1,
    pose: [ 0, -97, .02, 13, 0, -13, 0, ...arms, 0, 0 ]
  }, 1);
  c.restore();
};

const clump = (c, x, w, y, h, seed) => {
  const L = [];
  for (let i = 0; i < w / 4; i++) {
    const u = speck(i, seed), v = speck(i, seed + 3.3), q = Math.sqrt(Math.sin(u * Math.PI));
    L.push([ x + u * w, y - v * h * q, 15 + speck(i, seed + 7) * 13 ]);
  }
  L.sort((a, b) => a[1] - b[1]);
  for (const [a, b, r] of L) dot(c, a, b, r + 4, INK8);
  for (const [a, b, r] of L) {
    dot(c, a, b, r + 1.5, "#143430");
    dot(c, a - 2, b - 3, r - 2, "#1f5c40");
    dots7(c, a - r * .7, b - r * .8, r * 1.2, r, "#499249", .75, .1);
  }
};

function wreckFront(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 340, 300);
  palisade(c, 0, 440, 320, "#49496d");
  rect(c, 520, 150, 700, 302, INK8);
  bricks(c, 528, 170, 120, 282, DUSKBRICK, "#4a2030");
  bricks(c, 1100, 170, 112, 282, DUSKBRICK, "#4a2030");
  rect(c, 648, 196, 452, 256, "#24305e");
  for (let i = 0; i < 6; i++) {
    const x = 654 + i * 75;
    rect(c, x, 204, 66, 236, i === 2 || i === 3 ? "#ffe2a0" : i % 2 ? "#ffd070" : "#ffe2a0");
    poly(c, "#fff4d0", x + 8, 204, x + 26, 204, x + 8, 330, x, 330);
    rect(c, x + 66, 196, 9, 256, INK8);
    rect(c, x + 68, 196, 4, 256, "#8a8aa4");
  }
  rect(c, 654, 316, 446, 6, "#8a8aa4");
  stander(c, 700, 450, {
    skin: "#f0b890",
    top: "#db6d24",
    trim: "#ffffff",
    track: 1,
    hat: "#34344e"
  });
  for (const x of [ 990, 1050 ]) {
    rect(c, x, 356, 34, 70, INK8);
    rect(c, x + 4, 360, 26, 26, "#6db6ff");
    rect(c, x + 4, 392, 26, 30, "#ffb600");
  }
  poly(c, INK8, 470, 130, 1272, 112, 1272, 152, 470, 168);
  poly(c, "#e8e8f4", 478, 137, 1264, 120, 1264, 134, 478, 151);
  poly(c, "#ffb600", 478, 151, 1264, 134, 1264, 145, 478, 161);
  for (let i = 0; i < 8; i++) rect(c, 540 + i * 90, 158 - i * 2, 40, 7, "#ffffff");
  rect(c, 690, 90, 370, 54, INK8);
  rect(c, 696, 96, 358, 42, "#24408c");
  litUp(c, "HEADBOLT LANE", 875, 118, 48, "#ffffff", "Jersey 15", 0, 340);
  c.save();
  c.translate(-60, 40);
  c.rotate(.055);
  rect(c, 0, 118, 392, 290, INK8);
  rect(c, 0, 126, 384, 34, "#33304e");
  rect(c, 0, 160, 384, 210, "#b6b6db");
  rect(c, 0, 160, 384, 8, "#e8e8f4");
  rect(c, 0, 316, 384, 14, "#ffb600");
  rect(c, 0, 370, 384, 32, "#24243f");
  for (const x of [ 20, 150 ]) {
    rect(c, x, 196, 104, 88, INK8);
    rect(c, x + 6, 202, 92, 76, "#ffe2a0");
    rect(c, x + 6, 226, 92, 5, "#8a8aa4");
  }
  poly(c, INK8, 296, 116, 402, 124, 452, 292, 456, 410, 296, 410);
  poly(c, "#ffdb24", 304, 126, 396, 132, 442, 294, 446, 398, 304, 398);
  poly(c, "#b69224", 396, 132, 404, 134, 450, 294, 452, 398, 440, 398, 436, 296);
  poly(c, "#141430", 316, 166, 392, 168, 422, 276, 316, 276);
  poly(c, "#6d92db", 326, 176, 346, 176, 336, 266, 326, 266);
  mark(c, "#e8e8f4", 3, 330, 268, 372, 214);
  mark(c, "#e8e8f4", 3, 372, 268, 398, 224);
  rect(c, 402, 318, 40, 22, INK8);
  rect(c, 406, 322, 32, 14, "#ffffdb");
  rect(c, 336, 348, 64, 12, "#141430");
  c.restore();
  halo(c, 412, 396, 190, "#ffffb6", .4);
  for (const [x, y, r] of [ [ 330, 446, 40 ], [ 390, 452, 52 ], [ 452, 448, 36 ] ]) {
    dot(c, x, y, r, INK8);
    dot(c, x, y + 3, r - 4, "#5c3a2c");
  }
  for (const [x, k] of [ [ 356, "#db2449" ], [ 408, "#ffb600" ], [ 440, "#ff6db6" ] ]) {
    rect(c, x, 404, 4, 24, "#246d49");
    dot(c, x + 2, 402, 9, INK8);
    dot(c, x + 2, 402, 6, k);
  }
  later(c, W, .2);
  for (const x of [ 500, 566 ]) {
    poly(c, INK8, x - 20, 452, x - 5, 388, x + 5, 388, x + 20, 452);
    poly(c, "#ff6d24", x - 15, 446, x - 3, 392, x + 3, 392, x + 15, 446);
    rect(c, x - 9, 416, 18, 10, "#ffffff");
  }
  placard(c, 484, 296, 150, 66, "#ffdb49", INK8, [ [ "TRAIN", INK8, 32 ], [ "PARKED", INK8, 32 ] ], 0);
  placard(c, 1256, 220, 124, 92, "#24408c", "#ffffff", [ [ "TOWER", "#ffffff", 34 ], [ "HILL", "#ffffff", 34 ], [ "Good luck", "#ffdb49", 24 ] ]);
  wetLamp(c, 1190, 50, 1);
  puddles(c, W, 3);
  relit(c);
}

const farHedge = (c, W, y, seed, k = .5) => {
  c.save();
  c.translate(0, y * (1 - k));
  c.scale(k, k);
  hedgerow(c, W / k, y, seed);
  c.restore();
};

const lowWall = (c, x, w, tones = SOOT) => {
  bricks(c, x, 404, w, 48, tones, "#3a2430");
  rect(c, x - 3, 396, w + 6, 11, INK8);
  rect(c, x - 1, 398, w + 2, 5, "#8a8aa4");
};

const grass8 = (c, W, y, seed, x = 0) => {
  rect(c, x, y, W, 452 - y, "#1f5c40");
  for (let i = 0; i < W * (452 - y) / 260; i++) {
    const a = x + speck(i, seed) * W, b = y + 4 + speck(i, seed + 2) * (446 - y);
    rect(c, a, b, 5, 2.5, i % 3 ? "#2f7c40" : "#499249");
  }
  dots7(c, x, 420, W, 30, "#0d2a24", 0, .7);
};

const boards8 = (c, x, w, y = 340, k = [ "#6d5a6d", "#8f7a8a" ]) => {
  for (let i = 0; i < w / 22 - .2; i++) {
    const h = y + i * 37 % 7;
    rect(c, x + i * 22, h, 21, 452 - h, INK8);
    rect(c, x + i * 22 + 2.5, h + 3, 16, 449 - h, k[0]);
    rect(c, x + i * 22 + 2.5, h + 3, 4, 449 - h, k[1]);
  }
  for (const v of [ y + 22, 424 ]) rect(c, x, v, w, 6, shade(k[0], -.4));
};

const win8 = (c, a, b, q, h, lit, n = 2, frame = "#ffffff") => {
  rect(c, a - 7, b - 7, q + 14, h + 14, INK8);
  rect(c, a - 4, b - 4, q + 8, h + 8, frame);
  rect(c, a, b, q, h, lit || "#24305e");
  if (lit) {
    dots7(c, a, b, q, h * .5, "#fff4d0", .7, 0);
    for (const u of [ 0, q - 14 ]) {
      rect(c, a + u, b, 14, h, shade(lit, -.25));
      rect(c, a + u + 5, b, 3, h, shade(lit, -.45));
    }
  } else poly(c, "#49689c", a + 6, b, a + q * .4, b, a + q * .2, b + h, a, b + h, a, b + h * .4);
  for (let i = 1; i < n; i++) rect(c, a + q * i / n - 3, b, 6, h, frame);
  rect(c, a - 9, b + h + 5, q + 18, 6, "#8a8aa4");
};

const tiles8 = (c, pts, y0, y1, k = "#4c4668") => {
  poly(c, INK8, ...pts);
  c.save();
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.clip();
  rect(c, -99, y0 + 3, 9999, y1 - y0 - 5, k);
  for (let y = y0 + 9, j = 0; y < y1; y += 9, j++) {
    rect(c, -99, y, 9999, 2.5, shade(k, -.35));
    for (let x = (j & 1) * 11 - 99; x < 2100; x += 22) rect(c, x, y - 6, 2.5, 6, shade(k, -.35));
    rect(c, -99, y - 6, 9999, 2.5, shade(k, .14));
  }
  c.restore();
};

const notice8 = (c, x, y, w, h, bg, lines) => placard(c, x, y, w, h, bg, INK8, lines, 0);

function topShops(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 350, 2100);
  palisade(c, 0, 90, 330, "#49496d");
  palisade(c, W - 90, 90, 330, "#49496d");
  const X = 90, N = 6, w = (W - 180 - 40) / N, R8 = 118, cy = 330;
  tiles8(c, [ X - 20, 112, X + 30, 44, W - X - 30, 44, W - X + 20, 112 ], 44, 112, "#5c4a5c");
  rect(c, X - 24, 106, W - X * 2 + 48, 22, INK8);
  rect(c, X - 20, 109, W - X * 2 + 40, 13, "#e8e8f4");
  rect(c, X, 124, W - X * 2, 328, INK8);
  [ [ "VAPE ESCAPE", "Mango. Only mango", "#24408c", 0 ], [ "PAWS OFF", "Vet. Cats, dogs, newts", "#24508c", 1 ], [ "TOE JAM", "Socks. All gone", "#db2449", 2 ], [ "BET YOU WILL", "You will not", "#34308c", 0 ], [ "HAIR TODAY", "Gone by dinner", "#1f6a4c", 3 ], [ "OFF WE GO", "Milk. Bread. Wine", "#8a2434", 4 ] ].forEach(([n, s, k, open], i) => {
    const x = X + 40 + i * w, m = w - 40, u = x + m / 2;
    c.save();
    c.beginPath();
    c.rect(x, 198, m, 254);
    c.clip();
    rect(c, x, 198, m, 254, "#1a1630");
    if (!open) shutters(c, x + 34, 224, m - 68, 228, i ? "#6d6d84" : "#5a647c"); else {
      rect(c, x + 30, 218, m - 60, 234, INK8);
      rect(c, x + 36, 224, m - 72, 190, open === 2 ? "#34305c" : "#ffe8b0");
      rect(c, x + 36, 414, m - 72, 38, "#a84a3c");
      const d = u + 26;
      rect(c, d - 6, 226, 74, 226, INK8);
      rect(c, d, 232, 62, 220, open === 2 ? "#db2449" : "#e8e8f4");
      rect(c, d + 9, 244, 44, 150, open === 2 ? "#24305e" : "#fff4d0");
    }
    if (open === 1) {
      person(c, u - 44, 306, "#24b6b6", "#f0b890", 0);
      rect(c, u - 96, 384, 108, 10, INK8);
      rect(c, u - 94, 386, 104, 6, "#ffffff");
      notice8(c, u + 30, 262, 56, 40, "#6db6ff", [ [ "OPEN", INK8, 26 ] ]);
    }
    if (open === 2) {
      pegged(c, x + 40, u + 16, 252, 8, 1, 1.1, 6);
      for (const q of [ 58, 96 ]) {
        rect(c, x + q, 304, 5, 80, "#8a8aa4");
        rect(c, x + q - 10, 302, 25, 5, "#8a8aa4");
      }
      notice8(c, u - 84, 330, 96, 44, "#f4f4ee", [ [ "ROBBED", "#db2424", 32 ] ]);
    }
    if (open === 3) {
      stander(c, u - 34, 446, {
        skin: "#ffc8a8",
        top: "#6d2449",
        apron: "#24243f"
      }, 1, .8);
      rect(c, u - 78, 370, 76, 82, INK8);
      rect(c, u - 72, 376, 64, 60, "#db2424");
      notice8(c, u + 28, 262, 60, 46, "#ffffff", [ [ "NO", "#db2424", 24 ], [ "PERMS", "#db2424", 24 ] ]);
    }
    if (open === 4) {
      for (let j = 0; j < 3; j++) {
        rect(c, x + 36, 276 + j * 44, m / 2 - 20, 6, "#8a5c3c");
        for (let q = 0; q < 6; q++) rect(c, x + 40 + q * 17, 250 + j * 44, 12, 26, [ "#db2424", "#1f8a4c", "#2f74c9", "#ffdb24", "#ffffff" ][(q + j * 2) % 5]);
      }
      stander(c, u + 60, 450, {
        skin: "#ffc8a8",
        top: "#24508c",
        trim: "#ffffff"
      }, -1, .8);
    }
    halo(c, u, 330, 180, "#ffdb92", open && open !== 2 ? .3 : .08);
    c.beginPath();
    c.rect(x, 198, m, 254);
    c.arc(u, cy, R8, 0, TAU, true);
    c.clip("evenodd");
    for (let q = x + 4; q < x + m; q += 15) {
      rect(c, q, 198, 8, 254, INK8);
      rect(c, q + 2, 198, 3, 254, "#6d6d92");
    }
    c.restore();
    c.lineWidth = 15;
    c.strokeStyle = INK8;
    c.beginPath();
    c.arc(u, cy, R8, Math.PI * .75, Math.PI * 2.25);
    c.stroke();
    c.lineWidth = 6;
    c.strokeStyle = "#6d6d92";
    c.beginPath();
    c.arc(u, cy, R8, Math.PI * .75, Math.PI * 2.25);
    c.stroke();
    for (const q of [ -1, 1 ]) {
      c.save();
      c.beginPath();
      const e = q < 0 ? x : x + m;
      c.moveTo(e, 452);
      c.lineTo(e, 384);
      c.lineTo(u + q * 105, 384);
      c.arc(u, cy, R8, q < 0 ? Math.PI * .848 : Math.PI * .152, Math.PI * .5, q < 0);
      c.lineTo(u + q * 40, 452);
      c.closePath();
      c.fillStyle = INK8;
      c.fill();
      c.clip();
      bricks(c, x, 388, m, 64, DUSKBRICK, "#4a2030");
      c.restore();
    }
    bricks(c, x - 40, 124, 40, 328, DUSKBRICK, "#4a2030");
    for (const y of [ 196, 300, 396 ]) {
      rect(c, x - 42, y, 44, 15, INK8);
      rect(c, x - 40, y + 2, 40, 10, "#e2c8a0");
    }
    board(c, x + 6, 138, m - 12, 58, k);
    litUp(c, n, u, 159, 34, "#ffffff", "Jersey 15", INK8, m - 30);
    litUp(c, s, u, 183, 21, "#ffdb49", "Jersey 15", 0, m - 34);
  });
  bricks(c, W - X - 40, 124, 40, 328, DUSKBRICK, "#4a2030");
  for (const y of [ 196, 300, 396 ]) {
    rect(c, W - X - 42, y, 44, 15, INK8);
    rect(c, W - X - 40, y + 2, 40, 10, "#e2c8a0");
  }
  later(c, W, .06);
  {
    const x = 40;
    rect(c, x - 27, 312, 54, 140, INK8);
    rect(c, x - 22, 320, 44, 128, "#db2424");
    rect(c, x - 22, 320, 10, 128, "#ff6d49");
    rect(c, x + 12, 320, 10, 128, "#8a1420");
    poly(c, INK8, x - 33, 322, x - 26, 300, x + 26, 300, x + 33, 322);
    poly(c, "#db2424", x - 27, 317, x - 21, 304, x + 21, 304, x + 27, 317);
    rect(c, x - 14, 336, 28, 7, INK8);
    rect(c, x - 10, 352, 20, 30, "#ffffff");
    rect(c, x - 28, 440, 56, 12, INK8);
  }
  nameplate(c, W - 86, 372, [ "TOP", "SHOPS" ], 84);
  wetLamp(c, 330, 30, 1);
  wetLamp(c, 1420, 30, -1);
  puddles(c, W, 12, 8);
  relit(c);
}

const nice8 = (c, x, y, o) => {
  c.save();
  c.translate(x, y);
  if (o.flip) {
    c.translate(430, 0);
    c.scale(-1, 1);
  }
  const B = o.cream ? null : DUSKBRICK, wall = (a, b, w, h) => {
    if (o.cream && b < -150) {
      rect(c, a, b, w, h, "#f4e8c8");
      for (let i = 0; i < w * h / 300; i++) rect(c, a + speck(i, 3.3) * w, b + speck(i, 8.1) * h, 4, 2.5, "#d8c8a4");
    } else bricks(c, a, b, w, h, DUSKBRICK, "#4a2030");
  };
  rect(c, 206, -258, 214, 258, INK8);
  wall(212, -254, 202, 254);
  tiles8(c, [ 196, -250, 216, -312, 400, -312, 432, -250 ], -312, -250);
  rect(c, 196, -254, 236, 9, INK8);
  rect(c, 200, -252, 228, 5, "#ffffff");
  poly(c, INK8, -6, 0, -6, -256, 105, -372, 216, -256, 216, 0);
  c.save();
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, -254);
  c.lineTo(105, -362);
  c.lineTo(210, -254);
  c.lineTo(210, 0);
  c.closePath();
  c.clip();
  wall(0, -370, 210, 220);
  wall(0, -150, 210, 150);
  if (o.cream) for (let j = 0; j < 5; j++) for (const q of [ 0, 192 ]) rect(c, q, -250 + j * 22, 18 - j % 2 * 7, 12, "#a84a3c");
  c.restore();
  mark(c, INK8, 25, -14, -248, 105, -372);
  mark(c, INK8, 25, 105, -372, 224, -248);
  mark(c, "#4c4668", 13, -14, -254, 105, -378);
  mark(c, "#4c4668", 13, 105, -378, 224, -254);
  mark(c, "#ffffff", 7, -10, -241, 105, -361);
  mark(c, "#ffffff", 7, 105, -361, 220, -241);
  poly(c, "#a84a3c", 105, -326, 114, -316, 105, -306, 96, -316);
  win8(c, 62, -236, 86, 62, o.up, 2);
  win8(c, 250, -232, 44, 52, "", 1);
  win8(c, 336, -232, 44, 52, o.up2, 1);
  tiles8(c, [ 198, -112, 212, -158, 424, -158, 440, -112 ], -158, -112);
  rect(c, 198, -116, 242, 9, INK8);
  rect(c, 202, -114, 234, 5, "#ffffff");
  rect(c, 224, -106, 58, 106, INK8);
  rect(c, 228, -102, 50, 102, "#ffffff");
  rect(c, 233, -97, 40, 97, o.d);
  rect(c, 242, -88, 22, 40, o.up ? "#ffe2a0" : "#24305e");
  rect(c, 264, -46, 5, 8, "#ffdb49");
  rect(c, 294, -100, 122, 100, INK8);
  rect(c, 299, -95, 112, 95, "#e8e8f4");
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    rect(c, 304 + i * 27, -90 + j * 30, 21, 23, "#b6b6db");
    rect(c, 304 + i * 27, -90 + j * 30, 21, 3, "#8a8aa4");
  }
  tiles8(c, [ 22, -112, 44, -144, 166, -144, 188, -112 ], -144, -112);
  win8(c, 42, -98, 126, 62, o.dn, 3);
  rect(c, 34, -30, 142, 30, INK8);
  bricks(c, 38, -28, 134, 28, DUSKBRICK, "#4a2030");
  rect(c, 422, -248, 7, 248, "#24243f");
  if (o.dn) halo(c, 105, -70, 150, o.dn, .2);
  c.restore();
};

const clipped = (c, x, w, y = 362) => {
  rect(c, x - 3, y - 3, w + 6, 455 - y, INK8);
  rect(c, x, y, w, 452 - y, "#246d49");
  for (let i = 0; i < w * (452 - y) / 130; i++) rect(c, x + speck(i, 5.1 + x) * (w - 8), y + speck(i, 2.7) * (446 - y), 8, 5, i % 3 ? "#3c8a4c" : "#1a4a3c");
  for (let i = 0; i < w / 10; i++) rect(c, x + i * 10, y - 2 + i % 3, 8, 5, "#6db650");
};

function shevingtonLane(c, W) {
  farHedge(c, W, 330, 2600, .8);
  grass8(c, W, 398, 6);
  const drive = (x, w) => {
    poly(c, INK8, x - 2, 398, x + w + 2, 398, x + w + 14, 452, x - 14, 452);
    poly(c, "#49496d", x + 2, 398, x + w - 2, 398, x + w + 8, 452, x - 8, 452);
    for (let i = 0; i < w / 4; i++) rect(c, x + speck(i, 4.4) * w, 402 + speck(i, 6.6) * 46, 5, 2.5, i % 2 ? "#6d6d92" : "#34305c");
  };
  [ [ 30, {
    up: HW,
    dn: "",
    d: "#8a5c3c",
    up2: ""
  } ], [ 500, {
    cream: 1,
    up: "",
    dn: HW,
    d: "#24243f",
    up2: HA
  } ], [ 970, {
    up: "",
    dn: HA,
    d: "#1f6a4c",
    flip: 1,
    up2: ""
  } ], [ 1440, {
    up: HW,
    dn: "",
    d: "#24243f",
    up2: ""
  } ] ].forEach(([x, o]) => {
    drive(o.flip ? x + 10 : x + 216, 204);
    nice8(c, x, 404, o);
  });
  hatchback(c, 390, 446, .56, "#8a2434");
  hatchback(c, 1746, 446, .56, "#b6b6db");
  person(c, 640, 350, "#db6db6", "#f0b890", 0);
  person(c, 1326, 344, "#49b6db", "#f0b890", 0);
  later(c, W, .08);
  clipped(c, 0, 190);
  clipped(c, 566, 150, 386);
  clipped(c, 1210, 190, 380);
  placard(c, 262, 344, 150, 58, "#ffffff", INK8, [ [ "KEEP OFF", "#db2424", 30 ], [ "THE GRASS", "#db2424", 30 ] ]);
  placard(c, 726, 330, 170, 76, "#ffffb6", INK8, [ [ "THIS IS THE", INK8, 27 ], [ "NICE BIT", "#1f6a4c", 36 ] ]);
  placard(c, 1452, 352, 150, 54, "#ffffff", INK8, [ [ "MOWN TODAY", INK8, 30 ] ]);
  nameplate(c, 14, 372, [ "SHEVINGTON", "LANE" ], 210);
  wetLamp(c, 470, 40, 1);
  wetLamp(c, 1420, 40, -1);
  puddles(c, W, 8);
}

const DOGS = [ [ 660, 208 ], [ 1230, 258 ] ];

function theWindmill(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 3300);
  const x = 190, y = 440, top = 214;
  rect(c, x - 40, 92, 330, 150, INK8);
  rect(c, x - 34, 104, 318, 110, "#24243f");
  for (let j = 0; j < 9; j++) rect(c, x - 34, 104 + j * 12, 318, 2.5, "#34344e");
  rect(c, x - 44, 86, 338, 13, INK8);
  rect(c, x - 40, 89, 330, 5, "#8a8aa4");
  for (const u of [ 10, 112, 214 ]) win8(c, x + u, 126, 50, 30, u === 112 ? HW : "", 2);
  rect(c, x - 6, top, 832, y - top + 12, INK8);
  rect(c, x, top + 6, 820, 72, "#dbdbe8");
  dots7(c, x, top + 50, 820, 28, "#a4a4bc", 0, .5);
  rect(c, x - 14, top - 8, 848, 16, INK8);
  rect(c, x - 10, top - 5, 840, 7, "#ffffff");
  for (let i = 0; i < 4; i++) {
    const u = x + 36 + i * 200;
    rect(c, u, 286, 164, 154, "#6d86a8");
    rect(c, u, 366, 164, 6, "#92b6db");
    for (const q of [ 408, 438 ]) rect(c, u, q, 164, 2.5, "#4c6488");
    win8(c, u + 8, 300, 148, 58, i === 3 ? "" : HW, 3);
    if (i < 3) for (let q = 0; q < 14; q++) rect(c, u + 10 + q * 10.6, 302, 3, 54, "#c89a5c");
  }
  for (let i = 0; i < 5; i++) {
    const u = x + i * 200 - (i ? 0 : -2);
    rect(c, u, 286, 34, 160, INK8);
    for (let j = 0; j < 12; j++) {
      rect(c, u + 2 + j % 2 * 3, 289 + j * 13, 13, 8, "#49496d");
      rect(c, u + 18 + j % 2 * 2, 289 + j * 13, 11, 8, j % 3 ? "#34344e" : "#6d6d92");
    }
  }
  const e = x + 834;
  rect(c, e - 4, 262, 330, 190, INK8);
  rect(c, e, 272, 320, 176, "#24243f");
  for (let j = 0; j < 13; j++) rect(c, e, 280 + j * 13, 320, 2.5, "#34344e");
  rect(c, e - 6, 258, 342, 18, INK8);
  rect(c, e - 2, 261, 334, 8, "#ffffff");
  rect(c, e + 230, 262, 14, 190, INK8);
  rect(c, e + 34, 290, 84, 160, INK8);
  rect(c, e + 40, 296, 72, 154, "#ffffff");
  rect(c, e + 48, 304, 56, 146, "#ffe2a0");
  rect(c, e + 48, 304, 24, 146, "#fff4d0");
  stander(c, e + 80, 448, {
    skin: "#f0b890",
    hair: "none",
    top: "#24408c"
  }, 1, .8, [ 30, 8, 34, 14 ]);
  rect(c, e + 34, 442, 84, 10, INK8);
  placard(c, e + 130, 294, 96, 122, "#24508c", INK8, [ [ "REAL", "#ffffff", 34 ], [ "ALES", "#ffffff", 34 ], [ "LIVE", "#ffdb49", 34 ], [ "DOGS", "#ffdb49", 34 ] ], 0);
  {
    const l = e + 76;
    dot(c, l, 283, 9, INK8);
    dot(c, l, 283, 6, "#fff4a8");
  }
  later(c, W, .1);
  rect(c, x + 106, top + 10, 610, 62, INK8);
  rect(c, x + 111, top + 15, 600, 52, "#24408c");
  litUp(c, "THE WINDMILL", x + 411, top + 42, 58, "#ffffff", "Jersey 15", 0, 400);
  for (let i = 0; i < 5; i++) {
    const u = x + 150 + i * 130;
    rect(c, u - 22, top + 2, 44, 9, INK8);
    rect(c, u - 18, top + 6, 36, 4, "#fff4a8");
    halo(c, u, top + 24, 66, "#ffe2a0", .22);
  }
  rect(c, x + 814, 30, 10, 170, INK8);
  rect(c, x + 817, 30, 4, 168, "#8a8aa4");
  rect(c, x + 812, 26, 14, 12, INK8);
  halo(c, e + 76, 320, 210, "#ffd070", .4);
  halo(c, e + 76, 278, 60, "#fff4a8", .5);
  const pick = (a, w) => {
    for (let i = 0; i < w / 15; i++) {
      rect(c, a + i * 15, 372, 13, 80, INK8);
      rect(c, a + i * 15 + 2, 375, 9, 77, "#b6823c");
      rect(c, a + i * 15 + 2, 375, 3, 77, "#dba45c");
    }
    for (const q of [ 388, 430 ]) rect(c, a, q, w, 7, "#8a5c2c");
  };
  pick(0, 170);
  pick(1360, W - 1360);
  for (const a of [ 300, 520, 740 ]) {
    c.save();
    c.translate(a, 0);
    rect(c, 0, 402, 130, 12, INK8);
    rect(c, 3, 404, 124, 6, "#6d6d92");
    rect(c, -20, 424, 170, 10, INK8);
    rect(c, -17, 426, 164, 4, "#6d6d92");
    mark(c, INK8, 9, 30, 410, 8, 452);
    mark(c, INK8, 9, 100, 410, 122, 452);
    mark(c, "#49496d", 3.5, 30, 410, 8, 450);
    mark(c, "#49496d", 3.5, 100, 410, 122, 450);
    c.restore();
  }
  notice8(c, 1392, 388, 170, 48, "#ffdb49", [ [ "BEWARE", INK8, 26 ], [ "OF THE ROOF", INK8, 26 ] ]);
  wetLamp(c, 1300, 30, 1);
  wetLamp(c, 60, 40, 1);
  puddles(c, W, 21, 9);
  relit(c);
}

const peeker = (c, x, y, w, h, top, skin) => {
  win8(c, x, y, w, h, HW, 1);
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  person(c, x + w * .5, y + 26, top, skin, 0);
  c.restore();
};

const PINKY = [ "#c89a7c", "#bc8c70", "#d8ac8c", "#e8c0a0" ];

const flat8 = (c, x, w, y, o) => {
  const top = y - 292;
  rect(c, x - 4, top - 12, w + 8, 304, INK8);
  if (o.b) {
    rect(c, x, top, w, 292, o.b);
    for (let j = 0; j < 23; j++) {
      rect(c, x, top + j * 13, w, 2.5, shade(o.b, -.24));
    }
    dots7(c, x, top + 210, w, 82, shade(o.b, -.3), 0, .6);
  } else bricks(c, x, top, w, 292, PINKY, "#6d4a4c");
  rect(c, x - 6, top - 18, w + 12, 24, INK8);
  rect(c, x - 4, top - 15, w + 8, 8, o.b ? "#8a8aa4" : "#ffffff");
  rect(c, x - 4, top - 7, w + 8, 8, "#49496d");
  const L = (a, q) => o.f ? x + w - a - q : x + a;
  win8(c, L(22, 40), top + 38, 40, 46, o.sm, 1);
  win8(c, L(104, w - 126), top + 36, w - 126, 54, o.up, 3);
  win8(c, L(118, w - 140), y - 122, w - 140, 58, o.dn, 3);
  if (o.sq) win8(c, L(34, 52), top + 116, 52, 20, "", 1);
  const p = L(8, 92);
  if (o.p === "brick") {
    bricks(c, p, y - 128, 92, 128, DUSKBRICK, "#4a2030");
    tiles8(c, [ p - 14, y - 126, p + 6, y - 158, p + 86, y - 158, p + 106, y - 126 ], y - 158, y - 126, "#6d4a3c");
    win8(c, p + 8, y - 106, 18, 44, HW, 1);
    rect(c, p + 38, y - 116, 44, 116, INK8);
    rect(c, p + 42, y - 112, 36, 112, o.d);
    rect(c, p + 48, y - 102, 24, 30, "#ffe2a0");
  } else {
    rect(c, p - 4, y - 128, 100, 128, INK8);
    rect(c, p, y - 124, 92, 124, "#ffffff");
    tiles8(c, [ p - 14, y - 124, p + 2, y - 150, p + 90, y - 150, p + 106, y - 124 ], y - 150, y - 124);
    for (const u of [ 6, 64 ]) {
      rect(c, p + u, y - 112, 22, 58, o.up || o.dn ? "#ffe2a0" : "#49689c");
      rect(c, p + u, y - 48, 22, 40, "#dbdbf0");
    }
    rect(c, p + 32, y - 114, 28, 114, INK8);
    rect(c, p + 34, y - 112, 24, 112, o.d);
    rect(c, p + 38, y - 104, 16, 34, "#6d92db");
  }
  if (o.dn) halo(c, L(118, w - 140) + (w - 140) / 2, y - 90, 150, o.dn, .2);
  rect(c, x + w - 6, top + 6, 6, 286, "#33304e");
  if (o.dish) {
    const u = L(82, 0);
    dot(c, u, top + 34, 15, INK8);
    dot(c, u, top + 34, 11, "#b6b6db");
    mark(c, INK8, 3, u, top + 34, u - 12, top + 26);
  }
  if (o.ae) aerial(c, x + w * .6, top - 14);
};

const rings8 = (c, x, w) => {
  for (const y of [ 366, 388, 440 ]) {
    rect(c, x, y - 2, w, 8, INK8);
    rect(c, x, y, w, 3.5, "#b6b6db");
  }
  for (let i = 0; i <= w; i += 15) {
    rect(c, x + i - 3, 388, 7, 60, INK8);
    rect(c, x + i - 1, 388, 3, 60, "#b6b6db");
  }
  for (let i = 11; i < w - 6; i += 22) {
    c.lineWidth = 7;
    c.strokeStyle = INK8;
    c.beginPath();
    c.arc(x + i, 378, 9, 0, TAU);
    c.stroke();
    c.lineWidth = 3;
    c.strokeStyle = "#b6b6db";
    c.stroke();
  }
};

const wires8 = (c, W, y) => {
  for (const k of [ 0, 22 ]) for (const [w, s] of [ [ 4.5, INK8 ], [ 2, "#49496d" ] ]) {
    c.lineWidth = w;
    c.strokeStyle = s;
    c.beginPath();
    c.moveTo(-40, y + k);
    c.quadraticCurveTo(W / 2, y + 66 + k, W + 40, y - 14 + k);
    c.stroke();
  }
};

const riotSofa = (c, x, y, k) => {
  c.save();
  c.translate(x, y);
  rect(c, -84, -70, 168, 66, INK8);
  rect(c, -78, -64, 156, 34, k);
  rect(c, -78, -64, 156, 6, shade(k, .3));
  rect(c, -92, -50, 26, 50, INK8);
  rect(c, 66, -50, 26, 50, INK8);
  rect(c, -88, -46, 18, 42, shade(k, .12));
  rect(c, 70, -46, 18, 42, shade(k, .12));
  rect(c, -64, -34, 128, 22, shade(k, -.2));
  rect(c, -2, -62, 4, 48, shade(k, -.45));
  c.restore();
};

function housesOne(c, W) {
  farHedge(c, W, 260, 4300, .8);
  rect(c, 0, 396, W, 56, "#33304e");
  verge(c, W, 402);
  wires8(c, W, 40);
  [ [ 20, 250, 412, {
    up: HA,
    dn: "",
    d: "#24508c",
    sq: 1,
    ae: 1
  } ], [ 270, 250, 412, {
    up: "",
    dn: HW,
    d: "#8c2434",
    p: "brick",
    f: 1,
    dish: 1
  } ], [ 520, 250, 412, {
    up: HW,
    dn: "",
    d: "#24243f",
    sm: HB
  } ], [ 860, 250, 400, {
    up: "",
    dn: HB,
    d: "#8c2434",
    p: "brick",
    ae: 1
  } ], [ 1110, 250, 400, {
    up: "",
    dn: HW,
    d: "#1f6a4c",
    f: 1,
    sq: 1,
    dish: 1
  } ], [ 1360, 250, 400, {
    up: HA,
    dn: "",
    d: "#db6d24"
  } ] ].forEach(a => flat8(c, ...a));
  peeker(c, 1132, 144, 124, 54, "#ffb6db", "#f0b890");
  boards8(c, 772, 88, 330);
  later(c, W, .08);
  lowWall(c, 0, 120);
  rings8(c, 122, 120);
  lowWall(c, 246, 210);
  rings8(c, 458, 90);
  lowWall(c, 552, 180);
  lowWall(c, 862, 130);
  rings8(c, 994, 120);
  lowWall(c, 1116, 160);
  rings8(c, 1500, 110);
  lowWall(c, 1612, 88);
  riotSofa(c, 1400, 446, "#6d2449");
  rect(c, 1330, 334, 130, 46, INK8);
  rect(c, 1335, 338, 120, 38, "#8a5c3c");
  mark(c, INK8, 10, 1346, 334, 1330, 296);
  mark(c, INK8, 10, 1446, 334, 1462, 300);
  mark(c, "#8a5c3c", 5, 1346, 334, 1331, 298);
  mark(c, "#8a5c3c", 5, 1446, 334, 1461, 302);
  placard(c, 1348, 254, 100, 60, "#f4f4ee", INK8, [ [ "BARRICADE", INK8, 23 ], [ "Wipe feet", "#db2424", 23 ] ]);
  notice8(c, 586, 408, 120, 36, "#f4f4ee", [ [ "RIOT: 7 TILL 9", INK8, 22 ] ]);
  wetLamp(c, 780, 40, -1);
  wetLamp(c, 1560, 40, 1);
  puddles(c, W, 30, 8);
}

function peterPaul(c, W) {
  farHedge(c, W, 300, 5600, .9);
  grass8(c, W, 392, 14);
  tree(c, 96, 400, 330, "#4a3440");
  const TB = [ "#8a5a48", "#7c5040", "#9a6850", "#b07c5c" ];
  poly(c, INK8, 206, 452, 206, 64, 262, 44, 262, 452);
  c.save();
  c.beginPath();
  c.moveTo(211, 440);
  c.lineTo(211, 69);
  c.lineTo(257, 52);
  c.lineTo(257, 440);
  c.closePath();
  c.clip();
  bricks(c, 211, 50, 46, 390, TB.map(k => shade(k, -.28)), "#2a1a28");
  c.restore();
  poly(c, INK8, 254, 452, 254, 54, 352, 14, 352, 452);
  c.save();
  c.beginPath();
  c.moveTo(260, 440);
  c.lineTo(260, 59);
  c.lineTo(346, 23);
  c.lineTo(346, 440);
  c.closePath();
  c.clip();
  bricks(c, 260, 14, 86, 426, TB, "#3a2430");
  rect(c, 284, 70, 40, 44, INK8);
  rect(c, 290, 76, 28, 38, "#24305e");
  for (let i = 0; i < 120; i++) {
    const v = speck(i, 6.1), a = 262 + speck(i, 2.2) * 40 * (.5 + v);
    dot(c, a, 430 - v * 230, 9, [ "#246d49", "#1a4a3c", "#3c8a4c" ][i % 3]);
  }
  c.restore();
  rect(c, 299, -10, 8, 46, INK8);
  rect(c, 288, 2, 30, 8, INK8);
  rect(c, 301, -8, 4, 42, "#dbdbf0");
  rect(c, 290, 4, 26, 4, "#dbdbf0");
  rect(c, 346, 326, 150, 126, INK8);
  for (let i = 0; i < 9; i++) rect(c, 352 + i * 16, 334, 9, 110, i > 2 && i < 6 ? "#ffe2a0" : "#33304e");
  halo(c, 420, 390, 130, "#ffd070", .4);
  rect(c, 480, 318, 900, 134, INK8);
  bricks(c, 486, 322, 888, 122, [ "#c8864c", "#bc7a44", "#d8985c", "#f0b878" ], "#6d4030");
  tiles8(c, [ 330, 334, 480, 262, 1392, 128, 1392, 334 ], 128, 334, "#6d5450");
  poly(c, INK8, 1386, 124, 1440, 170, 1440, 452, 1386, 452);
  c.save();
  c.beginPath();
  c.moveTo(1391, 134);
  c.lineTo(1435, 172);
  c.lineTo(1435, 444);
  c.lineTo(1391, 444);
  c.closePath();
  c.clip();
  bricks(c, 1391, 130, 44, 320, TB.map(k => shade(k, -.2)), "#2a1a28");
  c.restore();
  rect(c, 330, 328, 1062, 11, INK8);
  rect(c, 334, 330, 1054, 4, "#8a7a88");
  poly(c, INK8, 660, 244, 660, 148, 1120, 86, 1120, 180);
  poly(c, "#b6c4d0", 666, 238, 666, 154, 1114, 93, 1114, 176);
  for (let i = 0; i < 14; i++) {
    const a = 680 + i * 31, t = 158 - i * 4.2;
    poly(c, INK8, a - 3, t + 6, a + 23, t + 3, a + 23, t + 58, a - 3, t + 61);
    poly(c, i % 5 ? "#ffe2a0" : "#fff4d0", a, t + 9, a + 20, t + 6, a + 20, t + 55, a, t + 58);
  }
  halo(c, 890, 180, 260, "#ffe2a0", .22);
  poly(c, INK8, 760, 290, 930, 268, 944, 250, 780, 272);
  poly(c, "#92b6db", 772, 286, 926, 266, 936, 255, 784, 275);
  rect(c, 1240, 178, 20, 46, INK8);
  rect(c, 1244, 182, 12, 40, "#b6b6db");
  rect(c, 1234, 170, 32, 12, INK8);
  dot(c, 540, 380, 25, INK8);
  dot(c, 540, 380, 20, "#ffe2a0");
  rect(c, 537, 360, 6, 40, INK8);
  rect(c, 520, 377, 40, 6, INK8);
  rect(c, 880, 336, 80, 112, INK8);
  rect(c, 885, 341, 70, 104, "#8c2434");
  rect(c, 918, 341, 4, 104, INK8);
  rect(c, 910, 390, 5, 12, "#ffdb49");
  rect(c, 926, 390, 5, 12, "#ffdb49");
  {
    const u = 180;
    dot(c, u, 372, 10, INK8);
    poly(c, INK8, u - 11, 376, u + 11, 376, u + 17, 440, u - 17, 440);
    dot(c, u, 372, 7, "#ffffff");
    poly(c, "#ffffff", u - 7, 380, u + 7, 380, u + 12, 436, u - 12, 436);
    mark(c, "#92b6ff", 5, u + 6, 384, u + 9, 434);
    rect(c, u - 24, 436, 48, 16, INK8);
    rect(c, u - 20, 439, 40, 10, "#8a8aa4");
    halo(c, u, 400, 80, "#ffffff", .35);
  }
  hatchback(c, 1190, 446, .62, "#2449b6");
  later(c, W, .08);
  const rail = (a, w) => {
    for (let i = 0; i <= w; i += 17) {
      rect(c, a + i, 362, 9, 90, INK8);
      rect(c, a + i + 2, 364, 3, 88, "#49496d");
    }
    for (const v of [ 374, 432 ]) rect(c, a, v, w, 7, INK8);
  };
  rail(0, 130);
  rail(1460, W - 1460);
  for (let i = 0; i < 70; i++) {
    const a = 610 + speck(i, 9.1) * 200, b = 412 + speck(i, 4.4) * 34;
    dot(c, a, b, 12, INK8);
  }
  for (let i = 0; i < 70; i++) {
    const a = 610 + speck(i, 9.1) * 200, b = 410 + speck(i, 4.4) * 34;
    dot(c, a, b, 9, [ "#2f7c40", "#1a4a3c", "#6db650" ][i % 3]);
  }
  placard(c, 386, 236 + 120, 214, 78, "#24304e", "#ffffff", [ [ "ST PETER AND PAUL", "#ffffff", 29 ], [ "All welcome", "#ffdb49", 25 ], [ "Wipe your feet", "#ffdb49", 25 ] ]);
  wetLamp(c, 1010, 30, 1);
  wetLamp(c, 1580, 40, -1);
  puddles(c, W, 41, 7);
  relit(c);
}

function housesTwo(c, W) {
  farHedge(c, W, 260, 6500, .9);
  rect(c, 0, 396, W, 56, "#33304e");
  verge(c, W, 402);
  wires8(c, W, 30);
  [ [ 60, 250, 406, {
    b: "#dbe2ee",
    up: "",
    dn: HW,
    d: "#24243f",
    ae: 1
  } ], [ 310, 250, 406, {
    b: "#dbe2ee",
    up: HB,
    dn: "",
    d: "#1f6a4c",
    f: 1,
    p: "brick"
  } ], [ 560, 250, 406, {
    b: "#dbe2ee",
    up: "",
    dn: HA,
    d: "#24508c",
    dish: 1
  } ] ].forEach(a => flat8(c, ...a));
  {
    const x = 900, y = 412;
    rect(c, x - 4, y - 312, 268, 312, INK8);
    rect(c, x, y - 300, 260, 300, "#e8d8b0");
    rect(c, x, y - 300, 260, 176, "#f4f4ff");
    dots7(c, x, y - 180, 260, 56, "#b6b6db", 0, .6);
    rect(c, x - 6, y - 316, 272, 16, INK8);
    rect(c, x - 3, y - 313, 266, 7, "#8a8aa4");
    rect(c, x, y - 126, 260, 5, "#8a7a5c");
    lettering(c, "NOTHING TO", x + 130, y - 240, 46, "#24508c", "Jersey 15", 0, 230);
    lettering(c, "SEE HERE", x + 130, y - 204, 46, "#24508c", "Jersey 15", 0, 230);
  }
  flat8(c, 1164, 250, 412, {
    b: "#e8d8b0",
    up: HW,
    dn: "",
    d: "#8c2434",
    f: 1,
    ae: 1
  });
  peeker(c, 664, 150, 124, 54, "#ffdb49", "#8a5640");
  later(c, W, .1);
  clipped(c, 0, 120, 350);
  clipped(c, 268, 170, 350);
  clipped(c, 620, 180, 350);
  boards8(c, 850, 330, 366);
  lowWall(c, 1190, 130);
  rings8(c, 1322, 100);
  boards8(c, 1430, 70, 340);
  hatchback(c, 520, 446, .56, "#499249");
  riotSofa(c, 1020, 440, "#24508c");
  notice8(c, 1210, 412, 96, 32, "#f4f4ee", [ [ "NO RIOTERS", "#db2424", 22 ] ]);
  wetLamp(c, 860, 40, -1);
  clump(c, W - 50, 130, 350, 150, 2.7);
  wetLamp(c, 1420, 30, 1);
  puddles(c, W, 52, 7);
}

function millDam(c, W) {
  farHedge(c, W, 330, 7700, .5);
  for (const [x, k] of [ [ 20, "#8a5a48" ], [ 470, "#d8c8a4" ], [ 560, "#8a5a48" ], [ 1130, "#8a5a48" ], [ 2280, "#8a5a48" ] ]) {
    rect(c, x, 290, 80, 44, INK8);
    rect(c, x + 3, 298, 74, 36, k);
    poly(c, INK8, x - 6, 296, x + 8, 276, x + 72, 276, x + 86, 296);
    rect(c, x + 14, 306, 16, 12, HW);
    rect(c, x + 48, 306, 16, 12, "#24305e");
  }
  clump(c, -50, 130, 350, 150, 2.7);
  grass8(c, W, 334, 9);
  const tent = (x, y, h, w) => {
    poly(c, INK8, x - w - 6, y, x - 13, y - h, x + 13, y - h, x + w + 6, y);
    poly(c, "#4a3440", x - w * .8, y - 60, x - 10, y - h, x + 10, y - h, x + w * .8, y - 60);
    for (let j = 0; j < h / 20 - 3; j++) {
      const v = y - 66 - j * 20, q = w * (1 - (y - v) / h) + 6;
      rect(c, x - q, v - 9, q * 2, 13, INK8);
      rect(c, x - q + 3, v - 7, q * 2 - 6, 8, j % 3 ? "#a8764c" : "#8a5c3c");
      rect(c, x - q + 3, v - 7, q * 2 - 6, 2.5, "#d0a06c");
    }
    for (const s of [ -1, 0, 1 ]) {
      mark(c, INK8, 18, x + s * w, y, x + s * 8, y - h);
      mark(c, "#8a5c3c", 11, x + s * w, y - 2, x + s * 8, y - h);
      mark(c, "#d0a06c", 3, x + s * w - 3, y - 2, x + s * 8 - 3, y - h);
    }
    poly(c, INK8, x - 25, y - h + 16, x, y - h - 74, x + 25, y - h + 16);
    poly(c, "#b6b6db", x - 18, y - h + 11, x, y - h - 60, x + 18, y - h + 11);
    poly(c, "#ffffff", x - 18, y - h + 11, x, y - h - 60, x - 5, y - h + 11);
  };
  c.lineCap = "round";
  for (const [w, k] of [ [ 52, INK8 ], [ 42, "#8a8aa4" ], [ 16, "#dbdbf0" ] ]) {
    c.lineWidth = w;
    c.strokeStyle = k;
    const o = w === 16 ? -10 : 0;
    c.beginPath();
    c.moveTo(790, 236 + o);
    c.lineTo(660, 324 + o);
    c.quadraticCurveTo(610, 356 + o, 606, 424);
    c.stroke();
  }
  c.lineCap = "butt";
  for (const [x, y] of [ [ 750, 262 ], [ 700, 296 ], [ 644, 336 ] ]) mark(c, "#49496d", 4, x - 14, y - 17, x + 14, y + 20);
  dot(c, 606, 432, 25, INK8);
  dot(c, 606, 434, 18, "#24243f");
  tent(840, 446, 290, 100);
  tent(1100, 440, 190, 66);
  for (let i = 0; i <= 9; i++) {
    const a = 880 + i * 20, y = 262 + Math.sin(i / 9 * Math.PI) * 44;
    mark(c, INK8, 5, a, y, a - 4, y + 66);
    mark(c, "#db2424", 3, a, y, a - 4, y + 66);
  }
  for (const o of [ 0, 22, 44, 66 ]) for (const [w, k] of [ [ 6, INK8 ], [ 3, "#db2424" ] ]) {
    c.lineWidth = w;
    c.strokeStyle = k;
    c.beginPath();
    for (let i = 0; i <= 18; i++) c.lineTo(878 + i * 10, 260 + Math.sin(i / 18 * Math.PI) * 44 + o);
    c.stroke();
  }
  for (const [a, b] of [ [ 430, 470 ], [ 560, 520 ] ]) {
    mark(c, INK8, 15, a, 448, b, 288);
    mark(c, "#a8764c", 9, a, 448, b, 288);
  }
  for (const [a, b] of [ [ 500, 470 ], [ 490, 520 ] ]) {
    mark(c, INK8, 13, a, 448, b, 288);
    mark(c, "#8a5c3c", 7, a, 448, b, 288);
  }
  rect(c, 446, 284, 100, 16, INK8);
  rect(c, 449, 287, 94, 9, "#a8764c");
  const X = 1210;
  poly(c, INK8, X, 404, X + 60, 342, W + 20, 342, W + 20, 410, X + 40, 422);
  poly(c, "#24407c", X + 8, 402, X + 64, 346, W + 20, 346, W + 20, 404, X + 46, 416);
  for (let i = 0; i < 130; i++) {
    const v = speck(i, 3.1), a = X + 60 + speck(i, 8.8) * (W - X), b = 350 + v * 54;
    rect(c, a, b, 20 + v * 44, 2.5, i % 4 ? "#3c68a8" : i % 8 ? "#6d92db" : "#92b6ff");
  }
  {
    const L = [];
    for (let i = 0; i < 120; i++) {
      const u = speck(i, 1.9), q = Math.sqrt(Math.sin(u * Math.PI)), v = speck(i, 7.3);
      L.push([ 1400 + u * 520, 352 - v * 176 * q, 17 + speck(i, 4.4) * 15 ]);
    }
    L.sort((a, b) => a[1] - b[1]);
    for (const [a, b, r] of L) dot(c, a, b, r + 4, INK8);
    for (const [a, b, r] of L) {
      dot(c, a, b, r + 1.5, "#143430");
      dot(c, a - 2, b - 3, r - 2, "#1f5c40");
      dots7(c, a - r * .7, b - r * .8, r * 1.2, r, "#499249", .75, .1);
    }
  }
  rect(c, 1390, 354, 540, 10, INK8);
  dots7(c, 1400, 362, 520, 40, "#101c3c", .7, .1);
  for (let i = 0; i < 46; i++) {
    const u = (i + .5) / 46, a = 1935 + u * 150, t = 232 + Math.abs(u - .5) * 130, e = 352 - speck(i, 5) * 22;
    mark(c, INK8, 6, a, t, a + (u - .5) * 34, e);
  }
  for (let i = 0; i < 46; i++) {
    const u = (i + .5) / 46, a = 1935 + u * 150, t = 232 + Math.abs(u - .5) * 130, e = 350 - speck(i, 5) * 22;
    mark(c, i % 3 ? "#6d9a3c" : "#8cb650", 3, a, t, a + (u - .5) * 34, e);
  }
  for (let i = 0; i < 70; i++) {
    const a = 1300 + speck(i, 4.2) * 190, h = 34 + speck(i, 9) * 34;
    mark(c, i % 3 ? "#499249" : "#8cb650", 4, a, 432, a + 5, 432 - h);
    if (i % 6 === 0) rect(c, a + 1, 428 - h, 7, 17, "#6d3a24");
  }
  poly(c, "#6d6d84", 1180, 452, 1240, 420, W + 20, 410, W + 20, 452);
  for (let i = 0; i < 90; i++) rect(c, 1250 + speck(i, 2.2) * (W - 1250), 424 + speck(i, 5.5) * 26, 5, 2.5, i % 2 ? "#8a8aa4" : "#49496d");
  grass8(c, 1190, 440, 3);
  for (const y of [ 366, 392 ]) {
    rect(c, 2080, y, W - 2080, 9, INK8);
    rect(c, 2080, y + 2, W - 2080, 4, "#2f8a6d");
  }
  for (let a = 2086; a < W; a += 74) {
    rect(c, a - 5, 362, 12, 72, INK8);
    rect(c, a - 2, 364, 5, 70, "#2f8a6d");
  }
  rect(c, 1990, 372, 46, 80, INK8);
  rect(c, 1995, 380, 36, 66, "#24243f");
  for (let i = 0; i < 4; i++) rect(c, 1998 + i * 9, 388, 3.5, 56, "#49496d");
  rect(c, 1984, 366, 58, 13, INK8);
  later(c, W, .06);
  c.save();
  c.translate(120, 0);
  for (const x of [ 0, 250 ]) {
    rect(c, x, 150, 18, 302, INK8);
    rect(c, x + 4, 152, 10, 298, "#1f6a4c");
    rect(c, x + 5, 152, 3, 298, "#49a47c");
    dot(c, x + 9, 142, 16, INK8);
    dot(c, x + 9, 142, 12, "#1f6a4c");
    dot(c, x + 5, 138, 4, "#92dbb6");
  }
  const S = (g, k) => {
    c.beginPath();
    c.moveTo(22 - g, 306 + g);
    c.lineTo(22 - g, 196 - g);
    c.quadraticCurveTo(70, 196 - g, 92, 176 - g);
    c.quadraticCurveTo(134, 148 - g, 176, 176 - g);
    c.quadraticCurveTo(198, 196 - g, 246 + g, 196 - g);
    c.lineTo(246 + g, 306 + g);
    c.closePath();
    c.fillStyle = k;
    c.fill();
  };
  S(8, INK8);
  S(4, "#ffffff");
  S(0, "#1a5c4c");
  lettering(c, "Welcome to", 134, 204, 30, "#ffffff", "Jersey 15", 0, 190);
  lettering(c, "MILL DAM PARK", 134, 238, 42, "#ffffff", "Jersey 15", 0, 212);
  lettering(c, "No fishing. We mean you", 134, 276, 24, "#ffdb49", "Jersey 15", 0, 208);
  rect(c, 18, 316, 232, 84, INK8);
  rect(c, 24, 322, 220, 72, "#246d5a");
  for (const [x, k, w] of [ [ 34, "#ffffff", 34 ], [ 76, "#ffffff", 34 ], [ 120, "#92db6d", 40 ], [ 172, "#ffffff", 54 ] ]) {
    rect(c, x, 330, w, 44, k);
    for (let j = 0; j < 4; j++) rect(c, x + 5, 338 + j * 9, w - 10 - j * 3, 3, "#6d6d84");
  }
  c.restore();
  wetLamp(c, 400, 40, -1);
  wetLamp(c, 1230, 40, 1);
  wetLamp(c, 2160, 40, -1);
  puddles(c, W, 61, 8);
}

function overDam(c, W) {
  farHedge(c, W, 330, 10100, .5);
  grass8(c, W, 334, 19);
  poly(c, INK8, -10, 342, 300, 342, 250, 412, -10, 412);
  poly(c, "#24407c", -10, 346, 290, 346, 246, 406, -10, 406);
  for (let i = 0; i < 16; i++) rect(c, speck(i, 3) * 230, 352 + speck(i, 5) * 48, 34, 2.5, "#6d92db");
  poly(c, "#6d6d84", -10, 410, W + 10, 410, W + 10, 452, -10, 452);
  for (const y of [ 366, 392 ]) {
    rect(c, 0, y, 330, 9, INK8);
    rect(c, 0, y + 2, 330, 4, "#2f8a6d");
  }
  for (let a = 20; a < 330; a += 74) {
    rect(c, a - 5, 362, 12, 72, INK8);
    rect(c, a - 2, 364, 5, 70, "#2f8a6d");
  }
  later(c, W, .1);
  clump(c, W - 120, 210, 350, 150, 4.1);
  placard(c, 400, 214, 220, 104, "#24408c", "#ffffff", [ [ "KIRKBY STATION", "#ffffff", 32 ], [ "Straight on", "#ffdb49", 28 ], [ "Probably", "#ffdb49", 28 ] ]);
  halo(c, 510, 260, 160, "#ffffff", .14);
  wetLamp(c, 350, 40, 1);
  puddles(c, W, 81, 3);
}

function wayBack(c, W) {
  hedgerow(c, W, 340, 9400);
  clump(c, -120, 210, 350, 150, 4.1);
  palisade(c, 0, W, 326, "#1c5a4c");
  later(c, W, .2);
  busStop(c, 210, [ "15A", "217" ]);
  wetLamp(c, 60, 50, 1);
  puddles(c, W, 91, 3);
}

function under8(c, X0) {
  const strip = (from, to, fn) => {
    const a = from - X0, z = to - X0;
    if (a >= 1460 || z <= -60) return;
    c.save();
    c.beginPath();
    c.moveTo(a, 440);
    c.lineTo(z, 440);
    c.lineTo(z - 68, 641);
    c.lineTo(a - 68, 641);
    c.closePath();
    c.clip();
    fn();
    c.restore();
  }, pools = (n, k) => {
    for (let i = 0; i < n; i++) {
      const x = speck(i + X0, 9.3) * 1400, y = 474 + speck(i + X0, 6.6) * 140, w = 40 + speck(i + X0, 2.2) * 50;
      for (const [r, q] of [ [ 1, "#000024" ], [ .88, "#24496d" ] ]) {
        c.beginPath();
        c.ellipse(x, y, w * r, 8 * r, 0, 0, TAU);
        c.fillStyle = q;
        c.fill();
      }
      rect(c, x - w * .5, y - 3, w * .6, 2.5, k);
    }
  };
  strip(5300, 7e3, () => {
    rect(c, -80, 438, 1560, 204, "#34345c");
    for (const [x, y, w, h] of [ [ 5380, 470, 420, 60 ], [ 5980, 520, 520, 70 ], [ 6560, 462, 300, 50 ] ]) poly(c, "#24243f", x - X0, y, x + w - X0, y - 8, x + w - 40 - X0, y + h, x - 50 - X0, y + h + 6);
    for (let i = 0; i < 620; i++) rect(c, speck(i + X0, 5.3) * 1400, 444 + speck(i + X0, 2.9) * 194, 5, 2.5, [ "#49496d", "#24243f", "#49496d", "#6d6d92" ][i % 4]);
    pools(9, "#ffb649");
  });
  strip(11900, 15e3, () => {
    rect(c, -80, 438, 1560, 204, "#1c4a3c");
    for (let i = 0; i < 420; i++) rect(c, speck(i + X0, 7.77) * 1400, 440 + speck(i + X0, 3.1) * 198, 4, 6, i % 3 ? "#246d49" : "#499249");
    const e = (x, s) => Math.sin((x + X0) / 90) * 5 + Math.sin((x + X0) / 37 + s) * 3;
    for (const [k, col] of [ [ 7, "#000024" ], [ 0, "#49496d" ] ]) {
      c.beginPath();
      for (let x = -80; x <= 1480; x += 16) c.lineTo(x, 466 + e(x, 1) - k);
      for (let x = 1480; x >= -80; x -= 16) c.lineTo(x, 618 + e(x, 4) + k);
      c.closePath();
      c.fillStyle = col;
      c.fill();
    }
    for (let i = 0; i < 360; i++) rect(c, speck(i + X0, 5.3) * 1400, 474 + speck(i + X0, 2.9) * 138, 5, 2.5, [ "#6d6d92", "#34345c", "#34345c" ][i % 3]);
    pools(8, "#92b6ff");
  });
}

MAPS.push(lay([ [ 1400, wreckFront, [ [ 430, 120, "#ffdb49" ], [ 650, 440, "#ffb600" ], [ 1210, 90, "#ff9224" ] ], {
  place: [ "Headbolt Lane", "Sorry about the flower bed" ],
  from: 40,
  setts: 1
} ], [ 2e3, topShops, [ [ 440, 200, "#ffdb92" ], [ 1330, 200, "#ffdb92" ], [ 1640, 220, "#ffdb92" ], [ 360, 90, "#ff9224" ] ], {
  setts: 1,
  place: [ "Top Shops", "Shut. Robbed. Or both" ],
  from: 40
} ], [ 1900, shevingtonLane, [ [ 90, 110, "#ffb600" ], [ 540, 150, "#ffb600" ], [ 500, 90, "#ff9224" ], [ 1240, 150, "#ff9224" ] ], {
  place: [ "Shevington Lane", "The nice bit. Wipe your feet" ],
  from: 40
} ], [ 1700, theWindmill, [ [ 230, 560, "#ffb600" ], [ 1060, 140, "#ffdb49" ], [ 1330, 90, "#ff9224" ] ], {
  place: [ "The Windmill", "Do not look up" ],
  from: 40
} ], [ 1700, housesOne, [ [ 60, 160, "#ff9224" ], [ 400, 140, "#ffb600" ], [ 960, 160, "#4992db" ], [ 1200, 150, "#ffb600" ] ], {
  place: [ "Tower Hill", "Riot tonight. Bring a chair" ],
  from: 40
} ], [ 1700, peterPaul, [ [ 350, 150, "#ffdb49" ], [ 700, 420, "#ffdb92" ], [ 140, 80, "#ffffff" ], [ 1030, 90, "#ff9224" ] ], {
  place: [ "St Peter and Paul's", "Best behaviour, everybody" ],
  from: 40
} ], [ 1500, housesTwo, [ [ 180, 140, "#ffb600" ], [ 680, 140, "#ff9224" ], [ 1260, 160, "#ffb600" ] ], {
  place: [ "Still Tower Hill", "There is quite a lot of it" ],
  from: 40
} ], [ 2400, millDam, [ [ 420, 90, "#ff9224" ], [ 1250, 90, "#ff9224" ], [ 1300, 700, "#4992db" ], [ 2090, 90, "#ff9224" ] ], {
  place: [ "Mill Dam Park", "No swimming. No fishing. No chance" ],
  from: 40
} ], [ 700, overDam, [ [ 370, 90, "#ff9224" ] ] ], [ 640, wayBack, [ [ 80, 90, "#ff9224" ], [ 220, 180, "#ffffff" ] ] ] ], {
  noLamp: [ [ -500, 2e4 ] ],
  under: under8
}));

const DAMP = [ "Lad watch me webs.", "Is this the queue for the riot?", "I only came out for milk!", "Lovely weather for a riot!", "Waterproof AND bulletproof, me.", "It is only spitting!", "What are we rioting about, lad?" ];

Object.assign(FOES, {
  karl: {
    id: "karl",
    name: "Kagool Karl",
    hp: 38,
    speed: 4.2,
    power: .85,
    size: 1.02,
    build: .98,
    brain: "fast",
    slides: .6,
    points: 360,
    lines: DAMP,
    look: {
      skin: "#ffbca4",
      hairCol: "#5a3020",
      hair: "crop",
      top: "#24b6db",
      trim: "#ffdb49",
      legs: "#24243f",
      shoes: "#ffffff",
      hood: "up",
      ridge: "#ffdb49",
      track: 1
    }
  },
  lefty: {
    id: "lefty",
    name: "Lefty",
    hp: 39,
    speed: 4,
    power: .82,
    size: .97,
    build: .95,
    brain: "fast",
    slides: .5,
    points: 380,
    lines: [ "I only do lefts!", "Left one! LEFT ONE!", "Hold that foot still!", "What size are you, lad?", "Riot or not, socks are socks." ],
    look: {
      skin: "#f0b890",
      hairCol: "#241a20",
      hair: "none",
      mask: "#24243f",
      top: "#db2424",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#db2424",
      track: 1
    }
  },
  righty: {
    id: "righty",
    name: "Righty",
    hp: 39,
    speed: 4,
    power: .82,
    size: 1.04,
    build: 1.02,
    brain: "fast",
    slides: .5,
    points: 380,
    lines: [ "I only do rights!", "Not that one, you lemon!", "Is it cotton? Me nan likes cotton.", "Get the shoes off! Quick!", "Between us, that is a pair." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#241a20",
      hair: "none",
      mask: "#24243f",
      top: "#2449b6",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#2449b6",
      track: 1
    }
  },
  tim: {
    id: "tim",
    name: "Wheel Trim Tim",
    hp: 40,
    speed: 3.2,
    power: .78,
    size: 1,
    build: 1,
    brain: "thrower",
    throws: "hubcap",
    points: 400,
    lines: [ "Fifteen inch! Heads!", "These came off a nice motor.", "Fancy a game of frisbee?", "Want four? Cheap?", "Missed. I have got loads." ],
    look: {
      skin: "#ffbca4",
      hairCol: "#8a4a24",
      hair: "crop",
      beard: "short",
      beanie: "#db6d24",
      top: "#6d6d84",
      trim: "#db6d24",
      legs: "#24305e",
      shoes: "#924924",
      grubby: 1
    }
  },
  len: {
    id: "len",
    name: "Lawn Order Len",
    hp: 43,
    speed: 2.9,
    power: .8,
    size: 1.02,
    build: 1.12,
    brain: "thrower",
    throws: "gnome",
    points: 430,
    lines: [ "Get OFF the grass!", "This is the NICE bit!", "I will be writing a letter!", "You have trod on me begonias!", "Neighbourhood Watch! I am watching!" ],
    look: {
      skin: "#f0b890",
      hairCol: "#b6b6c4",
      hair: "thin",
      old: true,
      top: "#246d49",
      trim: "#ffdb92",
      tee: 0,
      legs: "#b69278",
      shoes: "#924924"
    }
  },
  sid: {
    id: "sid",
    name: "Sleepwalking Sid",
    hp: 98,
    speed: 2,
    power: 1.02,
    size: 1.13,
    build: 1.65,
    brain: "heavy",
    points: 560,
    lines: [ "Zzz. Not the ducks.", "Five more minutes, Mum.", "Zzz. I have left the bath on.", "Zzz. Get out of me wardrobe.", "Zzz. Keep that riot down." ],
    look: {
      skin: "#f0a890",
      hairCol: "#b8aca0",
      hair: "none",
      beard: "short",
      jaw: 1,
      asleep: 1,
      nightcap: "#92b6ff",
      top: "#92b6ff",
      trim: "#ffffff",
      stripes: "#ffffff",
      legs: "#92b6ff",
      shoes: "#db6db6"
    }
  },
  peggy: {
    id: "peggy",
    name: "Peggy Outwash",
    hp: 66,
    speed: 2.8,
    power: .9,
    size: .97,
    build: 1.18,
    brain: "cue",
    arm: "cprop",
    points: 480,
    lines: [ "Them sheets were DRY!", "Did YOU bring this rain?", "I am rioting till this stops raining.", "I have been out here since Monday.", "Get off me whites!" ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#8a8aa4",
      hair: "bun",
      old: true,
      top: "#db4992",
      trim: "#ffffb6",
      apron: "#ffffb6",
      legs: "#6d2449",
      shoes: "#ffdb49"
    }
  },
  noel: {
    id: "noel",
    name: "Last Bus Noel",
    hp: 44,
    speed: 3,
    power: .8,
    size: 1.04,
    build: 1.15,
    brain: "thrower",
    throws: "bauble",
    points: 420,
    lines: [ "I have been waiting since Christmas!", "Has the bus been? HAS IT?", "It said two minutes. In DECEMBER.", "Is it Boxing Day yet?", "I am only rioting to keep warm." ],
    look: {
      skin: "#f0a890",
      hairCol: "#c9d2da",
      hair: "crop",
      beard: "full",
      crown: "#24b649",
      top: "#db2424",
      trim: "#ffffff",
      legs: "#246d49",
      shoes: "#24243a"
    }
  },
  sandra: {
    id: "sandra",
    name: "Sandbag Sandra",
    hp: 102,
    speed: 2.2,
    power: 1.02,
    size: 1.08,
    build: 1.6,
    brain: "heavy",
    points: 580,
    lines: [ "Flood coming! Brace yourself!", "I am the flood defences.", "Nothing gets past me. Not even wet.", "Stand there. You will plug a gap.", "Forty sandbags before breakfast." ],
    look: {
      skin: "#ffbca4",
      hairCol: "#c0402c",
      hair: "bun",
      top: "#ffdb24",
      trim: "#ffffff",
      puffer: 1,
      legs: "#246d49",
      shoes: "#246d49"
    }
  },
  neil: {
    id: "neil",
    name: "Reel Deal Neil",
    boss: 1,
    fish: 1,
    hp: 330,
    hps: [ 215, 225, 235 ],
    speed: 3,
    power: .86,
    size: 1.1,
    build: 1.2,
    brain: "boss",
    points: 9e3,
    rains: [ "bream", "boot8", "bream" ],
    opens: "Shhh! You will scare the FISH!",
    beaten: "He was THIS big. Honest.",
    lines: [ "No fishing? I cannot read, lad.", "I caught a trolley here once.", "Mind me maggots!", "Me nan has got a licence. Somewhere.", "You smell like bait." ],
    look: {
      skin: "#f0b890",
      hairCol: "#8a4a24",
      hair: "crop",
      beard: "short",
      bucket: "#6d8a3c",
      top: "#24243f",
      trim: "#ffffff",
      waders: "#49703c",
      legs: "#49703c",
      shoes: "#34502c",
      sits: 1
    }
  }
});

Object.assign(FOE_HITS, {
  hubcap: {
    s: 24,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "hubcap",
    toss: {
      r: 20,
      dmg: 9,
      push: 6,
      flat: 0
    }
  },
  bauble: {
    s: 26,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "bauble"
  },
  gnome: {
    s: 28,
    a: 2,
    r: 34,
    pose: "fling",
    kind: "shot",
    prop: "gnome",
    toss: {
      r: 22,
      dmg: 10,
      push: 7,
      flat: 0
    }
  },
  maggots: {
    s: 26,
    a: 2,
    r: 26,
    pose: "fling",
    kind: "shot",
    prop: "maggots",
    toss: {
      dmg: 8
    }
  },
  haddock: {
    s: 22,
    a: 6,
    r: 28,
    dmg: 11,
    push: 9,
    x: [ -10, 144 ],
    dz: 20,
    pose: "sweep",
    down: 1,
    swing: 1,
    arm: "haddock",
    armour: 1
  },
  cast: {
    s: 46,
    a: 17,
    r: 24,
    pose: "sweep",
    kind: "cast",
    swing: 1,
    arm: "rod",
    lift: .1,
    armour: 1
  }
});

Object.assign(FOOD, {
  whack: 25,
  nelly: 50,
  lasagne: 100
});

Object.assign(ARMS, {
  cprop: 7,
  pan: 8
});

HITS.cprop = {
  s: 7,
  a: 5,
  r: 15,
  dmg: 17,
  push: 12,
  x: [ -10, 200 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.pan = {
  s: 4,
  a: 5,
  r: 11,
  dmg: 16,
  push: 11,
  x: [ -10, 136 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

WALKS.push({
  name: "Tower Hill",
  to: "Kirkby station",
  job: "Get through Tower Hill",
  air: "storm",
  len: 15640,
  shop: 14720,
  end: "brick",
  loud: 1,
  riot: 1,
  dogs: DOGS.map(d => 5300 + d[0]),
  tour: [ "Get through Tower Hill", "You started all this. Now there is a riot, a storm, and two dogs on a roof." ],
  gates: [ {
    at: 800,
    quip: "wreck",
    wave: [ [ "karl", 1, 0 ], [ "karl", -1, 50 ], [ "lefty", 1, 200 ], [ "righty", -1, 340 ] ]
  }, {
    at: 2350,
    quip: "shops",
    wave: [ [ "tim", 1, 0 ], [ "karl", -1, 80 ], [ "sandra", 1, 220 ], [ "lefty", -1, 400 ] ]
  }, {
    at: 3950,
    quip: "lane",
    wave: [ [ "len", 1, 40 ], [ "righty", -1, 60 ], [ "len", 1, 260 ], [ "karl", 1, 380 ] ]
  }, {
    at: 4900,
    quip: "bins",
    loose: "bin",
    wave: [ [ "karl", 1, 0 ], [ "sid", -1, 120 ], [ "tim", 1, 260 ], [ "lefty", 1, 420 ] ]
  }, {
    at: 6060,
    quip: "dogs",
    wave: [ [ "noel", 1, 0 ], [ "sandra", -1, 100 ], [ "karl", 1, 240 ], [ "righty", 1, 360 ] ]
  }, {
    at: 7900,
    quip: "sofa",
    loose: "bin",
    wave: [ [ "peggy", 1, 0 ], [ "karl", -1, 90 ], [ "sid", 1, 240 ], [ "lefty", -1, 400 ] ]
  }, {
    at: 9500,
    quip: "church",
    wave: [ [ "sid", 1, 40 ], [ "righty", -1, 80 ], [ "noel", 1, 240 ], [ "sandra", -1, 400 ] ]
  }, {
    at: 11130,
    quip: "black",
    storm: 1,
    dark: 1,
    wave: [ [ "peggy", 1, 0 ], [ "karl", -1, 100 ], [ "len", -1, 240 ], [ "sandra", 1, 360 ] ]
  }, {
    at: 12560,
    quip: "park",
    loose: "goose",
    wave: [ [ "lefty", 1, 0 ], [ "noel", 1, 60 ], [ "tim", -1, 200 ], [ "sid", 1, 340 ] ]
  }, {
    at: 13620,
    boss: 1,
    wave: [ [ "neil", 1, 30 ] ]
  } ],
  clutter: [ [ "washer", 460, 12, "whack" ], [ "laundry", 1060, 104, "whack" ], [ "fridge", 1360, 14, "nelly" ], [ "maroon", 1620, 104, "" ], [ "mattress", 1900, 14, "cprop" ], [ "blue", 2300, 104, "whack" ], [ "scoot", 2560, 12, "nelly" ], [ "laundry", 2840, 104, "pan" ], [ "washer", 3120, 14, "whack" ], [ "grey", 3460, 104, "nelly" ], [ "gnomes", 3820, 14, "lasagne" ], [ "maroon", 4180, 104, "" ], [ "gnomes", 4440, 14, "whack" ], [ "mattress", 4820, 104, "pan" ], [ "gnomes", 5120, 14, "nelly" ], [ "washer", 5400, 104, "whack" ], [ "laundry", 5760, 12, "cprop" ], [ "blue", 6120, 104, "nelly" ], [ "fridge", 6420, 14, "lasagne" ], [ "scoot", 6760, 104, "whack" ], [ "mattress", 7120, 12, "nelly" ], [ "washer", 7480, 104, "pan" ], [ "laundry", 7800, 14, "whack" ], [ "fridge", 8120, 104, "lasagne" ], [ "mattress", 8500, 14, "nelly" ], [ "grey", 8820, 104, "cprop" ], [ "laundry", 9120, 14, "whack" ], [ "blue", 9560, 104, "nelly" ], [ "washer", 9860, 14, "lasagne" ], [ "laundry", 10240, 104, "pan" ], [ "maroon", 10560, 14, "nelly" ], [ "fridge", 10900, 104, "whack" ], [ "scoot", 11180, 12, "lasagne" ], [ "laundry", 11540, 104, "nelly" ], [ "tackle", 12080, 12, "lasagne" ], [ "blue", 12340, 106, "nelly" ], [ "tackle", 12760, 10, "pan" ], [ "tackle", 13250, 8, "nelly" ], [ "tackle", 13930, 106, "nelly" ] ],
  taunts: [ "This is why I moved to Maghull.", "You are just a big drip.", "I have seen better riots at a bring and buy.", "Your kagool is on inside out.", "Do you come in a drip-dry?", "Who is in charge of this riot? Nobody?", "Shake yourself off, will you?", "I am soaked, not scared.", "Go home and stand by the radiator.", "That was thunder. That was not you.", "Put the telly back, lad.", "You look like a dropped flannel." ],
  chat: {
    start: [ "Raining. Of course it's raining.", "Is that a riot? Did I do that?", "Nobody saw me get off that train. Good." ],
    wave: [ "This is why I moved to Maghull.", "Are yous not SOAKED?", "Can we riot in a bus shelter?", "It's lashing down. Go HOME.", "Me flares weigh more than I do." ],
    wreck: [ "We'll pay for the flowers. Terry will.", "Before you ask, I wasn't driving." ],
    shops: [ "They've robbed the SOCK shop. The sock shop.", "Six shops. Three shutters. No chips." ],
    lane: [ "Ooh. Lawns. This must be the nice bit.", "He's mowed that in STRIPES." ],
    bins: [ "Is that a BIN? On its OWN?", "Bin day's Tuesday! STOP!" ],
    dogs: [ "Why are there DOGS on the ROOF?", "Don't look at them. Don't look up." ],
    sofa: [ "Is that a barricade or a front room?", "That's a nicer couch than mine." ],
    church: [ "Not outside the church, lads.", "Nobody tell Father Nick I was here." ],
    black: [ "Right. Who turned the night off?", "If the floor fizzes, MOVE." ],
    park: [ "Geese. That's all I need. GEESE.", "I've fought a goat. I'm not doing geese." ],
    bolt: [ "Not the hat! Anything but the hat!", "It got HIM! Ha! Do it again!", "Was that a WARNING shot?" ],
    boss: [ "It's a pond, dick 'ed. It's got a TROLLEY in it." ],
    haggle: [ "It says NO FISHING, Neil!", "You stink of maggots, mate!", "Is that rod even yours?", "Throw THAT one back!" ],
    hooked: [ "Me JACKET! That's SHERPA!", "I'm not a FISH, you bellend!" ],
    loose: [ "The one that got away, that.", "Snapped it. Buy a better one." ],
    honk: [ "Did that goose just HISS at me?", "Beaten up by a goose. Tell nobody." ],
    hit: [ "Squelch.", "Tumble dried.", "Down the grid.", "Riot's off.", "Wrung out." ],
    pizza: [ "Soggy base. Sorry.", "Extra water on that one." ],
    hurt: [ "Wet AND hurting. Cheers.", "Me ear's full of rain now.", "Right on the cold bit.", "Ow. That'll bruise AND shrink." ],
    low: [ "Tell the station I tried.", "Is it getting dark, or is that me?" ],
    food: [ "It's WARM. Oh, that's lovely.", "Bit of rain in it. Thins it out.", "I'd marry this if it was dry." ],
    back: [ "Up. Dripping. Fuming.", "You can't drown me. I float." ],
    go: [ "Keep moving. Keep dripping.", "Excuse me. Coming through. Riot's that way.", "Come on, legs. Squelch." ],
    idle: [ "I'm filling up, stood here.", "This is how you get webbed feet.", "Is it raining on YOU?", "Shall we wait for summer? It IS summer." ],
    sorry: [ "Get yourself a chippy tea, mate. Fish." ],
    win: [ "Duck? Them are GEESE, mate." ]
  }
});

BAGTALK.push({
  on: [ "THUNDER? That was ME!", "A riot? And nobody INVITED me?" ],
  hit: [ "Bollocks to the forecast!", "Outlook for you? HORIZONTAL!", "THIS is how you riot, sweetheart!", "Mop that up, somebody!" ],
  tough: [ "Hit me again! I'm MOSTLY paper!", "Even the LIGHTNING asks permission!" ],
  taunts: [ "Rain falls DOWN because of ME!", "Somebody dry my CAPE! I need a cape!" ],
  off: [ "Why's me head soggy?", "Did it stop raining? No? Right." ]
});

SOCKS.push({
  rob: [ "Riot sale! Everything must go!", "Warm! It is still WARM!" ],
  gone: [ "How many socks does one town NEED?", "Puddle. Straight in it. BARE FOOT." ],
  found: [ "Dry sock! DRY SOCK! Best day of me life." ]
});

Object.assign(CLEAN, {
  "It's a pond, dick 'ed. It's got a TROLLEY in it.": "It's a pond, soft lad. It's got a TROLLEY in it.",
  "I'm not a FISH, you bellend!": "I'm not a FISH, you melt!"
});

const NEED = [ 5, 8, 11 ];

function angler(b, f, h, dist, dz, side, go, hitIt) {
  const n = b.stage || 0;
  if (!f.arm) f.arm = "rod";
  if (f.puff > 0) {
    f.puff--;
    f.vx = f.vz = 0;
    return;
  }
  if (f.hp < f.def.hp * (n ? .34 : .67) && n < 2) {
    b.stage = n + 1;
    speakUp(b, f, n ? "Ten foot of CARBON, this! What storm?" : "GEESE! That one has got BREAD!");
    if (n) {
      hitIt("tin");
      b.tempest = 1;
    } else strikeWith(f, {
      s: 40,
      a: 1,
      r: 14,
      pose: "summon",
      armour: 1
    });
    b.flock = 1;
    if (b.foes.length < 3) b.queue.push(...n ? [ [ "righty", 1, 160 ] ] : [ [ "karl", -1, 120 ] ]);
    return;
  }
  if (dist < 120 && Math.abs(dz) < 18) return hitIt("haddock");
  if (dist > 170) {
    if (f.last !== "cast" && f.cd < -10) {
      if (Math.abs(dz) < 11) {
        f.last = "cast";
        if (!h.loud) say(f, nextLine([ "Hold still. Tight lines!", "Here, fishy fishy!", "Mind your EYES!" ]));
        return hitIt("cast");
      }
      return go(f.x, h.z, 1.2);
    }
    if (f.last === "cast" && f.cd < -4) {
      f.last = "maggots";
      return hitIt("maggots", {
        fan: n ? [ -.8, 0, .8 ] : [ -.4, .4 ]
      });
    }
    return go(f.x, h.z, .9);
  }
  return go(h.x + side * 230, h.z, 1.1);
}

const REACH8 = 27;

function casting(b, f, h, m, k, dz) {
  const on = k > m.s && k <= m.s + m.a;
  if (k === m.s + 1) b.ev.push({
    k: "cast"
  });
  f.hook = on ? 90 + (k - m.s) * REACH8 : 0;
  if (!on || m.done) return;
  const x = f.x + f.face * f.hook;
  if (Math.abs(h.x - x) > 34 || Math.abs(dz) > 16 || h.y < -44 || lying(h) || h.inv > 0 || h.st === "held") return;
  m.done = 1;
  if (h.bagT > 0) {
    b.ev.push({
      k: "clonk",
      x: h.x,
      y: h.z - 130
    });
    return;
  }
  if (h.held) letGo(h);
  set(f, "hold");
  set(h, "held");
  h.arm && dropArm(b, h);
  h.vx = h.vz = h.tug = 0;
  h.buf = {};
  b.nab = 1;
  f.hook = 0;
  h.hp = Math.max(1, h.hp - 3);
  b.ev.push({
    k: "grab",
    x: h.x,
    z: h.z
  });
  speakUp(b, f, nextLine([ "Got one! It is a WHOPPER!", "FISH ON! FISH ON!", "He is a fighter, this one!" ]), 80);
}

function snagged(b, f) {
  f.hook = 0;
  if (f.mv?.done) return;
  f.puff = [ 135, 108, 84 ][b.level];
  b.ev.push({
    k: "snag",
    x: f.x + f.face * 420,
    z: f.z
  });
  if (!b.hero.loud) say(f, nextLine([ "It is caught on a trolley.", "Snagged. Hang on.", "Who left a bike in here?" ]));
}

function reel(b, f, h) {
  if (h.st !== "held") {
    set(f, "free");
    b.nab = 0;
    return;
  }
  const s = Math.sign(h.x - f.x) || 1;
  f.face = s;
  f.vx = f.vz = 0;
  h.face = -s;
  h.z += Math.sign(f.z - h.z) * Math.min(1, Math.abs(f.z - h.z));
  h.vx = h.vz = 0;
  h.x -= s * [ 2, 2.6, 3.2 ][b.level] * (f.t % 20 < 14 ? 1.15 : .3);
  if (f.t % 9 === 0) b.ev.push({
    k: "reel"
  });
  if (f.t === 70 && (h.tug || 0) < 3) quip(b, "hooked", .8, 1);
  for (const k of [ "jab", "kick", "thr", "sp", "jump", "ck" ]) if (h.buf[k] > 0) {
    h.buf[k] = 0;
    h.tug = (h.tug || 0) + 1;
    b.ev.push({
      k: "tug",
      x: h.x,
      z: h.z
    });
  }
  if (h.tug >= NEED[b.level]) {
    b.nab = 0;
    h.buf = {};
    h.inv = 40;
    set(h, "free");
    set(f, "hit");
    f.stun = 40;
    f.vx = -s * 5;
    f.puff = [ 120, 90, 64 ][b.level];
    b.ev.push({
      k: "snap",
      x: (h.x + f.x) / 2,
      z: h.z
    });
    quip(b, "loose", 1, 1);
    return;
  }
  if (Math.abs(h.x - f.x) < 92 || f.t > 260) {
    b.nab = 0;
    set(h, "free");
    h.inv = 0;
    set(f, "free");
    wallop(b, f, h, {
      dmg: 10,
      push: 9,
      down: 1
    }, s);
    f.cd = 60;
    if (h.hp > 0) say(f, nextLine([ "Too small. Throw him back.", "Put him in the net!" ]));
  }
}

const SKY = {
  id: "sky",
  def: {
    id: "sky",
    name: "",
    power: 1,
    look: {}
  },
  x: 0,
  z: 0,
  st: "free",
  face: 1,
  say: null
};

function tempest(b, h) {
  b.bolts ||= [];
  if (b.zap > 0) b.zap--;
  const on = b.phase === "walk" && b.locked && (GATES[b.gate]?.storm || b.tempest), T = [ 84, 66, 52 ][b.level];
  b.lastBolt = (b.lastBolt || 0) + 1;
  if (!on) {
    b.bolts = [];
    if (b.lastBolt > 900) {
      b.lastBolt = Math.random() * 300 | 0;
      b.zap = 14;
      b.ev.push({
        k: "thunder",
        far: 1
      });
    }
    return;
  }
  if (b.lastBolt > [ 270, 220, 190 ][b.level] && h.st !== "ko" && !b.nab) {
    b.lastBolt = 0;
    const rod = b.foes.find(f => f.def.fish && f.st === "free"), lure = b.foes.filter(f => !lying(f));
    b.bolts.push({
      x: h.x + (Math.random() - .5) * 50,
      z: Math.max(12, Math.min(DEPTH - 12, h.z)),
      t: T,
      T: T
    });
    if (rod && Math.random() < .65) b.bolts.push({
      x: rod.x + rod.face * 20,
      z: rod.z,
      t: T + 16,
      T: T,
      on: rod
    }); else if (b.level && lure.length) {
      const f = lure[Math.random() * lure.length | 0], x = f.x + (Math.random() - .5) * 220;
      if (Math.abs(x - h.x) > 150) b.bolts.push({
        x: x,
        z: 14 + Math.random() * (DEPTH - 28),
        t: T + 16,
        T: T
      });
    }
    b.ev.push({
      k: "fizz",
      x: h.x,
      z: h.z
    });
  }
  for (const o of b.bolts) {
    if (o.on && o.t > 20 && !lying(o.on)) {
      o.x = o.on.x;
      o.z = o.on.z;
    }
    if (--o.t === 0) {
      b.zap = 16;
      b.ev.push({
        k: "thunder",
        x: o.x,
        y: o.z,
        z: o.z
      });
      let got = 0;
      SKY.x = o.x;
      for (const v of [ h, ...b.foes ]) if (Math.hypot(v.x - o.x, (v.z - o.z) * 2.4) < 72 && v.y > -150) {
        const foe = v !== h;
        if (wallop(b, foe ? h : SKY, v, {
          dmg: foe ? v.boss ? 12 : 22 : 9,
          push: 7,
          down: 1,
          big: 1
        }, Math.sign(v.x - o.x) || -v.face) && foe) got = 1;
      }
      if (got) quip(b, "bolt", .6);
    }
  }
  b.bolts = b.bolts.filter(o => o.t > -10);
}

function stampede(b, h) {
  b.free8 ||= [];
  const g = GATES[b.gate], kind = b.phase === "walk" && b.locked ? b.flock ? "goose" : g?.loose : 0, half = b.viewW / 2;
  b.next8 = (b.next8 ?? 150) - 1;
  if (kind && b.next8 <= 0 && h.st !== "ko" && !b.nab && !b.free8.length) {
    b.next8 = b.flock ? [ 620, 540, 470 ][b.level] : [ 360, 300, 260 ][b.level];
    const s = Math.random() < .5 ? -1 : 1, z = Math.max(8, Math.min(DEPTH - 8, h.z));
    for (let i = 0; i < (kind === "goose" ? 3 : 1); i++) b.free8.push({
      kind: kind,
      side: s,
      z: Math.max(4, Math.min(DEPTH - 4, z + (i % 2 ? 9 : i ? -9 : 0))),
      wait: [ 66, 54, 44 ][b.level] + i * 13,
      x: 0,
      by: new Set,
      walk: i * 5,
      col: [ "maroon", "grey", "blue" ][Math.random() * 3 | 0]
    });
    b.ev.push({
      k: kind === "goose" ? "honk" : "rumble"
    });
  }
  for (const o of b.free8) {
    if (o.wait > 0) {
      if (! --o.wait) o.x = b.cam + o.side * (half + 90);
      continue;
    }
    const v = -o.side * (o.kind === "goose" ? 6.4 : 8.6) * [ .85, 1, 1.12 ][b.level];
    o.x += v;
    o.walk++;
    if (o.kind === "goose" && o.walk % 40 === 3) b.ev.push({
      k: "honk"
    });
    if (o.kind === "bin" && o.walk % 26 === 1) b.ev.push({
      k: "rumble"
    });
    if (b.phase === "walk") for (const t of [ h, ...b.foes ]) if (!o.by.has(t) && !t.boss && !(t === h && (h.y < -46 || h.st === "held")) && !lying(t) && Math.abs(t.x - o.x) < (o.kind === "goose" ? 36 : 48) && Math.abs(t.z - o.z) < 17) {
      o.by.add(t);
      SKY.x = o.x;
      if (wallop(b, t === h ? SKY : h, t, {
        dmg: t === h ? o.kind === "goose" ? 5 : 9 : 14,
        push: 7,
        down: 1,
        big: o.kind === "bin" ? 1 : 0
      }, Math.sign(v)) && t === h && o.kind === "goose") quip(b, "honk", .6);
    }
    if ((o.x - b.cam) * -o.side > half + 120) o.gone = 1;
  }
  b.free8 = b.free8.filter(o => !o.gone);
}

const LOOT = [ [ "telly8", "FREE TELLY" ], [ "ducks8", "QUACK" ], [ "sofa", "MIND YOUR BACKS" ], [ "lampy", "IT WAS OPEN" ], [ "dog", "GOOD BOY. GOOD BOY" ], [ "trolley8", "WHEEEE" ], [ "cone8", "WHERE ARE WE GOING" ], [ "toilet", "DO NOT ASK" ] ];

function riotTick(b, h) {
  b.pass ||= [];
  b.nextP = (b.nextP ?? 230) - 1;
  const half = b.viewW / 2, last = b.gate === GATES.length - 1;
  if (b.nextP <= 0 && b.phase === "walk" && !last && !b.pass.length) {
    b.nextP = 260 + Math.random() * 260;
    b.nth8 = ((b.nth8 ?? Math.random() * 8 | 0) + 1) % LOOT.length;
    const [kind, word] = LOOT[b.nth8], s = Math.random() < .5 ? -1 : 1;
    b.pass.push({
      kind: kind,
      word: word,
      dir: -s,
      x: b.cam + s * (half + 200),
      v: kind === "trolley8" ? 7.5 : kind === "sofa" ? 4 : 5.4,
      walk: 0,
      who: b.nth8 % 3
    });
  }
  for (const p of b.pass) {
    p.x += p.dir * p.v;
    p.walk += p.v;
    if (!p.said && Math.abs(p.x - b.cam) < half * .55) {
      p.said = 1;
      b.ev.push({
        k: "shout8",
        x: p.x,
        word: p.word
      });
    }
    if ((p.x - b.cam) * p.dir > half + 260) p.gone = 1;
  }
  b.pass = b.pass.filter(p => !p.gone);
  if (WALK.dogs.some(x => Math.abs(x - b.cam) < half + 60)) {
    b.woof = (b.woof ?? 40) - 1;
    if (b.woof <= 0) {
      b.woof = 70 + Math.random() * 130;
      const i = Math.random() * 2 | 0;
      b.bark = {
        i: i,
        t: 34
      };
      b.ev.push({
        k: "bark",
        x: WALK.dogs[i],
        word: [ "WOOF", "WOOF WOOF", "OI", "WOOF", "GRRR" ][Math.random() * 5 | 0]
      });
    }
  }
  if (b.bark?.t > 0) b.bark.t--;
}

const steam8 = (c, xs, y) => {
  for (const x of xs) {
    mark(c, "#ffffff", 3, x, y, x - 5, y - 9, x + 2, y - 18);
  }
};

STUFF.whack = c => {
  shape(c, "#1a0a20", null, 20, -40, 44, -42, 44, -20, 44, -4, 18, -8, 18, -14, 34, -14, 34, -22, 34, -32, 20, -30, 20, -40);
  rect(c, -28, -48, 52, 50, "#1a0a20");
  rect(c, -23, -40, 42, 37, "#ffffff");
  rect(c, -23, -26, 42, 7, "#2449db");
  rect(c, 12, -40, 7, 37, "#b6b6db");
  c.beginPath();
  c.ellipse(-2, -43, 23, 6, 0, 0, TAU);
  c.fillStyle = "#6db624";
  c.fill();
  for (const x of [ -12, 1, 11 ]) rect(c, x, -46, 6, 4, x ? "#ffb6b6" : "#b6ff49");
  steam8(c, [ -10, 6 ], -54);
};

STUFF.nelly = c => {
  poly(c, "#1a0a20", -44, 3, -40, -8, 40, -8, 44, 3);
  rect(c, -38, -5, 76, 5, "#ffffff");
  poly(c, "#1a0a20", -34, -6, -30, -44, 30, -44, 34, -6);
  poly(c, "#924924", -29, -10, -26, -39, 26, -39, 29, -10);
  rect(c, -26, -39, 52, 8, "#db9249");
  for (let i = 0; i < 9; i++) rect(c, -22 + i * 17 % 44, -28 + i * 7 % 16, 5, 4, i % 3 ? "#1a0a20" : "#ffb649");
  shape(c, "#ffdb49", "#1a0a20", -26, -40, -20, -50, 0, -50, 22, -50, 27, -40, 24, -26, 17, -30, 10, -20, 4, -32, -6, -22, -12, -34, -20, -30, -26, -40);
  mark(c, "#ffffb6", 3, -14, -44, 8, -44);
  steam8(c, [ -8, 10 ], -56);
};

STUFF.lasagne = c => {
  poly(c, "#1a0a20", -50, -34, 50, -34, 42, 3, -42, 3);
  poly(c, "#db4924", -44, -28, 44, -28, 38, -2, -38, -2);
  for (const [y, k] of [ [ -28, "#ffdb92" ], [ -20, "#db2424" ], [ -14, "#ffdb92" ], [ -7, "#db2424" ] ]) rect(c, -36, y, 72, 4, k);
  poly(c, "#b6b6db", -44, -28, -36, -28, -31, -2, -38, -2);
  poly(c, "#6d6d92", 36, -28, 44, -28, 38, -2, 31, -2);
  shape(c, "#ffb600", "#1a0a20", -46, -32, -40, -44, -10, -46, 26, -46, 46, -42, 46, -32, 0, -28, -46, -32);
  for (const [x, y] of [ [ -28, -40 ], [ -4, -42 ], [ 18, -39 ], [ 33, -38 ] ]) dot(c, x, y, 5, "#b64900");
  for (const [x, y] of [ [ -16, -37 ], [ 8, -37 ] ]) dot(c, x, y, 4, "#ffffb6");
  rect(c, 24, -44, 8, 4, "#24b649");
  steam8(c, [ -20, 2, 24 ], -52);
};

const clothesProp = c => {
  mark(c, "#1a0a20", 15, -44, 0, 122, 0);
  mark(c, "#db9249", 8, -42, 0, 120, 0);
  mark(c, "#ffdb92", 2.6, -40, -2, 116, -2);
  for (const s of [ -1, 1 ]) {
    mark(c, "#1a0a20", 13, 116, 0, 146, s * 17);
    mark(c, "#db9249", 7, 117, 0, 145, s * 16);
  }
  oneSock(c, 88, 5, .8, YARN[0], .1);
}, pan = c => {
  mark(c, "#1a0a20", 17, -26, 0, 34, 0);
  mark(c, "#924924", 10, -24, 0, 18, 0);
  mark(c, "#ffb66d", 3, -22, -3, 14, -3);
  dot(c, 68, 0, 40, "#1a0a20");
  dot(c, 68, 0, 35, "#6d6d92");
  dot(c, 68, 0, 28, "#24243f");
  c.beginPath();
  c.arc(68, 0, 31, 3.4, 5);
  c.lineWidth = 4;
  c.strokeStyle = "#dbdbff";
  c.stroke();
  dot(c, 72, 3, 15, "#ffffff");
  dot(c, 60, 8, 8, "#ffffff");
  dot(c, 73, 1, 7, "#ffb600");
};

for (const [n, f, w] of [ [ "cprop", clothesProp, 44 ], [ "pan", pan, 40 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, n === "pan" ? -30 : -18);
    c.rotate(-.05);
    f(c);
  };
}

PROPS.hubcap = c => {
  dot(c, 0, 0, 32, "#1a0a20");
  dot(c, 0, 0, 27, "#b6b6db");
  dot(c, 0, 0, 20, "#6d6d92");
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU;
    mark(c, "#ffffff", 8, 0, 0, Math.cos(a) * 21, Math.sin(a) * 21);
  }
  dot(c, 0, 0, 9, "#1a0a20");
  dot(c, 0, 0, 5, "#db6d24");
};

PROPS.bauble = c => {
  rect(c, -6, -30, 12, 12, "#1a0a20");
  rect(c, -3, -28, 6, 8, "#ffdb49");
  dot(c, 0, 0, 22, "#1a0a20");
  dot(c, 0, 0, 18, "#db2449");
  mark(c, "#ffdb49", 5, -16, 2, 0, 7, 16, 2);
  dot(c, -7, -8, 5, "#ffffff");
};

STUFF.washer = c => {
  rect(c, -50, -106, 100, 108, "#1a0a20");
  rect(c, -45, -101, 90, 98, "#ffffff");
  rect(c, -45, -101, 90, 18, "#b6b6db");
  rect(c, 30, -83, 15, 80, "#b6b6db");
  rect(c, -39, -97, 26, 9, "#2449db");
  for (const x of [ 10, 28 ]) {
    dot(c, x, -92, 6, "#1a0a20");
    dot(c, x, -92, 3, "#ffdb49");
  }
  dot(c, -4, -44, 33, "#1a0a20");
  dot(c, -4, -44, 28, "#6d6d92");
  dot(c, -4, -44, 22, "#24243f");
  shape(c, "#db2449", "#1a0a20", -20, -34, -14, -50, 2, -46, 12, -40, 10, -26, 12, -8, 2, -6, -10, -4, -8, -20, -18, -22, -20, -34);
  mark(c, "#ffffff", 4, -9, -18, 9, -20);
  mark(c, "#6ddbff", 4, -22, -58, -12, -64);
  rect(c, 26, -12, 14, 5, "#6d6d92");
};

STUFF.laundry = c => {
  for (const [x, y, i, t] of [ [ -34, -66, 0, -.5 ], [ -6, -80, 2, .2 ], [ 20, -72, 3, .6 ], [ -20, -76, 1, -.1 ] ]) oneSock(c, x, y, 1.05, YARN[i], t);
  poly(c, "#1a0a20", -56, -52, 56, -52, 44, 3, -44, 3);
  poly(c, "#24b6b6", -50, -46, 50, -46, 40, -2, -40, -2);
  for (let i = 0; i < 6; i++) for (const y of [ -36, -22 ]) rect(c, -38 + i * 14, y, 7, 9, "#1a0a20");
  rect(c, -58, -56, 116, 13, "#1a0a20");
  rect(c, -54, -52, 108, 6, "#92ffff");
  oneSock(c, 34, -50, .9, YARN[5], -.1);
};

STUFF.mattress = c => {
  c.save();
  c.rotate(-.06);
  rect(c, -42, -132, 84, 134, "#1a0a20");
  rect(c, -37, -127, 74, 124, "#ffb6b6");
  for (let i = 0; i < 5; i++) rect(c, -31 + i * 15, -127, 5, 124, "#ffffff");
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
    dot(c, -22 + i * 22, -110 + j * 30, 3.5, "#924949");
  }
  rect(c, 26, -127, 11, 124, "#db6d92");
  shape(c, "#dbb66d", null, -24, -40, -20, -58, 0, -56, 14, -52, 10, -36, 4, -24, -12, -26, -24, -28, -24, -40);
  mark(c, "#1a0a20", 7, 8, -132, 14, -150);
  mark(c, "#b6b6db", 3, 8, -130, 14, -150, 4, -152);
  c.restore();
};

STUFF.fridge = c => {
  rect(c, -42, -140, 84, 142, "#1a0a20");
  rect(c, -37, -135, 74, 132, "#dbffff");
  rect(c, -37, -96, 74, 6, "#1a0a20");
  rect(c, 22, -135, 15, 132, "#92b6db");
  for (const [y, h] of [ [ -124, 20 ], [ -84, 34 ] ]) {
    rect(c, -33, y, 9, h, "#1a0a20");
    rect(c, -31, y + 2, 4, h - 4, "#ffffff");
  }
  for (const [x, y, k] of [ [ -14, -122, "#db2449" ], [ 4, -114, "#ffb600" ], [ -8, -76, "#24b649" ], [ 8, -70, "#2449db" ], [ -2, -58, "#db2449" ] ]) rect(c, x, y, 10, 8, k);
  rect(c, -14, -44, 26, 24, "#ffffb6");
  mark(c, "#1a0a20", 2.6, -9, -36, 7, -36);
  mark(c, "#1a0a20", 2.6, -9, -28, 3, -28);
  mark(c, "#ffffff", 5, -30, -132, 14, -132);
  for (const x of [ -34, 20 ]) rect(c, x, -4, 14, 8, "#1a0a20");
};

STUFF.scoot = c => {
  for (const x of [ -44, 44 ]) {
    dot(c, x, -13, 15, "#1a0a20");
    dot(c, x, -13, 7, "#b6b6db");
  }
  mark(c, "#1a0a20", 17, -46, -20, 34, -20);
  mark(c, "#24b649", 9, -44, -21, 32, -21);
  mark(c, "#92ff92", 3, -42, -24, 28, -24);
  mark(c, "#1a0a20", 15, 44, -14, 28, -108);
  mark(c, "#b6b6db", 7, 43, -18, 28, -106);
  mark(c, "#1a0a20", 13, 8, -112, 46, -108);
  mark(c, "#24b649", 6, 10, -112, 44, -108);
  rect(c, 26, -90, 20, 16, "#1a0a20");
  rect(c, 30, -86, 12, 8, "#ffdb49");
  mark(c, "#1a0a20", 10, -16, -30, -30, -2);
};

PROPS.rod = c => {
  mark(c, "#1a0a20", 13, -34, 0, 30, 0);
  mark(c, "#924924", 8, -32, 0, 28, 0);
  mark(c, "#ffb66d", 2.5, -30, -2, 24, -2);
  mark(c, "#1a0a20", 7, 28, 0, 168, -5);
  mark(c, "#24b6b6", 3, 28, 0, 166, -5);
  for (const x of [ 60, 104, 146 ]) {
    dot(c, x, 5 - x * .03, 5, "#1a0a20");
    dot(c, x, 5 - x * .03, 2.4, "#ffffff");
  }
  dot(c, 18, 14, 13, "#1a0a20");
  dot(c, 18, 14, 9, "#b6b6db");
  dot(c, 18, 14, 4, "#db2449");
  mark(c, "#1a0a20", 5, 18, 14, 32, 22);
};

const fish8 = (c, k, hi, L = 1) => {
  shape(c, k, "#1a0a20", -46 * L, 0, -26, -24, 6, -22, 34 * L, -16, 44 * L, 0, 34 * L, 16, 6, 20, -26, 22, -46 * L, 0);
  poly(c, "#1a0a20", 36 * L, 0, 66 * L, -24, 60 * L, 0, 66 * L, 24);
  poly(c, hi, 44 * L, 0, 60 * L, -14, 56 * L, 0, 60 * L, 14);
  poly(c, "#1a0a20", -12, -18, 4, -34, 18, -17);
  poly(c, hi, -6, -18, 4, -28, 12, -17);
  shape(c, "#ffffff", null, -40 * L, 4, -20, 16, 8, 15, 30 * L, 10, 10, 8, -20, 8, -40 * L, 4);
  mark(c, "#1a0a20", 3, -24, -12, -18, 0, -24, 11);
  dot(c, -33 * L, -5, 6, "#ffffff");
  dot(c, -34 * L, -5, 3.4, "#1a0a20");
  mark(c, hi, 3, -10, -10, 28, -8);
};

PROPS.bream = c => fish8(c, "#92a4c8", "#db6d49");

PROPS.haddock = c => {
  c.save();
  c.translate(64, 0);
  c.scale(-1.5, 1.5);
  fish8(c, "#6d86b6", "#dbdbff");
  c.restore();
};

PROPS.maggots = c => {
  poly(c, "#1a0a20", -22, -18, 22, -18, 17, 20, -17, 20);
  poly(c, "#ffdb49", -17, -13, 17, -13, 13, 15, -13, 15);
  rect(c, -24, -22, 48, 9, "#1a0a20");
  rect(c, -21, -20, 42, 5, "#ffffb6");
  for (const [x, y, t] of [ [ -14, -28, .4 ], [ 2, -32, -.5 ], [ 16, -27, .8 ] ]) {
    mark(c, "#1a0a20", 11, x - 6, y, x + 6, y + t * 8);
    mark(c, "#ffdbdb", 6, x - 5, y, x + 5, y + t * 8);
  }
};

PROPS.boot8 = c => {
  shape(c, "#6d4924", "#1a0a20", -20, -30, -6, -34, 8, -30, 9, -8, 26, -4, 34, 6, 32, 20, 4, 22, -18, 20, -20, 0, -20, -30);
  rect(c, -18, 14, 50, 6, "#1a0a20");
  mark(c, "#db9249", 4, -14, -24, -13, 6);
  for (const y of [ -18, -8 ]) mark(c, "#ffffff", 3, 0, y, 9, y + 3);
  mark(c, "#49b649", 5, -16, -30, -24, -14);
};

PROPS.gnome = c => {
  shape(c, "#2449db", "#1a0a20", -18, 28, -20, 4, -10, 0, 0, -3, 10, 0, 20, 4, 18, 28, 0, 32, -18, 28);
  rect(c, -18, 12, 36, 6, "#1a0a20");
  rect(c, -5, 11, 10, 8, "#ffdb49");
  dot(c, 0, -7, 13, "#1a0a20");
  dot(c, 0, -7, 10, "#ffb692");
  shape(c, "#ffffff", "#1a0a20", -12, -5, -8, 14, 0, 16, 8, 14, 12, -5, 0, 1, -12, -5);
  poly(c, "#1a0a20", -17, -11, 2, -46, 17, -11);
  poly(c, "#db2424", -12, -14, 2, -39, 12, -14);
  dot(c, 0, -5, 3.4, "#ff6d49");
  for (const x of [ -5, 5 ]) rect(c, x - 1, -11, 3, 3, "#1a0a20");
};

STUFF.gnomes = c => {
  for (const [x, y, k] of [ [ -30, -30, 1 ], [ 30, -28, .95 ], [ 0, -36, 1.2 ] ]) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    PROPS.gnome(c);
    c.restore();
  }
};

STUFF.tackle = c => {
  rect(c, -58, -74, 116, 76, "#1a0a20");
  rect(c, -52, -68, 104, 22, "#49b649");
  rect(c, -52, -42, 104, 38, "#246d49");
  rect(c, -52, -68, 104, 6, "#b6ff92");
  rect(c, -52, -26, 104, 5, "#1a0a20");
  rect(c, -9, -50, 18, 14, "#1a0a20");
  rect(c, -6, -47, 12, 8, "#ffdb49");
  mark(c, "#1a0a20", 9, -24, -74, -20, -92, 20, -92);
  mark(c, "#1a0a20", 9, 20, -92, 24, -74);
  c.save();
  c.translate(-20, -86);
  c.rotate(-.5);
  c.scale(.6, .6);
  PROPS.bream(c);
  c.restore();
};

STUFF.telly8 = c => {
  rect(c, -58, -88, 116, 84, "#1a0a20");
  rect(c, -53, -83, 106, 74, "#8a5c3c");
  rect(c, -53, -83, 106, 5, "#db9249");
  rect(c, -46, -77, 92, 62, "#24243f");
  rect(c, -42, -73, 84, 54, "#92dbff");
  poly(c, "#ffffff", -36, -70, -14, -70, -30, -26, -38, -26);
  for (let i = 0; i < 4; i++) rect(c, -42, -62 + i * 13, 84, 3, "#6db6db");
  rect(c, -14, -8, 28, 8, "#1a0a20");
  mark(c, "#1a0a20", 4, -4, -84, -24, -112);
  mark(c, "#1a0a20", 4, 4, -84, 26, -108);
  mark(c, "#1a0a20", 5, 50, -20, 70, 0, 62, 20);
};

STUFF.ducks8 = c => {
  shape(c, "#ffdb24", "#1a0a20", -52, -34, -58, -8, -30, 0, 0, 4, 34, 0, 54, -8, 50, -34, 40, -46, 20, -44, 10, -36, 0, -34, -30, -40, -52, -34);
  dot(c, 24, -62, 27, "#1a0a20");
  dot(c, 24, -62, 23, "#ffdb24");
  shape(c, "#ff6d24", "#1a0a20", 42, -66, 62, -68, 70, -58, 60, -50, 42, -54, 40, -60, 42, -66);
  dot(c, 30, -70, 5, "#1a0a20");
  dot(c, 31, -71, 2, "#ffffff");
  mark(c, "#ffffb6", 5, 8, -74, 20, -82);
  mark(c, "#db9200", 5, -34, -24, -10, -14, 12, -24);
};

STUFF.lampy = c => {
  rect(c, -22, -6, 44, 9, "#1a0a20");
  rect(c, -5, -96, 10, 92, "#1a0a20");
  rect(c, -2, -94, 4, 90, "#ffdb49");
  poly(c, "#1a0a20", -42, -92, -24, -142, 24, -142, 42, -92);
  poly(c, "#db4992", -35, -96, -20, -137, 20, -137, 35, -96);
  poly(c, "#ff92db", -26, -96, -14, -137, -4, -137, -12, -96);
  for (let i = 0; i < 8; i++) rect(c, -36 + i * 9.6, -94, 4, 10, "#ffdb49");
};

STUFF.toilet = c => {
  rect(c, -46, -92, 34, 46, "#1a0a20");
  rect(c, -41, -87, 24, 38, "#ffffff");
  rect(c, -20, -80, 10, 5, "#b6b6db");
  shape(c, "#ffffff", "#1a0a20", -40, -52, 0, -56, 44, -52, 42, -30, 12, -20, 14, -2, -26, -2, -24, -20, -40, -30, -40, -52);
  rect(c, -36, -58, 82, 9, "#1a0a20");
  rect(c, -33, -56, 76, 5, "#b6dbff");
  mark(c, "#b6b6db", 6, 34, -40, 12, -26);
};

STUFF.cone8 = c => {
  poly(c, "#1a0a20", -40, 3, -40, -8, -12, -10, -7, -92, 7, -92, 12, -10, 40, -8, 40, 3);
  poly(c, "#ff6d24", -18, -12, -4, -86, 4, -86, 18, -12);
  poly(c, "#ffffff", -13, -38, -8, -60, 8, -60, 13, -38);
  rect(c, -36, -6, 72, 6, "#ff6d24");
};

const sofa8 = c => {
  const O = "#1a0a20";
  for (const x of [ -86, 76 ]) {
    rect(c, x - 3, -10, 16, 14, O);
    rect(c, x, -8, 10, 9, "#b66d24");
  }
  c.beginPath();
  c.roundRect(-92, -84, 184, 76, 14);
  c.fillStyle = O;
  c.fill();
  c.beginPath();
  c.roundRect(-87, -79, 174, 60, 11);
  c.fillStyle = "#db4992";
  c.fill();
  rect(c, -78, -78, 156, 5, "#ff92db");
  for (const x of [ -29, 29 ]) mark(c, "#92246d", 3, x, -74, x + 1, -42);
  for (const x of [ -58, 0, 58 ]) dot(c, x, -58, 3, "#92246d");
  for (const x of [ -72, -24, 24 ]) {
    c.beginPath();
    c.roundRect(x, -44, 48, 20, 6);
    c.fillStyle = "#92246d";
    c.fill();
    c.beginPath();
    c.roundRect(x + 1.5, -44, 45, 16, 6);
    c.fillStyle = "#ff6db6";
    c.fill();
  }
  rect(c, -74, -24, 148, 14, "#b6246d");
  rect(c, -74, -14, 148, 4, "#92246d");
  for (const x of [ -108, 74 ]) {
    c.beginPath();
    c.roundRect(x, -60, 34, 56, 12);
    c.fillStyle = O;
    c.fill();
    c.beginPath();
    c.roundRect(x + 5, -55, 24, 46, 9);
    c.fillStyle = "#ff6db6";
    c.fill();
    dot(c, x + 17, -45, 6, "#db4992");
  }
};

const cart8 = c => {
  const O = "#1a0a20", B = "#b6b6db", H = "#dbdbf0";
  mark(c, O, 9, -44, -30, -50, -14, 48, -14);
  mark(c, B, 4, -44, -30, -50, -14, 48, -14);
  for (const x of [ -42, 40 ]) {
    mark(c, O, 7, x, -14, x + 2, -6);
    dot(c, x + 2, -5, 9, O);
    dot(c, x + 2, -5, 4.5, "#6d6d92");
  }
  poly(c, O, -68, -92, 68, -80, 52, -24, -48, -24);
  poly(c, "#3a3a5c", -61, -85, 60, -74, 47, -30, -43, -30);
  for (let i = 0; i < 8; i++) {
    const u = i / 7;
    mark(c, B, 2.8, -58 + u * 114, -84 + u * 10, -42 + u * 87, -31);
  }
  for (const v of [ .33, .66 ]) mark(c, B, 2.8, -60 + v * 17, -85 + v * 54, 59 - v * 12, -74 + v * 43);
  mark(c, H, 4.5, -62, -87, 62, -76);
  mark(c, H, 4, -43, -29, 47, -29);
  mark(c, O, 11, -80, -96, -64, -88);
  mark(c, "#db2424", 6, -80, -96, -65, -89);
};

const run8 = (pts, out = []) => {
  for (let i = 0; i < pts.length - 1; i++) {
    const P = [ pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)] ];
    for (let j = 0; j <= 14; j++) {
      const t = j / 14;
      out.push([ 0, 1, 2 ].map(q => .5 * (2 * P[1][q] + (P[2][q] - P[0][q]) * t + (2 * P[0][q] - 5 * P[1][q] + 4 * P[2][q] - P[3][q]) * t * t + (3 * P[1][q] - P[0][q] - 3 * P[2][q] + P[3][q]) * t * t * t)));
    }
  }
  return out;
};

const path8 = (ds, g = 0) => {
  const p = new Path2D;
  for (const [x, y, r] of ds) {
    p.moveTo(x + Math.max(.5, r + g), y);
    p.arc(x, y, Math.max(.5, r + g), 0, TAU);
  }
  return p;
}, ink8 = (c, ds, k, g) => {
  c.fillStyle = k;
  c.fill(path8(ds, g));
};

function alsatian(c, o = {}) {
  const O = "#0a0c22", T = "#d8924c", D = "#9a5a2c", K = "#2c2430", CR = "#eabc78", L = o.legs || [ 0, 0, 0, 0 ], U = o.up || [ 0, 0, 0, 0 ], q = (o.bark || 0) / 2, w = o.wag || 0, e = o.ears ?? 1, A = -(o.pitch || 0), b = o.breath || 0;
  const turn = ([x, y, r]) => {
    const v = y + 80;
    return [ x * Math.cos(A) - v * Math.sin(A), x * Math.sin(A) + v * Math.cos(A) - 80 + (o.rise || 0), r ];
  }, R8 = pts => run8(pts.map(turn)), hx = 66 + q * 2, hy = -127 - q * 5 + (o.nod || 0);
  const leg = i => {
    const bk = i < 2, far = i & 1, x = (bk ? -46 : 34) + far * 10, d = L[i], u = U[i], hip = turn(bk ? [ -42 + far * 6, -78, 20 ] : [ 34 + far * 5, -80, 18 ]), f = [ x + d, -6 - u ], mx = (hip[0] + f[0]) / 2, my = (hip[1] + f[1]) / 2;
    return run8(bk ? [ hip, [ mx + 15 + u * .5, my - 9 - u * .15, 12 ], [ f[0] - 9 - u * .35, f[1] - 21 + u * .25, 6.4 ], [ f[0], f[1], 5.4 ], [ f[0] + 6, f[1] + .6, 5.4 ] ] : [ hip, [ mx - 5 - u * .1, my - 4, 9.6 ], [ f[0] - 1 + u * .35, f[1] - 19 + u * .15, 6.2 ], [ f[0], f[1], 5.4 ], [ f[0] + 6, f[1] + .6, 5.4 ] ]);
  };
  for (const i of [ 1, 3 ]) {
    const l = leg(i);
    ink8(c, l, O, 3.4);
    ink8(c, l, D);
  }
  const tail = R8([ [ -56, -90, 10 ], [ -76, -84 - w * 3, 10.5 ], [ -93, -64 - w * 13, 9 ], [ -101, -42 - w * 26, 3.4 ] ]), body = R8([ [ -48, -84, 20 ], [ -20, -88 - b * .5, 18 ], [ 10, -84 - b, 23.5 ], [ 34, -86 - b, 24 ], [ 48, -104, 19 ], [ 57, -118, 15.5 ], [ hx, hy, 14.5 ] ]), snout = R8([ [ hx + 2, hy - 1, 14 ], [ hx + 15, hy + 3 - q * 3, 10 ], [ hx + 28, hy + 6 - q * 6, 7.6 ], [ hx + 36, hy + 7 - q * 8, 5.6 ] ]), jaw = R8([ [ hx + 6, hy + 8, 8 ], [ hx + 20, hy + 11 + q * 7, 5 ], [ hx + 29, hy + 11 + q * 10, 3.6 ] ]);
  const ear = (x, k) => R8([ [ x, hy - 10, 7.4 ], [ x - 1 - (1 - e) * 7, hy - 22 + (1 - e) * 5, 5.4 ], [ x - 2 - (1 - e) * 15, hy - 36 + (1 - e) * 13, 1.6 ] ]), far = ear(hx + 7), near = ear(hx - 5);
  ink8(c, far, O, 3.2);
  ink8(c, far, D);
  const legs = [ ...leg(0), ...leg(2) ], all = [ ...body, ...snout, ...jaw, ...near, ...legs ];
  ink8(c, tail, O, 3.4);
  ink8(c, all, O, 3.4);
  ink8(c, tail, K);
  ink8(c, all, T);
  c.save();
  c.clip(path8(all));
  ink8(c, R8([ [ 28, -62, 11 ], [ 46, -78, 11 ], [ 56, -96, 7 ] ]), CR);
  ink8(c, R8([ [ -66, -106, 13 ], [ -30, -110, 17 ], [ 4, -110, 20 ], [ 30, -114, 17 ], [ 44, -128, 11 ], [ hx - 14, hy - 10, 8 ] ]), K);
  ink8(c, R8([ [ -44, -104, 5 ], [ 0, -103, 6 ], [ 22, -104, 5 ] ]), "#4c4054");
  ink8(c, near, K);
  ink8(c, R8([ [ hx + 14, hy - 1 - q * 3, 8 ], [ hx + 26, hy + 5 - q * 6, 9 ], [ hx + 38, hy + 7 - q * 8, 9 ] ]), K);
  ink8(c, R8([ [ hx + 12, hy + 12 + q * 4, 5 ], [ hx + 30, hy + 14 + q * 10, 4 ] ]), "#4c3440");
  c.restore();
  {
    const a = turn([ -23, -80, 0 ]), z = turn([ -22, -64, 0 ]);
    mark(c, D, 2.6, a[0], a[1], a[0] + 3, (a[1] + z[1]) / 2, z[0], z[1]);
  }
  if (q) {
    ink8(c, R8([ [ hx + 13, hy + 9, 2 + q * 1.6 ], [ hx + 28, hy + 10 + q * 1.5, 1.6 + q * 2.4 ] ]), "#8c1c2c");
    ink8(c, R8([ [ hx + 15, hy + 10 + q * 3, 1.6 + q ], [ hx + 27, hy + 11 + q * 5, 1.4 + q ] ]), "#ff6d6d");
    if (q > .6) for (const x of [ 19, 26, 32 ]) {
      const p = turn([ hx + x, hy + 7 - q * 4, 0 ]);
      rect(c, p[0], p[1], 2.8, 5, "#ffffff");
    }
  }
  const n = turn([ hx + 39, hy + 3 - q * 8, 0 ]), y = turn([ hx + 9, hy - 5 - q, 0 ]);
  dot(c, n[0], n[1], 4.6, O);
  dot(c, y[0], y[1], 3.8, O);
  rect(c, y[0] - 1, y[1] - 2, 3, 3, "#ffdb49");
  const a = turn([ 39, -122, 0 ]), m = turn([ 54, -106, 0 ]), z = turn([ 69, -103, 0 ]);
  mark(c, O, 10, a[0], a[1], m[0], m[1], z[0], z[1]);
  mark(c, "#db2424", 5.6, a[0], a[1], m[0], m[1], z[0], z[1]);
  dot(c, m[0] + 7, m[1] + 9, 5.4, O);
  dot(c, m[0] + 7, m[1] + 9, 3.2, "#ffdb49");
}

const gallop = n => {
  const a = n / 8 * TAU, one = p => [ Math.cos(p) * 34, Math.max(0, -Math.sin(p)) * 24 ], g = [ one(a), one(a - .55), one(a + 2.5), one(a + 1.95) ];
  return {
    legs: g.map(p => p[0]),
    up: g.map(p => p[1]),
    pitch: Math.sin(a + .6) * .1,
    rise: Math.sin(a * 2) * 3 - 3,
    wag: 1.1 + Math.sin(a) * .4,
    ears: 0,
    bark: 1
  };
};

function goose8(c, n = 0, flap = 0) {
  const O = "#0a0c22", a = n / 8 * TAU, W1 = "#6d5a49", W2 = "#8c745c", TIP = "#3a3040";
  const foot = (x, p, far) => {
    const d = n || flap ? Math.cos(p) * (flap ? 13 : 7) : 0, u = n || flap ? Math.max(0, -Math.sin(p)) * 7 : 0, k = far ? "#b65c14" : "#ff9224", fx = x + d, fy = -u;
    mark(c, O, 8.4, x, -28, fx - 1, fy - 5);
    poly(c, O, fx - 7, fy + 3, fx - 1, fy - 9, fx + 17, fy + 3);
    mark(c, k, 4.4, x, -28, fx - 1, fy - 5);
    poly(c, k, fx - 3, fy, fx, fy - 5, fx + 11, fy);
  };
  const wing = far => {
    const t = -1.95 - .62 * (1 - Math.cos(a * 2)), rx = far ? 16 : 8, ry = -52, tip = i => {
      const v = t - i * .17, l = 74 - i * 7;
      return [ rx - 2 + Math.cos(v) * l, ry + Math.sin(v) * l ];
    }, fan = g => {
      const p = [];
      for (let i = 0; i < 5; i++) p.push(run8([ [ rx - i * 5, ry + 2, 7 - i * .4 ], [ (rx + tip(i)[0]) / 2, (ry + tip(i)[1]) / 2, 7.4 ], [ ...tip(i), 3.6 ] ]));
      return p.flat();
    }, f = fan();
    ink8(c, f, O, 3);
    ink8(c, f, far ? "#4c4038" : W1);
    if (!far) {
      for (let i = 0; i < 5; i++) {
        const q = tip(i), m = [ (rx + q[0] * 2) / 3, (ry + q[1] * 2) / 3 ];
        mark(c, TIP, 5, ...m, ...q);
      }
      ink8(c, run8([ [ rx, ry, 8 ], [ (rx * 2 + tip(0)[0]) / 3, (ry * 2 + tip(0)[1]) / 3, 6 ] ]), W2);
    }
  };
  if (flap) wing(1);
  foot(12, a + Math.PI, 1);
  foot(-4, a);
  const by = n || flap ? Math.sin(a * 2) * 1.5 : 0, H = flap ? [ 62, -54 + by ] : [ 38, -98 + by ], body = run8([ [ -54, -48 + by, 3 ], [ -38, -44 + by, 11 ], [ -10, -42 + by, 18.5 ], [ 16, -44 + by, 17.5 ], [ 28, -52 + by, 12 ] ]), neck = run8(flap ? [ [ 22, -52 + by, 12 ], [ 38, -58 + by, 7.8 ], [ 52, -57 + by, 6.6 ], [ ...H, 8 ] ] : [ [ 24, -54 + by, 12 ], [ 33, -70 + by, 7.6 ], [ 31, -86 + by, 6.4 ], [ ...H, 8 ] ]), beak = run8([ [ H[0] + 5, H[1] + 1, 5.4 ], [ H[0] + 14, H[1] + 4, 3.6 ], [ H[0] + 20, H[1] + 5, 2 ] ]), all = [ ...body, ...neck, ...beak ];
  ink8(c, all, O, 3.2);
  ink8(c, body, W2);
  c.save();
  c.clip(path8(body));
  ink8(c, run8([ [ -50, -30 + by, 11 ], [ -12, -20 + by, 11 ], [ 26, -28 + by, 11 ] ]), "#f0e4cc");
  ink8(c, run8([ [ 28, -40 + by, 9 ], [ 40, -52 + by, 9 ] ]), "#d8c0a0");
  c.restore();
  ink8(c, beak, "#3a3040");
  ink8(c, neck, "#24243f");
  ink8(c, run8([ [ H[0] - 2, H[1] + 5, 3.4 ], [ H[0] - 5, H[1] - 2, 2.6 ] ]), "#ffffff");
  rect(c, H[0] + 1, H[1] - 4, 3, 3, "#ffffff");
  if (flap) mark(c, "#ff6d6d", 2.6, H[0] + 14, H[1] + 6, H[0] + 24, H[1] + 9);
  if (flap) return wing(0);
  const f = run8([ [ 14, -50 + by, 9 ], [ -10, -48 + by, 12.5 ], [ -34, -48 + by, 8 ], [ -56, -53 + by, 2.4 ] ]);
  ink8(c, f, O, 1.6);
  ink8(c, f, W1);
  c.save();
  c.clip(path8(f));
  ink8(c, run8([ [ -34, -44 + by, 6 ], [ -58, -52 + by, 5 ] ]), TIP);
  for (const [x, y] of [ [ 8, -58 ], [ -6, -60 ], [ -20, -59 ] ]) mark(c, "#b69a78", 2.4, x, y + by, x - 5, y + 10 + by, x - 14, y + 16 + by);
  c.restore();
}

Object.assign(SHRED, {
  washer: [ "#ffffff", "#b6b6db", "#6ddbff", "#db2449" ],
  laundry: [ "#24b6b6", "#db2449", "#ffdb49", "#ffffff" ],
  mattress: [ "#ffb6b6", "#ffffff", "#b6b6db" ],
  fridge: [ "#dbffff", "#92b6db", "#ffb600" ],
  scoot: [ "#24b649", "#b6b6db", "#ffdb49" ],
  cprop: [ "#db9249", "#ffffff" ],
  pan: [ "#6d6d92", "#ffb600" ],
  hubcap: [ "#b6b6db", "#6d6d92" ],
  bauble: [ "#db2449", "#ffdb49", "#ffffff" ],
  gnome: [ "#db2424", "#2449db", "#ffffff" ],
  gnomes: [ "#db2424", "#2449db", "#ffffff", "#ffb692" ],
  tackle: [ "#49b649", "#ffdb49", "#92a4c8" ],
  bream: [ "#92a4c8", "#ffffff", "#6ddbff" ],
  boot8: [ "#6d4924", "#6ddbff" ],
  maggots: [ "#ffdbdb", "#ffdb49", "#ffffff" ],
  rod: [ "#24b6b6" ],
  haddock: [ "#6d86b6" ]
});

const PASSERS = [ {
  skin: "#e0a880",
  hairCol: "#5a3020",
  hair: "crop",
  top: "#db6d24",
  trim: "#ffffff",
  legs: "#24243f",
  shoes: "#ffffff",
  track: 1
}, {
  skin: "#8a5640",
  hairCol: "#241a20",
  hair: "tail",
  top: "#49b6b6",
  trim: "#ffdb49",
  legs: "#34344e",
  shoes: "#db4992",
  track: 1
}, {
  skin: "#f0b890",
  hairCol: "#c0402c",
  hair: "crop",
  beard: "short",
  top: "#6d2449",
  trim: "#ffdb49",
  legs: "#49496d",
  shoes: "#ffffff",
  hood: "up",
  track: 1
} ].map((look, i) => ({
  id: "pass8" + i,
  name: "",
  hp: 1,
  size: .95,
  build: 1,
  look: look
}));

const LEG8 = {
  pump: a => [ 6 + Math.cos(a + Math.PI) * 26, 30 - Math.max(0, Math.cos(a + Math.PI)) * 22, 6 + Math.cos(a) * 26, 30 - Math.max(0, Math.cos(a)) * 22 ],
  lift: () => [ -12, -64, 26, -64 ],
  push: () => [ 46, 50, 50, 46 ],
  ride: a => [ 34, -62 + Math.sin(a) * 6, -30, -62 - Math.sin(a) * 6 ]
};

function legIt(who, n, arms, dir) {
  const d = PASSERS[who], set = SETS[d.id] ||= {
    pal: null,
    art: {}
  };
  if (!set.pal) frameArt(newWalker(d, 0, 0, 1, 0), 0);
  return set.art["run" + arms + n + dir] ||= (() => {
    const a = n / 8 * TAU, still = arms === "ride", foot = p => still ? [ 0, 0 ] : [ 2 + Math.cos(p) * 40, -Math.max(0, -Math.sin(p)) * 34 - (Math.cos(p) < -.6 ? 6 : 0) ], g = foot(a), h = foot(a + Math.PI), lean = arms === "push" ? .3 : arms === "lift" ? .1 : still ? 0 : .2, [ax, ay, bx, by] = LEG8[arms](a), pose = [ 0, -94 - Math.abs(Math.sin(a)) * 4, lean, still ? 14 : g[0], g[1], still ? -12 : h[0], h[1], ax, ay, bx, by, 0, 0 ];
    return stamp(460, 340, 230, 305, c => {
      c.translate(0, -FLOOR);
      drawFighter(c, {
        def: d,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        walk: 0,
        face: dir,
        st: "free",
        mv: null,
        mt: 0,
        t: 1,
        pose: pose
      }, 1);
    }, set.pal);
  })();
}

function riotBack(px, b, X, Y, G0, t, stuff) {
  const near = (x, m = 160) => Math.abs(x - b.cam) < b.viewW / 2 + m, put = (v, x, y, ax, ay) => px.drawImage(v, X(x) - Math.round(v.width * ax), Y(y) - Math.round(v.height * ay)), face = (k, w, h, f, d, oy = .8) => stuff(k + d, w, h, c => {
    c.scale(d, 1);
    f(c);
  }, w / 2, h * oy), hound = (k, o, d) => face("al" + k, 290, 220, c => alsatian(c, o), d, .85);
  WALK.dogs.forEach((x, i) => {
    if (!near(x)) return;
    const D = b.dogD ||= [];
    if (!D[i] || Math.abs(b.hero.x - x) > 70) D[i] = b.hero.x < x ? -1 : 1;
    const on = b.bark?.i === i && b.bark.t > 0, m = on ? [ 1, 2, 2, 1, 0 ][(34 - b.bark.t) / 3.4 % 5 | 0] || 0 : 0, n = (t * 5 + i * 3 | 0) % 8, w = Math.sin(n / 8 * TAU);
    const k8 = b.low8 ? .7 : 1, up = (k, o, d) => face("al" + k8 + k, 290, 220, c => {
      c.scale(k8, k8);
      alsatian(c, o);
    }, d, .85);
    put(up(on ? "b" + m : "i" + n, on ? {
      bark: m,
      wag: 1,
      nod: -m,
      breath: m,
      legs: [ -4, -2, 5, 3 ],
      pitch: m * .015
    } : {
      wag: .3 + w * .55,
      breath: (n >> 1) % 4 < 2 ? 0 : 2.5,
      nod: n > 3 ? 2.5 : 0
    }, D[i]), x, DOGS[i][1], .5, .85);
  });
  {
    const x = 11900 + 840, y = Y(82), a0 = t * 3.1;
    if (near(x)) {
      const u = X(x);
      for (let i = 0; i < 10; i++) {
        const a = a0 + i / 10 * TAU;
        for (let r = 3; r < 13; r++) {
          px.fillStyle = r < 5 ? "#000024" : i % 2 ? "#dbdbff" : "#8a8aa4";
          px.fillRect(Math.round(u + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), r > 7 ? 2 : 1, r > 7 ? 2 : 1);
        }
      }
      px.fillStyle = "#000024";
      px.fillRect(u - 1, y - 1, 3, 3);
      px.fillStyle = "#b6b6db";
      px.fillRect(u - 24, y, 12, 1);
      px.fillRect(u - 27, y - 3, 6, 6);
    }
  }
  for (const [x, y, d, s] of [ [ 13170, 396, 1, 0 ], [ 13260, 412, -1, 2 ], [ 13950, 440, -1, 1 ], [ 14090, 446, 1, 3 ] ]) if (near(x)) {
    const sw = y < 420, bob = Math.sin(t * 1.6 + s) * 3;
    if (sw) {
      const v = face("gsw", 140, 140, c => {
        c.save();
        c.beginPath();
        c.rect(-99, -130, 198, 104);
        c.clip();
        c.scale(.8, .8);
        goose8(c);
        c.restore();
      }, d);
      put(v, x + Math.sin(t * .2 + s) * 40, y + 18 + bob, .5, .8);
    } else put(face("gst", 140, 140, c => goose8(c), d), x, y, .5, .8);
  }
  for (const p of b.pass || []) {
    const y = 462, n = (p.walk / 190 * 8 | 0) % 8, m = (n + 3) % 8, up = Math.abs(Math.sin(n / 8 * TAU)) * 5, d = p.dir, man = (x, w, arms, k = n) => px.drawImage(legIt(w, k, arms, d), X(x) - 92, Y(y) - 122), thing = (k, x, h, w = 170, H = 190) => put(face("lt" + k, w, H, {
      sofa: sofa8,
      cart: cart8
    }[k] || STUFF[k], d, .8), x, y - h, .5, .8), w2 = (p.who + 1) % 3;
    if (p.kind === "sofa") {
      man(p.x - d * 62, p.who, "lift", m);
      man(p.x + d * 66, w2, "lift");
      thing("sofa", p.x + d * 8, 224 + up, 250);
    } else if (p.kind === "trolley8") {
      man(p.x - d * 134, p.who, "push");
      const v = legIt(w2, n, "ride", d);
      px.drawImage(v, 0, 0, v.width, 106, X(p.x - d * 4) - 92, Y(y) - 122 - 10, v.width, 106);
      thing("cart", p.x, 0);
    } else if (p.kind === "dog") {
      man(p.x + d * 128, p.who, "pump");
      const q = (p.walk / 170 * 8 | 0) % 8;
      put(hound("r" + q, gallop(q), d), p.x - d * 70, y, .5, .85);
    } else if (p.kind === "cone8") {
      man(p.x, p.who, "pump");
      thing("cone8", p.x + d * 22, 206 + up);
    } else if (p.kind === "lampy") {
      man(p.x, p.who, "lift");
      put(face("ltlampy", 200, 130, c => {
        c.translate(-62, 4);
        c.rotate(Math.PI / 2);
        STUFF.lampy(c);
      }, d, .5), p.x + d * 14, y - 236 - up, .5, .5);
    } else if (p.threw) man(p.x, p.who, "pump"); else {
      man(p.x, p.who, "lift");
      thing(p.kind, p.x + d * 14, (p.kind === "telly8" ? 220 : 224) + up);
    }
  }
}

function looseDraw(px, b, X, Y, G0, t, stuff, w) {
  for (const o of b.free8 || []) if (o.wait > 0) {
    if ((o.wait >> 2) % 2) {
      const s = o.side, x = s > 0 ? w - 23 : 8, y = Y(FLOOR + o.z - 80);
      px.fillStyle = "#000024";
      px.fillRect(x - 1, y - 1, 17, 21);
      px.fillStyle = "#ffdb49";
      px.fillRect(x, y, 15, 19);
      px.fillStyle = "#db0000";
      px.fillRect(x + 1, y + 1, 13, 17);
      px.fillStyle = "#ffffff";
      px.fillRect(x + 6, y + 4, 3, 7);
      px.fillRect(x + 6, y + 13, 3, 3);
      px.fillStyle = "#ffdb49";
      for (let k = 0; k < 6; k++) px.fillRect(s > 0 ? x + 16 + k : x - 2 - k, y + 4 + k, 1, 11 - k * 2);
    }
  }
}

const looseArt = (o, t, stuff) => {
  const d = -o.side;
  if (o.kind === "goose") {
    const n = (o.walk / 3 | 0) % 8;
    return [ stuff("gsr" + n + d, 220, 180, c => {
      c.scale(d, 1);
      goose8(c, n, 1);
    }, 110, 144), 0 ];
  }
  const n = (o.walk / 5 | 0) % 4;
  return [ stuff("bin8" + o.col + n + d, 170, 200, c => {
    c.scale(d, 1);
    c.rotate([ .16, .22, .16, .1 ][n]);
    STUFF[o.col](c);
  }, 85, 150), [ 0, 5, 0, 2 ][n] ];
};

function fishing(px, b, X, Y, t) {
  const f = b.foes.find(f => f.def.fish);
  if (!f || lying(f)) return;
  const h = b.hero, d = f.face, out = f.st === "atk" && f.mv.kind === "cast", on = f.st === "hold";
  if (!on && !(out && f.hook)) return;
  const tx = X(f.x + d * (on ? 208 : 230)), ty = Y(FLOOR + f.z - (on ? 282 : 112)), ex = X(on ? h.x + d * -8 : f.x + d * f.hook), ey = Y(FLOOR + (on ? h.z + h.y - 150 : f.z - 118 + Math.sin(f.hook / 90) * 10)), n = Math.max(8, Math.abs(ex - tx)), sag = on ? (t * 20 | 0) % 2 : 6;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    px.fillStyle = i % 6 < 4 ? "#ffffff" : "#92dbff";
    px.fillRect(Math.round(tx + (ex - tx) * u), Math.round(ty + (ey - ty) * u + Math.sin(u * Math.PI) * sag), 1, 1);
  }
  if (!on) {
    px.fillStyle = "#000024";
    px.fillRect(ex - 3, ey - 3, 7, 9);
    px.fillStyle = "#db2424";
    px.fillRect(ex - 2, ey - 2, 5, 3);
    px.fillStyle = "#ffffff";
    px.fillRect(ex - 2, ey + 1, 5, 2);
    px.fillRect(ex, ey + 4, 1, 4);
    px.fillRect(ex - 2, ey + 7, 2, 1);
  }
}

let sheet8 = 0;

function sheetLight(px, b, w, y0) {
  if (b.zap > 0) {
    px.fillStyle = b.zap > 8 ? "#b6b6db" : "#6d6d92";
    px.fillRect(0, 0, w, y0 + 190);
    if (b.zap <= 8) {
      px.fillStyle = "#242449";
      for (let y = 0; y < y0 + 190; y++) for (let x = y & 1; x < w; x += 2) px.fillRect(x, y, 1, 1);
    }
  }
}

function fizzing(px, b, X, Y, time) {
  for (const o of b.bolts || []) if (o.t > 0) {
    const u = 1 - o.t / (o.T + 16), x = X(o.x), y = Y(FLOOR + o.z), rx = 29, ry = 11, hot = u > .6;
    for (let i = 0; i < 44; i++) {
      const a = i / 44 * TAU;
      if (!hot && (i + (time * 12 | 0)) % 4 > 1) continue;
      px.fillStyle = hot && (i + (time * 16 | 0)) % 3 ? "#ffffff" : "#6db6ff";
      px.fillRect(Math.round(x + Math.cos(a) * rx), Math.round(y + Math.sin(a) * ry), 2, hot ? 2 : 1);
    }
    for (let i = 0; i < 5 + u * 9; i++) {
      const k = (time * 2.3 + i * .37) % 1, a = i * 2.4;
      px.fillStyle = i % 2 ? "#ffffff" : "#ffdb49";
      px.fillRect(Math.round(x + Math.cos(a) * rx * .8), Math.round(y + Math.sin(a) * ry * .8 - k * 16 * (.4 + u)), 1, 2);
    }
  }
}

function boltDown(px, b, X, Y) {
  for (const o of b.bolts || []) if (o.t <= 0) {
    const x = X(o.x), y = Y(FLOOR + o.z), q = -o.t;
    let u = x + 26 + (o.z | 0) % 9;
    for (let v = -4, i = 0; v < y; i++) {
      const n = 7 + (i * 7 + (o.x | 0)) % 9, to = v + n >= y ? x : u + ((i * 13 + (o.x | 0)) % 17 - 9) + (x - u) * .22;
      for (let k = 0; k < n && v + k < y; k++) {
        const at = Math.round(u + (to - u) * k / n);
        px.fillStyle = "#6db6ff";
        px.fillRect(at - 3, v + k, 7, 1);
        px.fillStyle = q < 6 ? "#ffffff" : "#dbdbff";
        px.fillRect(at - (q < 6 ? 2 : 1), v + k, q < 6 ? 4 : 2, 1);
      }
      if (i % 4 === 2) for (let k = 0; k < 14; k++) {
        px.fillStyle = "#6db6ff";
        px.fillRect(Math.round(to + (i % 8 < 4 ? k : -k) * .9), v + n + k, 2, 1);
      }
      u = to;
      v += n;
    }
    px.fillStyle = "#ffffff";
    for (let i = 0; i < 5 - q / 2; i++) px.fillRect(x - 30 + i * 6, y - 3 + i, 60 - i * 12, 2);
  }
}

const FISHFALL = {
  warn: 235,
  drop: 262,
  hit: 322,
  told: 386,
  dark: 530,
  over: 620
};

function plaice(b, h, n) {
  const N = b.foes.find(f => f.def.fish), F = FISHFALL;
  if (!N || !N.sorry) return n;
  const k = b.pt - N.sorry;
  h.off = 1;
  b.fish8 = k;
  b.answer = null;
  if (k < F.hit) {
    h.inv = 9;
    const d = Math.sign(h.x - N.x) || 1;
    const e = h.x - b.cam, m = b.viewW / 2 - (b.viewW > 800 ? 330 : 225);
    if (k < F.drop && Math.abs(e) > m) n[e > 0 ? "l" : "r"] = 1; else if (Math.abs(h.x - N.x) < 170 && k < F.drop) {
      const room = d > 0 ? e < m - 12 : e > 12 - m;
      if (room) n[d > 0 ? "r" : "l"] = 1; else h.face = -d;
    } else {
      h.vx = h.vz = 0;
      h.face = -d;
    }
  }
  if (k === 118) quip(b, "sorry", 1, 1);
  if (k === F.warn) quip(b, "win", 1, 1);
  if (k === F.drop) b.ev.push({
    k: "whistle"
  });
  if (k === F.hit) {
    h.say = null;
    h.loud = 0;
    N.loud = 0;
    h.y = 0;
    h.vx = h.vz = 0;
    set(h, "down");
    b.ev.push({
      k: "splat8",
      x: h.x,
      y: h.z - 170
    });
  }
  if (k >= F.hit) {
    h.lie = -99;
    h.vx = h.vz = 0;
  }
  if (k === F.told) speakUp(b, N, "SEE? I TOLD you he was this big!", 90);
  if (k >= F.over && !b.fed) b.fed = b.pt - 150;
  return k < F.hit ? n : {
    ...NOIN
  };
}

function plaiceDraw(px, b, X, Y, t, stuff, w, H2, top) {
  const k = b.fish8, F = FISHFALL, h = b.hero;
  if (!k || k < F.drop - 10) return;
  const x = X(h.x), gy = Y(FLOOR + h.z), put = (v, y) => px.drawImage(v, x - (v.width >> 1), Math.round(y) - (v.height >> 1)), art = (n, a) => stuff("plaice" + n, 330, 330, c => {
    c.rotate(a);
    c.scale(2.5, 2.5);
    fish8(c, "#92a4c8", "#db6d49");
  }, 165, 165);
  if (k < F.hit) {
    const u = Math.max(0, (k - F.drop) / (F.hit - F.drop)), r = 8 + u * 34;
    px.fillStyle = "#000024";
    for (let j = -6; j <= 6; j++) {
      const n = Math.round(r * Math.sqrt(1 - (j / 6.5) ** 2));
      for (let i = -n; i <= n; i++) if (i + j & 1) px.fillRect(x + i, gy + j, 1, 1);
    }
    if (k >= F.drop) {
      const n = (k >> 2) % 2;
      put(art("d" + n, -Math.PI / 2 + (n ? .09 : -.09)), gy - 92 - 40 - (1 - u * u) * (gy + 90));
    }
  } else {
    const u = Math.min(1, (k - F.hit) / 42), up = Math.sin(Math.min(1, u * 1.25) * Math.PI) * 38 * (1 - u * .3), flap = k < F.hit + 190 && (k >> 3) % 5 === 0 ? 1 : 0;
    put(u < .35 ? art("d0", -Math.PI / 2 - .09) : u < .7 ? art("m", -.8) : art("f" + flap, flap ? .1 : 0), gy - 27 - (u < 1 ? Math.max(0, up) + (1 - u) * 34 : 0));
    if (k > F.hit + 20) for (let i = 0; i < 4; i++) {
      const a = t * 3.4 + i / 4 * TAU, sx = Math.round(x + h.face * -44 + Math.cos(a) * 20), sy = Math.round(gy - 44 + Math.sin(a) * 6);
      px.fillStyle = "#000024";
      px.fillRect(sx - 3, sy - 1, 7, 3);
      px.fillRect(sx - 1, sy - 3, 3, 7);
      px.fillStyle = i % 2 ? "#ffffff" : "#ffdb49";
      px.fillRect(sx - 2, sy, 5, 1);
      px.fillRect(sx, sy - 2, 1, 5);
    }
  }
}

function plaiceDark(px, b, X, Y, w, H2, top) {
  const k = b.fish8 || b.brick, F = b.brick ? BRICKED : FISHFALL, h = b.hero;
  if (k > F.dark) {
    const x = X(h.x), gy = Y(FLOOR + h.z), R = Math.max(0, 1 - (k - F.dark) / 70) ** 1.4 * w, cy = gy - 20;
    px.fillStyle = "#000024";
    for (let y = top; y < H2; y++) {
      const d = Math.abs(y - cy), n = d < R ? Math.sqrt(R * R - d * d) : 0;
      if (!n) px.fillRect(0, y, w, 1); else {
        px.fillRect(0, y, Math.max(0, Math.round(x - n)), 1);
        px.fillRect(Math.round(x + n), y, w, 1);
      }
    }
  }
}
