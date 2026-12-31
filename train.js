AIR.carriage = {
  ...AIR.dusk,
  id: "carriage",
  grade: null,
  dusk: 1,
  dry: 1,
  cols: "#000024 #242449 #49496d #6d6d92 #9292b6 #b6b6db #dbdbff #ffffff #ffff92 #ffdb00 #ffb600 #b69200 #ffffdb #dbdbb6 #b6b692 #92ffb6 #24db6d #246d49 #006d49 #b6db24 #6d9224 #db926d #924924 #492424 #db0000 #6d0024 #2449b6 #6db6ff #6d49b6 #ff9224".split(" ").map(h => rgbOf(h))
};

const INK7 = "#000024", YEL = "#ffdb00";

const outRows = Object.assign(c => {
  for (let i = 0; i < 9; i++) {
    const x = i * 156 - i % 3 * 10, h = 236 + i * 37 % 44, w = 132;
    if (i % 4 === 3) {
      for (let k = 0; k < 9; k++) dot(c, x + k * 17, 330 - speck(k, i + 3) * 70, 34, k % 3 ? "#000024" : "#242449");
      continue;
    }
    poly(c, "#242449", x, 460, x, h + 40, x + w / 2, h, x + w, h + 40, x + w, 460);
    mark(c, "#49496d", 4, x, h + 40, x + w / 2, h, x + w, h + 40);
    rect(c, x + 92, h - 6, 16, 34, "#242449");
    for (let k = 0; k < 4; k++) {
      const lit = (i * 7 + k * 5) % 6 < 3;
      rect(c, x + 18 + k % 2 * 60, h + 52 + (k >> 1) * 56, 30, 32, lit ? k % 2 ? "#ffdb6d" : "#ffff92" : "#000024");
      if (lit) rect(c, x + 32 + k % 2 * 60, h + 52 + (k >> 1) * 56, 3, 32, "#242449");
    }
  }
  for (let x = 70; x < 1400; x += 280) {
    rect(c, x, 214, 6, 250, "#49496d");
    rect(c, x - 26, 210, 34, 6, "#49496d");
    dot(c, x - 24, 218, 9, "#ff9224");
    for (let k = 0; k < 40; k++) {
      const a = speck(k, 3.1) * TAU, r = speck(k, 7.7) * 40;
      rect(c, x - 24 + Math.cos(a) * r, 222 + Math.sin(a) * r, 2.5, 2.5, "#ff9224");
    }
  }
  for (let i = 0; i < 40; i++) dot(c, i * 37 - 10, 440 + i * 29 % 16, 26, i % 3 ? "#000024" : "#242449");
}, {
  sky: Object.assign("#000024 #242449 #49496d #ffdb6d #ffff92 #ff9224".split(" ").map(h => rgbOf(h)), {
    id: "or"
  })
});

const outNear = Object.assign(c => {
  for (const [x, k] of [ [ 90, "#db0000" ], [ 1240, "#24db6d" ] ]) {
    rect(c, x, 190, 10, 270, "#000024");
    rect(c, x - 16, 176, 42, 74, "#000024");
    dot(c, x + 5, 198, 12, k);
    dot(c, x + 5, 228, 10, "#242449");
  }
  for (let i = 0; i < 12; i++) dot(c, 190 + i * 19, 392 - speck(i, 5.3) * 110, 34, "#000024");
  rect(c, 520, 190, 520, 12, "#000024");
  rect(c, 520, 202, 520, 8, "#ffff92");
  for (let x = 540; x < 1040; x += 160) rect(c, x, 200, 12, 260, "#000024");
  for (const x of [ 600, 860 ]) {
    rect(c, x, 240, 110, 34, "#ffffff");
    rect(c, x + 8, 250, 94, 14, "#2449b6");
  }
  rect(c, 520, 372, 520, 90, "#49496d");
  rect(c, 520, 372, 520, 8, "#ffdb00");
  for (const x of [ 580, 760, 940 ]) {
    dot(c, x, 306, 14, "#000024");
    rect(c, x - 16, 318, 32, 56, "#000024");
  }
  for (let x = 0; x < 500; x += 26) rect(c, x, 360, 5, 100, "#000024");
  rect(c, 0, 368, 500, 6, "#000024");
  for (let x = 1060; x < 1400; x += 26) rect(c, x, 360, 5, 100, "#000024");
  rect(c, 1060, 368, 340, 6, "#000024");
}, {
  sky: Object.assign("#000024 #242449 #49496d #ffff92 #ffffff #2449b6 #ffdb00 #db0000 #24db6d".split(" ").map(h => rgbOf(h)), {
    id: "on"
  })
});

const ride = {
  d: 0,
  at: 0
};

function nightRide(px, G, b, t, w, y0) {
  const dt = Math.max(0, Math.min(.05, t - ride.at)), v = b.wreck > 1 ? 0 : b.jerk > 0 ? .35 : 1;
  ride.at = t;
  ride.d += dt * v;
  G.ow ||= scene(outRows);
  G.on ||= scene(outNear);
  const lay = (v, k, y = 0) => {
    const s = v.width, x = -Math.round(ride.d * k + b.cam * MD * .1) % s;
    for (let u = x; u < w; u += s) px.drawImage(v, u, y0 + y);
  };
  lay(G.roofs, 9, -14);
  lay(G.ow, 74);
  if (b.wreck > 1) return;
  lay(G.on, 330);
  if (v && dt) {
    px.fillStyle = "#b6b6db";
    for (let i = 0; i < 9; i++) {
      const n = 14 + i * 7 % 22, x = w - (ride.d * (620 + i * 40) + i * 211) % (w + 300);
      px.fillRect(Math.round(x), y0 + 82 + i * 37 % 60, n, 1);
    }
  }
}

const COACHES = [];

const DOORS7 = [ 430, 1180 ];

const BAYER7 = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ];

const dots7 = (c, x, y, w, h, col, k0, k1 = k0, side) => {
  x = Math.round(x / 2.5) * 2.5;
  y = Math.round(y / 2.5) * 2.5;
  const W = Math.round(w / 2.5), H = Math.round(h / 2.5);
  c.fillStyle = col;
  c.beginPath();
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) {
    const t = side ? u / Math.max(1, W - 1) : v / Math.max(1, H - 1), k = k0 + (k1 - k0) * t;
    if (BAYER7[(Math.round(y / 2.5) + v & 3) * 4 + (Math.round(x / 2.5) + u & 3)] < k * 16) c.rect(x + u * 2.5, y + v * 2.5, 2.5, 2.5);
  }
  c.fill();
};

const seat7 = (c, x, f, old) => {
  const X = u => x + u * f, box = (a, y, w, h, k) => rect(c, f > 0 ? X(a) : X(a) - w, y, w, h, k), form = (k, l, ...p) => shape(c, k, l, ...p.map((v, i) => i % 2 ? v : X(v)));
  dots7(c, Math.min(X(-10), X(78)), 438, 88, 14, INK7, .3, .9);
  box(16, 426, 30, 7, INK7);
  box(24, 430, 14, 22, INK7);
  box(27, 430, 4, 20, "#9292b6");
  box(31, 430, 4, 20, "#49496d");
  box(14, 447, 34, 5, INK7);
  const shell = old ? [ "#49496d", "#242449" ] : [ "#dbdbff", "#9292b6" ], back = old ? "#242449" : "#49496d";
  form(shell[0], INK7, -4, 428, -12, 366, -7, 308, -5, 290, 10, 290, 22, 292, 21, 312, 17, 360, 24, 398, 50, 399, 74, 401, 78, 414, 72, 428, 30, 432, -4, 428);
  form(shell[1], null, -1, 426, -8, 370, -3, 326, -1, 370, 6, 414, 36, 418, 72, 418, 70, 425, 30, 428, -1, 426);
  form(back, null, 7, 316, 16, 312, 19, 318, 14, 360, 20, 394, 12, 392, 8, 376, 4, 340, 7, 316);
  form(back, null, 16, 400, 40, 396, 70, 402, 74, 407, 70, 412, 40, 413, 14, 411, 10, 405, 16, 400);
  form(old ? "#6d49b6" : "#242449", INK7, 2, 294, 10, 288, 20, 293, 22, 304, 18, 314, 10, 318, 3, 312, 0, 303, 2, 294);
  box(6, 296, 9, 3, old ? "#b6b6db" : "#6d6d92");
  const K = old ? [ YEL, "#6d49b6", "#ffffff", "#db926d" ] : [ "#9292b6", YEL, "#6db6ff", "#6d6d92" ];
  for (let i = 0; i < 9; i++) {
    box(8 + (i & 1) * 4, 322 + i * 8, 4, 2.5, K[i % 4]);
  }
  for (let i = 0; i < 12; i++) box(18 + i * 4.4, 402 + (i & 1) * 5, 2.5, 2.5, K[i * 3 % 4]);
  if (old) {
    dot(c, X(4), 296, 14, INK7);
    dot(c, X(4), 296, 11, YEL);
    dot(c, X(2), 293, 5, "#ffff92");
    dot(c, X(4), 297, 4.5, INK7);
  } else {
    box(24, 372, 38, 9, INK7);
    box(26, 374, 34, 3, "#ffffff");
    box(26, 377, 34, 2.5, "#9292b6");
    box(30, 380, 6, 20, "#6d6d92");
  }
};

const window7 = (c, x, w, old) => {
  const y = 206, h = 128;
  rect(c, x - 10, y - 10, w + 20, h + 22, INK7);
  rect(c, x - 7.5, y - 7.5, w + 15, h + 15, old ? "#b6b6db" : "#49496d");
  rect(c, x - 7.5, y - 7.5, w + 15, 2.5, old ? "#ffffff" : "#9292b6");
  rect(c, x - 7.5, y - 7.5, 2.5, h + 15, old ? "#ffffff" : "#9292b6");
  rect(c, x - 2.5, y - 2.5, w + 5, h + 5, INK7);
  c.clearRect(x, y, w, h);
  rect(c, x - 12.5, y + h + 10, w + 25, 5, "#ffffff");
  rect(c, x - 12.5, y + h + 15, w + 25, 2.5, INK7);
  dots7(c, x - 10, y + h + 17.5, w + 20, 12.5, "#6d6d92", .8, .1);
  if (old) {
    rect(c, x, y + 32, w, 7.5, INK7);
    rect(c, x, y + 34, w, 2.5, "#dbdbff");
    for (const u of [ w * .3, w * .7 ]) {
      rect(c, x + u - 10, y + 10, 20, 10, INK7);
      rect(c, x + u - 7.5, y + 12.5, 15, 5, "#b6b6db");
    }
  }
  for (const [u, k] of [ [ 30, .34 ], [ 62, .2 ] ]) for (let v = 0; v < h - (old ? 42 : 6); v += 2.5) {
    const z = x + u + v * .5;
    if (z < x + w - 22) dots7(c, z, y + h - 4 - v, 17.5, 2.5, "#6d6d92", k);
  }
  dots7(c, x, y + h - 12.5, w, 12.5, "#49496d", 0, .45);
  rect(c, x + w - 22, y + h - 22, 15, 15, INK7);
  rect(c, x + w - 19.5, y + h - 19.5, 10, 10, "#db0000");
  rect(c, x + w - 17, y + h - 15.5, 5, 2.5, "#ffffff");
};

