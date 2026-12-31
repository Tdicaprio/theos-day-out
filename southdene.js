const INK9 = "#242449", BRICK9 = [ "#a4503c", "#94443a", "#b46048", "#d08860" ], BROWN9 = [ "#94603c", "#845438", "#a4704a", "#c08c5c" ];

const win9 = (c, x, y, w, h, n = 2, frame = "#ffffff", deep) => {
  rect(c, x - 7, y - 7, w + 14, h + 14, INK9);
  rect(c, x - 4.5, y - 4.5, w + 9, h + 9, frame);
  rect(c, x, y, w, h, deep || "#49689c");
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  if (!deep) {
    rect(c, x, y + h * .62, w, h, "#34508a");
    for (const u of [ 0, w - 9 ]) rect(c, x + u, y, 9, h, "#dbdbf0");
  }
  poly(c, "#b6dbff", x + w * .2, y, x + w * .42, y, x + w * .16, y + h, x - w * .06, y + h);
  poly(c, "#92b6db", x + w * .5, y, x + w * .56, y, x + w * .3, y + h, x + w * .24, y + h);
  c.restore();
  for (let i = 1; i < n; i++) rect(c, x + w * i / n - 3, y, 6, h, frame);
  rect(c, x - 9, y + h + 5, w + 18, 6, "#b6b6db");
};

const slate9 = (c, k, ...pts) => {
  const ys = pts.filter((_, i) => i % 2), a = Math.min(...ys), b = Math.max(...ys), xs = pts.filter((_, i) => !(i % 2)), l = Math.min(...xs), r = Math.max(...xs);
  poly(c, INK9, ...pts);
  c.save();
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.clip();
  rect(c, l, a + 4, r - l, b - a - 8, k);
  for (let y = a + 12, j = 0; y < b; y += 10, j++) {
    rect(c, l, y, r - l, 2.5, shade(k, -.3));
    for (let x = l + (j & 1) * 12; x < r; x += 24) rect(c, x, y - 8, 2.5, 8, shade(k, -.3));
    rect(c, l, y - 7.5, r - l, 2.5, shade(k, .2));
  }
  c.restore();
};

const chimney9 = (c, x, y) => {
  rect(c, x - 4, y - 4, 50, 56, INK9);
  bricks(c, x, y, 42, 50, BRICK9, "#5a2c30");
  rect(c, x - 6, y - 4, 54, 8, "#6d4949");
  for (const u of [ 5, 25 ]) {
    rect(c, x + u - 2, y - 22, 16, 20, INK9);
    rect(c, x + u, y - 20, 12, 17, "#db6d49");
  }
};

const grass9 = (c, x, w, y, seed = 3) => {
  rect(c, x, y, w, 452 - y, "#4a9a48");
  for (let i = 0; i < w * (452 - y) / 200; i++) rect(c, x + speck(i, seed) * w, y + 3 + speck(i, seed + 4) * (446 - y), 6, 2.5, i % 3 ? "#6db650" : "#2f7c40");
};

const path9 = (c, x, w, y = 396) => {
  rect(c, x, y, w, 452 - y, "#9a9aa8");
  for (let i = 0; i < w / 5; i++) rect(c, x + speck(i, 4.7) * w, y + 3 + speck(i, 8.1) * (446 - y), 6, 2.5, i % 3 ? "#b6b6c4" : "#7c7c90");
};

const bush9 = (c, x, w, y, h, seed = 2) => {
  const L = [];
  for (let i = 0; i < w / 4; i++) {
    const u = speck(i, seed), q = Math.sqrt(Math.sin(u * Math.PI));
    L.push([ x + u * w, y - speck(i, seed + 3.3) * h * q, 13 + speck(i, seed + 7) * 10 ]);
  }
  L.sort((a, b) => a[1] - b[1]);
  for (const [a, b, r] of L) dot(c, a, b, r + 3.5, "#1c4a34");
  for (const [a, b, r] of L) {
    dot(c, a, b, r, "#3c7a3a");
    dot(c, a - r * .3, b - r * .35, r * .5, "#6db650");
  }
};

const wood9 = (c, x, w, y = 366, k = "#6d4a34") => {
  for (const v of [ y + 14, y + 56 ]) {
    rect(c, x, v - 2, w, 12, INK9);
    rect(c, x, v, w, 7, shade(k, -.3));
  }
  for (let i = 0; i <= w - 14; i += 24) {
    rect(c, x + i - 2, y - 2, 18, 456 - y, INK9);
    rect(c, x + i, y, 14, 452 - y, k);
    rect(c, x + i, y, 4, 452 - y, shade(k, .3));
  }
};

const puddle9 = (c, W, seed, n = 4) => {
  for (let i = 0; i < n; i++) {
    const x = 60 + speck(i, seed) * (W - 120), w = 40 + speck(i, seed + 4) * 60;
    for (const [r, k] of [ [ 1, "#6d86a8" ], [ .86, "#b6dbff" ] ]) {
      c.beginPath();
      c.ellipse(x, 444, w * r, 5.5 * r, 0, 0, TAU);
      c.fillStyle = k;
      c.fill();
    }
  }
};

const poster9 = (c, x, y, s = 1) => {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  rect(c, -4, -4, 108, 134, INK9);
  rect(c, 0, 0, 100, 126, "#ffdb49");
  rect(c, 0, 0, 100, 28, "#db2424");
  lettering(c, "CAGE FIGHT", 50, 15, 24, "#ffffff", "Jersey 15", 0, 94);
  lettering(c, "DAVEY", 50, 46, 34, INK9, "Jersey 15", 0, 94);
  lettering(c, "NO NO", 50, 72, 34, "#db2424", "Jersey 15", 0, 94);
  lettering(c, "v ANYONE", 50, 98, 24, INK9, "Jersey 15", 0, 94);
  lettering(c, "TODAY", 50, 116, 21, INK9, "Jersey 15", 0, 94);
  c.restore();
};

const bench9 = (c, x, y = 446) => {
  rect(c, x, y - 58, 150, 13, INK9);
  rect(c, x + 3, y - 55, 144, 7, "#b6824c");
  rect(c, x - 22, y - 34, 194, 11, INK9);
  rect(c, x - 19, y - 31, 188, 5, "#b6824c");
  for (const [a, b] of [ [ 36, 6 ], [ 114, 144 ] ]) {
    mark(c, INK9, 13, x + a, y - 48, x + b, y);
    mark(c, "#926d49", 6, x + a, y - 48, x + b, y - 2);
  }
};

const flag9 = (c, x, y, w, h, k, lines) => {
  shape(c, k, INK9, x, y, x + w * .5, y + 10, x + w, y, x + w - 3, y + h * .5, x + w, y + h, x + w * .5, y + h + 10, x, y + h, x + 3, y + h * .5, x, y);
  lines.forEach((s, i) => lettering(c, s, x + w / 2, y + 5 + (i + .5) * h / lines.length, Math.min(40, h / lines.length * 1.1), "#ffffff", "Jersey 15", 0, w - 16));
  for (const u of [ 3, w - 3 ]) dot(c, x + u, y + 3, 4, "#dbdbf0");
};

function semi9(c, x, y, o) {
  const w = 290, top = y - 316, L = (a, q) => o.f ? x + w - a - q : x + a;
  rect(c, x - 3, top, w + 6, 316, INK9);
  if (o.w) {
    rect(c, x, top + 3, w, 313, "#f4f4f4");
    dots7(c, x, top + 180, w, 136, "#c4c4dc", 0, .5);
  } else bricks(c, x, top + 3, w, 313, BRICK9, "#5a2c30");
  const b = L(118, 154);
  rect(c, b - 7, top + 26, 168, 284, INK9);
  rect(c, b - 2, top + 30, 158, 276, "#ffffff");
  win9(c, b + 8, top + 40, 138, 70, 3);
  win9(c, b + 8, top + 194, 138, 82, 3);
  rect(c, b - 2, top + 126, 158, 54, o.k);
  for (let j = 0; j < 5; j++) {
    rect(c, b - 2, top + 126 + j * 11, 158, 2.5, shade(o.k, -.35));
    for (let i = 0; i < 8; i++) rect(c, b + i * 20 + (j & 1) * 10, top + 128 + j * 11, 2.5, 8, shade(o.k, -.35));
  }
  win9(c, L(34, 52), top + 44, 52, 52, 1);
  const d = L(28, 70);
  rect(c, d - 5, y - 144, 80, 144, INK9);
  rect(c, d, y - 139, 70, 139, "#ffffff");
  rect(c, d + 9, y - 130, 52, 130, o.d);
  rect(c, d + 18, y - 118, 34, 42, "#92b6db");
  rect(c, d + 18, y - 118, 12, 42, "#dbffff");
  dot(c, d + 52, y - 60, 4, "#ffdb49");
  slate9(c, "#6d6d84", d - 18, y - 144, d - 4, y - 172, d + 74, y - 172, d + 88, y - 144);
  rect(c, d - 20, y - 146, 110, 8, "#ffffff");
}

const pair9 = (c, x, y, a, b) => {
  chimney9(c, x + 268, y - 446);
  slate9(c, "#6d6d84", x - 18, y - 314, x + 86, y - 412, x + 494, y - 412, x + 598, y - 314);
  semi9(c, x, y, a);
  semi9(c, x + 290, y, {
    ...b,
    f: 1
  });
  rect(c, x - 20, y - 320, 620, 11, INK9);
  rect(c, x - 18, y - 318, 616, 6, "#ffffff");
  rect(c, x + 286, y - 310, 8, 310, "#49496d");
};

function theSemis(c, W) {
  rect(c, 0, 330, W, 122, "#4a9a48");
  hedgerow(c, W, 330, 500);
  grass9(c, 0, W, 396);
  pair9(c, 70, 414, {
    k: "#2f8a6d",
    d: "#924949"
  }, {
    w: 1,
    k: "#34508a",
    d: "#24243f"
  });
  pair9(c, 860, 414, {
    w: 1,
    k: "#924949",
    d: "#2449b6"
  }, {
    k: "#6d6d84",
    d: "#db6d24"
  });
  path9(c, 690, 150, 400);
  hatchback(c, 684, 446, .4, "#db2424");
  boards8(c, 676, 176, 318, [ "#926d49", "#b6926d" ]);
  path9(c, 1460, W - 1460, 400);
  const wall = (x, w) => {
    bricks(c, x, 408, w, 44, BRICK9, "#5a2c30");
    rect(c, x - 4, 400, w + 8, 11, INK9);
    rect(c, x - 2, 402, w + 4, 6, "#dbb692");
    for (let i = 10; i < w - 4; i += 20) {
      rect(c, x + i - 2, 356, 8, 46, INK9);
      rect(c, x + i, 358, 3, 44, "#6d6d92");
    }
    rect(c, x, 352, w, 8, INK9);
  };
  wall(0, 90);
  wall(420, 250);
  wall(880, 330);
  wall(1240, 200);
  for (let i = 0; i < 26; i++) {
    const a = 112 + i * 11.4, h = 20 + speck(i, 5) * 20, bent = i > 5 && i < 17;
    mark(c, "#2f7c40", 4, a, 450, a + (bent ? 14 : 0), 450 - h * (bent ? .4 : 1));
    dot(c, a + (bent ? 14 : 0), 448 - h * (bent ? .4 : 1), 8, [ "#db2449", "#ffdb49", "#ff6db6", "#ffffff" ][i % 4]);
  }
  rect(c, 560, 196, 12, 256, INK9);
  rect(c, 563, 198, 6, 254, "#dbdbf0");
  placard(c, 452, 194, 116, 92, "#ffffff", INK9, [ [ "FOR SALE", "#db2424", 30 ], [ "One careful", INK9, 23 ], [ "scally", INK9, 23 ] ], 0);
  nameplate(c, 1236, 380, "SOUTHDENE", 200);
  binsOut(c, 1100, 446, .74, "maroon", "blue");
  puddle9(c, W, 5);
}