const doors7 = (c, x, old) => {
  dots7(c, x - 62, 190, 36, 250, "#24db6d", 0, .001);
  rect(c, x - 26, 184, 262, 268, INK7);
  for (const s of [ 0, 1 ]) {
    const u = s ? x + 236 : x - 56;
    dots7(c, u, 194, 30, 246, old ? "#24db6d" : "#92ffb6", s ? .5 : 0, s ? 0 : .5, 1);
  }
  for (const s of [ x - 20, x + 218 ]) {
    rect(c, s, 190, 12, 260, "#006d49");
    rect(c, s + 2.5, 192.5, 7.5, 255, "#24db6d");
    rect(c, s + 5, 195, 2.5, 250, old ? "#92ffb6" : "#ffffff");
    for (let y = 214; y < 440; y += 26) rect(c, s + 1, y, 10, 2.5, "#006d49");
  }
  for (const s of [ 0, 1 ]) {
    const u = x + 2.5 + s * 105, w = 100;
    rect(c, u, 192.5, w, 260, YEL);
    rect(c, u, 192.5, w, 5, "#ffff92");
    rect(c, u, 192.5, 5, 260, "#ffff92");
    dots7(c, u + 5, 197.5, 15, 250, "#ffff92", .5, 0, 1);
    rect(c, u + w - 7.5, 192.5, 7.5, 260, "#b69200");
    dots7(c, u + w - 30, 197.5, 22.5, 252, "#ffb600", 0, 1, 1);
    dots7(c, u + 5, 410, w - 12, 40, "#ffb600", .1, 1);
    rect(c, u, 440, w, 12.5, "#b69200");
    for (let k = 0; k < 9; k++) rect(c, u + 5 + k * 11, 444, 5, 2.5, "#492424");
    rect(c, u + 12.5, 210, 75, 145, "#b69200");
    shape(c, INK7, null, u + 15, 220, u + 15, 210, u + 25, 210, u + 50, 209, u + 75, 210, u + 85, 210, u + 85, 220, u + 86, 280, u + 85, 342, u + 85, 352, u + 75, 352, u + 50, 353, u + 25, 352, u + 15, 352, u + 15, 342, u + 14, 280, u + 15, 220);
    c.clearRect(u + 22.5, 217.5, 55, 127.5);
    rect(c, u + 20, 215, 2.5, 132, "#49496d");
    rect(c, u + 20, 215, 60, 2.5, "#49496d");
    rect(c, u + 15, 355, 70, 2.5, "#ffff92");
    for (let v = 0; v < 110; v += 2.5) {
      const z = u + 24 + v * .32;
      if (z < u + 60) dots7(c, z, 338 - v, 15, 2.5, "#6d6d92", .3);
    }
    const g = u + (s ? 10 : 78);
    rect(c, g, 366, 12.5, 48, "#b69200");
    rect(c, g + 2.5, 368.5, 7.5, 43, INK7);
    rect(c, g + 2.5, 368.5, 2.5, 43, "#6d6d92");
    const k = u + (s ? 58 : 20);
    poly(c, INK7, k, 398, k + 11, 377, k + 23, 398);
    poly(c, "#ffffff", k + 5, 395, k + 11, 384, k + 18, 395);
    rect(c, k + 10, 387, 2.5, 5, "#db0000");
  }
  rect(c, x + 102.5, 192.5, 5, 260, INK7);
  rect(c, x - 26, 184, 262, 2.5, "#6d6d92");
  dot(c, x + 224, 330, 16, INK7);
  dot(c, x + 224, 330, 12, "#006d49");
  dot(c, x + 224, 330, 9, "#24db6d");
  dot(c, x + 221, 326, 4, "#ffffff");
  if (old) {
    for (const s of [ x - 62, x + 240 ]) {
      rect(c, s, 226, 34, 226, INK7);
      rect(c, s + 2.5, 228.5, 29, 221, "#b6db24");
      rect(c, s + 2.5, 228.5, 5, 221, "#ffff92");
      rect(c, s + 2.5, 228.5, 29, 5, "#ffff92");
      dots7(c, s + 15, 234, 16, 216, "#6d9224", 0, .8, 1);
      dots7(c, s + 7.5, 380, 24, 70, "#6d9224", 0, .9);
      for (const y of [ 244, 338, 432 ]) {
        dot(c, s + 17, y, 4, "#6d9224");
        rect(c, s + 15, y - 2.5, 2.5, 2.5, "#ffffff");
      }
    }
  } else for (const s of [ x - 76, x + 238 ]) {
    dots7(c, s + 4, 214, 42, 176, "#b6b6db", .5, .25);
    for (let y = 226; y < 388; y += 17.5) {
      mark(c, "#ffffff", 3.4, s + 7, y + 10, s + 25, y, s + 43, y + 10);
    }
    for (const u of [ 0, 44 ]) {
      rect(c, s + u, 206, 7.5, 246, INK7);
      rect(c, s + u + 2.5, 206, 2.5, 244, "#ffffff");
    }
    rect(c, s, 206, 52, 7.5, INK7);
    rect(c, s + 2.5, 208.5, 47, 2.5, "#ffffff");
    rect(c, s + 5, 390, 40, 62, INK7);
    rect(c, s + 7.5, 392.5, 35, 57, "#924924");
    rect(c, s + 7.5, 392.5, 35, 5, "#db926d");
    for (const y of [ 408, 421, 434 ]) {
      mark(c, "#492424", 2.5, s + 9, y, s + 25, y + 4, s + 41, y);
    }
  }
};

const PXL = "px", screen7 = (c, x, a, z, k = "#ffb600") => {
  rect(c, x - 107, 116, 6, 12, INK7);
  for (const u of [ -80, 74 ]) rect(c, x + u, 112, 7.5, 16, "#6d6d92");
  rect(c, x - 112, 122, 224, 60, INK7);
  rect(c, x - 109.5, 124.5, 219, 2.5, "#9292b6");
  rect(c, x - 105, 130, 210, 45, "#242449");
  lettering(c, a, x, 143, 20, "#ffffff", PXL);
  lettering(c, z, x, 166, 20, k, PXL);
};

const advert = (c, x, w, bg, ink, a) => {
  rect(c, x - 5, 178, w + 10, 30, INK7);
  rect(c, x - 2.5, 180.5, w + 5, 25, "#ffffff");
  rect(c, x, 183, w, 20, bg);
  rect(c, x, 183, w, 2.5, "#ffffff");
  lettering(c, a, x + w / 2, 194, 20, ink, PXL);
};

const pole7 = (c, x, old) => {
  rect(c, x - 5, 122, 10, 330, INK7);
  rect(c, x - 2.5, 122, 2.5, 328, old ? "#ffff92" : "#ffffff");
  rect(c, x, 122, 2.5, 328, old ? "#ffb600" : "#9292b6");
  for (const y of [ 122, 444 ]) {
    rect(c, x - 10, y, 20, 7.5, INK7);
    rect(c, x - 7.5, y + 2.5, 15, 2.5, "#9292b6");
  }
  if (!old) for (const y of [ 246, 330 ]) {
    rect(c, x - 5, y, 10, 30, INK7);
    rect(c, x - 2.5, y + 2.5, 5, 25, YEL);
    rect(c, x - 2.5, y + 2.5, 2.5, 25, "#ffff92");
  }
};

const strap = (c, x) => {
  rect(c, x - 1.5, 186, 4, 20, INK7);
  mark(c, INK7, 7, x, 204, x - 9, 222, x + 9, 222, x, 204);
  mark(c, YEL, 2.6, x, 206, x - 8, 221, x + 8, 221, x, 206);
};

const sitter = (c, x, f, top, hair, skin, k) => {
  const s = .97, nod = k === "asleep" ? .3 : .06;
  c.save();
  c.translate(x + 10 * f, 468);
  c.scale(s, s);
  c.translate(0, -FLOOR);
  c.lineCap = "round";
  drawFighter(c, {
    def: {
      id: "sat",
      size: .95,
      build: 1,
      look: {
        neat: 1,
        skin: skin,
        top: top,
        hairCol: hair,
        trim: "#ffffff",
        shoes: "#24243f",
        legs: "#34344e",
        ...{
          asleep: {
            hair: "crop",
            knit: 1,
            asleep: 1
          },
          paper: {
            hair: "thin",
            old: 1,
            glasses: 1,
            beard: "short"
          },
          phone: {
            hair: "tail",
            hood: "down"
          }
        }[k]
      }
    },
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    walk: 0,
    face: f,
    st: "free",
    mv: null,
    mt: 0,
    t: 1,
    pose: [ 0, -74, -.04, 48, 0, 40, 0, ...k === "asleep" ? [ 30, 46, 26, 48 ] : [ 40, 20, 38, 24 ], nod, 0 ]
  }, 1);
  c.restore();
  const X = u => x + u * f, O = INK7;
  if (k === "asleep") {
    lettering(c, "z", X(44), 262, 26, "#ffffff");
    lettering(c, "Z", X(60), 242, 34, "#ffffff");
  }
  if (k === "paper") {
    poly(c, O, X(48), 312, X(88), 306, X(90), 366, X(50), 372);
    poly(c, "#dbdbb6", X(51), 316, X(85), 310, X(87), 362, X(53), 368);
    rect(c, Math.min(X(56), X(82)), 319, 26, 6, "#49496d");
    for (let i = 0; i < 4; i++) rect(c, Math.min(X(56), X(82)), 331 + i * 9, 26, 3, "#6d6d92");
  }
  if (k === "phone") {
    rect(c, X(62) - 6, 336, 12, 22, O);
    rect(c, X(62) - 3.5, 339, 7, 15, "#6db6ff");
  }
};

const coach = o => (c, W) => {
  const old = o.old, wall = o.green ? "#246d49" : old ? "#ffffdb" : "#dbdbff", low = o.green ? "#006d49" : old ? "#dbdbb6" : "#b6b6db", seam = o.green ? "#006d49" : old ? "#b6b692" : "#9292b6", deep = o.green ? INK7 : old ? "#b6b692" : "#6d6d92", pale = o.green ? "#24db6d" : "#ffffff";
  rect(c, 0, 82.5, W, 372, INK7);
  rect(c, 0, 87.5, W, 2.5, "#6d6d92");
  rect(c, 0, 92.5, W, 12.5, YEL);
  rect(c, 0, 92.5, W, 2.5, "#ffff92");
  dots7(c, 0, 97.5, W, 7.5, "#ffb600", .3, .9);
  rect(c, 0, 107.5, W, 7.5, "#242449");
  for (let x = 20; x < W; x += 60) rect(c, x, 110, 2.5, 2.5, "#9292b6");
  rect(c, 0, 116, W, 62, o.green ? "#006d49" : old ? "#dbdbb6" : "#dbdbff");
  dots7(c, 0, 116, W, 15, deep, .85, .05);
  dots7(c, 0, 165, W, 12.5, deep, 0, .6);
  if (old) {
    for (let x = 0; x < W; x += 112.5) {
      rect(c, x, 116, 2.5, 62, "#b6b692");
      rect(c, x + 2.5, 116, 2.5, 62, pale);
    }
    for (let x = 30; x < W; x += 112.5) for (const y of [ 125, 150 ]) {
      rect(c, x, y, 57.5, 17.5, "#b6b692");
      rect(c, x + 2.5, y + 2.5, 52.5, 12.5, o.green ? "#242449" : "#ffffff");
      if (!o.green) {
        rect(c, x + 7.5, y + 12.5, 42.5, 2.5, "#ffff92");
        dots7(c, x - 7.5, y - 2.5, 72.5, 2.5, "#ffffff", .5);
      }
    }
  } else for (let x = 10; x < W; x += 150) {
    rect(c, x, 125, 125, 17.5, seam);
    rect(c, x + 2.5, 127.5, 120, 12.5, o.green ? "#242449" : "#ffffff");
    if (!o.green) {
      rect(c, x + 7.5, 132.5, 110, 2.5, "#ffff92");
      dots7(c, x - 5, 142.5, 135, 17.5, "#ffffff", .8, 0);
    }
    for (let k = 0; k < 5; k++) rect(c, x + 129 + k * 4, 127.5, 2, 12.5, deep);
  }
  rect(c, 0, 176, W, 170, wall);
  rect(c, 0, 176, W, 2.5, deep);
  dots7(c, 0, 178.5, W, 12.5, seam, .7, 0);
  rect(c, 0, 346, W, 106, low);
  rect(c, 0, 344, W, 2.5, seam);
  rect(c, 0, 346.5, W, 2.5, pale);
  dots7(c, 0, 395, W, 45, deep, 0, .55);
  for (let x = 0; x < W; x += 75) {
    rect(c, x, 180, 2.5, 260, seam);
    rect(c, x + 2.5, 180, 2.5, 260, pale);
    for (const y of [ 355, 430 ]) rect(c, x + 10, y, 2.5, 2.5, deep);
  }
  for (let x = 20; x < W; x += 150) {
    rect(c, x, 415, 85, 17.5, deep);
    for (let k = 0; k < 10; k++) rect(c, x + 2.5 + k * 8.2, 417.5, 5, 12.5, INK7);
  }
  rect(c, 0, 440, W, 14, INK7);
  rect(c, 0, 442.5, W, 2.5, "#6d6d92");
  const D = o.front ? DOORS7.slice(0, 1) : DOORS7, bays = o.front ? [ [ 52, D[0] - 90 ], [ D[0] + 296, W - 40 ] ] : [ [ 52, D[0] - 90 ], [ D[0] + 296, D[1] - 90 ], [ D[1] + 296, W - 40 ] ];
  for (const [a, z] of bays) {
    const n = Math.max(1, Math.round((z - a) / 210)), w = (z - a) / n;
    for (let i = 0; i < n; i++) window7(c, Math.round((a + i * w + 14) / 2.5) * 2.5, Math.round((w - 28) / 2.5) * 2.5, old);
  }
  (o.ads || []).forEach(([x, w, ...r]) => advert(c, x, w, ...r));
  for (const [a, z] of bays) {
    let x = a;
    if (o.bikes && a > 1e3) break;
    for (;x + 190 <= z + 8; x += 196) {
      seat7(c, x + 14, 1, old);
      seat7(c, x + 176, -1, old);
    }
    if (z - x > 70) seat7(c, x + 14, 1, old);
  }
  for (const s of o.sit || []) sitter(c, ...s);
  for (const x of D) {
    doors7(c, x, old);
  }
  for (const d of D) for (const x of [ d - 98, d + 312 ]) pole7(c, x, old);
  if (!old) for (const [a, z] of bays) {
    rect(c, a - 20, 182.5, z - a + 30, 5, INK7);
    rect(c, a - 20, 182.5, z - a + 30, 2.5, "#ffffff");
  }
  (o.ads || []).forEach(([x, w, ...r]) => advert(c, x, w, ...r));
  if (!old) for (const [a, z] of bays) for (let x = a + 4; x < z; x += 64) if (!(o.ads || []).some(q => x > q[0] - 14 && x < q[0] + q[1] + 14)) strap(c, x);
  screen7(c, D[0] + 104, "HEADBOLT", "LANE");
  screen7(c, o.front ? 1020 : D[1] + 104, ...o.screen);
  {
    const x = D[0] + 330;
    rect(c, x, 258, 30, 48, INK7);
    rect(c, x + 2.5, 260.5, 25, 43, "#db0000");
    rect(c, x + 2.5, 260.5, 25, 2.5, "#ff9224");
    rect(c, x + 22.5, 263, 5, 40, "#6d0024");
    rect(c, x + 7.5, 270, 15, 5, "#ffffff");
    rect(c, x + 12.5, 265, 5, 15, "#ffffff");
    rect(c, x + 7.5, 287.5, 15, 7.5, INK7);
    rect(c, x + 7.5, 287.5, 15, 2.5, YEL);
  }
  o.extra?.(c, W);
  for (const x of [ 0, W - 25 ]) {
    rect(c, x, 86, 25, 366, INK7);
    rect(c, x + 5, 116, 15, 336, old ? "#b6db24" : YEL);
    rect(c, x + 5, 116, 2.5, 336, "#ffff92");
    dots7(c, x + 10, 116, 10, 336, old ? "#6d9224" : "#ffb600", .2, .9, 1);
  }
};

const bellows = (c, W) => {
  rect(c, 0, 82.5, W, 370, INK7);
  for (let x = 5; x < W; x += 20) {
    rect(c, x, 112.5, 12.5, 340, "#49496d");
    rect(c, x, 112.5, 2.5, 340, "#b6b6db");
    dots7(c, x + 5, 112.5, 7.5, 325, INK7, .1, .8, 1);
  }
  dots7(c, 0, 112.5, W, 60, INK7, .9, 0);
  dots7(c, 0, 370, W, 70, INK7, 0, .8);
  rect(c, 0, 97.5, W, 12.5, "#242449");
  rect(c, 14, 150, W - 28, 50, INK7);
  rect(c, 19, 155, W - 38, 40, YEL);
  rect(c, 19, 155, W - 38, 2.5, "#ffff92");
  for (let x = 22; x < W - 30; x += 15) {
    poly(c, INK7, x, 192, x + 7, 192, x + 11, 185, x + 4, 185);
  }
  lettering(c, "MIND YOUR", W / 2, 172, 20, INK7, "px");
  rect(c, 60, 206, W - 120, 32, INK7);
  rect(c, 62.5, 208.5, W - 125, 27, "#ffffff");
  lettering(c, "HEAD", W / 2, 223, 20, "#db0000", "px");
  rect(c, 0, 437.5, W, 15, "#ffb600");
  rect(c, 0, 437.5, W, 2.5, "#ffff92");
  for (let x = 0; x < W; x += 20) poly(c, INK7, x, 452, x + 9, 452, x + 16, 442, x + 7, 442);
};

function cab(c, W) {
  coachWall(c, W);
  rect(c, 0, 116, 36, 336, INK7);
  rect(c, 6, 122, 24, 330, YEL);
  rect(c, 6, 122, 2.5, 330, "#ffff92");
  dots7(c, 15, 122, 15, 330, "#ffb600", .1, 1, 1);
  rect(c, 47, 145, 150, 57, INK7);
  rect(c, 52, 150, 140, 47, "#db0000");
  rect(c, 52, 150, 140, 2.5, "#ff9224");
  dots7(c, 52, 185, 140, 12.5, "#6d0024", .1, .7);
  lettering(c, "DRIVER", 122, 163, 20, "#ffffff", "px");
  lettering(c, "ONLY", 122, 186, 20, "#ffffff", "px");
  rect(c, 57, 214, 134, 238, INK7);
  rect(c, 62.5, 219.5, 25, 232, "#6d6d92");
  rect(c, 62.5, 219.5, 2.5, 232, "#b6b6db");
  dots7(c, 72.5, 219.5, 15, 230, "#242449", 0, .9, 1);
  rect(c, 87.5, 219.5, 97.5, 232, "#242449");
  dots7(c, 87.5, 219.5, 97.5, 230, INK7, .1, .9);
  rect(c, 97.5, 235, 77.5, 60, "#000024");
  rect(c, 100, 237.5, 72.5, 55, "#ffff92");
  rect(c, 100, 237.5, 72.5, 2.5, "#ffffff");
  rect(c, 132, 232, 9, 9, "#db0000");
  lettering(c, "BACK", 137, 253, 15, INK7, "px");
  lettering(c, "IN 5", 137, 277, 15, INK7, "px");
  rect(c, 224, 204, 114, 122, INK7);
  rect(c, 226.5, 206.5, 109, 115, "#6d6d92");
  rect(c, 226.5, 206.5, 109, 2.5, "#dbdbff");
  rect(c, 230, 210, 102, 108, INK7);
  c.clearRect(232.5, 212.5, 97, 102.5);
  for (let v = 0; v < 95; v += 2.5) dots7(c, 246 + v * .5, 310 - v, 20, 2.5, "#6d6d92", .3);
  poly(c, INK7, 372, 190, 470, 190, 522, 346, 372, 346);
  poly(c, "#6d6d92", 375, 193, 468, 193, 517, 343, 375, 343);
  poly(c, INK7, 378, 198, 465, 198, 511, 339, 378, 339);
  c.save();
  c.beginPath();
  c.moveTo(382.5, 202.5);
  c.lineTo(462, 202.5);
  c.lineTo(504, 335);
  c.lineTo(382.5, 335);
  c.closePath();
  c.clip();
  c.clearRect(360, 190, 180, 160);
  for (let v = 0; v < 130; v += 2.5) dots7(c, 396 + v * .4, 333 - v, 25, 2.5, "#6d6d92", .28);
  c.restore();
  mark(c, INK7, 6, 482, 334, 420, 246);
  mark(c, "#9292b6", 2.5, 482, 334, 420, 246);
  poly(c, INK7, 328, 350, 528, 344, 528, 452, 370, 452, 370, 394, 328, 382);
  poly(c, "#6d6d92", 334, 356, 522, 350, 522, 448, 376, 448, 376, 389, 334, 377);
  poly(c, "#b6b6db", 334, 356, 522, 350, 522, 353, 334, 359);
  dots7(c, 378, 392, 142, 55, "#242449", .1, .95);
  rect(c, 392, 402, 60, 34, INK7);
  rect(c, 394.5, 404.5, 55, 28, "#49496d");
  rect(c, 394.5, 404.5, 55, 2.5, "#9292b6");
  rect(c, 444, 417, 5, 5, YEL);
  for (const [x, k] of [ [ 384, "#24db6d" ], [ 402, "#db0000" ], [ 420, YEL ], [ 438, "#24db6d" ], [ 456, "#6db6ff" ], [ 474, "#ff9224" ] ]) {
    rect(c, x - 1, 361, 14, 14, INK7);
    rect(c, x + 1.5, 363.5, 9, 9, k);
    rect(c, x + 1.5, 363.5, 4, 4, "#ffffff");
  }
  for (const x of [ 398, 432 ]) {
    dot(c, x, 330, 15, INK7);
    dot(c, x, 330, 11, "#ffffff");
    mark(c, "#db0000", 2.6, x, 331, x + 6, 324);
  }
  mark(c, INK7, 14, 356, 364, 344, 320);
  mark(c, "#9292b6", 7, 356, 364, 344, 320);
  mark(c, "#ffffff", 2.5, 354, 362, 342, 322);
  dot(c, 344, 316, 15, INK7);
  dot(c, 344, 316, 11, "#db0000");
  dot(c, 340, 312, 4, "#ffffff");
  rect(c, 264, 420, 14, 32, INK7);
  rect(c, 268, 424, 5, 28, "#9292b6");
  rect(c, 246, 446, 50, 7, INK7);
  shape(c, "#49496d", INK7, 218, 400, 216, 282, 240, 280, 256, 284, 252, 396, 300, 398, 312, 410, 306, 424, 262, 426, 222, 424, 218, 400);
  shape(c, "#242449", null, 226, 390, 224, 296, 240, 294, 248, 300, 245, 400, 296, 404, 303, 411, 296, 417, 250, 418, 228, 416, 226, 390);
  rect(c, 222, 266, 32, 24, INK7);
  rect(c, 225, 269, 26, 18, "#6d6d92");
  rect(c, 225, 269, 26, 2.5, "#b6b6db");
  poly(c, INK7, 210, 308, 226, 298, 252, 298, 268, 310, 274, 392, 204, 396);
  poly(c, "#b6db24", 215, 312, 228, 303, 250, 303, 263, 314, 268, 387, 209, 391);
  dots7(c, 242, 316, 20, 70, "#6d9224", .2, .8, 1);
  for (const y of [ 338, 362 ]) {
    rect(c, 212, y, 54, 10, "#ffffff");
    rect(c, 212, y + 7.5, 54, 2.5, "#b6b6db");
  }
  rect(c, 236, 303, 5, 86, INK7);
  rect(c, 484, 322, 26, 28, INK7);
  rect(c, 487, 325, 20, 22, "#ffffff");
  rect(c, 487, 333, 20, 5, "#2449b6");
  mark(c, INK7, 7, 510, 330, 518, 336, 510, 343);
  for (const x of [ 492, 502 ]) mark(c, "#dbdbff", 2.6, x, 316, x - 4, 308, x + 1, 300);
}