function theFlats(c, W) {
  hedgerow(c, W, 330, 2100);
  grass9(c, 0, W, 386, 7);
  const block = (x, w, y, wins) => {
    const top = y - 372;
    rect(c, x - 4, top - 14, w + 8, 386, INK9);
    bricks(c, x, top, w, 372, BROWN9, "#5a3c34");
    rect(c, x - 6, top - 18, w + 12, 24, INK9);
    rect(c, x - 4, top - 15, w + 8, 16, "#e8e0d0");
    for (const [a, q] of wins) for (let j = 0; j < 3; j++) {
      const v = top + 26 + j * 116;
      if (q > 50) {
        rect(c, x + a - 9, v + 58, q + 18, 48, "#4a3634");
        rect(c, x + a - 9, v + 58, q + 18, 4, "#6d4949");
      }
      win9(c, x + a, v, q, q > 50 ? 56 : 50, q > 50 ? 2 : 1);
    }
  };
  block(-30, 420, 408, [ [ 52, 90 ], [ 190, 28 ], [ 266, 104 ] ]);
  block(880, W - 850, 408, [ [ 40, 104 ], [ 190, 28 ], [ 264, 96 ] ]);
  block(380, 510, 424, [ [ 46, 28 ], [ 122, 110 ], [ 310, 110 ], [ 456, 28 ] ]);
  rect(c, 590, 296, 92, 130, INK9);
  rect(c, 596, 302, 80, 124, "#6d4949");
  rect(c, 602, 310, 32, 112, "#92b6db");
  rect(c, 640, 310, 32, 112, "#92b6db");
  rect(c, 576, 284, 120, 14, INK9);
  rect(c, 579, 287, 114, 7, "#ffffff");
  placard(c, 408, 158, 0, 0, "#ffffff", INK9, [], 0);
  placard(c, 704, 316, 172, 56, "#ffffff", INK9, [ [ "LOFTY HEIGHTS", INK9, 30 ], [ "Three floors", "#6d6d92", 23 ] ], 0);
  path9(c, 600, 74, 424);
  for (const [x, w, h] of [ [ 250, 110, 40 ], [ 690, 150, 40 ], [ 960, 90, 46 ] ]) bush9(c, x, w, 440, h, x);
  wood9(c, 0, 580);
  wood9(c, 694, W - 694);
  for (let i = 0; i < 24; i++) dot(c, 300 + speck(i, 4) * 90, 372 + speck(i, 9) * 40, 9, i % 3 ? "#ffdb49" : "#ffffb6");
  poster9(c, 880, 372, .56);
}

function theTerrace(c, W) {
  home(c, 0, () => {
    roofRun(c, 0, 660, 0, 1, [ [ 60, 1 ], [ 226, 0 ], [ 392, -1 ], [ 560, 0 ] ]);
    house(c, 0, 165, {
      up: "butter",
      wins: [ [ 16, 48, "" ], [ 104, 28, "" ] ],
      win: [ 14, 54, "" ],
      cover: [ "tiled", 82, 66 ],
      door: [ 92, "#ffffff", 1 ],
      dish: 78
    });
    house(c, 165, 165, {
      up: "stone",
      wins: [ [ 22, 28, "" ], [ 88, 50, "" ] ],
      win: [ 92, 56, "" ],
      cover: [ "slab", 10, 66 ],
      door: [ 18, "#ffffff", 0 ],
      pipe: "#dbdbf0"
    });
    house(c, 330, 165, {
      up: "cream",
      low: "grey",
      wins: [ [ 16, 48, "" ], [ 104, 28, "" ] ],
      win: [ 14, 54, "" ],
      cover: [ "tiled", 82, 66 ],
      door: [ 92, "#db2449", 0 ]
    });
    house(c, 495, 165, {
      up: "grey",
      wins: [ [ 22, 28, "" ], [ 88, 50, "" ] ],
      win: [ 92, 56, "" ],
      cover: [ "tiled", 8, 68 ],
      door: [ 18, "#24508c", 1 ],
      dish: 150,
      pipe: "#dbdbf0"
    });
  });
  path9(c, 0, W, 414);
  const stone = (x, w) => {
    for (let i = 0; i < w / 92 - .3; i++) {
      const a = x + i * 92;
      c.beginPath();
      c.moveTo(a, 456);
      c.lineTo(a, 356);
      c.quadraticCurveTo(a + 46, 396, a + 92, 356);
      c.lineTo(a + 92, 456);
      c.closePath();
      c.fillStyle = INK9;
      c.fill();
      c.beginPath();
      c.moveTo(a + 4, 456);
      c.lineTo(a + 4, 366);
      c.quadraticCurveTo(a + 46, 402, a + 88, 366);
      c.lineTo(a + 88, 456);
      c.closePath();
      c.save();
      c.clip();
      rect(c, a, 350, 92, 106, "#dbdbc4");
      for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++) {
        const u = a + k * 28 - (j & 1) * 13, v = 384 + j * 15;
        rect(c, u, v, 25, 12, (j * 3 + k + i) % 3 ? "#c4c0ac" : "#a8a498");
        rect(c, u, v, 25, 2.5, "#ffffff");
      }
      c.restore();
      rect(c, a - 7, 340, 15, 114, INK9);
      rect(c, a - 4, 343, 9, 111, "#ffffff");
    }
  };
  stone(4, 184);
  FRONT.gate && fronts(c, 0, () => FRONT.gate(c, 122, 60, "#24243f"));
  stone(330, 276);
  stone(740, 184);
  stone(1010, W - 1010);
  hatchback(c, 602, 448, .36, "#6d92db");
  binsOut(c, 234, 446, .76, "maroon");
  binsOut(c, 950, 446, .76, "blue", "grey");
  nameplate(c, 418, 396, "THIS WAY-ISH", 200, 0);
  puddle9(c, W, 13);
}

const flute9 = (c, x, y, w, h, k) => {
  poly(c, INK9, x + 10, y - 4, x + w - 10, y - 4, x + w + 8, y + h + 4, x - 8, y + h + 4);
  c.save();
  c.beginPath();
  c.moveTo(x + 14, y);
  c.lineTo(x + w - 14, y);
  c.lineTo(x + w + 3, y + h);
  c.lineTo(x - 3, y + h);
  c.closePath();
  c.clip();
  rect(c, x - 9, y, w + 18, h, k);
  for (let j = 0; j < h / 22; j++) {
    rect(c, x - 9, y + j * 22, w + 18, 4, shade(k, -.35));
    rect(c, x - 9, y + j * 22 + 4, w + 18, 2.5, shade(k, .25));
  }
  for (let i = 0; i < w / 15 + 2; i++) rect(c, x - 8 + i * 15, y, 3, h, shade(k, i % 4 ? -.2 : -.38));
  c.restore();
};

const goods9 = (c, a, b, w) => {
  rect(c, a, b, w, 78, "#ffffff");
  for (let i = 0; i < w / 30 - .4; i++) {
    const u = a + 14 + i * 30, n = i % 6, k = [ "#6db649", "#2449b6", "#db2449", "#ffb600", "#6d2492", "#24b6b6" ][n];
    if (n === 0 || n === 5) {
      rect(c, u - 5, b + 24, 12, 54, k);
      rect(c, u - 2, b + 10, 6, 16, k);
    } else if (n === 1) {
      c.beginPath();
      c.ellipse(u + 2, b + 40, 9, 24, .5, 0, TAU);
      c.fillStyle = k;
      c.fill();
    } else {
      dot(c, u, b + 60, 14, k);
      dot(c, u + 10, b + 44, 11, shade(k, .3));
    }
  }
};

function broadLane(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 5200);
  const X = 60, w = W - 160;
  flute9(c, X, 62, w, 116, "#b63434");
  rect(c, X - 6, 176, w + 12, 276, INK9);
  rect(c, X, 180, w, 14, "#f4f4ee");
  rect(c, X, 194, w, 258, "#c49a6c");
  const U = [ [ 270, "SUPPER HERO", "Back at five", "#6d2492", "shut" ], [ 250, "NUTS AND DOLTS", "Car parts. Some fit", "#24243f", "car" ], [ 250, "YOLK'S ON YOU", "Caff. Full by nine", "#db6d24", "caff" ], [ 440, "THIS THAT AND THE OTHER", "Supermarket. Mostly the other", "#2449b6", "big" ], [ 430, "BROAD LANE FRYER", "Fish. Chips. Regret", "#db2424", "fry" ] ];
  let x = X;
  for (const [q, n, s, k, kind] of U) {
    rect(c, x + 6, 196, q - 12, 66, INK9);
    rect(c, x + 10, 200, q - 20, 58, k);
    rect(c, x + 10, 200, q - 20, 4, shade(k, .4));
    lettering(c, n, x + q / 2, 220, 38, "#ffffff", "Jersey 15", 0, q - 34);
    lettering(c, s, x + q / 2, 246, 23, k === "#24243f" ? "#ffdb49" : "#ffffb6", "Jersey 15", 0, q - 34);
    const a = x + 14, r = q - 28;
    if (kind === "shut") {
      shutters(c, a, 272, r, 180, "#a4304c");
      poster9(c, a + 66, 306);
    } else {
      const f = kind === "big" ? "#2449b6" : kind === "fry" ? "#6d3434" : "#49496d", g = r - 86;
      rect(c, a, 272, r, 180, INK9);
      rect(c, a + 4, 276, r - 8, 176, f);
      win9(c, a + 14, 286, g - 14, kind === "fry" ? 92 : 112, kind === "big" ? 3 : 2, f, "#34406d");
      rect(c, a + 6, 418, g, 30, shade(f, -.3));
      const d = a + g + 12;
      rect(c, d, 282, 64, 170, INK9);
      rect(c, d + 5, 288, 54, 164, "#dbffff");
      poly(c, "#ffffff", d + 14, 288, d + 28, 288, d + 14, 452, d + 5, 452, d + 5, 400);
      rect(c, d + 5, 372, 54, 7, f);
      if (kind === "big") {
        goods9(c, a + 14, 320, g - 14);
        for (let i = 1; i < 3; i++) rect(c, a + 14 + (g - 14) * i / 3 - 3, 286, 6, 112, f);
      }
      if (kind === "caff") {
        person(c, a + 50, 316, "#db4992", "#f0b890");
        rect(c, a + 14, 380, g - 14, 18, "#ffffff");
      }
      if (kind === "car") for (let i = 0; i < 3; i++) {
        dot(c, a + 36 + i * 44, 364, 22, "#24243f");
        dot(c, a + 36 + i * 44, 364, 13, "#dbdbf0");
      }
      if (kind === "fry") {
        rect(c, a + 6, 392, g, 56, "#4a2a2a");
        placard(c, a + 200, 296, 100, 66, "#ffffff", INK9, [ [ "CHIPS", "#db2424", 28 ], [ "AND CHIPS", INK9, 24 ] ], 0);
        stander(c, a + 80, 452, {
          skin: "#ffc8a8",
          top: "#ffffff",
          apron: "#ffffff",
          beanie: "#ffffff"
        }, 1, .8);
        rect(c, a + 6, 392, 160, 56, "#4a2a2a");
      }
    }
    rect(c, x + q - 5, 194, 11, 258, INK9);
    rect(c, x + q - 2, 194, 5, 258, "#db9292");
    x += q;
  }
  for (const [a, f] of [ [ 190, 1 ], [ 222, 1 ], [ 258, -1 ], [ 700, 1 ], [ 742, -1 ], [ 1120, 1 ], [ 1420, -1 ], [ 1450, 1 ] ]) {
    c.save();
    c.translate(a, 58);
    c.scale(f, 1);
    mark(c, INK9, 3, -2, -2, -2, 4);
    shape(c, "#8a8aa8", INK9, -16, -4, -8, -14, 4, -13, 11, -24, 15, -18, 12, -10, 8, -4, 0, 0, -16, -4);
    rect(c, 14, -19, 5, 3, "#ffb600");
    c.restore();
  }
  rect(c, 0, 440, W, 12, "#b6b6c4");
  hatchback(c, 1e3, 450, .5, "#24243f");
  rect(c, 1078, 330, 60, 17, INK9);
  rect(c, 1081, 333, 54, 11, "#ffb600");
  lettering(c, "TAXI", 1108, 339, 19, INK9);
  for (const a of [ 90, 1560 ]) {
    rect(c, a, 330, 10, 122, INK9);
    rect(c, a + 3, 332, 4, 120, "#dbdbf0");
  }
  nameplate(c, W - 200, 396, "BROAD LANE", 200);
  railings(c, 60, 200, 372);
  puddle9(c, W, 21);
}