const coachWall = (c, W) => {
  poly(c, INK7, 0, 82.5, 454, 82.5, 542, 330, 542, 452, 0, 452);
  poly(c, YEL, 0, 92.5, 447, 92.5, 535, 332, 535, 448, 400, 448, 380, 105, 0, 105);
  rect(c, 0, 92.5, 447, 2.5, "#ffff92");
  mark(c, "#ffff92", 3, 452, 108, 532, 332);
  mark(c, "#b69200", 4, 436, 120, 524, 344);
  rect(c, 0, 107.5, 380, 7.5, "#242449");
  poly(c, "#b6b6db", 0, 116, 438, 116, 522, 344, 522, 440, 0, 440);
  dots7(c, 0, 116, 436, 20, "#6d6d92", .9, 0);
  dots7(c, 0, 370, 520, 70, "#6d6d92", 0, .8);
  rect(c, 210, 128, 180, 20, INK7);
  rect(c, 212.5, 130.5, 175, 15, "#ffffff");
  rect(c, 220, 135.5, 160, 5, "#ffff92");
  dots7(c, 205, 148, 190, 22, "#ffffff", .7, 0);
  for (let x = 40; x < 520; x += 75) {
    rect(c, x, 350, 2.5, 90, "#9292b6");
    rect(c, x + 2.5, 350, 2.5, 90, "#dbdbff");
  }
  rect(c, 0, 347.5, 520, 2.5, "#9292b6");
  rect(c, 0, 350, 520, 2.5, "#ffffff");
  rect(c, 0, 440, 526, 12, INK7);
  rect(c, 0, 442.5, 526, 2.5, "#6d6d92");
};

function endOfLine(c, W) {
  const F = "#49496d";
  rect(c, 0, 408, W, 44, "#242449");
  palisade(c, 420, W - 420, 330, "#6d6d92");
  for (let i = 0; i < 26; i++) dot(c, 440 + i * 40, 352 - speck(i, 9.1) * 60, 38, i % 3 ? "#006d49" : "#246d49");
  palisade(c, 420, W - 420, 342, "#9292b6");
  for (const [x, y, r] of [ [ 60, 436, 50 ], [ 130, 420, 64 ], [ 214, 436, 54 ], [ 286, 446, 34 ] ]) {
    dot(c, x, y, r + 4, INK7);
    dot(c, x, y, r, "#492424");
    dot(c, x - 6, y - 8, r * .74, "#924924");
    dots7(c, x - r * .7, y - r * .5, r * 1.4, r * 1.1, "#492424", .15, .9);
    for (let i = 0; i < 9; i++) rect(c, x - r * .6 + speck(i, r) * r * 1.2, y - r * .6 + speck(i, r + 3) * r, 5, 2.5, i % 3 ? "#db926d" : INK7);
  }
  c.save();
  c.translate(150, 372);
  c.rotate(-.34);
  rect(c, -106, -26, 212, 52, INK7);
  rect(c, -100, -20, 200, 40, "#db0000");
  rect(c, -100, -20, 200, 4, "#ff9224");
  rect(c, -100, 12, 200, 8, "#6d0024");
  for (const x of [ -100, -30, 40 ]) poly(c, "#ffffff", x + 14, -20, x + 40, -20, x + 26, 20, x, 20);
  for (const x of [ -66, 66 ]) {
    dot(c, x, 0, 24, INK7);
    dot(c, x, 0, 19, "#6d6d92");
    dot(c, x - 2, -2, 15, "#b6b6db");
    dot(c, x - 5, -6, 6, "#ffffff");
  }
  c.restore();
  for (const [x, y, k] of [ [ 34, 384, "#ff9224" ], [ 252, 396, YEL ], [ 300, 416, "#ffffff" ], [ 96, 402, "#ffffff" ], [ 204, 408, "#db0000" ] ]) {
    rect(c, x - 2, y, 5, 26, "#006d49");
    dot(c, x, y, 10, INK7);
    dot(c, x, y, 7, k);
  }
  rect(c, 360, 168, 26, 286, INK7);
  rect(c, 366, 168, 14, 284, "#9292b6");
  rect(c, 366, 168, 5, 284, "#ffffff");
  rect(c, 800, 168, 26, 286, INK7);
  rect(c, 806, 168, 14, 284, "#9292b6");
  rect(c, 806, 168, 5, 284, "#ffffff");
  rect(c, 338, 146, 520, 30, INK7);
  rect(c, 344, 151, 508, 14, YEL);
  rect(c, 344, 151, 508, 2.5, "#ffff92");
  dots7(c, 344, 160, 508, 7.5, "#ffb600", .3, 1);
  rect(c, 344, 167.5, 508, 5, "#b69200");
  rect(c, 400, 176, 400, 10, "#ffffff");
  dots7(c, 390, 186, 420, 70, "#ffff92", .45, 0);
  rect(c, 386, 390, 414, 0, INK7);
  placard(c, 430, 208, 330, 78, "#ffffff", INK7, [ [ "HEADBOLT LANE", INK7, 58 ] ], 0);
  rect(c, 430, 208, 330, 2.5, "#dbdbff");
  dots7(c, 430, 262, 330, 14, "#b6b6db", .1, .7);
  rect(c, 430, 276, 330, 10, YEL);
  placard(c, 470, 306, 250, 44, "#242424", YEL, [ [ "", YEL, 30 ] ], 0);
  lettering(c, "ALL CHANGE!", 595, 329, 20, "#ffb600", "px");
  rect(c, 480, 398, 230, 14, INK7);
  rect(c, 484, 400, 222, 8, "#924924");
  rect(c, 484, 400, 222, 2.5, "#db926d");
  for (const x of [ 500, 676 ]) rect(c, x, 408, 12, 44, INK7);
  for (const x of [ 980, 1330 ]) {
    rect(c, x - 5, 120, 10, 332, INK7);
    rect(c, x - 2, 120, 4, 330, "#9292b6");
    rect(c, x - 34, 112, 68, 14, INK7);
    rect(c, x - 28, 122, 56, 6, "#ffff92");
    halo(c, x, 160, 120, "#ffff92", .3);
  }
  placard(c, 1040, 214, 250, 106, "#2449b6", "#ffffff", [ [ "TOWER HILL", "#ffffff", 46 ], [ "Kirkby station", "#ffffff", 34 ], [ "On foot, sorry", YEL, 32 ] ]);
}

const AD = {
  a: [ "#2449b6", "#ffffff", "LOST?" ],
  b: [ "#db0000", "#ffffff", "NO FEET" ],
  c: [ YEL, INK7, "SOFA SALE" ],
  d: [ "#ffffff", "#db0000", "ITCHY?" ],
  e: [ "#006d49", "#ffffff", "BUY TUBA" ],
  f: [ "#6d49b6", "#ffffff", "NAN BINGO" ],
  g: [ "#ff9224", INK7, "HUNGRY?" ],
  h: [ "#6db6ff", INK7, "WET BEACH" ]
};

const ad = (x, k, w = 188) => [ x, w, ...AD[k] ], RUN = [ [ 1700, coach({
  ads: [ ad(80, "a"), ad(760, "c"), ad(960, "g"), ad(1488, "b", 160) ],
  screen: [ "NOT GOING", "YOUR WAY" ],
  sit: [ [ 82, 1, "#6d49b6", "#492424", "#f0b890", "asleep" ] ]
}), [], {
  place: [ "The night train", "Hang on. Which way is it going?" ],
  from: 40
} ], [ 220, bellows ], [ 1700, coach({
  ads: [ ad(80, "d"), ad(760, "e"), ad(960, "b"), ad(1488, "h", 160) ],
  screen: [ "QUIET", "SHHH" ],
  sit: [ [ 948, 1, "#246d49", "#dbdbdb", "#ffc8a8", "paper" ] ],
  extra: c => {
    for (const x of [ 830, 1590 ]) {
      rect(c, x - 50, 214, 100, 42, INK7);
      rect(c, x - 45, 219, 90, 32, "#2449b6");
      lettering(c, "QUIET", x, 236, 32, "#ffffff");
    }
  }
}), [], {
  place: [ "Quiet carriage", "It was" ],
  from: 40
} ], [ 220, bellows ], [ 1700, coach({
  old: 1,
  screen: [ "PARTY OF", "TOO MANY" ],
  ads: [ ad(80, "c"), ad(760, "f"), ad(960, "a"), ad(1488, "d", 160) ],
  extra: c => {
    for (let x = 0; x < 1700; x += 56) {
      const k = [ "#db0000", "#6db6ff", YEL, "#6d49b6" ][x / 56 % 4];
      poly(c, k, x + 8, 178, x + 48, 178, x + 28, 212);
    }
    for (const [x, k] of [ [ 330, "#6d49b6" ], [ 724, "#db0000" ], [ 1094, "#6db6ff" ], [ 1510, YEL ] ]) {
      mark(c, INK7, 2, x, 212, x + 6, 262, x - 4, 330);
      dot(c, x, 190, 26, INK7);
      dot(c, x, 190, 22, k);
      dot(c, x - 8, 182, 6, "#ffffff");
    }
  }
}), [], {
  place: [ "The party carriage", "You were not invited" ],
  from: 40
} ], [ 220, bellows ], [ 1700, coach({
  old: 1,
  bikes: 1,
  screen: [ "LATE?", "SO ARE WE" ],
  ads: [ ad(80, "g"), ad(760, "h"), ad(960, "e"), ad(1488, "c", 160) ],
  sit: [ [ 948, 1, "#db0000", "#242424", "#6d4924", "phone" ] ],
  extra: bikes7
}), [], {
  place: [ "Bikes and bags", "This one is older than you" ],
  from: 40
} ], [ 220, bellows ], [ 1700, coach({
  green: 1,
  screen: [ "LIGHTS", "SORRY" ],
  ads: [ ad(80, "b"), ad(760, "d"), ad(960, "f"), ad(1488, "g", 160) ]
}), [], {
  place: [ "The dark one", "Somebody forgot the meter" ],
  from: 40
} ], [ 220, bellows ], [ 1700, coach({
  ads: [ ad(80, "h"), ad(760, "b"), ad(960, "c"), ad(1488, "a", 160) ],
  screen: [ "TICKETS", "PLEASE!" ]
}), [], {
  place: [ "Front but one", "Look busy. Look asleep" ],
  from: 40
} ], [ 220, bellows ], [ 1380, coach({
  ads: [ ad(80, "e"), ad(760, "g"), ad(960, "d") ],
  screen: [ "ARRIVING", "TOO FAST" ],
  front: 1
}), [], {
  place: [ "The front carriage", "There is nowhere left to go" ],
  from: 40
} ], [ 540, cab ], [ 1460, endOfLine ] ];

function bikes7(c) {
  for (const [x, k] of [ [ 1540, "#db0000" ] ]) {
    for (const s of [ -46, 50 ]) {
      c.lineWidth = 9;
      c.strokeStyle = INK7;
      c.beginPath();
      c.arc(x + s, 404, 38, 0, TAU);
      c.stroke();
      c.lineWidth = 2;
      c.strokeStyle = "#6d6d92";
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 4;
        mark(c, "#6d6d92", 2, x + s - Math.cos(a) * 34, 404 - Math.sin(a) * 34, x + s + Math.cos(a) * 34, 404 + Math.sin(a) * 34);
      }
    }
    mark(c, INK7, 11, x - 46, 404, x - 18, 352, x + 34, 352, x + 2, 404, x - 46, 404);
    mark(c, k, 6, x - 46, 404, x - 18, 352, x + 34, 352, x + 2, 404, x - 46, 404);
    mark(c, INK7, 10, x + 50, 404, x + 30, 334, x + 48, 330);
    mark(c, k, 5, x + 50, 404, x + 30, 334);
    mark(c, INK7, 10, x + 2, 404, x - 24, 340);
    rect(c, x - 42, 332, 34, 9, INK7);
  }
  rect(c, 1482, 344, 150, 8, INK7);
  rect(c, 1482, 346, 150, 3, YEL);
}

{
  let x = 0;
  for (const [w, , , o] of RUN) {
    if (w === 1700 || w === 1380) COACHES.push([ x, w, w === 1380 ? DOORS7.slice(0, 1) : DOORS7 ]);
    x += w;
  }
}

const CAB_END = 13430;

function trainFloor(c, X0) {
  const end = CAB_END - X0;
  if (end > 0) {
    const w = Math.min(1400, end), sk = y => (y - 448) * .34;
    rect(c, 0, 440, w, 200, "#9292b6");
    dots7(c, 0, 452.5, w, 32.5, "#6d6d92", 1, 0);
    dots7(c, 0, 570, w, 32.5, "#6d6d92", 0, .8);
    rect(c, 0, 445, w, 7.5, INK7);
    for (let x = 60 - X0 % 300; x < w + 60; x += 300) for (let y = 490; y < 575; y += 2.5) {
      const n = 130 - Math.abs(y - 530) * 1.4, u = Math.max(0, x - sk(y)), e = Math.min(w, x - sk(y) + n);
      if (e > u) dots7(c, u, y, e - u, 2.5, "#b6b6db", .55 - Math.abs(y - 530) / 95);
    }
    for (let i = 0; i < 620; i++) {
      const x = speck(i, X0 * .013 + 3.7) * 1400, y = 460 + speck(i, X0 * .017 + 8.3) * 142;
      if (x < w - 4) rect(c, Math.round(x / 2.5) * 2.5, Math.round(y / 2.5) * 2.5, i % 7 ? 2.5 : 5, 2.5, [ "#6d6d92", "#b6b6db", "#6d6d92", "#49496d" ][i % 4]);
    }
    for (let i = 0; i < 9; i++) {
      const x = speck(i, X0 * .02 + 1.3) * 1300, y = 500 + speck(i, 6.1) * 80;
      if (x < w - 60) mark(c, "#6d6d92", 2.5, x, y, x + 20, y - 5, x + 46, y + 2);
    }
    for (let x = -60 - X0 % 280; x < w + 80; x += 280) {
      mark(c, "#49496d", 2.5, x - sk(454), 454, x - sk(602), 602);
      mark(c, "#dbdbff", 2.5, x + 3 - sk(454), 454, x + 3 - sk(602), 602);
    }
    for (const [cx, , ds] of COACHES) for (const d of ds) {
      const x = cx + d - X0;
      if (x > 1500 || x < -300) continue;
      poly(c, INK7, x - 11 - sk(454), 454, x + 221 - sk(454), 454, x + 221 - sk(482), 482, x - 11 - sk(482), 482);
      poly(c, YEL, x - 8 - sk(457), 457, x + 218 - sk(457), 457, x + 218 - sk(478), 478, x - 8 - sk(478), 478);
      for (let u = 0; u < 214; u += 12.5) for (const y of [ 462, 469 ]) {
        rect(c, x + u - 4, y, 5, 2.5, "#ffff92");
        rect(c, x + u - 4, y + 2.5, 5, 2.5, "#b69200");
      }
      for (let y = 487.5; y < 598; y += 10) {
        poly(c, "#6d6d92", x + 4 - sk(y), y, x + 206 - sk(y), y, x + 206 - sk(y + 3), y + 3, x + 4 - sk(y + 3), y + 3);
        poly(c, "#b6b6db", x + 4 - sk(y + 3), y + 3, x + 206 - sk(y + 3), y + 3, x + 206 - sk(y + 5), y + 5, x + 4 - sk(y + 5), y + 5);
      }
      for (const s of [ -6, 212 ]) {
        mark(c, "#b69200", 7, x + s - sk(486), 486, x + s - sk(600), 600);
        mark(c, YEL, 3.5, x + s - 1 - sk(486), 486, x + s - 1 - sk(600), 600);
      }
    }
    for (let k = 0; k < 7; k++) {
      const x = 1700 + k * 1920 - X0;
      if (k < 6 && x < 1400 && x + 220 > 0) {
        rect(c, x, 452, 220, 152, "#49496d");
        for (let u = 0; u < 220; u += 22) {
          mark(c, "#242449", 5, x + u - sk(454), 454, x + u - sk(602), 602);
          mark(c, "#9292b6", 2.5, x + u + 5 - sk(454), 454, x + u + 5 - sk(602), 602);
        }
        for (let u = 11; u < 220; u += 22) for (let y = 466; y < 600; y += 18) rect(c, x + u - sk(y), y, 5, 2.5, "#6d6d92");
        for (const u of [ 0, 214 ]) {
          mark(c, INK7, 11, x + u - sk(454), 454, x + u - sk(602), 602);
          mark(c, YEL, 6, x + u - sk(454), 454, x + u - sk(602), 602);
        }
      }
    }
    rect(c, 0, 600, w, 40, "#242449");
    rect(c, 0, 600, w, 5, INK7);
    rect(c, 0, 605, w, 10, YEL);
    rect(c, 0, 605, w, 2.5, "#ffff92");
    dots7(c, 0, 610, w, 5, "#b69200", .5, .8);
    rect(c, 0, 615, w, 2.5, INK7);
    dots7(c, 0, 627.5, w, 12.5, INK7, .2, 1);
    for (let x = 20; x < w; x += 70) {
      rect(c, x, 622.5, 5, 5, "#9292b6");
      rect(c, x, 625, 5, 2.5, INK7);
    }
  }
  if (end < 1400) {
    const x = Math.max(0, end);
    for (let u = x; u < 1400; u += 10) {
      rect(c, u, 604, 10, 12, "#6d6d92");
      rect(c, u, 604, 10, 3, "#ffffff");
      rect(c, u, 616, 10, 24, (u + X0) % 40 < 20 ? "#492424" : "#242424");
      rect(c, u, 592, 10, 6, YEL);
    }
    for (let i = 0; i < 26; i++) {
      const u = end + 20 + i * 53 % 330, y = 470 + i * 37 % 110;
      if (u > x) i % 3 ? rect(c, u, y, 12, 6, [ "#492424", "#6d4924" ][i % 2]) : poly(c, "#b6b6db", u, y, u + 14, y - 8, u + 18, y + 6);
    }
  }
}

const grabPole = c => {
  rect(c, -10, -486, 20, 492, INK7);
  rect(c, -7.5, -486, 15, 488, "#b6b6db");
  rect(c, -5, -486, 5, 488, "#ffffff");
  for (const y of [ -400, -280 ]) {
    rect(c, -10, y, 20, 45, INK7);
    rect(c, -7.5, y + 2.5, 15, 40, YEL);
    rect(c, -5, y + 2.5, 5, 40, "#ffff92");
  }
  rect(c, -20, -8, 40, 14, INK7);
  rect(c, -17.5, -5, 35, 7.5, "#b6b6db");
};

MAPS.push(lay(RUN, {
  noLamp: [ [ -500, 2e4 ] ],
  under: trainFloor
}));

for (const [x] of COACHES) MAPS[6].posts.push([ x + 380, "grab" ], [ x + 1130, "grab" ]);

const FIRST = [ "Do you know who I am? Neither do they.", "I have a railcard and a temper.", "That seat was reserved!", "I will be writing a stiff email.", "This is first class. In my head." ];

const HUSH = [ "Shhh!", "This is the QUIET carriage!", "Some of us are reading!", "I can hear you BREATHING.", "Crisps are a hate crime in here." ];

const HENS = [ "Last night of freedom!", "He is the stripper!", "Get him on the video!", "Drink! Drink! Drink!", "Where is the minibus?", "I love you. I hate you. I love you." ];

Object.assign(FOES, {
  nige: {
    id: "nige",
    name: "Nigel, first class",
    hp: 66,
    speed: 2.7,
    power: 1.1,
    size: 1.02,
    build: 1.08,
    brain: "cue",
    arm: "case",
    points: 360,
    lines: FIRST,
    look: {
      skin: "#f0b890",
      hairCol: "#8a7a78",
      hair: "thin",
      glasses: true,
      old: true,
      top: "#34406a",
      trim: "#ffffff",
      legs: "#34406a",
      shoes: "#24243a",
      coat: "blazer",
      tie: "#db2424"
    }
  },
  quent: {
    id: "quent",
    name: "Quiet Quentin",
    hp: 44,
    speed: 2.9,
    power: 1.05,
    size: 1,
    build: .92,
    brain: "thrower",
    throws: "daily",
    points: 340,
    lines: HUSH,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "crop",
      beard: "full",
      glasses: true,
      top: "#2f8a6d",
      trim: "#ffdb92",
      legs: "#6d4949",
      shoes: "#924924"
    }
  },
  chant: {
    id: "chant",
    name: "Chantelle",
    hp: 42,
    speed: 4,
    power: 1.05,
    size: .98,
    build: .92,
    brain: "fast",
    slides: .45,
    points: 320,
    lines: HENS,
    look: {
      skin: "#e0a880",
      hairCol: "#e8c04a",
      hair: "tail",
      top: "#ff4992",
      trim: "#ffffff",
      legs: "#24243f",
      shoes: "#ff4992",
      sash: "#ffffff"
    }
  },
  bexx: {
    id: "bexx",
    name: "Bex, the bride",
    hp: 78,
    speed: 3,
    power: 1.1,
    size: 1,
    build: 1.05,
    brain: "cue",
    arm: "nana",
    points: 440,
    lines: [ "It is MY night!", "Hold my bag. Hold my shoes.", "I am not crying. YOU are crying.", "You are not on the list, love.", "Everyone is ruining it!" ],
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "puff",
      top: "#ffffff",
      trim: "#ff4992",
      legs: "#ffffff",
      shoes: "#ffffff",
      sash: "#ff4992"
    }
  },
  bruno: {
    id: "bruno",
    name: "Backpack Bruno",
    hp: 112,
    speed: 2.2,
    power: 1.3,
    size: 1.13,
    build: 1.5,
    brain: "heavy",
    points: 500,
    lines: [ "Sorry. Sorry. Coming through. Sorry.", "I have been to forty countries.", "It does not come off. It is stuck.", "Is this Barcelona?", "I can not turn round in here." ],
    look: {
      skin: "#f0a890",
      hairCol: "#e8c04a",
      hair: "crop",
      beard: "full",
      jaw: 1,
      top: "#db6d24",
      trim: "#ffffff",
      legs: "#8a7a4a",
      shoes: "#924924",
      pack: "#2449b6"
    }
  },
  luke: {
    id: "luke",
    name: "Lycra Luke",
    hp: 46,
    speed: 4.4,
    power: 1.1,
    size: 1.03,
    build: .9,
    brain: "fast",
    slides: .6,
    points: 340,
    lines: [ "Personal best!", "On your left! ON YOUR LEFT!", "My bike cost more than your house.", "Feel that? Zero body fat.", "I shave my legs for speed." ],
    look: {
      skin: "#e0a880",
      hairCol: "#241a20",
      hair: "none",
      glasses: true,
      cyc: "#ffdb24",
      top: "#24b6db",
      trim: "#ffdb24",
      legs: "#24243f",
      shoes: "#ffffff",
      track: 1
    }
  },
  benj: {
    id: "benj",
    name: "Busker Benji",
    hp: 48,
    speed: 3.1,
    power: 1.05,
    size: 1.02,
    build: .94,
    brain: "thrower",
    throws: "tamb",
    points: 360,
    lines: [ "Any requests? Too late.", "This one is about a train.", "I know one song. It is long.", "Spare change? Spare anything?", "All together now!" ],
    look: {
      skin: "#d89470",
      hairCol: "#924924",
      hair: "tail",
      beard: "short",
      beanie: "#db2449",
      top: "#8a5aa8",
      trim: "#ffdb49",
      legs: "#42486c",
      shoes: "#5a3a2c"
    }
  },
  ron: {
    id: "ron",
    name: "Replacement Ron",
    hp: 120,
    speed: 2.1,
    power: 1.35,
    size: 1.1,
    build: 1.65,
    brain: "heavy",
    points: 540,
    lines: [ "I drive the replacement bus.", "You should have got the bus.", "It is quicker by bus. It is not.", "I have been waiting for this.", "Two hours. Every stop. Get on." ],
    look: {
      skin: "#f0a890",
      hairCol: "#b8aca0",
      hair: "bald",
      beard: "short",
      jaw: 1,
      old: true,
      top: "#ffb600",
      trim: "#ffffb6",
      legs: "#34344e",
      shoes: "#24243a",
      grubby: 1
    }
  },
  trish: {
    id: "trish",
    name: "Ticket Trish",
    fare: 1,
    hp: 105,
    speed: 3,
    power: 1.1,
    size: 1,
    build: 1.1,
    brain: "boss",
    points: 2500,
    opens: "Tickets, please!",
    lines: [ "Single or return, love?", "It is only four pound sixty!", "I have got all night. And a printer.", "Zone one? You are in zone WRONG." ],
    look: {
      skin: "#e0a880",
      hairCol: "#c0402c",
      hair: "bun",
      glasses: true,
      cap: "#24243f",
      top: "#34344e",
      trim: "#ffdb00",
      legs: "#34344e",
      shoes: "#24243a",
      coat: "blazer",
      tie: "#ffdb00"
    }
  },
  pete: {
    id: "pete",
    name: "Penalty Pete",
    fare: 1,
    hp: 115,
    speed: 2.8,
    power: 1.15,
    size: 1.08,
    build: 1.25,
    brain: "boss",
    points: 2500,
    lines: [ "That is a hundred pound fine!", "Name and address. Slowly.", "I do not make the rules. I love them.", "There is a fine for that and all." ],
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      cap: "#24243f",
      top: "#34344e",
      trim: "#ffdb00",
      legs: "#34344e",
      shoes: "#24243a",
      coat: "blazer",
      tie: "#db2424"
    }
  },
  terry: {
    id: "terry",
    name: "Terminus Terry",
    boss: 1,
    hp: 300,
    speed: 2.9,
    power: 1.05,
    size: 1.12,
    build: 1.45,
    brain: "boss",
    points: 7e3,
    opens: "WHO has not got a TICKET?",
    beaten: "Fine! Child single. On the house.",
    lines: [ "I left my tea for this!", "Thirty years, nobody rides free!", "We will be there when we are there!", "Do not talk to the driver!", "I am ON a schedule!" ],
    look: {
      skin: "#f0a890",
      hairCol: "#b8aca0",
      hair: "crop",
      beard: "full",
      jaw: 1.2,
      old: true,
      cap: "#24243f",
      top: "#ffffff",
      trim: "#ffdb00",
      legs: "#34344e",
      shoes: "#24243a",
      tie: "#24243f",
      grubby: 1,
      sits: 1
    }
  }
});