function parkBrow(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 7e3);
  const X = 70, w = W - 200;
  rect(c, X - 6, -6, w + 12, 458, INK9);
  bricks(c, X, 0, w, 262, BRICK9, "#5a2c30");
  rect(c, X - 10, -12, w + 20, 18, "#8a8aa4");
  for (let i = 0; i < 9; i++) for (const y of [ 34, 146 ]) {
    const x = X + 34 + i * 140;
    win9(c, x, y, i % 3 === 2 ? 70 : 84, 62, 2);
    if ((i * 3 + y) % 7 === 2) {
      dot(c, x + 112, y + 74, 15, INK9);
      dot(c, x + 112, y + 74, 11, "#dbdbf0");
      mark(c, INK9, 3, x + 112, y + 74, x + 98, y + 64);
    }
  }
  for (const x of [ X + 420, X + 860 ]) for (let j = 0; j < 9; j++) {
    rect(c, x, 6 + j * 28, 8, 20, INK9);
  }
  rect(c, X, 254, w, 14, INK9);
  rect(c, X, 257, w, 7, "#dbdbf0");
  rect(c, X, 268, w, 184, "#34344e");
  rect(c, X, 268, w, 24, "#24243f");
  const U = [ [ 330, "TAN AND DELIVER", "Tans. One colour", "#db4992", 1 ], [ 400, "INCONVENIENCE STORE", "Never got what you want", "#db6d24", 0 ], [ 300, "SOFA SO GOOD", "Slight smell", "#246d49", 1 ], [ 270, "BLIND LUCK", "Blinds. Not great ones", "#6d2434", 1 ] ];
  let x = X;
  for (const [q, n, s, k, shut] of U) {
    rect(c, x + 14, 276, q - 28, 54, INK9);
    rect(c, x + 18, 280, q - 36, 46, k);
    lettering(c, n, x + q / 2, 295, 32, "#ffffff", "Jersey 15", 0, q - 46);
    lettering(c, s, x + q / 2, 316, 21, "#ffffb6", "Jersey 15", 0, q - 44);
    if (shut) shutters(c, x + 18, 334, q - 36, 118, shade(k, -.25)); else {
      rect(c, x + 18, 334, q - 36, 118, "#dbffff");
      goods9(c, x + 24, 340, 200);
      rect(c, x + 24, 418, 200, 34, k);
      rect(c, x + 238, 338, 80, 114, INK9);
      rect(c, x + 243, 343, 70, 109, "#92dbff");
      rect(c, x + 275, 343, 6, 109, "#ffffff");
      rect(c, x + 324, 338, 48, 114, k);
      placard(c, x + 328, 346, 40, 44, "#ffffff", INK9, [ [ "NO", INK9, 21 ], [ "MILK", INK9, 21 ] ], 0);
    }
    rect(c, x - 9, 268, 20, 184, INK9);
    rect(c, x - 6, 268, 14, 184, "#b63434");
    rect(c, x - 6, 268, 4, 184, "#ff6d49");
    x += q;
  }
  rect(c, X + w - 14, 268, 20, 184, "#b63434");
  poster9(c, X + 1100, 346, .72);
  hatchback(c, 96, 450, .5, "#db2424");
  hatchback(c, 830, 450, .5, "#c4c4d8");
  for (let i = 0; i < 9; i++) {
    const a = 390 + i * 48;
    if (a > 780) break;
    rect(c, a, 392, 14, 60, INK9);
    rect(c, a + 3, 396, 5, 54, "#49496d");
    rect(c, a, 402, 14, 6, "#ffffff");
  }
  nameplate(c, W - 170, 392, "PARK BROW", 180);
  puddle9(c, W, 31);
}

const posts9 = (c, a, b, ks) => {
  for (let x = a, i = 0; x < b; x += 62, i++) {
    const k = ks[i % 2];
    rect(c, x - 3, 386, 30, 68, INK9);
    rect(c, x, 389, 24, 63, k);
    rect(c, x, 389, 7, 63, shade(k, .4));
    rect(c, x + 18, 389, 6, 63, shade(k, -.3));
  }
};

function kingfisher(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 8800);
  tree(c, 60, 420, 340, "#6d4a3c");
  const x = 150, y = 424;
  slate9(c, "#b65a4c", 1010, 214, 1040, 150, 1390, 150, 1420, 214);
  rect(c, 1010, 206, 410, y - 206, INK9);
  bricks(c, 1015, 214, 400, 100, BRICK9, "#5a2c30");
  for (let i = 0; i < 4; i++) win9(c, 1040 + i * 92, 236, 60, 44, 1);
  rect(c, x - 5, 108, 510, y - 108, INK9);
  rect(c, x, 114, 500, y - 114, "#f0e4c0");
  dots7(c, x, 250, 500, 60, "#c8b890", 0, .5);
  poly(c, INK9, x - 34, 118, x + 250, 62, x + 640, 14, x + 640, 40);
  poly(c, "#24b68c", x - 26, 110, x + 250, 64, x + 632, 18, x + 632, 26, x + 250, 76, x - 20, 118);
  poly(c, INK9, x + 250, 74, x + 640, 30, x + 790, 124, x + 790, y, x + 250, y);
  poly(c, "#f0e4c0", x + 255, 124, x + 785, 124, x + 785, y, x + 255, y);
  c.save();
  c.beginPath();
  c.moveTo(x + 255, 80);
  c.lineTo(x + 640, 37);
  c.lineTo(x + 785, 126);
  c.lineTo(x + 785, 132);
  c.lineTo(x + 255, 132);
  c.closePath();
  c.clip();
  bricks(c, x + 250, 30, 540, 110, BRICK9, "#5a2c30");
  c.restore();
  mark(c, "#6d2434", 11, x + 640, 34, x + 790, 124);
  bricks(c, x + 255, 84, 150, 178, BRICK9, "#5a2c30");
  rect(c, x + 262, 118, 136, 78, INK9);
  rect(c, x + 266, 122, 128, 70, "#6d2434");
  lettering(c, "The", x + 330, 138, 26, "#ffdb49");
  lettering(c, "KINGFISHER", x + 330, 166, 36, "#ffdb49", "Jersey 15", 0, 120);
  {
    const u = x + 330, v = 98;
    shape(c, "#24b6db", INK9, u - 30, v + 8, u - 14, v - 14, u + 4, v - 8, u + 18, v - 20, u + 26, v - 6, u + 22, v + 8, u - 2, v + 12, u - 14, v + 18, u - 30, v + 8);
    shape(c, "#ff9224", null, u - 8, v + 8, u + 8, v + 2, u + 20, v + 2, u + 14, v + 12, u - 8, v + 8);
    poly(c, INK9, u + 24, v - 8, u + 50, v - 4, u + 24, v);
    dot(c, u + 18, v - 6, 3, INK9);
  }
  for (let i = 0; i < 7; i++) win9(c, x + 432 + i * 48, 150, 26, 40, 1);
  rect(c, x + 470, 210, 250, 54, INK9);
  rect(c, x + 474, 214, 242, 46, "#6d2434");
  lettering(c, "THE KINGFISHER", x + 595, 238, 38, "#ffdb49", "Jersey 15", 0, 230);
  win9(c, x + 44, 300, 130, 74, 3);
  rect(c, x + 196, 318, 50, y - 318, INK9);
  rect(c, x + 201, 323, 40, y - 323, "#924949");
  rect(c, x + 250, 270, 790, y - 270, INK9);
  rect(c, x + 254, 286, 782, y - 286, "#ffffff");
  for (let j = 0; j < 9; j++) for (let i = 0; i < 26; i++) {
    const a = x + 256 + i * 30 + (j & 1) * 14;
    rect(c, a, 288 + j * 15, 27, 12, (i * 7 + j * 5) % 4 ? "#e8e4dc" : "#c4c0c4");
  }
  rect(c, x + 246, 268, 798, 18, "#6d2434");
  rect(c, x + 246, 268, 798, 4, "#b65a5a");
  rect(c, x + 330, 306, 76, y - 306, INK9);
  rect(c, x + 336, 312, 64, y - 312, "#b63434");
  win9(c, x + 470, 312, 200, 66, 4);
  flag9(c, x + 700, 300, 148, 82, "#db2424", [ "SOUTHDENE", "REDS" ]);
  flag9(c, x + 866, 300, 150, 82, "#db2424", [ "THE NEXT", "ROUND" ]);
  rect(c, x + 560, -30, 7, 80, INK9);
  poly(c, INK9, x + 566, -30, x + 636, -18, x + 566, 10);
  poly(c, "#db2424", x + 568, -26, x + 626, -17, x + 568, 5);
  for (const u of [ 1160, 1330 ]) bench9(c, u, 440);
  fan9(c, 575, REDS, 4, 1);
  fan9(c, 600 + 40, REDS, 0, -1);
  fan9(c, 1200, REDS, 3, 1);
  fan9(c, 1262, REDS, 2, -1);
  fan9(c, 1366, REDS, 1, -1);
  posts9(c, 20, 540, [ "#db2424", "#ffffff" ]);
  posts9(c, 700, 1080, [ "#db2424", "#ffffff" ]);
  poster9(c, x + 80, 156, .8);
}

function falcon(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 10400);
  tree(c, 1310, 420, 350, "#6d4a3c");
  const y = 426, B = "#2449b6";
  rect(c, 150, 96, 520, 330, INK9);
  bricks(c, 155, 104, 510, 320, BROWN9, "#5a3c34");
  poly(c, INK9, 124, 104, 190, 34, 640, 34, 706, 104);
  poly(c, "#49b692", 134, 98, 194, 40, 636, 40, 696, 98);
  for (let i = 0; i < 12; i++) mark(c, "#2f8a6d", 3, 198 + i * 38, 42, 160 + i * 45, 97);
  rect(c, 120, 98, 590, 14, INK9);
  rect(c, 124, 100, 582, 8, "#ffffff");
  chimney9(c, 588, -6);
  for (let i = 0; i < 3; i++) win9(c, 196 + i * 146, 136, 104, 58, 4);
  rect(c, 140, 226, 440, 200, INK9);
  rect(c, 146, 246, 428, 180, "#5a4a44");
  rect(c, 132, 222, 456, 26, INK9);
  rect(c, 136, 226, 448, 15, "#ffffff");
  for (let i = 0; i < 14; i++) rect(c, 160 + i * 18, 248, 10, 26, i % 2 ? "#ffffff" : B);
  for (const u of [ 146, 300, 440, 562 ]) rect(c, u, 246, 13, 180, "#dbb692");
  rect(c, 320, 290, 100, 136, INK9);
  rect(c, 326, 296, 88, 130, "#6d6d92");
  rect(c, 368, 296, 5, 130, INK9);
  win9(c, 178, 306, 104, 72, 2);
  placard(c, 470, 296, 78, 98, "#24305e", INK9, [ [ "FREE", "#ffffff", 28 ], [ "POOL", "#ffffff", 28 ], [ "No water", "#ffdb49", 20 ] ], 0);
  poly(c, INK9, 548, 210, 850, 110, 1156, 210, 1156, 446, 556, 446);
  c.save();
  c.beginPath();
  c.moveTo(562, 214);
  c.lineTo(850, 120);
  c.lineTo(1148, 214);
  c.lineTo(1148, 440);
  c.lineTo(562, 440);
  c.closePath();
  c.clip();
  rect(c, 560, 110, 600, 340, "#8a92a8");
  rect(c, 560, 366, 600, 80, "#5a6484");
  for (let i = 0; i < 20; i++) rect(c, 570 + i * 30, 366, 3, 80, "#49496d");
  c.restore();
  for (const [a, b, p, q] of [ [ 540, 216, 850, 113 ], [ 850, 113, 1166, 216 ] ]) {
    mark(c, INK9, 25, a, b, p, q);
    mark(c, "#ffffff", 15, a, b, p, q);
  }
  lettering(c, "THE FALCON", 853, 204, 74, INK9, "Jersey 15", "#dbdbf0", 440);
  for (const u of [ 630, 1078 ]) {
    rect(c, u - 14, 198, 28, 34, INK9);
    rect(c, u - 9, 204, 18, 22, "#ffffb6");
  }
  win9(c, 640, 250, 430, 96, 6);
  rect(c, 640, 296, 430, 6, "#ffffff");
  for (const u of [ 560, 1134 ]) rect(c, u, 226, 16, 220, "#dbb692");
  {
    const u = 853, v = 158;
    shape(c, "#6d4949", INK9, u - 48, v - 14, u - 20, v - 12, u, v, u + 20, v - 12, u + 48, v - 14, u + 26, v + 8, u + 7, v + 10, u, v + 26, u - 7, v + 10, u - 26, v + 8, u - 48, v - 14);
    dot(c, u, v - 5, 7, INK9);
    dot(c, u, v - 5, 4.6, "#ffffff");
    poly(c, "#ffb600", u + 3, v - 6, u + 11, v - 2, u + 3, v);
  }
  rect(c, 60, 176, 9, 276, INK9);
  rect(c, 62, 178, 4, 272, "#dbdbf0");
  rect(c, 22, 176, 88, 100, INK9);
  rect(c, 27, 181, 78, 90, "#ffffff");
  lettering(c, "THE", 66, 200, 26, INK9);
  lettering(c, "FALCON", 66, 224, 30, INK9, "Jersey 15", 0, 74);
  lettering(c, "Est. ages ago", 66, 252, 19, "#6d6d92", "Jersey 15", 0, 74);
  flag9(c, 690, 382, 150, 60, B, [ "SOUTHDENE", "BLUES" ]);
  flag9(c, 880, 382, 160, 60, B, [ "ONE DAY", "THIS YEAR" ]);
  bench9(c, 200, 446);
  fan9(c, 346, BLUES, 0, 1);
  fan9(c, 412, BLUES, 5, -1);
  fan9(c, 610, BLUES, 4, 1);
  fan9(c, 1086, BLUES, 1, 1);
  fan9(c, 1150, BLUES, 7, -1);
  for (let i = 0; i < 6; i++) {
    const a = 1190 + i * 40;
    rect(c, a, 400, 20, 52, INK9);
    rect(c, a + 3, 403, 14, 49, "#b69c84");
  }
  puddle9(c, W, 41);
}

const tower9 = (c, x, w, n, k) => {
  const h = 17, top = 376 - n * h;
  rect(c, x - 3, top - 12, w + 6, n * h + 14, "#49496d");
  rect(c, x, top - 8, w, n * h + 8, k ? "#b67c6d" : "#c4886d");
  rect(c, x, top - 8, w * .2, n * h + 8, "#9292b6");
  rect(c, x + w * .3, top - 26, w * .3, 18, "#926d6d");
  for (let j = 0; j < n; j++) {
    rect(c, x + w * .2, top + j * h, w * .8, 4.5, "#f0f0f0");
    for (let i = 0; i < 5; i++) rect(c, x + w * (.27 + i * .145), top + j * h + 6, w * .08, 8, i === 2 ? "#dbdbdb" : "#49689c");
  }
};