Object.assign(FOE_HITS, {
  daily: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "daily"
  },
  tamb: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "tamb"
  },
  reel: {
    s: 28,
    a: 6,
    r: 30,
    dmg: 10,
    push: 8,
    x: [ -10, 200 ],
    dz: 18,
    pose: "sweep",
    down: 1,
    swing: 1,
    arm: "reel",
    armour: 1
  },
  fine: {
    s: 28,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "fine",
    fan: [ 0 ],
    toss: {
      dmg: 7
    }
  },
  rush: {
    s: 32,
    a: 60,
    r: 34,
    dmg: 10,
    push: 8,
    x: [ -20, 62 ],
    dz: 20,
    pose: "charge",
    down: 1,
    kind: "dash",
    speed: 8.2,
    armour: 1
  },
  express: {
    s: 40,
    a: 130,
    r: 26,
    dmg: 13,
    push: 11,
    x: [ -20, 72 ],
    dz: 20,
    pose: "charge",
    down: 1,
    kind: "dash",
    speed: 9.8,
    armour: 1
  },
  brew: {
    s: 26,
    a: 2,
    r: 28,
    pose: "lob",
    kind: "shot",
    prop: "brew",
    toss: {
      y: -140,
      vy: -6.6,
      g: .4,
      r: 20,
      dmg: 9,
      push: 5
    }
  },
  lever: {
    s: 62,
    a: 4,
    r: 40,
    pose: "summon",
    kind: "brake",
    armour: 1
  }
});

Object.assign(FOOD, {
  sarnie: 25,
  mealdeal: 50,
  noodles: 100
});

Object.assign(ARMS, {
  case: 7,
  nana: 9,
  bat: 7
});