function wignall(c, W) {
  for (const [x, w, n, k] of [ [ 330, 92, 15, 0 ], [ 452, 92, 15, 1 ], [ 610, 100, 17, 0 ], [ 1560, 96, 16, 1 ], [ 1720, 96, 17, 0 ] ]) tower9(c, x, w, n, k);
  for (let i = 0; i < W / 46; i++) {
    const x = i * 46, y = 330 + i * 7 % 5;
    rect(c, x, y, 44, 30, i % 5 ? "#dbdbc4" : "#c4886d");
    poly(c, "#6d6d84", x - 3, y + 2, x + 6, y - 14, x + 38, y - 14, x + 47, y + 2);
    rect(c, x + 28, y - 22, 7, 10, "#924949");
    rect(c, x + 8, y + 9, 8, 8, "#49689c");
    rect(c, x + 27, y + 9, 8, 8, "#49689c");
  }
  meadow(c, W, 12e3);
  for (const [x, h] of [ [ 90, 330 ], [ 1360, 310 ], [ 1940, 350 ] ]) tree(c, x, 416, h, "#6d4a3c");
  daisies(c, W, 9);
  poly(c, INK9, 500, 452, 560, 398, 1210, 398, 1270, 452);
  poly(c, "#7c7c90", 510, 452, 566, 402, 1204, 402, 1258, 452);
  const pipe = (x, s, k) => {
    const P = (a, b) => [ x + a * s, b ];
    poly(c, INK9, ...P(-6, 446), ...P(-6, 244), ...P(76, 244), ...P(76, 446));
    poly(c, k, ...P(0, 440), ...P(0, 252), ...P(68, 252), ...P(68, 440));
    c.beginPath();
    c.moveTo(...P(70, 254));
    c.quadraticCurveTo(...P(86, 428), ...P(230, 444));
    c.lineTo(...P(0, 446));
    c.lineTo(...P(0, 254));
    c.closePath();
    c.fillStyle = INK9;
    c.fill();
    c.beginPath();
    c.moveTo(...P(64, 262));
    c.quadraticCurveTo(...P(80, 424), ...P(200, 438));
    c.lineTo(...P(6, 438));
    c.lineTo(...P(6, 262));
    c.closePath();
    c.fillStyle = k;
    c.fill();
    c.lineWidth = 9;
    c.strokeStyle = "#db8a49";
    c.beginPath();
    c.moveTo(...P(69, 256));
    c.quadraticCurveTo(...P(86, 424), ...P(222, 442));
    c.stroke();
    for (let i = 0; i < 6; i++) {
      const [a] = P(4 + i * 13, 0);
      rect(c, a - 2, 180, 6, 66, INK9);
    }
    for (const y of [ 176, 208 ]) rect(c, Math.min(...[ P(-4, 0)[0], P(74, 0)[0] ]), y, 78, 7, INK9);
  };
  pipe(570, 1, "#34508a");
  pipe(1200, -1, "#6d2492");
  rect(c, 818, 384, 140, 62, INK9);
  poly(c, INK9, 760, 448, 822, 384, 960, 384, 1020, 448);
  poly(c, "#b6b6c4", 772, 443, 826, 390, 954, 390, 1006, 443);
  c.save();
  c.translate(888, 418);
  c.rotate(-.04);
  lettering(c, "NO NO", 0, 0, 50, "#db2449", "Jersey 15", "#ffffff", 150);
  c.restore();
  c.save();
  c.translate(618, 352);
  c.rotate(-.12);
  lettering(c, "OI", 0, 0, 58, "#ffdb49", "Jersey 15", INK9, 60);
  c.restore();
  lettering(c, "YES", 1160, 350, 40, "#92ff92", "Jersey 15", INK9, 60);
  stander(c, 612, 252, {
    skin: "#f0b890",
    top: "#db6d24",
    beanie: "#24243f",
    legs: "#34344e"
  }, 1, .62);
  stander(c, 1164, 252, {
    skin: "#ffc8a8",
    top: "#24b6b6",
    hair: "tail",
    legs: "#6d4949"
  }, -1, .62);
  floodlight(c, 1290, 60);
  rect(c, 1285, 78, 10, 360, "#6d6d92");
  for (const [a, w] of [ [ 0, 210 ], [ 300, 130 ] ]) {
    for (let i = 0; i <= w; i += 14) rect(c, a + i, 366, 5, 86, "#246d49");
    for (const v of [ 368, 432 ]) rect(c, a, v, w, 7, "#1c4a34");
  }
  placard(c, 340, 250, 160, 86, "#246d49", "#ffffff", [ [ "WIGNALL PARK", "#ffffff", 28 ], [ "Ball games fine", "#ffdb49", 23 ], [ "Cage fights less so", "#ffdb49", 21 ] ]);
  bench9(c, 1480, 446);
  litterBin(c, 1700);
}

function parkBrowPub(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 14200);
  const y = 430, CR = [ "#f4e8c4", "#ecdcb4", "#fff4d8", "#ffffff" ], x = 130;
  rect(c, 1060, 60, 240, 392, INK9);
  bricks(c, 1066, 66, 228, 386, BRICK9, "#5a2c30");
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) win9(c, 1090 + i * 104, 96 + j * 104, 66, 50, 2);
  rect(c, x + 230, 144, 640, y - 144, INK9);
  bricks(c, x + 236, 150, 628, y - 150, CR, "#d8c494");
  slate9(c, "#6d7c7c", x + 150, 34, x + 800, 34, x + 896, 156, x + 220, 156);
  rect(c, x + 226, 150, 672, 12, INK9);
  poly(c, INK9, x - 6, y, x - 6, 168, x + 130, 18, x + 266, 168, x + 266, y);
  c.save();
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x, 170);
  c.lineTo(x + 130, 28);
  c.lineTo(x + 260, 170);
  c.lineTo(x + 260, y);
  c.closePath();
  c.clip();
  bricks(c, x, 20, 260, y - 20, CR, "#d8c494");
  c.restore();
  for (const [a, b, p, q] of [ [ x - 24, 186, x + 130, 16 ], [ x + 130, 16, x + 284, 186 ] ]) mark(c, INK9, 17, a, b, p, q);
  lettering(c, "The", x + 118, 98, 40, INK9, "Shrikhand");
  lettering(c, "Park Brow", x + 130, 138, 46, INK9, "Shrikhand", 0, 200);
  win9(c, x + 88, 178, 84, 56, 2, "#ffffff");
  rect(c, x - 10, 262, 284, 12, INK9);
  for (const u of [ 40, 72 ]) rect(c, x + u, 274, 17, y - 284, INK9);
  rect(c, x + 132, 274, 92, y - 274, INK9);
  rect(c, x + 142, 286, 72, y - 286, "#34344e");
  rect(c, x + 175, 286, 5, y - 286, INK9);
  dot(c, x + 168, 356, 4, "#ffdb49");
  for (let i = 0; i < 5; i++) win9(c, x + 306 + i * 112, 180, 62, 56, 1, "#ffffff");
  rect(c, x + 296, 262, 420, y - 262, INK9);
  for (let i = 0; i < 5; i++) win9(c, x + 314 + i * 82, 314, 58, 70, 1, "#ffffff");
  rect(c, x + 340, 246, 330, 54, INK9);
  rect(c, x + 345, 251, 320, 44, "#34344e");
  lettering(c, "The Park Brow", x + 505, 275, 36, "#ffffff", "Shrikhand", 0, 290);
  for (const u of [ 380, 505, 630 ]) {
    mark(c, INK9, 5, x + u, 246, x + u + 10, 230, x + u + 14, 240);
  }
  rect(c, x + 730, 282, 190, y - 282, INK9);
  rect(c, x + 736, 294, 178, y - 294, "#fff4d8");
  for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) rect(c, x + 738 + i * 30 + (j & 1) * 12, 298 + j * 18, 25, 14, (i + j * 2) % 3 ? "#ecdcb4" : "#d8c494");
  rect(c, x - 8, y - 14, 930, 20, INK9);
  poster9(c, x + 780, 306, .84);
  rect(c, x + 566, 396, 0, 0, INK9);
  placard(c, 1010, 330, 104, 78, "#24243f", INK9, [ [ "OPEN", "#ffffff", 28 ], [ "When we", "#ffdb49", 22 ], [ "feel like it", "#ffdb49", 22 ] ]);
  bricks(c, 0, 408, 110, 44, BRICK9, "#5a2c30");
  rect(c, -4, 398, 118, 13, INK9);
  rect(c, -4, 401, 115, 7, "#dbdbf0");
  fan9(c, 700, REDS, 6, 1);
  fan9(c, 776, BLUES, 3, -1);
  for (let i = 0; i < 20; i++) mark(c, i % 3 ? "#2f7c40" : "#6db650", 4, 420 + speck(i, 6) * 260, 452, 416 + speck(i, 6) * 266, 434 - speck(i, 8) * 10);
  puddle9(c, W, 51);
}

function leisure(c, W) {
  hedgerow(c, W, 330, 15800);
  grass9(c, 0, 130, 396, 5);
  rect(c, 120, 404, W, 50, "#c4b4b4");
  for (let i = 0; i < 30; i++) rect(c, 130 + i * 50, 404, 2.5, 48, "#9c8c94");
  rect(c, 130, 426, W, 2.5, "#9c8c94");
  const L = 110, R = 900, y = 414, top = u => 66 - Math.sin(u * Math.PI) * 74;
  rect(c, R - 30, 128, W - R + 40, y - 128, INK9);
  poly(c, INK9, R - 30, 150, W + 10, 84, W + 10, 140, R - 30, 180);
  poly(c, "#dbdbe8", R - 30, 158, W + 10, 92, W + 10, 340, R - 30, 340);
  for (let j = 0; j < 6; j++) rect(c, R - 30, 186 + j * 26, W, 2.5, "#a4a4bc");
  rect(c, R + 210, 176, 340, 54, "#49496d");
  poly(c, "#92b6db", R + 230, 176, R + 290, 176, R + 260, 230, R + 200, 230);
  rect(c, R - 30, 336, W, y - 336, "#c8a894");
  for (let j = 0; j < 4; j++) rect(c, R - 30, 340 + j * 19, W, 2.5, "#a08478");
  placard(c, R + 330, 260, 190, 56, "#6d2492", INK9, [ [ "SWIM. GYM. CRY", "#ffffff", 28 ], [ "Ask about our cages", "#ffdb49", 22 ] ], 0);
  const drum = (g, k) => {
    c.beginPath();
    c.moveTo(L - g, y);
    for (let i = 0; i <= 30; i++) c.lineTo(L - g + (R - L + g * 2) * i / 30, top(i / 30) - g);
    c.lineTo(R + g, y);
    c.closePath();
    c.fillStyle = k;
    c.fill();
  };
  drum(8, INK9);
  drum(3, "#8a8aa4");
  c.save();
  c.beginPath();
  c.moveTo(L, y);
  for (let i = 0; i <= 30; i++) c.lineTo(L + (R - L) * i / 30, top(i / 30) + 7);
  c.lineTo(R, y);
  c.closePath();
  c.clip();
  for (let i = 0; i < 40; i++) {
    const u = i / 40, a = Math.sin(u * Math.PI);
    rect(c, L + (R - L) * u, -20, (R - L) / 40 + 1, 440, u < .12 ? "#924440" : u < .28 ? "#a84e40" : u < .7 ? "#c45c48" : u < .88 ? "#a84e40" : "#843c3c");
  }
  for (const u of [ .18, .42, .66, .86 ]) rect(c, L + (R - L) * u, -20, 3, 370, "#843c3c");
  rect(c, L, 338, R - L, 90, "#dbc4b0");
  for (let j = 0; j < 5; j++) {
    rect(c, L, 340 + j * 16, R - L, 2.5, "#b09c90");
    for (let i = 0; i < 26; i++) rect(c, L + i * 32 + (j & 1) * 16, 340 + j * 16, 2.5, 16, "#b09c90");
  }
  c.restore();
  "KIRKBY LEISURE CENTRE".split("").forEach((s, i, a) => {
    const u = .13 + i / a.length * .74;
    lettering(c, s, L + (R - L) * u, 92 - Math.sin(u * Math.PI) * 24, 58, "#ffffff", "Jersey 15", "#6d2c34");
  });
  for (const u of [ .12, .27, .42, .57, .72, .87 ]) win9(c, L + (R - L) * u - 13, 150, 26, 74, 1, "#6d6d92");
  for (const [u, k, a, b] of [ [ 170, "#ffdb49", "NOODLE CLUB", "Bring a noodle" ], [ 336, "#24b6b6", "SPIN", "Then a sit down" ] ]) placard(c, u, 256, 140, 52, k, INK9, [ [ a, INK9, 27 ], [ b, INK9, 21 ] ], 0);
  rect(c, 520, 238, 330, 42, INK9);
  rect(c, 525, 243, 320, 32, "#dbdbe8");
  rect(c, 548, 278, 280, y - 268, INK9);
  rect(c, 556, 284, 264, 36, "#5a5a74");
  lettering(c, "Welcome. Wipe your feet", 688, 303, 25, "#ffffff", "Jersey 15", 0, 240);
  for (const [u, w] of [ [ 560, 74 ], [ 640, 48 ], [ 692, 48 ], [ 746, 70 ] ]) {
    rect(c, u, 326, w, y - 322, "#49689c");
    poly(c, "#b6dbff", u + w * .3, 326, u + w * .6, 326, u + w * .3, y + 4, u, y + 4, u, 390);
  }
  rect(c, 540, 278, 14, y - 268, "#6d6d84");
  rect(c, 822, 278, 14, y - 268, "#6d6d84");
  poster9(c, 575, 336, .5);
  litterBin(c, 1010);
  bike(c, 1100, 446, "#db2449");
  bike(c, 1220, 446, "#2449b6");
  nameplate(c, 10, 392, "CAGES THIS WAY", 100);
  puddle9(c, W, 61, 3);
}

const CAGE9 = {
  at: 15e3,
  from: 90,
  to: 1810
};

function theCages(c, W) {
  hedgerow(c, W, 330, 17300);
  rect(c, 0, 396, W, 56, "#8a8a9c");
  for (const x of [ 30, 940, 1850 ]) {
    rect(c, x - 9, -20, 22, 472, INK9);
    rect(c, x - 5, -20, 13, 470, "#8a8aa4");
    rect(c, x - 5, -20, 4, 470, "#dbdbf0");
    rect(c, x - 44, -26, 92, 34, INK9);
    for (const u of [ -38, 4 ]) rect(c, x + u, -20, 38, 22, "#ffffdb");
  }
}

function lastBit9(c, W) {
  hedgerow(c, W, 330, 19200);
  grass9(c, 0, W, 392, 11);
  path9(c, 0, W, 428);
  wood9(c, 0, 180);
  placard(c, 350, 214, 220, 112, "#24408c", "#ffffff", [ [ "KIRKBY STATION", "#ffffff", 34 ], [ "That way", "#ffdb49", 28 ], [ "Really this time", "#ffdb49", 26 ] ]);
  busStop(c, 610, [ "15A", "217" ]);
  tree(c, 240, 410, 300, "#6d4a3c");
}

function under9(c, X0) {
  const a = CAGE9.at + CAGE9.from - X0, z = CAGE9.at + CAGE9.to - X0;
  if (a >= 1460 || z <= -60) return;
  c.save();
  c.beginPath();
  c.moveTo(a, 440);
  c.lineTo(z, 440);
  c.lineTo(z - 68, 641);
  c.lineTo(a - 68, 641);
  c.closePath();
  c.clip();
  rect(c, -80, 438, 1560, 204, "#49b649");
  for (let i = 0; i < 500; i++) rect(c, speck(i + X0, 7.77) * 1400, 440 + speck(i + X0, 3.1) * 198, 5, 2.5, i % 3 ? "#499249" : "#92db49");
  for (let i = 0; i < 160; i++) rect(c, speck(i + X0, 2.3) * 1400, 440 + speck(i + X0, 6.1) * 198, 2.5, 2.5, "#246d49");
  const w9 = "#dbdbf0";
  rect(c, -80, 462, 1560, 5, w9);
  rect(c, -80, 622, 1560, 5, w9);
  const m = (a + z) / 2;
  poly(c, w9, m - 8, 462, m - 3, 462, m - 57, 626, m - 63, 626);
  c.lineWidth = 5;
  c.strokeStyle = w9;
  c.beginPath();
  c.ellipse(m - 34, 544, 150, 58, 0, 0, TAU);
  c.stroke();
  for (const u of [ a + 6, z - 14 ]) poly(c, w9, u - 6, 462, u, 462, u - 54, 626, u - 61, 626);
  c.restore();
}

MAPS.push(lay([ [ 1500, theSemis, [], {
  place: [ "Southdene", "Not a clue how you got here" ],
  from: 40
} ], [ 1200, theFlats, [], {
  posts: []
} ], [ 1200, theTerrace, [], {} ], [ 1800, broadLane, [], {
  setts: 1,
  place: [ "Broad Lane", "Shops. Pigeons. Shops" ],
  from: 40
} ], [ 1500, parkBrow, [], {
  place: [ "Park Brow Shops", "Keep an eye out for celebrities" ],
  from: 40
} ], [ 1500, kingfisher, [], {
  place: [ "The Kingfisher", "Red half this way" ],
  from: 40
} ], [ 1400, falcon, [], {
  place: [ "The Falcon", "Blue half this way" ],
  from: 40
} ], [ 2100, wignall, [], {
  place: [ "Wignall Park", "Mind the ramps" ],
  from: 40
} ], [ 1300, parkBrowPub, [], {
  place: [ "The Park Brow", "Any half you like" ],
  from: 40
} ], [ 1500, leisure, [], {
  place: [ "Kirkby Leisure Centre", "Towels two pound" ],
  from: 40
} ], [ 1900, theCages, [], {
  place: [ "The cages", "Not five-a-side today" ],
  from: 40
} ], [ 900, lastBit9 ] ], {
  noLamp: [ [ 10050, 12250 ], [ 14900, 2e4 ] ],
  grass: [ 10110, 12190 ],
  under: under9
}));

Object.assign(FOES, {
  gail: {
    id: "gail",
    name: "For Sale Gail",
    hp: 42,
    speed: 3,
    power: .8,
    size: 1,
    build: .98,
    brain: "thrower",
    throws: "keys9",
    points: 420,
    lines: [ "Three beds, one careful owner!", "It has got POTENTIAL!", "Would you like a viewing?", "Off-street parking! Partly!", "You are lowering the prices, lad!" ],
    look: {
      skin: "#f0b890",
      hairCol: "#e8c04a",
      hair: "tail",
      coat: "blazer",
      top: "#db2449",
      trim: "#ffffff",
      legs: "#242449",
      shoes: "#242449"
    }
  },
  frank: {
    id: "frank",
    name: "Parcel Frank",
    hp: 44,
    speed: 3.3,
    power: .82,
    size: 1.02,
    build: 1.05,
    brain: "thrower",
    throws: "parcel9",
    points: 430,
    lines: [ "Sorry I missed you! Not this time!", "You need to sign for me FIST!", "This way up! Oops!", "I left it with a neighbour. YOU.", "It says fragile. So are you." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      cap: "#6d4924",
      top: "#926d49",
      trim: "#ffdb49",
      legs: "#6d4924",
      shoes: "#24243f"
    }
  },
  jan: {
    id: "jan",
    name: "Jogging Jan",
    hp: 40,
    speed: 4.3,
    power: .84,
    size: 1,
    build: .94,
    brain: "fast",
    slides: .6,
    points: 390,
    lines: [ "Coming through! PERSONAL BEST!", "Five K before breakfast!", "Do not stop me, I will seize up!", "My watch says fight!", "You are ruining me split times!" ],
    look: {
      skin: "#f0b890",
      hairCol: "#5a3020",
      hair: "tail",
      top: "#ff6d24",
      trim: "#ffff92",
      legs: "#242449",
      shoes: "#92ff49",
      track: 1
    }
  },
  roy: {
    id: "roy",
    name: "Red Roy",
    hp: 46,
    speed: 3.4,
    power: .92,
    size: 1.05,
    build: 1.2,
    brain: "fast",
    slides: .4,
    points: 440,
    lines: [ "Red half only, lad!", "This is OUR year! Every year!", "Me scarf has been washed ONCE.", "You sat in me lucky seat!", "I have named the dog after the back four." ],
    look: {
      skin: "#f0a890",
      hairCol: "#8a4a24",
      hair: "crop",
      beard: "short",
      top: "#db2424",
      trim: "#ffffff",
      hoops: "#ffffff",
      legs: "#49496d",
      shoes: "#ffffff"
    }
  },
  bluey: {
    id: "bluey",
    name: "Blue Lenny",
    hp: 46,
    speed: 3.4,
    power: .92,
    size: 1.02,
    build: 1.24,
    brain: "fast",
    slides: .4,
    points: 440,
    lines: [ "Blue half only, lad!", "We were ROBBED! In 1977!", "It is the hope that hurts. And me knee.", "You would not last ONE home game!", "I have cried on that very bench." ],
    look: {
      skin: "#ffbca4",
      hairCol: "#b6b6c4",
      hair: "thin",
      old: true,
      top: "#2449b6",
      trim: "#ffffff",
      hoops: "#ffffff",
      legs: "#49496d",
      shoes: "#ffffff"
    }
  },
  lorna: {
    id: "lorna",
    name: "Last Orders Lorna",
    hp: 48,
    speed: 3,
    power: .86,
    size: 1.02,
    build: 1.12,
    brain: "thrower",
    throws: "mat9",
    points: 450,
    lines: [ "We are SHUT! Drink up!", "You are BARRED! Whoever you are!", "Have you got no home to go to?", "Glasses, please! And teeth!", "Do not lean on that. I have wiped it." ],
    look: {
      skin: "#f0b890",
      hairCol: "#c0402c",
      hair: "bun",
      top: "#6d2492",
      trim: "#ffdb49",
      apron: "#242449",
      legs: "#242449",
      shoes: "#db2449"
    }
  },
  nate: {
    id: "nate",
    name: "Half Pipe Nate",
    hp: 44,
    speed: 3.8,
    power: .88,
    size: 1,
    build: .96,
    brain: "cue",
    arm: "skate9",
    points: 450,
    lines: [ "Do a kickflip! Go on!", "I am thirty-four and I can still ollie.", "You are stood on me ramp, man.", "Watch this! Nobody ever watches!", "Me mortgage does not define me!" ],
    look: {
      skin: "#ffbca4",
      hairCol: "#5a3020",
      hair: "crop",
      beard: "full",
      beanie: "#24b6b6",
      top: "#db4992",
      trim: "#ffffff",
      tee: 1,
      legs: "#6d6d92",
      shoes: "#ffffff"
    }
  },
  liam: {
    id: "liam",
    name: "Lifeguard Liam",
    hp: 56,
    speed: 3.2,
    power: .88,
    size: 1.06,
    build: 1.1,
    brain: "cue",
    arm: "noodle9",
    points: 480,
    lines: [ "NO RUNNING!", "No bombing! No heavy petting!", "Have you had a shower first?", "Red wristbands OUT!", "That is a VERRUCA waiting to happen!" ],
    look: {
      skin: "#f0b890",
      hairCol: "#241a20",
      hair: "crop",
      top: "#ffdb24",
      trim: "#db2424",
      tee: 1,
      shorts: "#ffffff",
      legs: "#db2424",
      shoes: "#ffffff"
    }
  },
  brenda: {
    id: "brenda",
    name: "Bench Press Brenda",
    hp: 108,
    speed: 2.3,
    power: 1.04,
    size: 1.1,
    build: 1.62,
    brain: "heavy",
    points: 600,
    lines: [ "I have warmed up on bigger than you.", "Is this your first time? Bend your knees.", "Three sets of YOU!", "Wipe him down after!", "Never skip leg day, love." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#241a20",
      hair: "tail",
      top: "#24b6b6",
      trim: "#242449",
      tee: 1,
      legs: "#242449",
      shoes: "#ff6db6",
      track: 1
    }
  },
  davey: {
    id: "davey",
    name: "Davey No No",
    boss: 1,
    nono: 1,
    hp: 340,
    hps: [ 220, 245, 300 ],
    speed: 3,
    power: .92,
    size: 1.12,
    build: 1.5,
    brain: "boss",
    points: 1e4,
    rains: [ "cup9", "mat9", "cup9" ],
    opens: "NO NO!",
    beaten: "No no no. No. ...Yes. Yes yes.",
    lines: [ "NO NO!", "NO! NO!", "No no no no no.", "NO NO NO!", "Nnnnnnno. NO." ],
    look: {
      skin: "#f0a890",
      hairCol: "#8a7a78",
      hair: "bald",
      jaw: 2,
      coat: "long",
      duffle: 1,
      hood: "down",
      grubby: 1,
      top: "#3c7a3a",
      trim: "#dbdbdb",
      legs: "#49496d",
      shoes: "#6d4924",
      sits: 1
    }
  }
});

Object.assign(FOE_HITS, {
  keys9: {
    s: 24,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "keys9"
  },
  parcel9: {
    s: 30,
    a: 2,
    r: 34,
    pose: "fling",
    kind: "shot",
    prop: "parcel9",
    toss: {
      r: 24,
      dmg: 10,
      push: 7,
      flat: 0
    }
  },
  mat9: {
    s: 20,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "mat9",
    fan: [ -.35, .35 ],
    toss: {
      dmg: 5
    }
  },
  mill: {
    s: 40,
    a: 96,
    r: 18,
    dmg: 7,
    stun: 18,
    push: 6,
    x: [ -74, 92 ],
    dz: 20,
    pose: "mill",
    kind: "mill",
    again: 24,
    armour: 1
  },
  belly: {
    s: 24,
    a: 9,
    r: 30,
    dmg: 11,
    push: 12,
    x: [ -10, 92 ],
    dz: 22,
    pose: "belly",
    down: 1,
    armour: 1,
    kind: "dash",
    speed: 6
  }
});