HITS.case = {
  s: 7,
  a: 5,
  r: 14,
  dmg: 17,
  push: 10,
  x: [ -10, 150 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.nana = {
  s: 4,
  a: 5,
  r: 10,
  dmg: 10,
  push: 14,
  x: [ -10, 160 ],
  dz: 34,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.bat = {
  s: 5,
  a: 5,
  r: 12,
  dmg: 15,
  push: 9,
  x: [ -10, 154 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

WALKS.push({
  name: "The Night Train",
  to: "Headbolt Lane",
  job: "Get off the wrong train",
  air: "carriage",
  len: 14900,
  shop: 14420,
  end: "walk",
  train: 1,
  tour: [ "Get off the wrong train", "You jumped on the first train you saw. Wrong way, no ticket, and it is not stopping." ],
  gates: [ {
    at: 900,
    quip: "wrong",
    wave: [ [ "nige", 1, 0 ], [ "luke", -1, 40 ], [ "nige", 1, 220 ], [ "luke", 1, 340 ] ]
  }, {
    at: 2780,
    quip: "shush",
    bend: 1,
    wave: [ [ "quent", 1, 0 ], [ "nige", -1, 60 ], [ "quent", 1, 180 ], [ "luke", -1, 300 ], [ "quent", 1, 440 ] ]
  }, {
    at: 4700,
    quip: "party",
    bend: 1,
    wave: [ [ "chant", 1, 0 ], [ "chant", -1, 40 ], [ "bexx", 1, 160 ], [ "chant", 1, 320 ], [ "benj", -1, 420 ] ]
  }, {
    at: 6600,
    quip: "bags",
    bend: 1,
    wave: [ [ "bruno", 1, 0 ], [ "luke", -1, 90 ], [ "benj", 1, 220 ], [ "luke", 1, 340 ], [ "bruno", -1, 480 ] ]
  }, {
    at: 8530,
    quip: "dim",
    dark: 1,
    wave: [ [ "quent", 1, 40 ], [ "chant", -1, 80 ], [ "ron", 1, 200 ], [ "bexx", -1, 360 ], [ "luke", 1, 460 ] ]
  }, {
    at: 10450,
    quip: "fares",
    wave: [ [ "trish", 1, 30 ], [ "pete", -1, 150 ] ]
  }, {
    at: 12280,
    boss: 1,
    wave: [ [ "terry", 1, 40 ] ]
  } ],
  clutter: [ [ "litter", 420, 100, "sarnie" ], [ "cases", 720, 8, "case" ], [ "cool", 1180, 104, "sarnie" ], [ "cases", 1520, 12, "mealdeal" ], [ "litter", 2040, 100, "bat" ], [ "papers", 2340, 12, "" ], [ "cool", 2720, 104, "mealdeal" ], [ "papers", 3060, 12, "sarnie" ], [ "cases", 3400, 100, "noodles" ], [ "cool", 3960, 12, "sarnie" ], [ "litter", 4260, 104, "nana" ], [ "cool", 4640, 12, "mealdeal" ], [ "cases", 4960, 100, "sarnie" ], [ "litter", 5360, 12, "noodles" ], [ "cases", 5880, 100, "case" ], [ "fold", 6180, 12, "sarnie" ], [ "cases", 6460, 104, "mealdeal" ], [ "fold", 6760, 100, "" ], [ "cases", 7120, 12, "noodles" ], [ "litter", 7360, 100, "bat" ], [ "papers", 7820, 12, "sarnie" ], [ "litter", 8140, 104, "mealdeal" ], [ "cool", 8440, 12, "sarnie" ], [ "cases", 8760, 104, "nana" ], [ "fold", 9140, 12, "noodles" ], [ "litter", 9740, 100, "bat" ], [ "cool", 10040, 12, "noodles" ], [ "cases", 10300, 106, "mealdeal" ], [ "litter", 10680, 10, "sarnie" ], [ "cases", 11060, 104, "case" ], [ "cool", 11620, 12, "noodles" ], [ "litter", 11900, 104, "mealdeal" ], [ "cases", 12160, 8, "sarnie" ], [ "cool", 12500, 106, "mealdeal" ] ],
  taunts: [ "Is this seat taken? By your face?", "I am a delay. Get used to me.", "You are standing on the wrong side, lad.", "I have had better service off a pigeon.", "Alight here, will you?", "All aboard the not bothered express.", "Sit down. You are making it lean.", "I would offer you a seat. I will not.", "You are cancelled, mate.", "Please keep your teeth with you at all times.", "Mind the gap. In your head." ],
  chat: {
    start: [ "A train! Finally. Home time.", "First train I saw. What could go wrong?", "Sat down. Warm. Nobody move." ],
    wave: [ "It's a train, not a boxing ring!", "Can we do this at a station?", "Is everybody on this train angry?", "I only wanted a window seat." ],
    wrong: [ "Headbolt Lane? That's the WRONG WAY.", "Excuse me. Does this stop? At all?" ],
    shush: [ "Sorry. Is this the library?", "I'll batter you quietly, then." ],
    party: [ "Is it always the hats that kick off?", "Congratulations. Please don't hit me." ],
    bags: [ "How is there LESS room in this one?", "Bikes by the wall. Fists by your sides." ],
    dim: [ "Green. Lovely. I look like a frog.", "Did nobody put a pound in the meter?" ],
    fares: [ "Ticket. Yes. Funny story.", "Inspectors. Two of them. Look asleep." ],
    bend: [ "Whoa! Hold on to something!", "Are the wheels meant to do that?", "Me chips are going round again." ],
    brake: [ "He's pulling the handle! JUMP!", "Not the red handle! Jump!" ],
    boss: [ "Who's driving the train, dick 'ed?" ],
    haggle: [ "How much? It's a TRAIN, not a yacht!", "I got on by accident!", "Do you take pizza?", "I'll buy one if you turn round!", "Is there a discount for being tired?" ],
    hit: [ "This is your stop.", "Off you get.", "Terminated.", "Please take your belongings.", "Delayed. Indefinitely." ],
    pizza: [ "Buffet car's open.", "At-seat service, that." ],
    hurt: [ "I'm claiming for that!", "Right in the knackers.", "You could MOVE me, you know.", "Ow. That's me ticket arm." ],
    low: [ "Can someone pull the cord? For ME?", "Tell them I went by rail." ],
    food: [ "Somebody's dropped a picnic.", "Three pound ninety? It was on the floor.", "Train food. How bad can it be?" ],
    back: [ "We apologise for the delay. I'm back.", "Up. This is nobody's terminus." ],
    go: [ "Next carriage. New idiots.", "Through the bendy bit. Again.", "Must be a normal one soon." ],
    idle: [ "I spy with me little eye. Nothing. It's dark.", "We're moving. You're not.", "That fella's been asleep since Tuesday.", "If you're having a nap, budge up." ],
    sorry: [ "Right. I'm walking." ],
    win: [ "Tower Hill. On foot. In the dark. Boss.", "Not one word of that goes in the review." ]
  }
});

STUFF.sarnie = c => {
  poly(c, "#1a0a20", -36, 3, -30, -46, -20, -48, 38, -10, 38, 3);
  poly(c, "#b6dbff", -31, -2, -26, -41, -20, -43, 33, -8, 33, -2);
  poly(c, "#db9249", -27, -5, -23, -37, 27, -6);
  poly(c, "#ffdb92", -24, -7, -21, -32, 18, -7);
  mark(c, "#24b649", 4.5, -22, -19, 2, -9);
  mark(c, "#ff6d92", 4, -22, -14, -8, -8);
  mark(c, "#ffdb49", 3.5, -21, -25, 8, -9);
  rect(c, -31, -5, 64, 5, "#db2449");
  mark(c, "#ffffff", 2.6, -14, -38, 14, -20);
};

STUFF.mealdeal = c => {
  poly(c, "#1a0a20", -46, 3, -42, -44, -4, -44, 0, 3);
  poly(c, "#db2449", -41, -2, -38, -39, -8, -39, -5, -2);
  poly(c, "#ff92b6", -40, -31, -7, -31, -7, -28, -40, -28);
  dot(c, -23, -18, 9, "#ffdb49");
  dot(c, -23, -18, 5, "#ffffff");
  rect(c, -38, -41, 30, 4, "#ffffff");
  rect(c, 0, -60, 24, 63, "#1a0a20");
  rect(c, 5, -72, 14, 14, "#1a0a20");
  rect(c, 8, -69, 8, 8, "#24b649");
  rect(c, 4, -54, 16, 52, "#ff9224");
  rect(c, 4, -36, 16, 16, "#ffffff");
  rect(c, 8, -31, 8, 6, "#db2449");
  dot(c, 35, -11, 15, "#1a0a20");
  dot(c, 35, -11, 11, "#6ddb24");
  dot(c, 31, -15, 3, "#dbffb6");
  mark(c, "#6d4924", 3.5, 36, -21, 41, -31);
  poly(c, "#24b649", 40, -27, 49, -31, 45, -23);
};

STUFF.noodles = c => {
  poly(c, "#1a0a20", -34, -58, 34, -58, 25, 3, -25, 3);
  poly(c, "#ffffff", -29, -53, 29, -53, 21, -2, -21, -2);
  poly(c, "#db2424", -26, -40, 26, -40, 22, -12, -22, -12);
  poly(c, "#ffb600", -26, -40, 26, -40, 25, -36, -25, -36);
  poly(c, "#ffdb49", 0, -34, 13, -16, -13, -16);
  mark(c, "#1a0a20", 3, 0, -29, 0, -23);
  for (let i = 0; i < 6; i++) mark(c, "#1a0a20", 11, -25 + i * 9, -56, -20 + i * 9, -68, -14 + i * 9, -56);
  for (let i = 0; i < 6; i++) mark(c, i % 2 ? "#ffdb49" : "#ffb649", 6, -25 + i * 9, -56, -20 + i * 9, -68, -14 + i * 9, -56);
  rect(c, -6, -66, 8, 5, "#49b649");
  rect(c, 8, -64, 7, 5, "#db2424");
  for (const x of [ 6, 16 ]) {
    mark(c, "#1a0a20", 9, x, -58, x + 30, -98);
    mark(c, "#db9249", 4.5, x, -58, x + 30, -98);
  }
  for (const x of [ -20, -8 ]) mark(c, "#ffffff", 3, x, -74, x - 6, -83, x + 1, -92);
};

const briefcase = c => {
  mark(c, "#1a0a20", 15, -14, 0, 12, 0);
  rect(c, 10, -38, 92, 78, "#1a0a20");
  rect(c, 16, -32, 80, 66, "#b66d24");
  rect(c, 16, -32, 9, 66, "#db9249");
  rect(c, 53, -32, 6, 66, "#6d3624");
  rect(c, 59, -32, 3, 66, "#ffb66d");
  for (const y of [ -26, 22 ]) {
    rect(c, 8, y - 2, 15, 13, "#1a0a20");
    rect(c, 11, y, 9, 8, "#ffdb49");
  }
  for (const [x, y] of [ [ 88, -32 ], [ 88, 26 ], [ 16, -32 ], [ 16, 26 ] ]) rect(c, x, y, 8, 8, "#6d3624");
  mark(c, "#ffb66d", 2.5, 30, -24, 48, -24);
  rect(c, 68, -12, 20, 14, "#ffffdb");
  rect(c, 71, -7, 14, 3, "#6d3624");
}, nana = c => {
  shape(c, "#ffdb24", "#1a0a20", -24, -8, 34, -46, 112, 8, 116, 14, 106, 18, 48, -8, -16, 12, -28, 6, -24, -8);
  mark(c, "#ffffb6", 4, 0, -12, 38, -26, 78, -6);
  rect(c, -32, -10, 13, 20, "#1a0a20");
  dot(c, 60, 2, 4, "#1a0a20");
}, bat = c => {
  mark(c, "#1a0a20", 17, -28, 0, 44, 0);
  mark(c, "#ffffff", 9, -28, 0, 42, 0);
  for (const x of [ -24, -12, 0 ]) rect(c, x, -5, 6, 10, "#db2424");
  dot(c, 74, 0, 38, "#1a0a20");
  dot(c, 74, 0, 32, "#ffffff");
  dot(c, 74, 0, 25, "#24b649");
  c.beginPath();
  c.arc(74, 0, 17, 0, TAU);
  c.lineWidth = 3;
  c.strokeStyle = "#92ffb6";
  c.stroke();
  rect(c, 64, -3, 20, 6, "#ffffff");
  rect(c, 71, -10, 6, 20, "#ffffff");
};

for (const [n, f, w] of [ [ "case", briefcase, 40 ], [ "nana", nana, 42 ], [ "bat", bat, 36 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, -26);
    c.rotate(-.05);
    f(c);
  };
}

PROPS.daily = c => {
  mark(c, "#1a0a20", 24, -30, 0, 30, 0);
  mark(c, "#ffffdb", 17, -30, 0, 30, 0);
  for (const x of [ -22, -8, 14 ]) rect(c, x, -7, 5, 14, "#8a8aa4");
  rect(c, 0, -10, 7, 20, "#db2424");
};

PROPS.tamb = c => {
  dot(c, 0, 0, 32, "#1a0a20");
  dot(c, 0, 0, 27, "#db2449");
  dot(c, 0, 0, 20, "#1a0a20");
  dot(c, 0, 0, 17, "#ffffdb");
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU;
    dot(c, Math.cos(a) * 25, Math.sin(a) * 25, 6, "#ffdb49");
  }
};

PROPS.fine = c => {
  rect(c, -26, -18, 52, 36, "#1a0a20");
  rect(c, -22, -14, 44, 28, "#ffdb00");
  rect(c, -22, -14, 44, 9, "#db0000");
  for (const y of [ 0, 6 ]) rect(c, -16, y, 30, 3, "#1a0a20");
};

PROPS.brew = c => {
  rect(c, -14, -24, 28, 50, "#1a0a20");
  rect(c, -10, -12, 20, 34, "#2449b6");
  rect(c, -10, -20, 20, 8, "#ffffff");
  rect(c, -10, 0, 20, 6, "#ffdb00");
  shape(c, "#924924", null, 12, -20, 40, -30, 34, -6, 24, -12, 12, -16);
};

PROPS.reel = c => {
  rect(c, -16, -16, 34, 32, "#1a0a20");
  rect(c, -12, -12, 26, 24, "#ffb600");
  rect(c, -8, -8, 12, 8, "#242424");
  mark(c, "#1a0a20", 17, 16, 0, 70, -22, 120, 4);
  mark(c, "#1a0a20", 17, 120, 4, 148, 16, 172, -4);
  mark(c, "#ffffff", 11, 16, 0, 70, -22, 120, 4);
  mark(c, "#ffffff", 11, 120, 4, 148, 16, 172, -4);
  for (const x of [ 38, 66, 94, 122, 148 ]) rect(c, x, -14 + Math.abs(x - 72) * .15, 3, 12, "#ffb600");
};

STUFF.litter = c => {
  rect(c, -36, -98, 72, 100, "#1a0a20");
  rect(c, -31, -93, 62, 90, "#6d6d92");
  for (const x of [ -31, -11, 9 ]) rect(c, x, -58, 3, 52, "#49496d");
  rect(c, -31, -93, 62, 7, "#b6b6db");
  rect(c, -22, -82, 44, 18, "#1a0a20");
  rect(c, -31, -60, 62, 5, "#1a0a20");
  rect(c, -31, -55, 62, 24, "#ffdb00");
  rect(c, -31, -55, 62, 4, "#ffff92");
  dot(c, 0, -42, 10, "#1a0a20");
  dot(c, 0, -42, 7, "#ffffff");
  rect(c, -2, -48, 4, 12, "#1a0a20");
  poly(c, "#1a0a20", -22, -80, -14, -108, 6, -106, 10, -80);
  poly(c, "#ffffff", -17, -80, -10, -103, 2, -101, 5, -80);
  rect(c, -12, -96, 14, 8, "#db2449");
  mark(c, "#1a0a20", 11, 12, -80, 22, -110);
  mark(c, "#ff6d24", 6, 12, -80, 22, -110);
  rect(c, -38, -8, 76, 11, "#1a0a20");
  rect(c, -33, -5, 66, 4, "#49496d");
};

STUFF.cases = c => {
  mark(c, "#1a0a20", 13, -40, -70, -40, -124, -6, -124, -6, -70);
  mark(c, "#b6b6db", 6, -40, -70, -40, -124, -6, -124, -6, -70);
  rect(c, -54, -76, 64, 76, "#1a0a20");
  rect(c, -49, -71, 54, 64, "#db2449");
  rect(c, -49, -71, 54, 5, "#ff92b6");
  for (const x of [ -39, -27, -15, -3 ]) {
    rect(c, x, -64, 4, 52, "#92143a");
    rect(c, x + 4, -64, 2, 52, "#ff6d92");
  }
  rect(c, -29, -52, 17, 13, "#ffffff");
  rect(c, -26, -48, 11, 4, "#2449db");
  shape(c, "#1a0a20", null, 6, 0, 2, -52, 32, -56, 62, -52, 58, 0, 32, 3, 6, 0);
  shape(c, "#249292", null, 10, -5, 7, -46, 32, -50, 57, -46, 54, -5, 32, -2, 10, -5);
  rect(c, 14, -26, 36, 18, "#1a0a20");
  rect(c, 17, -23, 30, 12, "#49b6b6");
  mark(c, "#ffdb49", 3, 18, -18, 44, -18);
  mark(c, "#1a0a20", 8, 22, -50, 32, -66, 43, -50);
  mark(c, "#6ddbdb", 3, 22, -50, 32, -65, 43, -50);
  mark(c, "#ffdb49", 3, 12, -34, 32, -40, 52, -34);
  for (const x of [ -44, -2 ]) {
    dot(c, x, -2, 8, "#1a0a20");
    dot(c, x, -2, 4, "#b6b6db");
  }
};

STUFF.cool = c => {
  mark(c, "#1a0a20", 13, -40, -58, -40, -92, 40, -92, 40, -58);
  mark(c, "#ffffff", 6, -40, -58, -40, -92, 40, -92, 40, -58);
  rect(c, -54, -66, 108, 69, "#1a0a20");
  rect(c, -49, -46, 98, 44, "#2449db");
  rect(c, -49, -46, 98, 5, "#1a0a20");
  rect(c, -49, -61, 98, 15, "#ffffff");
  rect(c, -40, -57, 24, 3, "#b6dbff");
  for (const x of [ -34, 26 ]) {
    rect(c, x - 2, -54, 14, 20, "#1a0a20");
    rect(c, x + 1, -51, 8, 14, "#b6b6db");
  }
  rect(c, -19, -34, 38, 24, "#ffffff");
  poly(c, "#6ddbff", -14, -14, -5, -29, 3, -18, 8, -24, 14, -14);
  dot(c, 11, -28, 3.5, "#ffb600");
  for (const x of [ -40, 28 ]) mark(c, "#6d92ff", 3, x, -28, x, -10);
};

STUFF.papers = c => {
  poly(c, "#1a0a20", -50, -70, -30, -92, 54, -92, 50, -66, 50, 4, -48, 4);
  for (let i = 0; i < 8; i++) {
    const y = -8 - i * 8, x = [ -44, -42, -45, -43, -44, -41, -45, -43 ][i];
    rect(c, x, y, 90, 8, i % 2 ? "#dbdbb6" : "#fff4dc");
    rect(c, x, y + 5.5, 90, 2.5, "#9a8a86");
    rect(c, x + 70, y, 20, 5.5, "#c4b69c");
    if (i % 3 === 1) rect(c, x + 10, y + 1, 26, 2.5, "#6d6d92");
  }
  poly(c, "#ffffff", -44, -72, -27, -88, 49, -88, 45, -72);
  poly(c, "#db2424", -36, -80, -28, -87, 46, -87, 45, -80);
  rect(c, -32, -78, 34, 3, "#24243f");
  rect(c, 8, -78, 30, 5, "#6da4dc");
  rect(c, -8, -72, 6, 74, "#1a0a20");
  rect(c, -6.5, -72, 3, 72, "#ff9224");
  poly(c, "#ff9224", -6, -72, 2, -88, 6, -88, -2, -72);
  mark(c, "#ff9224", 3, -46, -34, 0, -30, 47, -34);
  mark(c, "#1a0a20", 8, -5, -34, -18, -46, -14, -30);
  mark(c, "#ff9224", 3.4, -5, -34, -18, -46, -14, -30);
  mark(c, "#ff9224", 3.4, -5, -34, 8, -46, 4, -30);
};

STUFF.fold = c => {
  for (const x of [ -32, 28 ]) {
    c.lineWidth = 9;
    c.strokeStyle = "#1a0a20";
    c.beginPath();
    c.arc(x, -26, 23, 0, TAU);
    c.stroke();
    c.lineWidth = 2.6;
    c.strokeStyle = "#8a8aa4";
    c.beginPath();
    c.arc(x, -26, 23, 0, TAU);
    c.stroke();
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3 + .3;
      mark(c, "#b6b6db", 2.4, x - Math.cos(a) * 17, -26 - Math.sin(a) * 17, x + Math.cos(a) * 17, -26 + Math.sin(a) * 17);
    }
    dot(c, x, -26, 6, "#1a0a20");
    dot(c, x, -26, 3, "#ffffff");
  }
  mark(c, "#1a0a20", 13, -32, -26, -14, -48, 18, -52, 28, -26);
  mark(c, "#49db24", 7, -32, -26, -14, -48, 18, -52, 28, -26);
  mark(c, "#1a0a20", 11, -8, -44, -14, -92);
  mark(c, "#b6b6db", 5, -8, -46, -14, -90);
  rect(c, -36, -102, 44, 13, "#1a0a20");
  rect(c, -32, -98, 34, 5, "#924924");
  mark(c, "#1a0a20", 11, 18, -48, 26, -106, 48, -112);
  mark(c, "#b6b6db", 5, 18, -48, 26, -104);
  mark(c, "#ff6d24", 5, 34, -110, 48, -112);
  dot(c, -4, -28, 9, "#1a0a20");
  dot(c, -4, -28, 5, "#ffdb49");
};

const SHRED = {
  litter: [ "#8a8aa4", "#ffdb00", "#ffffff" ],
  cases: [ "#db2449", "#249292", "#ffb600", "#ffffff" ],
  cool: [ "#2449db", "#ffffff", "#6db6ff" ],
  papers: [ "#ffffdb", "#dbdbb6", "#ffffff" ],
  fold: [ "#24db49", "#b6b6db", "#24243f" ],
  case: [ "#924924", "#ffffff" ],
  nana: [ "#ffdb24", "#ffffb6" ],
  bat: [ "#24db49", "#ffffff" ],
  daily: [ "#ffffdb", "#8a8aa4" ],
  tamb: [ "#db2449", "#ffdb49" ],
  fine: [ "#ffdb00", "#db0000" ],
  brew: [ "#924924", "#ffffff" ]
};

function inspect(b, f, h, dist, dz, side, go, hitIt) {
  const mate = b.foes.find(o => o.def.fare && o !== f && o.st !== "ko"), alone = !mate && b.fares > 1 && !b.queue.length;
  if (!(b.lastT > 0)) {
    b.last = f;
    b.lastT = 90;
  }
  if (alone && !f.cross) {
    f.cross = 1;
    speakUp(b, f, f.def.id === "trish" ? "You have floored PETE!" : "That was my TRISH!");
    f.cd = 40;
    return;
  }
  if (f.def.id === "trish") {
    if (dist < 190 && dist > 60 && Math.abs(dz) < 15) return hitIt("reel");
    if (dist < 74 && Math.abs(dz) < 15) return hitIt("jab");
    if (alone && dist > 230 && Math.abs(dz) < 14) return hitIt("rush");
    return go(h.x + side * 150, h.z, alone ? 1.35 : 1.05);
  }
  if (dist < 88 && Math.abs(dz) < 15) return hitIt("kick");
  if (dist > 150 && Math.abs(dz) < 26) {
    if (Math.random() < (alone ? .45 : .2) && Math.abs(dz) < 14) return hitIt("rush");
    return hitIt("fine", {
      fan: alone ? [ -.9, 0, .9 ] : [ -.45, .45 ]
    });
  }
  return go(h.x + side * (f.cd < -80 ? 70 : 240), h.z, alone ? 1.3 : 1);
}

function driver(b, f, h, dist, dz, side, go, hitIt) {
  const n = b.stage || 0;
  if (f.puff > 0) {
    f.puff--;
    f.vx = f.vz = 0;
    return;
  }
  if (f.hp < f.def.hp * (n ? .34 : .68) && n < 2) {
    b.stage = n + 1;
    b.murk = n ? 1 : 0;
    b.pulled = b.tick;
    speakUp(b, f, n ? "Right! Lights OUT!" : "I will stop this train!");
    hitIt("lever");
    b.ev.push({
      k: "alarm"
    });
    b.queue.push(n ? [ "ron", -1, 260 ] : [ "nige", -1, 220 ]);
    return;
  }
  if (n && b.tick - b.pulled > [ 900, 760, 620 ][b.level] && dist > 110) {
    b.pulled = b.tick;
    hitIt("lever");
    b.ev.push({
      k: "alarm"
    });
    if (!h.loud) say(f, nextLine([ "Hold tight!", "Emergency stop!", "Brakes!" ]));
    return;
  }
  if (dist < 98 && Math.abs(dz) < 17) return hitIt(Math.random() < .5 ? "kick" : "jab");
  if (dist > 160) {
    if (Math.abs(dz) < 13 && f.last !== "express") {
      f.last = "express";
      if (!h.loud && Math.random() < .5) say(f, nextLine([ "Stand clear of the doors!", "Not stopping!", "Express service!" ]));
      return hitIt("express", {
        twice: n > 0
      });
    }
    if (f.last === "express" || f.cd < -50) {
      f.last = "brew";
      const T = 36;
      return hitIt("brew", {
        toss: {
          ...FOE_HITS.brew.toss,
          vx: (h.x - f.x - f.face * 58) / T,
          vz: (h.z - f.z) / T
        }
      });
    }
    return go(f.x, h.z, 1.3);
  }
  return go(h.x + side * 80, h.z, 1.1);
}

const onFeet7 = f => f.y >= 0 && ![ "down", "up", "ko", "held", "hold", "win" ].includes(f.st);

function brake(b, f, h) {
  b.jerk = 34;
  b.ev.push({
    k: "screech"
  });
  if (b.phase === "walk") {
    if (h.y > -26 && h.st !== "ko") wallop(b, f, h, {
      dmg: 8,
      push: 10,
      down: 1
    }, 1);
    for (const o of b.foes) if (o !== f && onFeet7(o)) {
      set(o, "down");
      o.lie = 0;
      o.y = -2;
      o.vy = -6;
      o.vx = 9;
      o.face = -1;
    }
  }
}

function rattle(b) {
  if (b.jerk > 0) b.jerk--;
  const g = GATES[b.gate], on = g?.bend && b.locked && b.phase === "walk", T = 620;
  b.bt = on ? (b.bt || 0) + 1 : 0;
  const k = b.bt % T - 300, dir = (b.bt / T | 0) % 2 ? -1 : 1;
  b.sway = on && k > 0 && k < 130 ? Math.sin(k / 130 * Math.PI) * dir : 0;
  if (k === 1 && on) quip(b, "bend", .7, 1);
  if (b.sway) {
    for (const f of [ b.hero, ...b.foes ]) if (onFeet7(f)) f.x += b.sway * 1.5;
    for (const j of b.junk) j.x += b.sway * .5;
  }
}

function wreck(b, h) {
  const T = b.foes.find(f => f.def.id === "terry");
  if (b.wreck > 2 || !T) return false;
  h.vx *= .8;
  h.vz = 0;
  if (!T.sorry || b.pt < T.sorry + 120) return true;
  h.off2 = 1;
  b.answer = null;
  const k = b.pt - T.sorry - 120;
  if (h.arm) dropArm(b, h);
  if (k === 0) {
    speakUp(b, h, "No, seriously. Who's driving the train?", 120);
    h.face = Math.sign(T.x - h.x) || 1;
  }
  if (k === 125) speakUp(b, T, "Well, I am. Obviously. Oh.", 110);
  if (k === 235) {
    b.wreck = 1;
    b.ev.push({
      k: "alarm"
    });
    speakUp(b, h, "Ah, fuck's sake.", 60);
  }
  if (k === 262) {
    b.jerk = 60;
    b.ev.push({
      k: "screech"
    });
  }
  if (k === 322) {
    b.wreck = 2;
    b.flash7 = b.tick;
    b.murk = 1;
    b.ev.push({
      k: "crash7"
    });
    set(h, "down");
    h.lie = -60;
    h.y = -4;
    h.vy = -13;
    h.vx = 7;
    h.face = -1;
    T.y = -2;
    T.vy = -6;
    T.vx = 2;
  }
  if (k === 470) speakUp(b, T, "We have arrived at Headbolt Lane.", 120);
  if (k === 595) speakUp(b, T, "Mind the gap. It is a big one.", 110);
  if (k === 700) {
    b.wreck = 3;
    b.murk = 0;
    return false;
  }
  return true;
}

const doorLights = (b, X, Y) => !WALK.train ? [] : COACHES.flatMap(([x, , ds]) => ds.map(d => x + d + 105)).concat(13600).filter(x => Math.abs(x - b.cam) < b.viewW / 2 + 200).flatMap(x => [ [ X(x - 120), Y(330), 40 ], [ X(x + 120), Y(330), 40 ], [ X(x), Y(470), 52 ] ]);

const lean7 = document.createElement("canvas");

let tilt = 0;

function leaning(px, lo, b, w, H, top, t, calm) {
  const want = b.wreck > 1 ? b.cam > CAB_END - 200 ? 0 : .045 : b.jerk > 0 ? -.035 : (b.sway || 0) * .03;
  tilt += (want - tilt) * (b.wreck > 1 ? .2 : .12);
  if (calm && !(b.wreck > 1) || Math.abs(tilt) < .004) return;
  if (lean7.width !== w || lean7.height !== H) {
    lean7.width = w;
    lean7.height = H;
  }
  const g = lean7.getContext("2d");
  g.clearRect(0, 0, w, H);
  g.drawImage(lo, 0, 0);
  px.fillStyle = INK7;
  px.fillRect(0, top, w, H - top);
  for (let x = 0; x < w; x += 8) {
    const d = Math.round((x + 4 - w / 2) * tilt);
    px.drawImage(lean7, x, top, 8, H - top, x, top + d, 8, H - top);
  }
}