Object.assign(POSE, {
  mill0: [ -4, -97, -.12, 28, 0, -28, 0, 26, -58, -30, -56, -.08, 0 ],
  mill: [ 4, -95, .12, 34, 0, -30, 0, 60, 0, -60, 0, 0, 0 ],
  belly0: [ -10, -95, .1, 28, 0, -30, 0, -26, 28, -30, 20, .05, 0 ],
  belly: [ 20, -93, -.36, 40, 0, -34, 0, -34, 20, -44, 12, -.1, 0 ],
  idle_davey: [ 0, -95, -.03, 32, 0, -30, 0, 34, 30, -10, 42, 0, 0 ]
});

Object.assign(FOOD, {
  crumpet: 25,
  eggbanjo: 50,
  pancakes: 100
});

Object.assign(ARMS, {
  skate9: 8,
  noodle9: 9
});

HITS.skate9 = {
  s: 6,
  a: 5,
  r: 13,
  dmg: 17,
  push: 11,
  x: [ -10, 158 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.noodle9 = {
  s: 4,
  a: 5,
  r: 9,
  dmg: 11,
  push: 13,
  x: [ -10, 200 ],
  dz: 36,
  pose: "sweep",
  down: 1,
  swing: 1
};

WALKS.push({
  name: "Southdene",
  to: "Kirkby station",
  job: "Get home from Southdene",
  air: "early",
  len: 17800,
  shop: 17380,
  end: "walk",
  loud: 1,
  wakes: 1,
  cage: [ 15090, 16810 ],
  tour: [ "Get home from Southdene", "You went down in Tower Hill and woke up here. It is morning. Your head hurts." ],
  gates: [ {
    at: 800,
    quip: "semis",
    wave: [ [ "gail", 1, 0 ], [ "jan", -1, 60 ], [ "frank", 1, 200 ], [ "jan", 1, 340 ] ]
  }, {
    at: 2150,
    quip: "flats",
    wave: [ [ "frank", 1, 0 ], [ "jan", -1, 70 ], [ "gail", 1, 200 ], [ "jan", -1, 320 ] ]
  }, {
    at: 4850,
    quip: "broad",
    wave: [ [ "frank", 1, 0 ], [ "brenda", -1, 100 ], [ "jan", 1, 220 ], [ "gail", -1, 360 ] ]
  }, {
    at: 6400,
    quip: "stephen",
    wave: [ [ "jan", 1, 0 ], [ "gail", -1, 80 ], [ "brenda", 1, 220 ], [ "frank", 1, 380 ] ]
  }, {
    at: 7950,
    quip: "reds",
    wave: [ [ "roy", 1, 0 ], [ "roy", -1, 60 ], [ "lorna", 1, 200 ], [ "roy", 1, 340 ] ]
  }, {
    at: 9400,
    quip: "blues",
    wave: [ [ "bluey", 1, 0 ], [ "lorna", 1, 60 ], [ "bluey", -1, 180 ], [ "bluey", 1, 340 ] ]
  }, {
    at: 11050,
    quip: "park",
    wave: [ [ "nate", 1, 0 ], [ "jan", -1, 60 ], [ "nate", 1, 200 ], [ "brenda", -1, 360 ] ]
  }, {
    at: 12800,
    quip: "derby",
    wave: [ [ "roy", 1, 0 ], [ "bluey", -1, 0 ], [ "lorna", 1, 200 ], [ "roy", -1, 320 ], [ "bluey", 1, 340 ] ]
  }, {
    at: 14200,
    quip: "gym",
    wave: [ [ "liam", 1, 0 ], [ "brenda", -1, 80 ], [ "liam", 1, 240 ], [ "nate", -1, 380 ] ]
  }, {
    at: 15950,
    boss: 1,
    wave: [ [ "davey", 1, 30 ] ]
  } ],
  clutter: [ [ "sale9", 700, 14, "crumpet" ], [ "parcels9", 1040, 104, "crumpet" ], [ "maroon", 1330, 14, "" ], [ "parcels9", 1640, 104, "eggbanjo" ], [ "blue", 1960, 12, "crumpet" ], [ "sale9", 2360, 104, "noodle9" ], [ "grey", 2720, 14, "crumpet" ], [ "parcels9", 3100, 104, "eggbanjo" ], [ "maroon", 3440, 14, "" ], [ "bread9", 3960, 104, "crumpet" ], [ "bread9", 4300, 14, "eggbanjo" ], [ "parcels9", 4640, 104, "skate9" ], [ "blue", 4980, 12, "crumpet" ], [ "bread9", 5380, 104, "pancakes" ], [ "bread9", 5800, 14, "crumpet" ], [ "grey", 6100, 104, "eggbanjo" ], [ "parcels9", 6560, 14, "crumpet" ], [ "maroon", 6940, 104, "" ], [ "keg9", 7340, 14, "crumpet" ], [ "keg9", 7660, 104, "eggbanjo" ], [ "keg9", 8240, 14, "skate9" ], [ "blue", 8560, 104, "crumpet" ], [ "keg9", 8900, 14, "eggbanjo" ], [ "keg9", 9220, 104, "crumpet" ], [ "keg9", 9700, 14, "pancakes" ], [ "maroon", 10060, 104, "" ], [ "ball9", 10440, 14, "crumpet" ], [ "parcels9", 10820, 104, "eggbanjo" ], [ "ball9", 11260, 14, "noodle9" ], [ "grey", 11700, 104, "crumpet" ], [ "keg9", 12360, 14, "eggbanjo" ], [ "keg9", 12640, 104, "crumpet" ], [ "blue", 13120, 14, "skate9" ], [ "ball9", 13620, 104, "crumpet" ], [ "ball9", 13900, 14, "eggbanjo" ], [ "parcels9", 14460, 104, "pancakes" ], [ "ball9", 14800, 14, "crumpet" ], [ "ball9", 15620, 8, "eggbanjo" ], [ "keg9", 16260, 106, "eggbanjo" ] ],
  taunts: [ "I have had one hour's sleep and a brick.", "You are up early for a loser.", "Go back to bed, will you?", "I have not even had a brew yet.", "You fight like a wet weekend.", "Are you the welcome party? Awful.", "My headache hits harder than you.", "Is that your good tracksuit?", "Nice street. Shame about you.", "Come back when I can see straight.", "I have been knocked out by better.", "Morning. Do one." ],
  chat: {
    start: [ "Me head. Was that a BRICK?", "Why am I in somebody's begonias?", "Where am I? Who are YOU?" ],
    wave: [ "It's not even breakfast time.", "Can I wake up FIRST?", "Shush. I've got a bump.", "Who fights at this hour?", "Not so LOUD, lads." ],
    semis: [ "I'm not buying it. I just WOKE UP in it.", "Which way's the station, love?" ],
    flats: [ "Morning. Don't mind me. Concussed.", "Nice fence. Very brown." ],
    broad: [ "Twelve pigeons. No chips. Typical.", "Is ANYWHERE doing a brew?" ],
    stephen: [ "Was that Stephen Graham?" ],
    reds: [ "All red. And me dressed as ITALY.", "Who starts on the ale at EIGHT?" ],
    blues: [ "Pint of BITTER please barmaid, funny me." ],
    park: [ "Aren't yous a bit old for ramps?", "I had a skateboard once. ONCE." ],
    derby: [ "Reds AND blues? Who do I annoy first?", "Can't yous fight each OTHER?" ],
    gym: [ "I've never been in a gym on purpose.", "I'm not stopping. I've no trunks." ],
    boss: [ "So is your name Davey, or what?" ],
    haggle: [ "Are you ever going to stop?", "Do you want to talk about it?", "Is that a real duffle coat?", "Have you got any other words?", "Are you trying to take off?" ],
    whirl: [ "He's a fucking WINDMILL!", "Is he directing PLANES?", "Mind out! He's doing the arms!" ],
    puffed: [ "He's gone dizzy. NOW.", "Batteries have gone. Quick." ],
    hit: [ "Back to bed.", "That was me alarm clock.", "Good night. Again.", "Snooze button.", "Back under the duvet." ],
    pizza: [ "Breakfast pizza. It's a thing.", "Cold slice. Best kind." ],
    hurt: [ "That's right on the brick bit.", "I had a headache ALREADY.", "Ow. Seeing two of you now. Both ugly.", "I'm telling the concussion nurse." ],
    low: [ "I'm going to need a lie down.", "Put me back in the begonias." ],
    food: [ "BREAKFAST. Oh, thank God.", "That's fixed me head, that.", "Best thing to happen all day. It's eight." ],
    back: [ "I keep waking up like this.", "Right. Who threw THAT one?" ],
    go: [ "Station. Somewhere. Probably.", "Left at the pub. Which pub? ALL the pubs.", "Keep walking till it looks like Kirkby." ],
    idle: [ "I'll just shut me eyes a sec.", "Is it Tuesday? It feels Tuesday.", "Birds are loud, aren't they?", "If I stand still it stops spinning." ],
    sorry: [ "See? Wasn't hard, was it?" ],
    win: [ "Station. I can SMELL it.", "One more stop. No more bricks." ]
  }
});

BAGTALK.push({
  on: [ "GOOD MORNING, SOUTHDENE!", "Breakfast is served! It is ME!" ],
  hit: [ "RISE and SHINE, bollocks!", "That is your FIVE a day!", "Wakey WAKEY, handsome!", "Snap, crackle, FLOP!" ],
  tough: [ "Bricks? I EAT bricks!", "I am TWO ply, sweetheart!" ],
  taunts: [ "The early bird gets SLAPPED!", "I do not do mornings! Mornings do ME!" ],
  off: [ "Did I miss breakfast?", "I had the maddest dream." ]
});

SOCKS.push({
  rob: [ "Finders keepers, sleepyhead!", "Ooh, still got the warmth in!" ],
  gone: [ "I went out with TWO of them.", "Knocked out AND robbed. Lovely." ],
  found: [ "It was under a parcel! Me SOCK!" ]
});

Object.assign(CLEAN, {
  "He's a fucking WINDMILL!": "He's an actual WINDMILL!",
  "RISE and SHINE, bollocks!": "RISE and SHINE, sunshine!"
});

function nono(b, f, h, dist, dz, side, go, hitIt) {
  const n = b.stage || 0;
  if (f.puff > 0) {
    f.puff--;
    f.vx = f.vz = 0;
    return;
  }
  if (f.hp < f.def.hp * (n ? .34 : .67) && n < 2) {
    b.stage = n + 1;
    speakUp(b, f, n ? "NO NO NO NO NO NO NO!" : "NO! NO! NO NO!");
    if (n) hitIt("tin"); else strikeWith(f, {
      s: 40,
      a: 1,
      r: 14,
      pose: "summon",
      armour: 1
    });
    b.ev.push({
      k: "roar9",
      x: b.cam
    });
    b.items.push({
      kind: n ? "pancakes" : "eggbanjo",
      x: b.cam + (h.x < b.cam ? 90 : -90),
      z: 20,
      y: -190,
      vy: -3,
      t: 0
    });
    if (b.foes.length < 3) b.queue.push(...n ? [ [ "roy", -1, 110 ] ] : [ [ "bluey", 1, 90 ] ]);
    return;
  }
  if (dist < 96 && Math.abs(dz) < 18 && f.last !== "belly") {
    f.last = "belly";
    return hitIt("belly");
  }
  if (f.cd < -14 && dist < 520) {
    if (Math.abs(dz) < 26) {
      f.last = "mill";
      if (!h.loud) say(f, nextLine(f.def.lines));
      return hitIt("mill", {
        a: [ 84, 96, 108 ][b.level] + n * 14
      });
    }
    return go(f.x, h.z, 1.2);
  }
  return go(h.x + side * 190, h.z, 1);
}

function milling(b, f, h, m, k) {
  if (k <= m.s) return;
  if (k === m.s + 1) {
    b.ev.push({
      k: "whirr"
    });
    f.way = f.face;
    quip(b, "whirl", .5, 1);
  }
  const edge = b.viewW / 2 - 52, on = k <= m.s + m.a;
  if (!on) return;
  if ((k - m.s) % 24 === 0) b.ev.push({
    k: "whirr"
  });
  const v = [ 3.6, 4.5, 5.2 ][b.level] * (1 + (b.stage || 0) * .12);
  f.vx = f.way * v;
  f.face = f.way;
  f.vz = Math.sign(h.z - f.z) * (Math.abs(h.z - f.z) > 5 ? [ .55, .8, 1 ][b.level] : 0);
  f.walk += v;
  const lo = b.cam - edge + (b.padL || 0), hi = b.cam + edge - (b.padR || 0);
  if (f.x < lo && f.way < 0 || f.x > hi && f.way > 0) {
    f.way *= -1;
    b.ev.push({
      k: "rattle9",
      x: f.x,
      z: f.z
    });
  }
  if (k === m.s + m.a) {
    f.puff = [ 150, 116, 86 ][b.level];
    f.vx = 0;
    quip(b, "puffed", b.told9 ? .25 : 1, 1);
    b.told9 = 1;
  }
}

const crowd9 = i => i % 5 === 4 ? FOLK[[ 0, 2, 9, 1 ][(i / 5 | 0) % 4]] : (i % 2 ? BLUES : REDS)[(i * 3 >> 1) % 8];

const fence9 = c => {
  for (let i = -5; i < 6; i++) {
    mark(c, "#9292b6", 1.5, -100 + i * 50, 0, -100 + i * 50 + 200, -350);
    mark(c, "#9292b6", 1.5, -100 + i * 50 + 200, 0, -100 + i * 50, -350);
  }
};

function cageTick(b, h) {
  const last = b.gate === GATES.length - 1 && b.locked;
  b.roar = (b.roar || 0) + 1;
  if (last && b.phase === "walk" && b.roar > 260) {
    b.roar = Math.random() * 90 | 0;
    const s = Math.random() < .5 ? -1 : 1;
    b.ev.push({
      k: "shout8",
      x: b.cam + s * b.viewW * .27,
      word: [ "NO NO! NO NO!", "NO NO! NO NO!", "GO ON DAVEY", "WHO IS THE HAT", "MIND HIS ARMS", "NO NO! NO NO!" ][Math.random() * 6 | 0]
    });
    if (Math.random() < .5) b.ev.push({
      k: "chant9"
    });
  }
}

function cageBack(px, b, X, Y, t, stuff) {
  const [a, z] = WALK.cage, half = b.viewW / 2 + 140;
  if (b.cam + half < a || b.cam - half > z) return;
  const wild = b.phase === "clear" || b.foes.some(f => f.def.nono && (f.st === "atk" || f.puff > 0));
  for (let i = 0; i < 19; i++) {
    const x = a + 70 + i * 88;
    if (Math.abs(x - b.cam) > half) continue;
    const d = b.hero.x > x ? 1 : -1, beat = Math.floor(t * (wild ? 5 : 2.6) + i * .37) % 4, up = (wild ? beat % 2 : beat === 1) && i % 4 !== 2 ? 1 : 0, y = 446 - (up ? 7 : 0) - i % 3 * 5;
    const v = stuff("fan9" + i + up + d, 200, 300, c => {
      const {cup: cup, ...look} = crowd9(i);
      stander(c, 0, 0, {
        trim: "#ffffff",
        skin: i % 9 === 7 ? "#8a5640" : FAIR[i % 3],
        ...look
      }, d, .92, up ? [ 20, -62, -16, -60 ] : [ 24, 26, 8, 30 ]);
    }, 100, 270);
    px.drawImage(v, X(x) - (v.width >> 1), Y(y) - Math.round(v.height * .9));
  }
  px.save();
  px.beginPath();
  px.rect(X(a), 0, X(z) - X(a), 9999);
  px.clip();
  for (let x = a + 100; x < z + 100; x += 200) if (Math.abs(x - b.cam) < half + 100) {
    const v = stuff("fence9", 204, 370, fence9, 102, 360);
    px.drawImage(v, X(x) - (v.width >> 1), Y(450) - Math.round(v.height * 360 / 370));
  }
  px.restore();
  for (const [y, k] of [ [ 98, 3 ], [ 338, 2 ], [ 440, 3 ] ]) {
    px.fillStyle = "#242449";
    px.fillRect(X(a), Y(y) - 1, X(z) - X(a), k + 1);
    px.fillStyle = "#dbdbdb";
    px.fillRect(X(a), Y(y), X(z) - X(a), 1);
  }
  for (let x = a; x <= z + 1; x += 215) {
    px.fillStyle = "#242449";
    px.fillRect(X(x) - 2, Y(92), 5, Y(452) - Y(92));
    px.fillStyle = "#6db649";
    px.fillRect(X(x) - 1, Y(94), 3, Y(450) - Y(94));
    px.fillStyle = "#b6ff92";
    px.fillRect(X(x) - 1, Y(94), 1, Y(450) - Y(94));
  }
}

const swirl9 = (px, x, y, t) => {
  for (let i = 0; i < 4; i++) {
    const a = t * 3.4 + i / 4 * TAU, sx = Math.round(x + Math.cos(a) * 20), sy = Math.round(y + Math.sin(a) * 6);
    px.fillStyle = "#000024";
    px.fillRect(sx - 3, sy - 1, 7, 3);
    px.fillRect(sx - 1, sy - 3, 3, 7);
    px.fillStyle = i % 2 ? "#ffffff" : "#ffdb49";
    px.fillRect(sx - 2, sy, 5, 1);
    px.fillRect(sx, sy - 2, 1, 5);
  }
};

function dizzy9(px, b, X, Y, t) {
  const h = b.hero;
  if (!b.gate && h.st === "down" && b.tick < 260) swirl9(px, X(h.x - h.face * 190), Y(FLOOR + h.z - 40), t);
  for (const f of b.foes) if (f.def.nono && f.puff > 0 && f.st === "free") swirl9(px, X(f.x + f.face * 8), Y(FLOOR + f.z - 262), t);
}

STUFF.crumpet = c => {
  c.beginPath();
  c.ellipse(0, -3, 46, 8, 0, 0, TAU);
  c.fillStyle = "#1a0a20";
  c.fill();
  c.beginPath();
  c.ellipse(0, -5, 42, 6, 0, 0, TAU);
  c.fillStyle = "#ffffff";
  c.fill();
  for (const [x, y] of [ [ -14, -14 ], [ 13, -14 ], [ 0, -27 ] ]) {
    rect(c, x - 21, y - 9, 42, 18, "#1a0a20");
    rect(c, x - 18, y - 5, 36, 11, "#db9249");
    rect(c, x - 18, y - 7, 36, 5, "#ffdb92");
    for (let i = 0; i < 4; i++) rect(c, x - 13 + i * 8, y - 6, 3, 3, "#924924");
  }
  poly(c, "#1a0a20", -10, -44, 10, -44, 13, -34, -13, -34);
  poly(c, "#ffdb49", -7, -41, 7, -41, 9, -35, -9, -35);
  mark(c, "#ffdb49", 4, 9, -34, 13, -22);
  steam8(c, [ -14, 16 ], -44);
};

STUFF.eggbanjo = c => {
  poly(c, "#1a0a20", -40, 2, -44, -12, 44, -12, 40, 2);
  rect(c, -38, -11, 76, 10, "#ffdb92");
  rect(c, -38, -4, 76, 4, "#db9249");
  shape(c, "#ffffff", "#1a0a20", -46, -14, -30, -24, 0, -22, 30, -24, 47, -14, 34, -8, 18, -11, 4, -5, -12, -11, -34, -7, -46, -14);
  shape(c, "#ffb600", "#1a0a20", -14, -14, -6, -28, 6, -26, 18, -24, 18, -13, 12, -4, 11, 4, 7, -6, 2, -12, -14, -14);
  shape(c, "#ffdb92", "#1a0a20", -42, -20, -42, -42, 0, -44, 42, -42, 42, -20, 0, -26, -42, -20);
  mark(c, "#ffffdb", 3, -28, -35, 0, -39, 14, -38);
};

STUFF.pancakes = c => {
  c.beginPath();
  c.ellipse(0, -2, 52, 8, 0, 0, TAU);
  c.fillStyle = "#1a0a20";
  c.fill();
  c.beginPath();
  c.ellipse(0, -4, 48, 6, 0, 0, TAU);
  c.fillStyle = "#92dbff";
  c.fill();
  for (let i = 0; i < 5; i++) {
    rect(c, -38 + i % 2 * 4, -17 - i * 9, 74, 13, "#1a0a20");
    rect(c, -35 + i % 2 * 4, -14 - i * 9, 68, 7, i % 2 ? "#db9249" : "#ffb66d");
  }
  c.beginPath();
  c.ellipse(0, -52, 36, 8, 0, 0, TAU);
  c.fillStyle = "#1a0a20";
  c.fill();
  c.beginPath();
  c.ellipse(0, -53, 32, 6, 0, 0, TAU);
  c.fillStyle = "#ffdb92";
  c.fill();
  for (const [x, y] of [ [ -24, -34 ], [ 8, -26 ], [ 26, -38 ] ]) {
    mark(c, "#924924", 7, x, -52, x, y);
  }
  rect(c, -10, -66, 20, 14, "#1a0a20");
  rect(c, -7, -63, 14, 8, "#ffff92");
  for (const x of [ -22, 20 ]) {
    dot(c, x, -60, 7, "#1a0a20");
    dot(c, x, -60, 4.6, "#db2449");
  }
};

const board9 = c => {
  mark(c, "#1a0a20", 21, -30, 0, 96, 0);
  mark(c, "#1a0a20", 19, 92, 0, 114, -10);
  mark(c, "#1a0a20", 19, -28, 0, -44, -8);
  mark(c, "#db4992", 12, -30, -1, 96, -1, 112, -10);
  mark(c, "#db4992", 12, -28, -1, -42, -8);
  mark(c, "#24243f", 4, -32, -6, 98, -6);
  for (const x of [ -8, 76 ]) {
    rect(c, x - 9, 6, 18, 8, "#1a0a20");
    dot(c, x - 8, 17, 10, "#1a0a20");
    dot(c, x + 8, 17, 10, "#1a0a20");
    dot(c, x - 8, 17, 5.6, "#ffdb49");
    dot(c, x + 8, 17, 5.6, "#ffdb49");
  }
}, noodle = c => {
  mark(c, "#1a0a20", 25, -44, 6, 50, -8, 158, 10);
  mark(c, "#24b6ff", 17, -44, 6, 50, -8, 158, 10);
  mark(c, "#b6ffff", 5, -42, 1, 50, -13, 154, 4);
  dot(c, 160, 10, 8, "#ffffff");
  dot(c, 160, 10, 4, "#1a0a20");
};

for (const [n, f, w] of [ [ "skate9", board9, 36 ], [ "noodle9", noodle, 58 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, -26);
    c.rotate(-.04);
    f(c);
  };
}

PROPS.keys9 = c => {
  c.lineWidth = 11;
  c.strokeStyle = "#1a0a20";
  c.beginPath();
  c.arc(0, -8, 15, 0, TAU);
  c.stroke();
  c.lineWidth = 5;
  c.strokeStyle = "#b6b6db";
  c.stroke();
  for (const [x, y, k] of [ [ -20, 24, "#ffdb49" ], [ 2, 32, "#dbdbf0" ], [ 22, 22, "#db9249" ] ]) {
    mark(c, "#1a0a20", 13, x * .3, 4, x, y);
    mark(c, k, 7, x * .3, 4, x, y);
    mark(c, "#1a0a20", 9, x, y, x + 9, y - 3);
    mark(c, k, 4, x, y, x + 8, y - 3);
  }
  rect(c, -30, -26, 20, 26, "#1a0a20");
  rect(c, -27, -23, 14, 20, "#db2424");
};

PROPS.parcel9 = c => {
  rect(c, -30, -25, 60, 50, "#1a0a20");
  rect(c, -26, -21, 52, 42, "#db9249");
  rect(c, -26, -21, 52, 6, "#ffdb92");
  rect(c, -7, -21, 14, 42, "#ffdb92");
  rect(c, 9, -7, 14, 18, "#ffffff");
  rect(c, 11, -3, 10, 3, "#1a0a20");
  rect(c, 11, 3, 7, 3, "#1a0a20");
};

PROPS.mat9 = c => {
  rect(c, -21, -21, 42, 42, "#1a0a20");
  rect(c, -17, -17, 34, 34, "#ffffdb");
  dot(c, 0, 0, 12, "#db2449");
  rect(c, -5, -7, 9, 14, "#ffdb49");
  rect(c, -5, -7, 9, 4, "#ffffff");
};

PROPS.cup9 = c => {
  poly(c, "#1a0a20", -19, -26, 19, -26, 13, 24, -13, 24);
  poly(c, "#db2424", -15, -21, 15, -21, 10, 20, -10, 20);
  poly(c, "#ffffff", -13, -6, 13, -6, 12, 6, -12, 6);
  rect(c, -21, -29, 42, 8, "#1a0a20");
  rect(c, -18, -27, 36, 4, "#ffffff");
  mark(c, "#1a0a20", 8, 4, -28, 12, -46);
  mark(c, "#ffdb49", 4, 4, -28, 12, -45);
};

PROPS.brick9 = c => {
  rect(c, -30, -18, 60, 36, "#1a0a20");
  rect(c, -26, -14, 52, 28, "#db6d49");
  rect(c, -26, -14, 52, 7, "#ffb692");
  rect(c, -26, 8, 52, 6, "#924924");
  for (const x of [ -15, 0, 15 ]) {
    dot(c, x, 0, 5.6, "#1a0a20");
    dot(c, x, 1, 3.6, "#6d2424");
  }
};

STUFF.brick9 = c => {
  c.translate(0, -20);
  PROPS.brick9(c);
};

STUFF.parcels9 = c => {
  for (const [x, y, w, h, k] of [ [ -46, -44, 60, 46, "#db9249" ], [ 10, -36, 42, 38, "#b66d49" ], [ -30, -88, 52, 44, "#ffb66d" ], [ -14, -114, 34, 28, "#db9249" ] ]) {
    rect(c, x, y, w, h, "#1a0a20");
    rect(c, x + 4, y + 4, w - 8, h - 8, k);
    rect(c, x + 4, y + 4, w - 8, 5, "#ffdb92");
    rect(c, x + w * .42, y + 4, w * .18, h - 8, "#ffdbb6");
  }
  rect(c, -22, -72, 18, 13, "#ffffff");
  rect(c, -19, -68, 12, 3, "#1a0a20");
};

STUFF.keg9 = c => {
  rect(c, -36, -98, 72, 100, "#1a0a20");
  rect(c, -31, -93, 62, 90, "#b6b6db");
  rect(c, -31, -93, 14, 90, "#ffffff");
  rect(c, 14, -93, 17, 90, "#6d6d92");
  for (const y of [ -74, -28 ]) {
    rect(c, -41, y - 3, 82, 13, "#1a0a20");
    rect(c, -38, y, 76, 7, "#dbdbf0");
  }
  rect(c, -31, -58, 62, 20, "#db2449");
  rect(c, -20, -51, 40, 5, "#ffffff");
  rect(c, -9, -106, 18, 11, "#1a0a20");
  rect(c, -6, -103, 12, 6, "#ffdb49");
};

STUFF.sale9 = c => {
  rect(c, -5, -140, 13, 142, "#1a0a20");
  rect(c, -2, -138, 7, 138, "#ffffff");
  rect(c, -52, -136, 104, 70, "#1a0a20");
  rect(c, -47, -131, 94, 60, "#24b649");
  rect(c, -47, -131, 94, 16, "#ffffff");
  poly(c, "#ffffff", -20, -86, -20, -98, 0, -112, 20, -98, 20, -86);
  rect(c, -5, -96, 10, 11, "#24b649");
  rect(c, -40, -126, 52, 5, "#1a0a20");
  rect(c, -34, -60, 72, 20, "#1a0a20");
  rect(c, -30, -56, 64, 12, "#db2424");
  rect(c, -22, -52, 48, 4, "#ffffff");
};

STUFF.bread9 = c => {
  for (let j = 0; j < 4; j++) {
    const y = -28 - j * 27;
    rect(c, -52, y, 104, 29, "#1a0a20");
    rect(c, -48, y + 14, 96, 11, "#2449db");
    for (let i = 0; i < 6; i++) rect(c, -42 + i * 15, y + 17, 9, 5, "#1a0a20");
    for (let i = 0; i < 4; i++) {
      const x = -45 + i * 23;
      shape(c, [ "#db9249", "#ffb66d" ][(i + j) % 2], "#1a0a20", x, y + 14, x + 1, y + 1, x + 10, y + 1, x + 20, y + 1, x + 20, y + 14, x + 10, y + 14, x, y + 14);
    }
  }
};

STUFF.ball9 = c => {
  rect(c, -46, -78, 92, 80, "#1a0a20");
  for (let i = 0; i < 7; i++) rect(c, -42 + i * 13, -74, 4, 74, "#b6b6db");
  for (const y of [ -52, -26 ]) rect(c, -42, y, 84, 4, "#b6b6db");
  rect(c, -48, -82, 96, 8, "#1a0a20");
  rect(c, -45, -80, 90, 4, "#ffffff");
  for (const [x, y, k] of [ [ -26, -90, "#ffffff" ], [ 4, -98, "#ff6d24" ], [ 30, -88, "#ffffff" ], [ -20, -40, "#ffdb49" ], [ 14, -46, "#ffffff" ], [ 26, -20, "#ff6d24" ], [ -10, -16, "#ffffff" ] ]) {
    dot(c, x, y, 18, "#1a0a20");
    dot(c, x, y, 14, k);
    mark(c, "#1a0a20", 3, x - 8, y - 6, x, y, x + 9, y - 4);
    dot(c, x - 5, y - 6, 3, "#ffffff");
  }
};

Object.assign(SHRED, {
  parcels9: [ "#db9249", "#ffdb92", "#ffffff" ],
  keg9: [ "#b6b6db", "#ffffff", "#ffdb49" ],
  sale9: [ "#24b649", "#ffffff", "#db2424" ],
  bread9: [ "#ffb66d", "#db9249", "#2449db" ],
  ball9: [ "#ffffff", "#ff6d24", "#ffdb49" ],
  skate9: [ "#db4992", "#ffdb49" ],
  noodle9: [ "#24b6ff", "#ffffff" ]
});

const BRICKED = {
  run: 225,
  duck: 262,
  reply: 288,
  thrown: 356,
  hit: 392,
  told: 448,
  dark: 570,
  over: 660
};

function bricked(b, h, n) {
  const N = b.foes.find(f => f.def.fish), F = BRICKED;
  if (!N || !N.sorry) return n;
  const k = b.pt - N.sorry;
  h.off = 1;
  b.brick = k;
  b.answer = null;
  if (k < F.hit) {
    h.inv = 9;
    const e = h.x - b.cam, m = b.viewW / 2 - (b.viewW > 800 ? 330 : 225), d = Math.sign(h.x - N.x) || 1;
    if (k < F.run && Math.abs(e) > m) n[e > 0 ? "l" : "r"] = 1; else if (k < F.run && Math.abs(h.x - N.x) < 170 && (d > 0 ? e < m - 12 : e > 12 - m)) n[d > 0 ? "r" : "l"] = 1; else {
      h.vx = h.vz = 0;
      h.face = Math.sign(N.x - h.x) || 1;
    }
  }
  if (k === 118) quip(b, "sorry", 1, 1);
  if (k === F.reply) quip(b, "win", 1, 1);
  if (k === F.run) {
    const s = -h.face, x = b.cam + s * (b.viewW / 2 + 150);
    b.side9 = s;
    b.pass = [ {
      kind: "brick9",
      word: "DUCK!",
      dir: -s,
      x: x,
      v: Math.abs(h.x + s * 170 - x) / (F.thrown - F.run),
      walk: 0,
      who: 2,
      said: 1
    } ];
  }
  if (k === F.duck) b.ev.push({
    k: "shout8",
    x: h.x + b.side9 * 150,
    word: "DUCK!"
  });
  if (k === F.thrown) {
    const p = b.pass?.[0];
    if (p) p.threw = 1;
    b.from9 = p ? p.x : h.x + b.side9 * 170;
  }
  if (k === F.hit) {
    h.say = null;
    h.loud = 0;
    N.loud = 0;
    h.y = 0;
    h.vx = h.vz = 0;
    set(h, "down");
    b.ev.push({
      k: "bonk",
      x: h.x,
      y: h.z - 230,
      off: (b.side9 || 1) * 120
    });
  }
  if (k >= F.hit) {
    h.lie = -99;
    h.vx = h.vz = 0;
  }
  if (k === F.told) speakUp(b, N, "I did not see that. I was fishing.", 95);
  if (k >= F.over && !b.fed) b.fed = b.pt - 150;
  return k < F.hit ? n : {
    ...NOIN
  };
}

function brickDraw(px, b, X, Y, t, stuff) {
  const k = b.brick, F = BRICKED, h = b.hero;
  if (k < F.thrown) return;
  let x, y, a = 0;
  const z = FLOOR + h.z, s = b.side9 || 1;
  if (k < F.hit) {
    const u = (k - F.thrown) / (F.hit - F.thrown);
    x = b.from9 + (h.x - b.from9) * u;
    y = 240 + (z - 236 - 240) * u - Math.sin(u * Math.PI) * 60;
    a = (k >> 1) % 8;
  } else {
    const u = Math.min(1, (k - F.hit) / 40);
    x = h.x - s * u * 120;
    y = z - 236 * (1 - u * u) - Math.sin(u * Math.PI) * 70 - 14;
    a = u < 1 ? (k >> 1) % 8 : 0;
  }
  const v = stuff("brk" + a, 90, 90, c => {
    c.rotate(a / 8 * TAU);
    PROPS.brick9(c);
  }, 45, 45);
  px.drawImage(v, X(x) - (v.width >> 1), Y(y) - (v.height >> 1));
  if (k > F.hit + 20) swirl9(px, X(h.x - h.face * 190), Y(z - 40), t);
}

function duffle9(c, L, T, S, hem, lift) {
  const g = ramp(L.top), v = ramp(L.trim), sk = ramp(L.skin), O = "#1a0a20", blob = (f, path) => {
    c.beginPath();
    path();
    c.closePath();
    c.lineJoin = "round";
    c.lineWidth = 3.4;
    c.strokeStyle = O;
    c.stroke();
    c.fillStyle = f;
    c.fill();
  };
  blob(g[1], () => {
    c.moveTo(6, -T);
    c.quadraticCurveTo(S + 8, -T + 6, S + 9, -T + 26);
    c.lineTo(34, hem - 6 - lift);
    c.lineTo(10, hem - 2 - lift);
  });
  blob(sk[3], () => {
    c.moveTo(-2, -20);
    c.quadraticCurveTo(46, -28, 47, -6);
    c.quadraticCurveTo(44, 13, 16, 14);
    c.lineTo(-4, 12);
  });
  blob(v[3], () => {
    c.moveTo(-4, -T - 8);
    c.lineTo(13, -T - 5);
    c.quadraticCurveTo(19, -T + 14, 31, -40);
    c.quadraticCurveTo(52, -26, 50, -8);
    c.quadraticCurveTo(34, 1, 8, 2);
    c.lineTo(-6, 0);
  });
  c.save();
  c.clip();
  c.fillStyle = v[2];
  c.beginPath();
  c.moveTo(-10, 6);
  c.lineTo(-10, -34);
  c.quadraticCurveTo(12, -14, 52, -11);
  c.lineTo(52, 6);
  c.fill();
  c.fillStyle = v[1];
  c.fillRect(-10, -T, 13, 90);
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.ellipse(34, -27, 8, 5, .5, 0, TAU);
  c.fill();
  dot(c, 27, -36, 3, "#db9249");
  dot(c, 33, -14, 2.4, "#db9249");
  c.restore();
  mark(c, sk[1], 3, 38, 5, 39, 8);
  const coat = () => {
    c.moveTo(1, -T - 10);
    c.quadraticCurveTo(-S, -T - 7, -S - 3, -T + 8);
    c.quadraticCurveTo(-S - 7, -20, -S - 6, hem);
    c.quadraticCurveTo(-8, hem + 5, 13, hem - lift);
    c.quadraticCurveTo(16, 8, 9, -14);
    c.quadraticCurveTo(3, -34, 7, -T + 4);
  };
  blob(g[2], coat);
  c.save();
  c.beginPath();
  coat();
  c.clip();
  c.fillStyle = g[1];
  c.beginPath();
  c.moveTo(-S - 12, -T);
  c.quadraticCurveTo(-S + 4, -20, -S + 3, hem + 8);
  c.lineTo(-S - 14, hem + 8);
  c.fill();
  c.fillStyle = g[3];
  c.beginPath();
  c.moveTo(0, -T - 10);
  c.lineTo(10, -T);
  c.quadraticCurveTo(5, -34, 11, -14);
  c.quadraticCurveTo(18, 8, 15, hem + 4);
  c.lineTo(4, hem + 4);
  c.quadraticCurveTo(6, 0, -2, -22);
  c.quadraticCurveTo(-7, -40, 0, -T - 10);
  c.fill();
  mark(c, g[0], 2.4, -S - 6, 1, 0, 3);
  mark(c, g[4], 1.6, -S - 4, 4, -2, 6);
  mark(c, g[0], 2.2, -14, 6, -13, 20, 0, 21, 1, 7);
  c.restore();
  for (const [x, y] of [ [ 4, -T + 22 ], [ 2, -T + 40 ], [ 11, -6 ], [ 14, 12 ] ]) {
    mark(c, O, 7, x - 13, y, x + 10, y + 1);
    mark(c, "#ffdb92", 3, x - 12, y, x + 9, y + 1);
    mark(c, O, 9, x + 1, y - 3, x + 4, y + 5);
    mark(c, "#db9249", 5, x + 1, y - 3, x + 4, y + 5);
  }
  blob(g[2], () => {
    c.moveTo(7, -T - 4);
    c.quadraticCurveTo(-4, -T - 18, -S - 4, -T - 15);
    c.quadraticCurveTo(-S - 17, -T - 6, -S - 9, -T + 9);
    c.quadraticCurveTo(-S + 8, -T + 13, 3, -T + 7);
  });
  mark(c, g[1], 4, -S - 7, -T + 3, -S + 8, -T + 6, 0, -T + 2);
  mark(c, g[4], 2, -S - 2, -T - 11, -6, -T - 11);
}
