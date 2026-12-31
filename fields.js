const NIGHTING = [ [ 0, 0, 0, 36 ], [ .1, 36, 36, 73 ], [ .28, 66, 66, 112 ], [ .5, 104, 104, 148 ], [ .75, 146, 146, 186 ], [ 1, 196, 196, 226 ] ];

const GLOW = [ [ 0, 0, 0, 36 ], [ .1, 52, 36, 73 ], [ .28, 102, 72, 108 ], [ .5, 162, 116, 134 ], [ .75, 222, 168, 158 ], [ 1, 255, 222, 186 ] ];

function gloaming(d, LAST = NIGHTING) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    if (!hi || lo > .985) continue;
    const s = (hi - lo) / hi, warm = r > b, leaf = g >= r && g > b * 1.04 && s > .2, lit = warm && r > .93 && g > .6 && s > .1, l = r * .3 + g * .55 + b * .15, own = lit ? 1 : leaf ? .92 : Math.min(1, Math.max(0, (s - (warm ? .08 : .22)) / .3)) * (warm ? .9 : .7), v = lit ? 1 : leaf ? .86 : .84;
    let n = 1;
    while (n < LAST.length - 1 && LAST[n][0] < l) n++;
    const p = LAST[n - 1], q = LAST[n], k = Math.min(1, (l - p[0]) / (q[0] - p[0]));
    d[i] = Math.min(255, (p[1] + (q[1] - p[1]) * k) * (1 - own) + 255 * r * v * (leaf ? .8 : 1) * own);
    d[i + 1] = Math.min(255, (p[2] + (q[2] - p[2]) * k) * (1 - own) + 255 * g * v * own);
    d[i + 2] = Math.min(255, (p[3] + (q[3] - p[3]) * k) * (1 - own) + 255 * b * (lit ? 1 : leaf ? 1.05 : .95) * own);
  }
}

AIR.dusk = {
  id: "dusk",
  cols: "#000024 #242449 #49496d #6d6d92 #9292b6 #b6b6db #ffffff #244924 #246d49 #499249 #6db649 #242424 #6d2449 #922424 #db2424 #6d4949 #924949 #b66d49 #db926d #ffb66d #ffdb92 #ffdb49 #ffb600 #b69224 #24496d #2449b6 #4992db #494949 #492449 #492424".split(" ").map(h => rgbOf(h)),
  grade: gloaming,
  dry: 1,
  dusk: 1
};

AIR.sundown = {
  ...AIR.dusk,
  id: "sundown",
  low: 1,
  grade: d => gloaming(d, GLOW),
  cols: "#000024 #242449 #49496d #6d6d92 #926d92 #b69292 #dbb6b6 #ffffff #ffdbb6 #244924 #246d49 #499249 #6db649 #92b649 #6d2449 #922424 #db2424 #6d4949 #924949 #b66d49 #db926d #ffb66d #ffdb92 #ffdb49 #ffb600 #b69224 #24496d #2449b6 #4992db #492449".split(" ").map(h => rgbOf(h))
};

const duskSky = late => Object.assign(c => {
  const K = late ? [ "#000024", "#000049", "#242449", "#24246d", "#492492", "#6d496d" ] : [ "#24246d", "#242492", "#6d49b6", "#b66db6", "#ff926d", "#ffb66d" ];
  [ 0, 80, 165, 240, 305, 365 ].forEach((y, i) => {
    rect(c, 0, y, 1400, 460 - y, K[i]);
    if (i) for (let x = 0; x < 1400; x += 5) {
      rect(c, x, y - 2.5, 2.5, 2.5, K[i]);
      rect(c, x + 2.5, y - 7.5, 2.5, 2.5, K[i]);
    }
  });
  if (late) for (let i = 0; i < 70; i++) rect(c, speck(i, 7.1) * 1400, speck(i, 3.3) * 260, i % 6 ? 2.5 : 5, 2.5, i % 3 ? "#b6b6db" : "#ffffff"); else for (let i = 0; i < 9; i++) {
    const x = i * 397 % 1400 - 80, y = 90 + i * 53 % 230, n = 130 + i * 57 % 150;
    for (let j = 0; j < 3; j++) rect(c, x + j * 26, y + j * 7.5, n - j * 24, 7.5, j === 2 ? K[Math.min(5, (y / 72 | 0) + 1)] : K[Math.min(5, (y / 72 | 0) + 2)]);
  }
}, {
  sky: Object.assign("#000024 #000049 #242449 #24246d #492492 #6d496d #242492 #6d49b6 #b66db6 #ff926d #ffb66d #b6b6db #ffffff".split(" ").map(h => rgbOf(h)), {
    id: "dk"
  })
});

const pylon = (c, x, y, h, col) => {
  mark(c, col, 4, x - h * .13, y, x - 5, y - h * .7);
  mark(c, col, 4, x + h * .13, y, x + 5, y - h * .7);
  mark(c, col, 4, x - 5, y - h * .7, x, y - h);
  mark(c, col, 4, x + 5, y - h * .7, x, y - h);
  for (const [t, w] of [ [ .62, .2 ], [ .76, .27 ], [ .9, .17 ] ]) {
    mark(c, col, 4, x - h * w, y - h * t, x + h * w, y - h * t);
    mark(c, col, 3, x - h * w, y - h * t, x, y - h * (t + .07));
    mark(c, col, 3, x + h * w, y - h * t, x, y - h * (t + .07));
  }
  for (let i = 0; i < 4; i++) {
    const a = h * .13 * (1 - i / 4.4), b = h * .13 * (1 - (i + 1) / 4.4), u = y - h * .7 * i / 4, v = y - h * .7 * (i + 1) / 4;
    mark(c, col, 2.5, x - a, u, x + b, v);
    mark(c, col, 2.5, x + a, u, x - b, v);
  }
};

const works = Object.assign(c => {
  for (const [x, w, h] of [ [ 120, 84, 250 ], [ 226, 84, 272 ], [ 332, 84, 244 ], [ 1090, 90, 262 ] ]) {
    const y = 440 - h;
    rect(c, x, y, w, h, "#24246d");
    rect(c, x, y, 7, h, "#6d49b6");
    rect(c, x - 3, y - 6, w + 6, 8, "#49496d");
    for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) rect(c, x + 14 + i * 17, y + 14 + j * 36, 10, 13, (i * 13 + j * 29 + x) % 5 < 2 ? "#ffdb6d" : "#000049");
  }
  pylon(c, 560, 440, 330, "#242449");
  pylon(c, 960, 440, 280, "#242449");
  mark(c, "#242449", 2, 627, 236, 800, 290, 912, 262);
  mark(c, "#242449", 2, 650, 190, 800, 250, 886, 226);
  rect(c, 742, 170, 34, 280, "#242449");
  rect(c, 742, 170, 6, 280, "#6d49b6");
  rect(c, 736, 166, 46, 12, "#242449");
  rect(c, 754, 158, 10, 8, "#db2424");
  for (const [x, w, n] of [ [ -20, 330, 3 ], [ 420, 300, 3 ], [ 860, 380, 4 ] ]) {
    const u = w / n;
    for (let i = 0; i < n; i++) {
      poly(c, "#242449", x + i * u, 460, x + i * u, 372, x + i * u + u * .72, 328, x + i * u + u, 372, x + i * u + u, 460);
      mark(c, "#6d49b6", 4, x + i * u, 372, x + i * u + u * .72, 328);
    }
    for (let i = 0; i < w / 40; i++) if ((i + x) % 3) rect(c, x + 12 + i * 40, 398, 22, 12, "#ffdb6d");
  }
  rect(c, 1230, 340, 190, 120, "#242449");
  rect(c, 1230, 334, 190, 8, "#6d49b6");
  for (let i = 0; i < 5; i++) rect(c, 1244 + i * 34, 362, 20, 12, i % 2 ? "#ffdb6d" : "#000049");
  for (let i = 0; i < 26; i++) dot(c, i * 61 - 20, 428 + i * 29 % 14, 30, i % 3 ? "#000024" : "#242449");
}, {
  sky: Object.assign("#000024 #242449 #24246d #000049 #49496d #6d49b6 #ffdb6d #db2424".split(" ").map(h => rgbOf(h)), {
    id: "wk"
  })
});

const later = (c, W, k) => {
  c.save();
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = air().low ? `rgba(80,30,90,${k * .4})` : `rgba(10,6,46,${k * .85})`;
  c.fillRect(0, 0, W, 460);
  c.restore();
};

const beam = (c, x, y, w, col = "#fff0b0", a = .34) => {
  c.save();
  c.globalCompositeOperation = "source-atop";
  const g = c.createLinearGradient(0, y, 0, 452), n = rgbOf(col).join();
  g.addColorStop(0, `rgba(${n},${a})`);
  g.addColorStop(1, `rgba(${n},0)`);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - 12, y);
  c.lineTo(x + 12, y);
  c.lineTo(x + w, 452);
  c.lineTo(x - w, 452);
  c.closePath();
  c.fill();
  c.restore();
};

function flood(c, x, y = 40) {
  beam(c, x, y + 20, 260);
  halo(c, x, y + 4, 150, "#fff4c0", .4);
  rect(c, x - 7, y, 14, 452 - y, "#0a0c22");
  rect(c, x - 3, y, 5, 450 - y, "#b6b6db");
  for (const v of [ y - 14, y + 18 ]) {
    rect(c, x - 66, v - 4, 132, 8, "#0a0c22");
    for (const u of [ -54, -18, 18, 54 ]) {
      rect(c, x + u - 16, v - 12, 32, 25, "#0a0c22");
      rect(c, x + u - 12, v - 8, 24, 17, "#ffffff");
    }
  }
}

const halo = (c, ...p) => {
  c.save();
  c.globalCompositeOperation = "source-atop";
  glow(c, ...p);
  c.restore();
};

const yardLamp = (c, x, y = 90, f = 1, open) => {
  if (!open) beam(c, x + 52 * f, y + 8, 170, "#ffc868", .36);
  halo(c, x + 52 * f, y + 4, 80, "#ffc868", .4);
  rect(c, x - 6, y, 12, 452 - y, "#0a0c22");
  rect(c, x - 2, y, 4, 450 - y, "#9292b6");
  mark(c, "#0a0c22", 10, x, y + 2, x + 60 * f, y - 6);
  rect(c, x + (f > 0 ? 34 : -72), y - 12, 38, 14, "#0a0c22");
  rect(c, x + (f > 0 ? 38 : -68), y - 3, 30, 8, "#ffe9a8");
};

const placard = (c, x, y, w, h, bg, ink, lines, legs = 1) => {
  if (legs) for (const u of [ 18, w - 26 ]) {
    rect(c, x + u - 2, y, 12, 452 - y, "#0a0c22");
    rect(c, x + u + 1, y, 5, 450 - y, "#9292b6");
  }
  rect(c, x - 5, y - 5, w + 10, h + 10, "#0a0c22");
  rect(c, x, y, w, h, bg);
  const s = h / (lines.length + .35);
  lines.forEach((t, i) => {
    const [a, col, z] = [].concat(t);
    lettering(c, a, x + w / 2, y + s * (i + .7), z || Math.min(s * 1.15, 44), col || ink, "Jersey 15", 0, w - 16);
  });
};

function turfBack(c, W, off = 0) {
  rect(c, 0, 344, W, 20, "#1c4a34");
  for (let i = -1; i < W / 34 + 1; i++) {
    const k = i + Math.round(off / 34);
    dot(c, i * 34, 350 - speck(k + 50, 5.1) * 18, 24, "#1c4a34");
    dot(c, i * 34 - 6, 342 - speck(k + 50, 5.1) * 18, 13, "#2f6d3a");
  }
  rect(c, 0, 362, W, 92, "#58a850");
  rect(c, 0, 362, W, 5, "#2a7a48");
  for (let i = 0; i < W / 5; i++) rect(c, speck(i + off, 7.77) * W, 370 + speck(i + off, 3.1) * 76, 8, 3, i % 3 ? "#7cc858" : "#2f8048");
}

const farPlayer = (c, x, y, k, top, kit, kick) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  const O = "#0a0c22", S = kit === 4 ? "#8a5640" : kit % 2 ? "#ffc8a8" : "#f0b890", sh = shade(S, -.3), pants = kit % 3 ? "#24243f" : "#ffffff", far = kick ? [ 4, -52, 2, -28, -10, -2 ] : [ -4, -52, -16, -30, -30, -6 ], near = kick ? [ 4, -52, 26, -44, 48, -30 ] : [ 4, -52, 18, -32, 14, -2 ];
  const limb = (p, w, col, sock) => {
    mark(c, O, w + 6, ...p);
    mark(c, col, w, ...p);
    if (sock) {
      const [a, b] = [ p[2], p[3] ], [u, v] = [ p[4], p[5] ];
      mark(c, top, w - 1, a + (u - a) * .45, b + (v - b) * .45, u, v);
      dot(c, u + 3, v, 6, O);
    }
  };
  limb([ -14, -94, -28, -82, -22, -62 ], 7, sh);
  limb(far, 10, sh, 1);
  limb(near, 11, S, 1);
  poly(c, O, -18, -64, 17, -64, 21, -36, 1, -38, -19, -34);
  poly(c, pants, -14, -62, 13, -62, 16, -40, 1, -42, -15, -38);
  shape(c, top, O, -10, -104, 0, -108, 11, -104, 20, -98, 18, -84, 15, -72, 15, -58, 0, -54, -15, -58, -16, -74, -18, -86, -19, -98, -10, -104);
  poly(c, shade(top, -.35), 5, -102, 16, -96, 14, -60, 7, -58);
  rect(c, -5, -92, 7, 14, "#ffffff");
  limb(kick ? [ 14, -96, 30, -104, 40, -92 ] : [ 14, -96, 28, -84, 34, -98 ], 7, S);
  mark(c, top, 9, 12, -97, 20, -94);
  c.beginPath();
  c.ellipse(2, -118, 12, 14, 0, 0, TAU);
  c.fillStyle = O;
  c.fill();
  c.beginPath();
  c.ellipse(3, -117, 9, 11, 0, 0, TAU);
  c.fillStyle = S;
  c.fill();
  c.beginPath();
  c.ellipse(0, -123, 11, 9, -.2, Math.PI * .9, TAU);
  c.closePath();
  c.fillStyle = kit % 2 ? O : "#5a3020";
  c.fill();
  rect(c, 7, -119, 3, 4, O);
  c.restore();
};

const kitHeap = (c, x, col) => {
  shape(c, col, "#0a0c22", x, 450, x - 4, 412, x + 20, 408, x + 60, 402, x + 96, 410, x + 116, 414, x + 112, 450, x + 50, 454, x, 450);
  mark(c, "#0a0c22", 6, x + 22, 410, x + 56, 380, x + 92, 410);
  mark(c, "#ffffff", 5, x + 8, 430, x + 106, 430);
};

const mesh = (c, x, w, y, h) => {
  for (let i = 0; i < (w + h) / 12; i++) {
    const a = x + i * 12;
    mark(c, "#b6b6db", 1.5, Math.min(a, x + w), y + Math.max(0, a - x - w), Math.max(x, a - h), y + Math.min(h, a - x));
    mark(c, "#b6b6db", 1.5, Math.max(x, a - h), y + Math.max(0, h - (a - x)), Math.min(a, x + w), y + Math.min(h, h - (a - x - w)));
  }
};

const wagon = (c, x, y, k, col, name) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  rect(c, 0, -230, 300, 200, "#0a0c22");
  rect(c, 6, -224, 288, 184, col);
  poly(c, "#0a0c22", 300, -190, 356, -190, 398, -110, 398, -30, 300, -30);
  poly(c, col, 304, -184, 352, -184, 392, -108, 392, -38, 304, -38);
  poly(c, "#4a7ac0", 316, -174, 350, -174, 378, -112, 316, -112);
  rect(c, 384, -84, 14, 18, "#fff4c0");
  rect(c, -6, -40, 410, 12, "#24243f");
  for (const w of [ 70, 326 ]) {
    dot(c, w, -26, 30, "#0a0c22");
    dot(c, w, -26, 13, "#b6b6db");
  }
  if (name) lettering(c, name, 150, -140, 46, "#ffffff", "Jersey 15", 0, 270);
  c.restore();
};

function clubhouse(c, W) {
  turfBack(c, W);
  for (const [x, h] of [ [ 60, 300 ], [ 170, 230 ] ]) {
    dot(c, x, 372 - h * .55, h * .28, "#1c4a34");
    dot(c, x - 14, 362 - h * .6, h * .18, "#2f6d3a");
    dot(c, x + 40, 380 - h * .45, h * .2, "#1c4a34");
    rect(c, x - 5, 330, 12, 50, "#33241e");
  }
  for (const [x, k] of [ [ 470, "#db2424" ], [ 590, "#e8e8f4" ], [ 1420, "#2449b6" ] ]) hatchback(c, x, 386, .24, k);
  rect(c, 270, 306, 190, 80, "#0a0c22");
  rect(c, 275, 311, 180, 71, "#1f7a4c");
  for (let i = 0; i < 180; i += 12) rect(c, 275 + i, 311, 4, 71, "#145a38");
  lettering(c, "KIT", 365, 346, 40, "#ffffff");
  rect(c, 730, 262, 680, 128, "#0a0c22");
  rect(c, 736, 288, 668, 98, "#b8b8c8");
  for (let i = 0; i < 668; i += 26) rect(c, 736 + i, 288, 3, 98, "#8a8aa4");
  rect(c, 722, 262, 696, 26, "#0a0c22");
  rect(c, 726, 266, 688, 17, "#e8e8f4");
  rect(c, 900, 244, 340, 44, "#0a0c22");
  rect(c, 905, 249, 330, 34, "#24408c");
  lettering(c, "CHANGING ROOMS", 1070, 267, 38, "#ffffff");
  for (const [x, w] of [ [ 770, 74 ], [ 860, 74 ], [ 1230, 60 ], [ 1310, 60 ] ]) {
    rect(c, x, 304, w, 34, "#0a0c22");
    rect(c, x + 4, 308, w - 8, 26, "#ffe2a0");
  }
  for (const x of [ 1010, 1080 ]) {
    rect(c, x, 300, 48, 88, "#0a0c22");
    rect(c, x + 4, 304, 40, 82, x > 1050 ? "#2f74c9" : "#c9303e");
    lettering(c, x > 1050 ? "US" : "THEM", x + 24, 326, 19, "#ffffff");
  }
  glow(c, 1050, 340, 170, "#ffe2a0", .22);
  rect(c, 646, 30, 16, 422, "#0a0c22");
  rect(c, 649, 30, 9, 420, "#2f8ae0");
  rect(c, 645, 396, 18, 56, "#1f7a4c");
  mark(c, "#0a0c22", 5, 640, 24, 668, 30);
  railings(c, 0, 190, 330);
  placard(c, 30, 196, 210, 126, "#1c5a4c", "#ffffff", [ "PLAYING FIELDS", [ "No dogs. No golf.", "#dbdbf0", 27 ], [ "No diving.", "#ffdb49", 32 ] ]);
  flood(c, 1450, 36);
  for (const [x, y, k, t, n, q] of [ [ 560, 420, .5, "#db2424", 1 ], [ 900, 424, .52, "#ffdb49", 2, 1 ], [ 960, 430, .54, "#2f74c9", 3 ] ]) farPlayer(c, x, y, k, t, n, q);
  dot(c, 926, 422, 5, "#ffffff");
}

function theMatch(c, W) {
  turfBack(c, W, 1500);
  for (const [x, y, k, t, n, q] of [ [ 620, 410, .44, "#ff8a2a", 1, 1 ], [ 690, 416, .46, "#6db6ff", 2 ], [ 780, 404, .4, "#db2424", 3 ], [ 850, 420, .48, "#b6ff6d", 4, 1 ], [ 560, 402, .4, "#ff6db6", 5 ] ]) farPlayer(c, x, y, k, t, n, q);
  rect(c, 540, 398, 340, 3, "#ffffff");
  goalPosts(c, 80, 440, 230);
  rect(c, 930, 300, 6, 152, "#0a0c22");
  poly(c, "#ffdb49", 936, 302, 978, 316, 936, 332);
  {
    const x = 580;
    rect(c, x, 330, 300, 122, "#0a0c22");
    poly(c, "#6d92b6", x + 6, 450, x + 6, 336, x + 294, 336, x + 294, 450);
    rect(c, x - 10, 318, 320, 16, "#0a0c22");
    rect(c, x - 6, 321, 312, 8, "#e8e8f4");
    lettering(c, "SUBS (ALL OF THEM)", x + 150, 352, 25, "#ffffff");
    for (let i = 0; i < 4; i++) person(c, x + 48 + i * 68, 392, [ "#db2424", "#ff8a2a", "#1f8a4c", "#6db6ff" ][i], [ "#ffbca4", "#8a5640", "#f0b890", "#ffc8a8" ][i]);
    rect(c, x + 4, 424, 292, 28, "#0a0c22");
    rect(c, x + 7, 427, 286, 58, "#a8784c");
    rect(c, x + 7, 427, 286, 5, "#dba46a");
    for (let i = 1; i < 6; i++) rect(c, x + 7 + i * 48, 427, 3, 25, "#6d4924");
  }
  {
    const x = 1010;
    rect(c, x, 210, 330, 212, "#0a0c22");
    rect(c, x + 5, 215, 320, 200, "#f4f4ee");
    rect(c, x + 5, 366, 320, 49, "#db2424");
    rect(c, x + 28, 252, 230, 96, "#0a0c22");
    rect(c, x + 33, 257, 220, 86, "#ffe2a0");
    person(c, x + 96, 300, "#ffffff", "#ffbca4", "#db2424");
    rect(c, x + 150, 300, 90, 20, "#b0502c");
    for (let i = 0; i < 4; i++) dot(c, x + 164 + i * 21, 298, 9, "#dd9a4e");
    rect(c, x + 22, 342, 242, 11, "#b6b6db");
    for (let i = 0; i < 9; i++) poly(c, i % 2 ? "#ffffff" : "#db2424", x + 20 + i * 28, 226, x + 48 + i * 28, 226, x + 50 + i * 29, 258, x + 20 + i * 29, 258);
    board(c, x + 40, 174, 230, 40, "#24243f");
    lettering(c, "BAP HAPPY", x + 155, 195, 38, "#ffdb49");
    lettering(c, "BURGERS", x + 165, 391, 36, "#ffffff");
    for (const w of [ 70, 262 ]) {
      dot(c, x + w, 422, 28, "#0a0c22");
      dot(c, x + w, 422, 12, "#b6b6db");
    }
    glow(c, x + 145, 310, 190, "#ffc868", .4);
  }
  kitHeap(c, 440, "#2449b6");
  kitHeap(c, 890, "#922424");
}

function lastPitch(c, W) {
  turfBack(c, W, 2900);
  flood(c, 110, 40);
  placard(c, 220, 200, 250, 144, "#24243f", "#ffffff", [ [ "FULL TIME", "#ffdb49" ], "US 0", "THEM 11" ]);
  rect(c, 560, 120, 8, 332, "#0a0c22");
  rect(c, 692, 120, 8, 332, "#0a0c22");
  mesh(c, 566, 128, 124, 300);
  for (const [x, y, k, t, n] of [ [ 500, 414, .46, "#ff6db6", 1 ], [ 180, 418, .5, "#1f8a4c", 2 ] ]) farPlayer(c, x, y, k, t, n);
}

const redRail = (c, x, w, y = 330) => palisade(c, x, w, y, "#d8242c");

const grasses = (c, x, w, y = 452, cols = [ "#b6496d", "#ffb6a0", "#8a5aa8", "#c9705a" ]) => {
  for (let i = 0; i < w / 6; i++) {
    const a = x + speck(i + x, 3.7) * w, h = 26 + speck(i + x, 8.3) * 44;
    mark(c, i % 3 ? "#4a7a48" : "#a8784c", 3, a, y, a + 4, y - h * .6, a - 4 + speck(i, 5.5) * 16, y - h);
    dot(c, a - 4 + speck(i, 5.5) * 16, y - h, 5, cols[i % cols.length]);
  }
};

const boxHedge = (c, x, w, y) => {
  rect(c, x, y, w, 452 - y, "#1c4a34");
  for (let i = 0; i < w / 7; i++) dot(c, x + speck(i + x, 6.7) * w, y + 4 + speck(i, 2.9) * (446 - y), 6, i % 3 ? "#2f6d3a" : "#4a8a48");
};

function academyGate(c, W) {
  rect(c, 0, 380, W, 72, "#6d6d84");
  c.fillStyle = "#0a0c22";
  c.beginPath();
  c.moveTo(130, 400);
  c.lineTo(130, 250);
  c.quadraticCurveTo(150, 104, 330, 100);
  c.lineTo(W, 100);
  c.lineTo(W, 400);
  c.fill();
  c.fillStyle = "#d8d8ec";
  c.beginPath();
  c.moveTo(330, 108);
  c.lineTo(W, 108);
  c.lineTo(W, 200);
  c.lineTo(350, 200);
  c.quadraticCurveTo(340, 130, 270, 112);
  c.fill();
  for (let x = 360; x < W; x += 22) rect(c, x, 108, 3, 92, "#a8a8c4");
  rect(c, 340, 204, W - 340, 190, "#c4c4d8");
  for (let x = 350; x < W; x += 120) rect(c, x, 200, 12, 200, "#d8242c");
  rect(c, 340, 198, W - 340, 9, "#d8242c");
  c.save();
  c.beginPath();
  c.moveTo(140, 400);
  c.lineTo(140, 252);
  c.quadraticCurveTo(160, 116, 262, 114);
  c.quadraticCurveTo(326, 126, 332, 210);
  c.lineTo(332, 400);
  c.clip();
  rect(c, 130, 90, 220, 320, "#ffe9b0");
  for (let x = 140; x < 340; x += 32) rect(c, x, 90, 6, 320, "#ffffff");
  for (let y = 160; y < 400; y += 52) rect(c, 130, y, 220, 5, "#ffffff");
  rect(c, 130, 330, 220, 70, "#6db649");
  c.restore();
  glow(c, 240, 260, 190, "#ffe9b0", .3);
  redRail(c, 0, 90, 318);
  rect(c, 96, 306, 22, 146, "#0a0c22");
  rect(c, 99, 309, 16, 141, "#d8242c");
  redRail(c, 330, W - 330, 318);
  grasses(c, 330, W - 330, 424, [ "#c9705a", "#dba46a", "#b0503c" ]);
  boxHedge(c, 320, W - 320, 408);
  placard(c, 490, 234, 236, 164, "#f4f4ff", "#c4242c", [ [ "THE ACADEMY", "#c4242c", 50 ], [ "Training ground", "#24243f", 34 ], [ "Trials: not today", "#6d6d92", 26 ] ]);
  rect(c, 490, 234, 12, 164, "#d8242c");
  rect(c, 714, 234, 12, 164, "#d8242c");
  yardLamp(c, 440, 70);
}

function academy(c, W) {
  const clad = (x, y, w, h) => {
    rect(c, x - 4, y - 5, w + 8, h + 5, "#0a0c22");
    rect(c, x, y, w, h, "#3c4460");
    for (let i = 0; i < w / 26; i++) for (let j = 0; j < h / 44; j++) {
      rect(c, x + i * 26, y + j * 44 + i % 2 * 20, 2.5, 30, "#59638a");
      if ((i * 7 + j * 5) % 4 === 0) rect(c, x + i * 26 + 3, y + j * 44, 23, 40, "#343a56");
    }
    rect(c, x, y, w, 5, "#8a92b8");
  };
  const stone = [ "#d6b080", "#c8a070", "#e0bc90", "#f0d0a8" ];
  clad(0, 150, 170, 302);
  GR = 1;
  bricks(c, 170, 164, 420, 288, stone, "#a07c58");
  rect(c, 166, 156, 428, 10, "#0a0c22");
  for (let i = 0; i < 5; i++) {
    rect(c, 208 + i * 40, 210, 24, 120, "#0a0c22");
    rect(c, 212 + i * 40, 214, 16, 112, i % 2 ? "#ffe2a0" : "#59638a");
  }
  lettering(c, "RECEPTION", 494, 240, 36, "#4a4460");
  rect(c, 590, 96, 300, 356, "#0a0c22");
  rect(c, 598, 104, 284, 348, "#d8242c");
  rect(c, 616, 122, 248, 330, "#ffe2a0");
  rect(c, 616, 122, 248, 60, "#dba46a");
  rect(c, 700, 200, 96, 130, "#c4242c");
  for (const x of [ 676, 738, 800 ]) rect(c, x, 122, 6, 330, "#24243f");
  for (const y of [ 186, 330 ]) rect(c, 616, y, 248, 5, "#24243f");
  rect(c, 684, 334, 112, 118, "#24243f");
  rect(c, 692, 342, 44, 110, "#ffe9b0");
  rect(c, 744, 342, 44, 110, "#ffe9b0");
  for (const [x, d] of [ [ 646, 1 ], [ 836, -1 ] ]) stander(c, x, 452, {
    skin: FAIR[x % 3],
    hair: d > 0 ? "none" : "crop",
    hairCol: "#5a3020",
    beard: d > 0 ? "full" : 0,
    top: "#24243f",
    trim: "#ffffff",
    coat: "blazer",
    tie: "#db2424",
    legs: "#24243f"
  }, d, .84);
  glow(c, 740, 320, 280, "#ffd890", .45);
  bricks(c, 890, 190, W - 890, 262, stone, "#a07c58");
  clad(930, 84, 440, 236);
  lettering(c, "THE", 1024, 150, 50, "#f4f4ff");
  lettering(c, "TRAINING", 1080, 200, 64, "#f4f4ff");
  lettering(c, "GROUND", 1058, 254, 64, "#f4f4ff");
  GR = 1.6;
  for (const x of [ 900, 1010, 1240 ]) {
    rect(c, x, 420, 90, 30, "#0a0c22");
    rect(c, x + 3, 423, 84, 22, "#e4d6be");
  }
  grasses(c, 0, 160, 452);
  grasses(c, 1110, 120, 452);
  grasses(c, 1336, 64, 452);
  boxHedge(c, 180, 380, 424);
  placard(c, 380, 330, 170, 62, "#ffdb49", "#24243f", [ [ "PLEASE KEEP OFF", "#24243f", 26 ], [ "THE SUPERSTARS", "#24243f", 26 ] ]);
}

const greyFence = (c, x, w, y = 322) => palisade(c, x, w, y, "#a8a8bc");

const SOOT = [ "#8a4a3c", "#7a4038", "#9c5642", "#bd7050" ], BUFF = [ "#d6a878", "#c89a6c", "#e2b888", "#f0cca0" ];

function oldWorks(c, W) {
  later(c, W, 0);
  bricks(c, 0, 210, 240, 242, SOOT, "#3a2430");
  rect(c, -4, 200, 248, 12, "#e0d0c0");
  bricks(c, 240, 120, 170, 332, SOOT, "#3a2430");
  rect(c, 236, 110, 178, 12, "#e0d0c0");
  bricks(c, 620, 140, 560, 312, SOOT, "#3a2430");
  rect(c, 616, 130, 568, 12, "#e0d0c0");
  bricks(c, 1180, 200, W - 1180, 252, SOOT, "#3a2430");
  rect(c, 1180, 190, W, 12, "#e0d0c0");
  bricks(c, 410, 40, 210, 412, [ "#9c5642", "#8a4a3c", "#ad644a", "#cc8058" ], "#3a2430");
  c.save();
  c.globalCompositeOperation = "source-atop";
  for (const [x, w, a] of [ [ 410, 34, .34 ], [ 444, 26, .14 ], [ 566, 24, .2 ], [ 590, 30, .42 ] ]) {
    c.fillStyle = `rgba(20,10,50,${a})`;
    c.fillRect(x, 40, w, 412);
  }
  c.restore();
  rect(c, 402, 28, 226, 14, "#e0d0c0");
  rect(c, 402, 40, 226, 5, "#3a2430");
  const pain = (x, y, w, h, on, n = 3) => {
    rect(c, x - 4, y - 4, w + 8, h + 10, "#0a0c22");
    rect(c, x, y, w, h, on ? "#ffe2a0" : "#4a5a88");
    for (let i = 1; i < n; i++) rect(c, x + w * i / n - 2.5, y, 5, h, "#ffffff");
    rect(c, x, y, w, 5, "#ffffff");
    rect(c, x, y + h * .4, w, 4, "#ffffff");
    rect(c, x - 6, y + h + 2, w + 12, 7, "#e0d0c0");
  };
  for (const y of [ 100, 250 ]) {
    pain(440, y, 40, 90, y < 200, 2);
    pain(490, y, 52, 90, 1, 2);
    pain(552, y, 40, 90, 0, 2);
  }
  pain(278, 168, 92, 74, 0);
  for (let i = 0; i < 4; i++) {
    rect(c, 620 + i * 140, 142, 14, 310, "#6d3a34");
    pain(652 + i * 140, 170, 80, 76, i === 1 || i === 2);
    pain(652 + i * 140, 288, 80, 76, i === 3);
  }
  rect(c, 1206, 250, 80, 202, "#0a0c22");
  shutters(c, 1210, 254, 72, 198, "#db6d24");
  placard(c, 30, 232, 190, 92, "#f4f4ff", "#24243f", [ [ "WALLOP & SONS", "#24243f", 36 ], [ "Sofas, mostly", "#6d6d92", 28 ] ], 0);
  placard(c, 256, 272, 140, 66, "#f4f4ff", "#2449b6", [ [ "BOLT ON", "#2449b6", 38 ], [ "Bolts", "#24243f", 24 ] ], 0);
  greyFence(c, 0, W);
  placard(c, 910, 236, 170, 88, "#24408c", "#ffffff", [ [ "TO LET", "#ffffff", 46 ], [ "Since 1994", "#ffdb49", 28 ] ]);
  yardLamp(c, 1150, 60, -1);
}

function yellowUnits(c, W) {
  const base = y => {
    bricks(c, 0, y, W, 340 - y, BUFF, "#a07854");
    bricks(c, 0, 340, W, 112, [ "#8a3a3a", "#7a3034", "#9c4a42", "#b85c4c" ], "#4a2028");
    rect(c, 0, 336, W, 6, "#6d3a34");
  };
  c.save();
  c.beginPath();
  c.moveTo(0, 452);
  c.lineTo(0, 190);
  c.lineTo(330, 170);
  c.lineTo(620, 60);
  c.lineTo(910, 160);
  c.lineTo(W, 130);
  c.lineTo(W, 452);
  c.clip();
  GR = 1.1;
  base(50);
  GR = 1.6;
  c.restore();
  mark(c, "#24243f", 15, -4, 188, 330, 168, 620, 58, 910, 158, W + 4, 128);
  mark(c, "#4a5a94", 4, -4, 184, 330, 164, 620, 54, 910, 154, W + 4, 124);
  const Y = "#ffd000", doorUp = (x, w, y = 220) => {
    rect(c, x - 6, y - 6, w + 12, 458 - y, "#0a0c22");
    shutters(c, x, y, w, 452 - y, Y);
  }, slot = (x, y, h) => {
    rect(c, x - 5, y - 5, 54, h + 10, "#0a0c22");
    rect(c, x, y, 44, h, Y);
    for (let i = 0; i < h / 44 - .4; i++) rect(c, x + 6, y + 6 + i * 44, 32, 34, i % 3 ? "#4a5a88" : "#ffe9b0");
  }, wide = (x, y, w, on) => {
    rect(c, x - 5, y - 5, w + 10, 62, "#0a0c22");
    rect(c, x, y, w, 52, Y);
    for (let i = 0; i < 3; i++) rect(c, x + 6 + i * (w - 6) / 3, y + 6, (w - 6) / 3 - 6, 40, on ? "#ffe9b0" : "#4a5a88");
  };
  doorUp(30, 150);
  doorUp(212, 150);
  slot(396, 180, 250);
  wide(470, 176, 130, 1);
  wide(650, 170, 150, 0);
  slot(836, 190, 240);
  doorUp(1e3, 220, 200);
  slot(1246, 180, 250);
  for (const [x, n] of [ [ 610, "8" ], [ 760, "7" ] ]) {
    rect(c, x, 296, 60, 156, "#0a0c22");
    rect(c, x + 5, 301, 50, 151, x > 700 ? "#24243f" : Y);
    rect(c, x + 5, 262, 40, 36, "#0a0c22");
    rect(c, x + 8, 265, 34, 30, Y);
    lettering(c, n, x + 25, 281, 32, "#24243f");
  }
  placard(c, 470, 252, 128, 70, "#f4f4ff", "#c4242c", [ [ "NUTS &", "#2449b6", 32 ], [ "VOLTS", "#c4242c", 36 ] ], 0);
  placard(c, 1016, 146, 190, 44, "#f4f4ff", "#1f7a4c", [ [ "THE GASKET CASE", "#1f7a4c", 31 ] ], 0);
  hatchback(c, 420, 452, .62, "#c4c4d8");
  {
    const x = 880;
    rect(c, x - 6, 372, 112, 20, "#0a0c22");
    rect(c, x - 2, 376, 104, 12, "#ffdb49");
    poly(c, "#0a0c22", x, 390, x + 100, 390, x + 92, 446, x + 8, 446);
    poly(c, "#2fae4c", x + 5, 392, x + 95, 392, x + 88, 442, x + 12, 442);
    for (const w of [ 18, 82 ]) dot(c, x + w, 446, 8, "#0a0c22");
  }
  yardLamp(c, 940, 70, -1);
  later(c, W, .18);
}

function handWash(c, W) {
  rect(c, 0, 240, W, 212, "#0a0c22");
  for (let i = 0; i < W; i += 18) rect(c, i, 246, 16, 206, "#e8e8f4");
  rect(c, 0, 240, W, 26, "#d8242c");
  later(c, W, .3);
  rect(c, 50, 160, 500, 24, "#0a0c22");
  for (let i = 0; i < 20; i++) rect(c, 54 + i * 25, 150, 21, 24, i % 2 ? "#e8e8f4" : "#c4c4d8");
  rect(c, 46, 180, 508, 74, "#0a0c22");
  rect(c, 50, 184, 500, 66, "#d8242c");
  lettering(c, "SHINY HAPPY MOTORS", 300, 208, 44, "#ffdb49", "Jersey 15", 0, 470);
  lettering(c, "Hand wash. Both hands. £6", 300, 236, 27, "#ffffff");
  for (const x of [ 62, 526 ]) {
    rect(c, x, 254, 14, 198, "#0a0c22");
    rect(c, x + 3, 254, 6, 196, "#ffdb49");
  }
  halo(c, 300, 300, 260, "#ffe9b0", .3);
  hatchback(c, 130, 446, .78, "#2f74c9");
  for (let i = 0; i < 26; i++) dot(c, 140 + speck(i, 3.1) * 340, 300 + speck(i, 7.7) * 130, 5 + i % 4 * 3, "#ffffff");
}

const greenRail = (c, x, w, y = 300) => palisade(c, x, w, y, "#1f6a4c");

function tipGate(c, W) {
  rect(c, 0, 250, 300, 202, "#0a0c22");
  rect(c, 0, 258, 296, 194, "#4a4a60");
  rect(c, 0, 250, 300, 12, "#8a8aa4");
  poly(c, "#0a0c22", 470, 452, 470, 280, 560, 236, 650, 280, 650, 452);
  poly(c, "#2f74c9", 476, 452, 476, 286, 644, 286, 644, 452);
  poly(c, "#24408c", 464, 288, 560, 240, 656, 288);
  rect(c, 520, 320, 50, 40, "#ffe2a0");
  rect(c, 0, 420, W, 32, "#2f6d3a");
  later(c, W, .32);
  greenRail(c, 0, 360);
  greenRail(c, 560, W - 560);
  rect(c, 360, 286, 16, 166, "#0a0c22");
  rect(c, 548, 286, 16, 166, "#0a0c22");
  placard(c, 30, 336, 236, 58, "#e8ff4a", "#1f7a4c", [ [ "Welcome to the tip", "#1f7a4c", 36 ] ], 0);
  placard(c, 296, 110, 270, 148, "#24408c", "#ffffff", [ [ "RUBBISH TIP", "#ffffff", 46 ], [ "Shuts at dusk", "#ffdb49", 34 ], [ "Do not climb in", "#dbdbf0", 30 ], [ "We mean it", "#dbdbf0", 26 ] ]);
  yardLamp(c, 640, 60, -1);
}

function skip(c, x, y, w, h, col, name) {
  poly(c, "#0a0c22", x - 6, y - 8, x + w + 6, y - 8, x + w - 8, y + h + 4, x + 8, y + h + 4);
  poly(c, col, x, y - 2, x + w, y - 2, x + w - 13, y + h, x + 13, y + h);
  rect(c, x - 6, y - 8, w + 12, 12, shade(col, .3));
  for (let i = 1; i < w / 34; i++) rect(c, x + i * 34 - 4, y + 6, 8, h - 10, shade(col, -.35));
  if (col !== "#d8242c") for (let i = 0; i < 14; i++) rect(c, x + 16 + speck(i + x, 3.3) * (w - 40), y + 10 + speck(i, 8.1) * (h - 24), 12, 5, shade(col, i % 2 ? -.3 : .25));
  if (name) {
    rect(c, x + w / 2 - 54, y + h * .28, 108, 36, "#0a0c22");
    rect(c, x + w / 2 - 50, y + h * .28 + 4, 100, 28, "#f4f4ff");
    lettering(c, name, x + w / 2, y + h * .28 + 19, 28, "#24243f", "Jersey 15", 0, 92);
  }
}

function tipYard(c, W) {
  for (const [x, y, w, k] of [ [ 120, 164, 150, "#1f7a4c" ], [ 276, 150, 170, "#1f6a4c" ], [ 452, 164, 150, "#24508c" ], [ 690, 100, 230, "#dbe4c8" ], [ 640, 200, 200, "#c4c4d8" ], [ 846, 200, 210, "#8fa88c" ], [ 1070, 170, 160, "#1f7a4c" ] ]) {
    rect(c, x - 4, y - 4, w + 8, 112, "#0a0c22");
    rect(c, x, y, w, 104, k);
    for (let i = 8; i < w; i += 16) rect(c, x + i, y + 4, 4, 96, shade(k, -.25));
    if (y === 100) for (const u of [ 20, 120 ]) {
      rect(c, x + u, y + 26, 70, 44, "#0a0c22");
      rect(c, x + u + 4, y + 30, 62, 36, "#ffe2a0");
    }
  }
  rect(c, 0, 286, W, 18, "#0a0c22");
  rect(c, 0, 290, W, 162, "#5a4c5c");
  for (let i = 0; i < W / 9; i++) rect(c, speck(i, 4.7) * W, 300 + speck(i, 2.3) * 140, 10, 4, i % 2 ? "#6d5c6d" : "#443848");
  later(c, W, .36);
  for (const [x, w] of [ [ 40, 190 ], [ 520, 210 ], [ 980, 190 ] ]) for (let i = 0; i < 8; i++) {
    const a = x + 14 + i * (w - 30) / 8, k = [ "#b0502c", "#6db6ff", "#e8b020", "#c4c4d8", "#1f8a4c" ][(i * 3 + x) % 5];
    poly(c, "#0a0c22", a - 6, 344, a + 4, 290 + i * 17 % 30, a + 34, 296 + i * 11 % 30, a + 36, 344);
    poly(c, k, a, 344, a + 7, 296 + i * 17 % 30, a + 29, 301 + i * 11 % 30, a + 31, 344);
  }
  skip(c, 30, 334, 210, 112, "#b05a34", "WOOD");
  skip(c, 268, 334, 222, 112, "#d8242c", "TELLIES");
  skip(c, 514, 334, 222, 112, "#a84c2c", "GARDEN");
  skip(c, 764, 334, 190, 112, "#5a6484", "MYSTERY");
  skip(c, 974, 334, 212, 112, "#1f8a5c", "SOFAS");
  {
    rect(c, 300, 282, 74, 58, "#0a0c22");
    rect(c, 306, 288, 62, 44, "#6db6ff");
    mark(c, "#ffffff", 4, 314, 300, 330, 296);
    rect(c, 392, 296, 60, 44, "#0a0c22");
    rect(c, 397, 301, 50, 33, "#24243f");
    mark(c, "#0a0c22", 4, 420, 296, 404, 268);
    mark(c, "#0a0c22", 4, 420, 296, 440, 270);
    rect(c, 810, 244, 58, 96, "#0a0c22");
    rect(c, 815, 249, 48, 90, "#f4f4ff");
    rect(c, 815, 282, 48, 4, "#9292b6");
    rect(c, 854, 256, 5, 20, "#6d6d92");
  }
  yardLamp(c, 500, 40);
  yardLamp(c, 1170, 70, -1);
}

const pots = (c, x, y, w) => {
  rect(c, x - 4, y - 4, w + 8, 22, "#0a0c22");
  rect(c, x, y, w, 13, "#3c4460");
  for (const u of [ 10, w - 18 ]) rect(c, x + u, y + 16, 10, 452 - y - 16, "#0a0c22");
  for (let i = 0; i < w / 17; i++) {
    const a = x + 9 + i * 17;
    rect(c, a - 6, y - 16, 13, 13, i % 2 ? "#ff6db6" : "#b0503c");
    for (let j = 0; j < 7; j++) dot(c, a - 8 + speck(i * 9 + j, 5.3) * 17, y - 22 - speck(i * 9 + j, 2.7) * 24, 5, j < 3 ? "#2f7c40" : [ "#ff6db6", "#ffffff", "#b66ddb", "#ff8a2a" ][(i + x) % 4]);
  }
};

const hedgerow = (c, W, y, from) => {
  for (let i = Math.floor(from / 46) - 2; i < (from + W) / 46 + 2; i++) {
    const h = 110 + speck(i, 4.3) * 120, x = i * 46 - from;
    mark(c, "#33241e", 9, x, y + 20, x + 4, y - h);
    for (let j = 0; j < 15; j++) {
      const v = 1.12 - j / 13.5, a = x + (j % 2 ? 1 : -1) * (4 + speck(i * 9 + j, 3.9) * 44) * (1.12 - v * .8), b = y - v * h, r = 30 - v * 10;
      dot(c, a, b + 6, r, "#1c4a34");
      dot(c, a - 2, b, r * .9, "#246d49");
      for (let n = 0; n < 9; n++) {
        const q = speck(n + j, i * 1.7 + 3) * TAU, u = Math.sqrt(speck(n * 3 + j, i + 5.1)) * r * .8;
        rect(c, a - 6 + Math.cos(q) * u, b - 6 + Math.sin(q) * u * .7, n % 3 ? 7.5 : 5, n % 3 ? 2.5 : 5, n % 3 ? "#4f9a4c" : (i * 5 + j) % 6 || n ? "#1c4a34" : "#c08a40");
      }
    }
  }
  rect(c, 0, y - 20, W, 120, "#1f5a3a");
};

function farmFence(c, x, w, y = 336) {
  mesh(c, x, w, y + 8, 100);
  for (const v of [ y, y + 48 ]) {
    rect(c, x, v - 3, w, 17, "#0a0c22");
    rect(c, x, v, w, 10, "#c89a5c");
    rect(c, x, v, w, 3, "#f0c888");
  }
  for (let i = 0; i <= w; i += 118) {
    rect(c, x + i - 3, y - 14, 22, 468 - y - 2, "#0a0c22");
    rect(c, x + i, y - 10, 14, 460 - y, "#b08048");
    rect(c, x + i, y - 10, 4, 460 - y, "#f0c888");
  }
}

const sheep = (c, x, y, k) => {
  c.save();
  c.translate(x, y);
  c.scale(k, Math.abs(k));
  for (const a of [ -26, -12, 16, 28 ]) mark(c, "#24243f", 8, a, -30, a, 0);
  for (let i = 0; i < 13; i++) dot(c, -34 + i * 23 % 70, -58 + i * 17 % 32, 19, i % 2 ? "#e4e0ec" : "#f8f4ff");
  c.beginPath();
  c.ellipse(48, -66, 17, 12, .5, 0, TAU);
  c.fillStyle = "#24243f";
  c.fill();
  dot(c, 50, -70, 3, "#ffffff");
  mark(c, "#24243f", 6, 38, -72, 28, -66);
  c.restore();
};

const pig = (c, x, y, k) => {
  c.save();
  c.translate(x, y);
  c.scale(k, Math.abs(k));
  for (const a of [ -32, -20, 20, 32 ]) mark(c, "#c9706d", 11, a, -24, a, 0);
  c.beginPath();
  c.ellipse(0, -42, 50, 28, 0, 0, TAU);
  c.fillStyle = "#ff9c9c";
  c.fill();
  dot(c, 48, -50, 21, "#ff9c9c");
  c.beginPath();
  c.ellipse(66, -46, 7, 10, 0, 0, TAU);
  c.fillStyle = "#c9706d";
  c.fill();
  dot(c, 52, -57, 3.4, "#24243f");
  poly(c, "#c9706d", 34, -66, 44, -82, 50, -64);
  mark(c, "#c9706d", 5, -50, -48, -64, -58, -58, -42);
  c.restore();
};

const hen = (c, x, y, col, f = 1) => {
  c.save();
  c.translate(x, y);
  c.scale(f, 1);
  mark(c, "#ffb600", 3, -4, -10, -4, 0);
  mark(c, "#ffb600", 3, 4, -10, 4, 0);
  shape(c, col, "#0a0c22", -22, -34, -10, -8, 6, -10, 18, -14, 14, -34, 20, -48, 10, -46, 0, -26, -22, -34);
  poly(c, "#db2424", 8, -46, 12, -56, 19, -46);
  poly(c, "#ffb600", 18, -42, 27, -39, 18, -36);
  dot(c, 14, -41, 2, "#0a0c22");
  c.restore();
};

const bulbs = (c, x, y, w, sag = 20) => {
  mark(c, "#0a0c22", 3, x, y, x + w / 2, y + sag * 2, x + w, y);
  for (let i = 1; i < w / 34; i++) {
    const t = i * 34 / w, a = x + t * w, b = y + sag * 4 * t * (1 - t);
    dot(c, a, b + 7, 6, i % 2 ? "#ffdb49" : "#fff4c0");
    glow(c, a, b + 7, 30, "#ffdb6d", .3);
  }
};

function farmGate(c, W) {
  hedgerow(c, W, 340, 0);
  bricks(c, 60, 250, 560, 202, [ "#a8493c", "#8e3a38", "#bd5a42", "#e0805a" ], "#4a1c30");
  later(c, W, .4);
  rect(c, 260, 262, 190, 190, "#0a0c22");
  rect(c, 268, 270, 174, 182, "#ffe2a0");
  rect(c, 351, 270, 8, 182, "#6d3a24");
  rect(c, 268, 270, 174, 10, "#6d3a24");
  person(c, 310, 350, "#1f8a4c");
  for (const x of [ 90, 170 ]) {
    rect(c, x, 290, 60, 80, "#0a0c22");
    rect(c, x + 5, 295, 50, 70, "#ffe2a0");
  }
  glow(c, 350, 340, 260, "#ffd890", .4);
  c.fillStyle = "#0a0c22";
  c.beginPath();
  c.moveTo(16, 250);
  c.lineTo(16, 210);
  c.quadraticCurveTo(340, 80, 684, 130);
  c.lineTo(684, 236);
  c.quadraticCurveTo(340, 206, 16, 250);
  c.fill();
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.moveTo(22, 236);
  c.lineTo(22, 212);
  c.quadraticCurveTo(340, 88, 678, 137);
  c.lineTo(678, 220);
  c.quadraticCurveTo(340, 188, 22, 236);
  c.fill();
  c.strokeStyle = "#6db649";
  c.lineWidth = 12;
  c.beginPath();
  c.moveTo(22, 238);
  c.quadraticCurveTo(340, 194, 678, 224);
  c.stroke();
  for (let i = 0; i < 54; i++) {
    const t = i / 54, x = 22 + t * 656, y = 238 - 74 * t + 60 * t * t;
    mark(c, "#6db649", 3, x, y, x + 3, y - 10 - i * 7 % 12);
  }
  c.save();
  c.translate(350, 166);
  c.rotate(-.03);
  lettering(c, "ACORN FARM", 0, 0, 66, "#1f7a4c", "Jersey 15", 0, 420);
  c.restore();
  for (const x of [ 36, 652 ]) {
    rect(c, x, 226, 18, 226, "#0a0c22");
    rect(c, x + 4, 226, 8, 224, "#b6b6db");
  }
  pots(c, 70, 410, 170);
  pots(c, 470, 410, 170);
  placard(c, 470, 288, 130, 78, "#fff4dc", "#7a1c24", [ [ "PLEASE", "#7a1c24", 27 ], [ "DO NOT FEED", "#7a1c24", 27 ], [ "CLIVE", "#db2424", 34 ] ], 0);
}

function farmPath(c, W) {
  hedgerow(c, W, 340, 700);
  poly(c, "#0a0c22", 470, 452, 470, 190, 670, 120, 880, 190, 880, 452);
  poly(c, "#24305c", 478, 452, 478, 196, 670, 130, 872, 196, 872, 452);
  for (let x = 486; x < 872; x += 18) rect(c, x, 200, 3, 252, "#39488a");
  mark(c, "#59638a", 7, 466, 192, 670, 121, 884, 192);
  rect(c, 600, 250, 140, 202, "#0a0c22");
  rect(c, 608, 258, 124, 194, "#ffc868");
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3 - i % 2; j++) {
    rect(c, 612 + j * 40 + i % 2 * 20, 400 - i * 30, 38, 28, "#b08048");
    rect(c, 615 + j * 40 + i % 2 * 20, 403 - i * 30, 32, 22, "#e8b84c");
  }
  rect(c, 0, 380, W, 72, "#3c7a48");
  for (let i = 0; i < W / 6; i++) rect(c, speck(i, 7.77) * W, 386 + speck(i, 3.1) * 62, 7, 3, i % 3 ? "#58a850" : "#245c40");
  later(c, W, .42);
  glow(c, 670, 350, 200, "#ffc868", .35);
  sheep(c, 110, 430, 1.25);
  sheep(c, 250, 420, -1.1);
  pig(c, 390, 440, 1.15);
  sheep(c, 830, 424, 1.15);
  for (const [x, k, f] of [ [ 480, "#f4f4ff", 1 ], [ 530, "#b0502c", -1 ], [ 760, "#f4f4ff", -1 ] ]) hen(c, x, 442, k, f);
  farmFence(c, 0, 440);
  farmFence(c, 750, W - 750);
  placard(c, 44, 262, 232, 72, "#fff4dc", "#7a1c24", [ [ "CLIVE IS NOT HUNGRY", "#7a1c24", 29 ], [ "CLIVE IS LYING", "#db2424", 32 ] ], 0);
  bulbs(c, 0, 210, 330);
  bulbs(c, 330, 210, 300);
  bulbs(c, 630, 210, 280);
}

const tyreArch = (c, x, r) => {
  c.lineCap = "butt";
  for (const [w, k] of [ [ r * .52, "#0a0c22" ], [ r * .42, "#34344a" ], [ r * .1, "#59638a" ] ]) {
    c.strokeStyle = k;
    c.lineWidth = w;
    c.beginPath();
    c.arc(x, 452, r - (w < r * .2 ? r * -.1 : 0), Math.PI, TAU);
    c.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i + .5) / 9 * Math.PI;
    mark(c, "#0a0c22", 4, x + Math.cos(a) * r * 1.06, 452 + Math.sin(a) * r * 1.06, x + Math.cos(a) * r * 1.24, 452 + Math.sin(a) * r * 1.24);
  }
};

function goatPen(c, W) {
  rect(c, 0, 180, W, 190, "#8a8aa4");
  rect(c, 0, 172, W, 12, "#0a0c22");
  for (let i = 0; i < W; i += 90) {
    rect(c, i, 184, 5, 180, "#6d6d84");
    rect(c, i + 14, 226, 62, 34, i % 270 ? "#4a5a88" : "#ffe2a0");
  }
  bricks(c, 380, 150, 190, 220, SOOT, "#3a2430");
  hedgerow(c, W, 340, 1600);
  rect(c, 0, 374, W, 80, "#3c8a48");
  for (let i = 0; i < W / 5; i++) rect(c, speck(i, 7.77) * W, 380 + speck(i, 3.1) * 68, 8, 3, i % 3 ? "#58a850" : "#24604a");
  later(c, W, .4);
  palisade(c, 0, W, 288, "#34445c");
  tyreArch(c, 210, 62);
  tyreArch(c, 350, 70);
  tyreArch(c, 466, 42);
  c.save();
  c.translate(210, 378);
  c.scale(.72, .72);
  goatBody(c, [ "#8a8aa4", "#c4c4d8", "#59597a", "#ffffff" ], {
    neck: .1
  });
  c.restore();
  c.save();
  c.translate(352, 370);
  c.scale(.8, .8);
  goatBody(c, [ "#a8643c", "#e0a060", "#6d3a24", "#ffffff", "#ffffff" ], {
    neck: 0
  });
  c.restore();
  {
    const x = 560;
    rect(c, x, 262, 150, 190, "#0a0c22");
    rect(c, x + 6, 280, 138, 172, "#8a2c2c");
    for (let i = 1; i < 6; i++) rect(c, x + 6, 280 + i * 29, 138, 4, "#5c1c24");
    poly(c, "#0a0c22", x - 18, 282, x + 6, 246, x + 156, 246, x + 172, 282);
    poly(c, "#6d8a5c", x - 10, 277, x + 10, 251, x + 152, 251, x + 163, 277);
    rect(c, x + 54, 330, 56, 122, "#1c1424");
    placard(c, x + 34, 290, 90, 32, "#fff4dc", "#24243f", [ [ "CLIVE", "#db2424", 30 ] ], 0);
  }
  {
    const x = 740;
    rect(c, x, 380, 160, 14, "#0a0c22");
    rect(c, x + 3, 382, 154, 8, "#c89a5c");
    for (const u of [ 10, 138 ]) rect(c, x + u, 394, 11, 58, "#8a5c3c");
    for (let j = 0; j < 3; j++) {
      rect(c, x + 14 + j * 46, 362, 42, 18, "#0a0c22");
      rect(c, x + 16 + j * 46, 366, 38, 12, "#b69278");
      for (let i = 0; i < 3; i++) {
        dot(c, x + 23 + j * 46 + i * 12, 362, 6, "#ffe2c0");
      }
    }
    placard(c, x + 16, 262, 128, 78, "#fff4dc", "#24243f", [ [ "EGGS £1", "#24243f", 36 ], [ "Be honest", "#db2424", 28 ] ], 0);
    rect(c, x + 76, 340, 6, 40, "#0a0c22");
  }
  yardLamp(c, 960, 76, -1);
  farmFence(c, 1040, W - 1040, 330);
  rect(c, 1172, 316, 176, 136, "#0a0c22");
  rect(c, 1184, 324, 152, 128, "#24246d");
  rect(c, 1184, 392, 152, 60, "#24604a");
  poly(c, "#b08a6a", 1240, 392, 1280, 392, 1330, 452, 1190, 452);
  for (const x of [ 1172, 1334 ]) {
    rect(c, x - 2, 306, 18, 148, "#0a0c22");
    rect(c, x + 1, 309, 11, 143, "#c89a5c");
  }
  poly(c, "#0a0c22", 1346, 334, 1394, 350, 1394, 460, 1346, 450);
  poly(c, "#f0c888", 1351, 344, 1388, 356, 1388, 366, 1351, 355);
  poly(c, "#c89a5c", 1351, 384, 1388, 394, 1388, 404, 1351, 395);
  poly(c, "#c89a5c", 1351, 424, 1388, 434, 1388, 444, 1351, 435);
  bulbs(c, 1e3, 200, 260);
  bulbs(c, 1260, 200, 260);
  placard(c, 1120, 240, 220, 70, "#1f7a4c", "#ffffff", [ [ "WAY OUT", "#ffffff", 36 ], [ "If he lets you", "#ffdb49", 27 ] ]);
}

function underfoot(c, X0) {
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
  };
  const lawn = (light, dark, blade) => {
    rect(c, -80, 438, 1560, 204, light);
    for (let x = -X0 % 260 - 260; x < 1660; x += 260) poly(c, dark, x, 438, x + 130, 438, x + 62, 641, x - 68, 641);
    for (let k = 0; k < 430; k++) {
      const x = speck(k + X0, 7.77) * 1400, y = 446 + speck(k + X0, 3.1) * 190;
      rect(c, x, y, 3, 5, k % 3 ? dark : blade);
    }
  };
  const white = (...p) => mark(c, "#ffffff", 5, ...p), line = (x, y0 = 440, y1 = 641) => white(x - X0 - (y0 - 440) * .34, y0, x - X0 - (y1 - 440) * .34, y1);
  strip(-100, 3560, () => {
    lawn("#499249", "#246d49", "#6db649");
    white(-80, 478, 1480, 478);
    for (const x of [ 1520, 2500 ]) line(x, 478);
    c.save();
    c.translate(1e3 - X0, 590);
    c.scale(1, .3);
    c.beginPath();
    c.arc(0, 0, 210, 0, TAU);
    c.lineWidth = 9;
    c.strokeStyle = "#ffffff";
    c.stroke();
    c.restore();
    line(1034, 478);
    for (const x of [ 1580, 2060 ]) line(x + 34, 478, 560);
    white(1587 - X0, 560, 2067 - X0, 560);
    for (const [x, d, w, h] of WALK.mud || []) {
      const u = x - X0, v = FLOOR + d;
      if (u < -240 || u > 1640) continue;
      for (const [k, col] of [ [ 1.12, "#492424" ], [ .94, "#924949" ], [ .8, "#492424" ] ]) {
        c.beginPath();
        for (let i = 0; i <= 26; i++) {
          const t = i / 26 * TAU, r = k * (1 + Math.sin(i * 2.4 + x) * .07);
          c.lineTo(u + Math.cos(t) * w * r, v + Math.sin(t) * h * r);
        }
        c.closePath();
        c.fillStyle = col;
        c.fill();
      }
      for (let i = 0; i < 7; i++) rect(c, u - w * .6 + speck(i + x, 4.1) * w * 1.2, v - h * .5 + speck(i + x, 8.3) * h, 22, 3, i % 2 ? "#9292b6" : "#242424");
    }
  });
  const tar = (base, bits) => {
    rect(c, -80, 438, 1560, 204, base);
    for (let i = 0; i < 520; i++) rect(c, speck(i + X0, 5.3) * 1400, 442 + speck(i + X0, 2.9) * 196, 5, 2.5, bits[i % bits.length]);
    rect(c, -80, 438, 1560, 10, "#000024");
  };
  strip(5800, 9e3, () => {
    tar("#49496d", [ "#6d6d92", "#242449", "#49496d" ]);
    const Y = "#b69224";
    for (let x = 5800; x < 9e3; x += 420) {
      const u = x - X0;
      if (u < -520 || u > 1500) continue;
      mark(c, Y, 6, u, 512, u + 400, 512);
      mark(c, Y, 6, u - 36, 616, u + 364, 616);
      if (x % 840) {
        mark(c, Y, 6, u, 512, u + 364, 616);
        mark(c, Y, 6, u + 400, 512, u - 36, 616);
      } else for (let k = 0; k <= 400; k += 100) mark(c, Y, 6, u + k, 512, u + k - 36, 616);
    }
    for (let i = 0; i < 9; i++) {
      const x = speck(i + X0, 9.3) * 1400, y = 470 + speck(i + X0, 6.6) * 150;
      for (const [r, k] of [ [ 1, "#242449" ], [ .6, "#24496d" ] ]) {
        c.beginPath();
        c.ellipse(x, y, 60 * r, 9 * r, 0, 0, TAU);
        c.fillStyle = k;
        c.fill();
      }
    }
  });
  strip(9e3, 10900, () => {
    tar("#49496d", [ "#242449", "#6d4949", "#242449", "#6d6d92" ]);
    for (const y of [ 598, 612 ]) mark(c, "#b69224", 6, -80, y, 1480, y);
    for (let x = -X0 % 300 - 300; x < 1500; x += 300) mark(c, "#242449", 3, x, 440, x - 68, 641);
    for (let i = 0; i < 40; i++) rect(c, speck(i + X0, 4.4) * 1400, 456 + speck(i + X0, 7.9) * 130, 10 + i % 3 * 5, 5, [ "#9292b6", "#924949", "#b66d49", "#ffffff" ][i % 4]);
  });
  strip(10900, 14400, () => {
    lawn("#246d49", "#244924", "#499249");
    const e = (x, s) => Math.sin((x + X0) / 90) * 6 + Math.sin((x + X0) / 37 + s) * 4;
    for (const [k, col] of [ [ 9, "#492424" ], [ 0, "#6d4949" ] ]) {
      c.beginPath();
      for (let x = -80; x <= 1480; x += 16) c.lineTo(x, 474 + e(x, 1) - k);
      for (let x = 1480; x >= -80; x -= 16) c.lineTo(x, 618 + e(x, 4) + k);
      c.closePath();
      c.fillStyle = col;
      c.fill();
    }
    for (let i = 0; i < 300; i++) {
      const y = 480 + speck(i + X0, 2.9) * 130;
      rect(c, speck(i + X0, 5.3) * 1400, y, 7, 2.5, i % 5 === 0 ? "#ffb600" : i % 3 ? "#924949" : "#492424");
    }
    for (let i = 0; i < 26; i++) {
      const x = speck(i + X0, 8.8) * 1400, y = 484 + speck(i + X0, 6.1) * 120;
      mark(c, "#ffdb49", 3, x, y, x + 16, y + (i % 2 ? 5 : -5));
    }
  });
}

MAPS.push(lay([ [ 1500, clubhouse, [], {
  place: [ "Playing fields", "Sunday league. On a Saturday" ],
  from: 40
} ], [ 1400, theMatch ], [ 700, lastPitch ], [ 800, academyGate, [], {
  setts: 1,
  place: [ "Training ground", "Liverpool train here. You do not" ],
  from: -30
} ], [ 1400, academy, [], {
  setts: 1
} ], [ 1300, oldWorks, [], {
  place: [ "The industrial estate", "You are lost now" ],
  from: 40
} ], [ 1300, yellowUnits ], [ 600, handWash ], [ 700, tipGate, [], {
  place: [ "The tip", "One man's rubbish. Still rubbish" ],
  from: 30
} ], [ 1200, tipYard ], [ 700, farmGate, [], {
  place: [ "Acorn Farm", "This is not the station" ],
  from: 40
} ], [ 900, farmPath ], [ 1500, goatPen, [], {
  place: [ "The goat pen", "He has seen you" ],
  from: 60
} ] ], {
  noLamp: [ [ -500, 2e4 ] ],
  under: underfoot
}));

function goatBody(c, k, o = {}) {
  const O = "#0a0c22", L = o.legs || [ 0, 0, 0, 0 ], U = o.up || [ 0, 0, 0, 0 ], n = o.neck || 0, R = o.rise || 0, dk = shade(k[2], -.3);
  c.save();
  if (o.sit) c.translate(0, 34);
  if (o.tip) {
    c.translate(-34, -40);
    c.rotate(o.tip);
    c.translate(34, 40);
  }
  const run = (pts, out = []) => {
    for (let i = 1; i < pts.length; i++) {
      const [a, b, r] = pts[i - 1], [x, y, q] = pts[i], m = Math.ceil(Math.hypot(x - a, y - b) / 2) || 1;
      for (let j = 0; j <= m; j++) {
        const t = j / m;
        out.push([ a + (x - a) * t, b + (y - b) * t, r + (q - r) * t ]);
      }
    }
    return out;
  };
  const bend = (pts, m = 5) => {
    const v = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const P = [ pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)] ];
      for (let j = 0; j < m; j++) {
        const t = j / m;
        v.push([ 0, 1, 2 ].map(q => .5 * (2 * P[1][q] + (P[2][q] - P[0][q]) * t + (2 * P[0][q] - 5 * P[1][q] + 4 * P[2][q] - P[3][q]) * t * t + (3 * P[1][q] - P[0][q] - 3 * P[2][q] + P[3][q]) * t * t * t)));
      }
    }
    v.push(pts[pts.length - 1]);
    return run(v);
  };
  const path = (ds, g = 0) => {
    const p = new Path2D;
    for (const [x, y, r] of ds) {
      p.moveTo(x + Math.max(.5, r + g), y);
      p.arc(x, y, Math.max(.5, r + g), 0, TAU);
    }
    return p;
  }, ink = (ds, col, g) => {
    c.fillStyle = col;
    c.fill(path(ds, g));
  };
  const leg = i => {
    const back = i < 2, far = i & 1, x = (back ? -44 : 34) + (far ? back ? 10 : 9 : 0), d = L[i], u = U[i], T = R;
    if (o.sit) return bend(back ? [ [ -42, -78, 23 ], [ -24, -56, 14 ], [ -34, -44, 8 ], [ -52, -42, 6 ] ] : [ [ 34, -74, 18 ], [ 48, -56, 10 ], [ 54, -46, 7 ], [ 36, -42, 6 ] ]).map(p => far ? [ p[0] + 9, p[1] - 3, p[2] ] : p);
    return bend(back ? [ [ x + 1, -86 + T, 23 ], [ x + 6 + d * .25, -60 + T * .7, 14 ], [ x - 7 + d * .62 - u * .3, -34 - u * .75, 7.5 ], [ x - 1 + d, -9 - u, 5.6 ] ] : [ [ x, -82 + T, 19 ], [ x + 1 + d * .2, -56 + T * .7, 11 ], [ x + 3 + d * .55 + u * .55, -33 - u * .7, 7.6 ], [ x + d, -9 - u, 5.4 ] ]);
  };
  const hoof = i => {
    if (o.sit) return;
    const back = i < 2, x = (back ? -45 : 34) + (i & 1 ? 10 : 0) + L[i], y = -U[i], w = U[i] > 4 ? .5 : 0;
    c.save();
    c.translate(x, y - 8);
    c.rotate(w);
    poly(c, O, -8, -3, 7, -3, 12, 9, -9, 9);
    poly(c, "#49496d", -5, 0, 5, 0, 8, 6, -6, 6);
    c.restore();
  };
  const Y = R, hx = 84 + n * 14, hy = -136 + n * 46 + Y, A = n * .95 - .06 + (o.nod || 0), H = (x, y, r) => [ hx + x * Math.cos(A) - y * Math.sin(A), hy + x * Math.sin(A) + y * Math.cos(A), r ];
  const back = bend([ [ -52, -90 + Y, 25 ], [ -22, -85 + Y, 30 ], [ 12, -84 + Y, 31 ], [ 40, -93 + Y, 27 ], [ 62, -112 + n * 16 + Y, 19 ], H(-6, 5, 16) ]), face = run([ H(-6, 3, 16), H(6, 3, 15.5), H(24, 9, 11.5), H(37, 12, 9) ]);
  for (const i of [ 1, 3 ]) {
    const l = leg(i);
    ink(l, O, 3.4);
    hoof(i);
    ink(l, k[2]);
    ink(l.filter(p => p[2] < 9), dk, -2.5);
  }
  const tail = bend([ [ -66, -104 + Y, 8 ], [ -76, -116 + Y, 7 ], [ -80, -132 + Y + (o.chew || 0), 3 ] ]);
  ink(tail, O, 3.4);
  const near = [ leg(0), leg(2) ], all = [ ...back, ...face, ...near[0], ...near[1] ];
  hoof(0);
  hoof(2);
  ink(all, O, 3.4);
  ink(tail, k[1]);
  ink(all, k[0]);
  c.save();
  c.clip(path(all));
  ink(back.map(([x, y, r]) => [ x, y + r * .95, r * .62 ]), k[2]);
  ink(back.map(([x, y, r]) => [ x - 1, y - r * .78, r * .5 ]), k[1]);
  if (k[4]) {
    ink(bend([ [ -20, -112 + Y, 13 ], [ -12, -88 + Y, 17 ], [ -19, -64 + Y, 11 ] ]), k[4]);
    ink(bend([ [ -9, -66 + Y, 7 ], [ -15, -56 + Y, 8 ] ]), "#b6b6db");
  }
  for (const q of near) {
    ink(q.map(([x, y, r]) => [ x, y, r ]), k[0]);
    const low = q.filter(p => p[2] < 10);
    ink(low, k[2]);
    ink(low.map(([x, y, r]) => [ x + r * .3, y, r * .45 ]), k[0]);
  }
  if (k[4]) ink(near[0].concat(near[1]).filter(p => p[2] < 6.2 && !o.sit), k[4]);
  for (let i = 0; i < 30; i++) {
    const x = -66 + speck(i, 3.7) * 118;
    if (k[4] && x > -40 && x < 2) continue;
    const y = -108 + speck(i, 8.3) * 44 + Y;
    mark(c, i % 3 ? k[2] : k[1], 2.4, x, y, x - 5, y + 7);
  }
  for (let i = 0; i < 3; i++) mark(c, k[2], 2.6, 50 + i * 7, -96 + Y - i * 7 + n * 9, 44 + i * 7, -84 + Y - i * 7 + n * 9);
  c.restore();
  const shag = [];
  for (let i = 0; i < 9; i++) shag.push(-26 + i * 6.2);
  if (!o.sit) for (const x of shag) {
    const y = -56 + Y, h = 10 + x * 7 % 5;
    poly(c, O, x - 6, y - 1, x + 7, y - 1, x - 3, y + h + 4);
  }
  if (!o.sit) for (const x of shag) {
    const y = -57 + Y, h = 10 + x * 7 % 5;
    poly(c, k[2], x - 5, y - 4, x + 6, y - 4, x - 3, y + h);
  }
  if (o.bell) {
    const a = [ 56, -96 + n * 20 + Y ], b = [ 70, -92 + n * 26 + Y ], e = [ 84, -112 + n * 40 + Y ];
    mark(c, O, 12, ...a, ...b, ...e);
    mark(c, "#db2424", 6.5, ...a, ...b, ...e);
    mark(c, "#ff6d6d", 2.5, a[0], a[1] - 2, b[0], b[1] - 2, e[0], e[1] - 2);
    const [u, v] = [ b[0] + 1, b[1] + 9 ];
    dot(c, u, v, 11, O);
    dot(c, u, v, 7.6, "#ffb600");
    dot(c, u - 2, v - 3, 3.4, "#ffff92");
    rect(c, u - 1.5, v + 2, 4, 6, O);
  }
  c.save();
  c.translate(hx, hy);
  c.rotate(A);
  for (const f of [ 1, 0 ]) {
    const h = bend([ [ f * 7 - 3, -11, 7 ], [ f * 7 - 9, -32, 6.2 ], [ f * 7 - 26, -47, 4.6 ], [ f * 7 - 44, -46, 2 ] ]);
    ink(h, O, 3.2);
    ink(h, f ? "#8a7a70" : "#e4d6be");
    if (!f) {
      ink(h.map(([x, y, r]) => [ x + r * .4, y + r * .5, r * .4 ]), "#b69278");
      for (let i = 0; i < 5; i++) {
        const q = h[Math.round((i + 1) * h.length / 6.5)];
        mark(c, "#8a7a70", 2.4, q[0] - q[2] * .7, q[1] - q[2] * .5, q[0] + q[2] * .7, q[1] + q[2] * .5);
      }
    }
  }
  const beard = bend([ [ 24, 20, 7 ], [ 22, 32 + (o.chew || 0) * .6, 6 ], [ 16, 45 + (o.chew || 0), 1.5 ] ]);
  ink(beard, O, 3);
  c.save();
  c.clip(path(run([ [ -6, 3, 16 ], [ 6, 3, 15.5 ], [ 24, 9, 11.5 ], [ 37, 12, 9 ] ])));
  ink([ [ 14, 6, 24 ] ], k[0]);
  ink(run([ [ -8, -10, 7 ], [ 10, -8, 5 ] ]), k[1]);
  ink(run([ [ 14, 0, 6.5 ], [ 32, 5, 6.5 ] ]), k[4] || k[1]);
  ink([ [ 42, 14, 13 ] ], k[3]);
  ink(run([ [ -4, 19, 6 ], [ 18, 20, 4 ] ]), k[2]);
  c.restore();
  ink(beard, k[3]);
  ink(beard.filter((p, i) => i > 4).map(([x, y, r]) => [ x + 2, y, r * .4 ]), "#b6b6db");
  dot(c, 41, 8, 2.6, O);
  mark(c, O, 2.8, 44, 17 + (o.chew || 0) * .5, 34, 20 + (o.chew || 0), 25, 16);
  const ear = bend([ [ -8, -4, 5 ], [ -20, 2, 7 ], [ -31, 12, 2.5 ] ]);
  ink(ear, O, 3);
  ink(ear, k[2]);
  ink(ear.map(([x, y, r]) => [ x, y - r * .3, r * .5 ]), k[0]);
  if (o.daze) {
    mark(c, O, 3.6, 5, -9, 15, 1);
    mark(c, O, 3.6, 15, -9, 5, 1);
  } else {
    c.beginPath();
    c.ellipse(12, -3, 8.6, 7.6, .1, 0, TAU);
    c.fillStyle = O;
    c.fill();
    c.beginPath();
    c.ellipse(12, -2.6, 6.2, 5.2, .1, 0, TAU);
    c.fillStyle = "#ffdb49";
    c.fill();
    rect(c, 11, -4.5, 5, 3.8, O);
    mark(c, O, o.cross ? 5 : 3, 2, o.cross ? -14 : -10, 20, o.cross ? -7 : -10);
  }
  if (o.crust) {
    poly(c, O, 38, 4, 66, 1, 60, 26, 42, 20);
    poly(c, "#ffb600", 42, 8, 61, 5, 57, 20);
    rect(c, 56, 3, 7, 5, "#b66d49");
  }
  c.restore();
  c.restore();
}

const CLIVE = [ "#b6602c", "#f0a45c", "#7a3420", "#f4f4ee", "#f4f4ee" ];

function goatFrame(f, time) {
  const m = f.mv, D = f.face > 0 ? "R" : "L", done = (id, o) => ({
    id: id + D,
    pose: o,
    mt: 0
  });
  const WALKS4 = [ {
    legs: [ 16, -12, -14, 14 ],
    up: [ 0, 6, 0, 0 ]
  }, {
    legs: [ 4, -2, -4, 2 ],
    up: [ 0, 16, 14, 0 ],
    rise: -2
  }, {
    legs: [ -12, 16, 14, -14 ],
    up: [ 6, 0, 0, 0 ]
  }, {
    legs: [ -2, 4, 2, -4 ],
    up: [ 16, 0, 0, 14 ],
    rise: -2
  } ];
  const RUN4 = [ {
    legs: [ 22, 28, -14, -22 ],
    up: [ 4, 8, 16, 10 ],
    rise: -3,
    tip: .05
  }, {
    legs: [ -18, -8, 20, 28 ],
    up: [ 0, 0, 20, 26 ],
    rise: -5,
    tip: -.05
  }, {
    legs: [ -34, -28, 34, 26 ],
    up: [ 16, 10, 10, 18 ],
    rise: -8
  }, {
    legs: [ -6, 6, 6, 16 ],
    up: [ 26, 20, 0, 0 ],
    rise: -2,
    tip: .07
  } ];
  if (f.st === "ko" || f.st === "down") return done("sit", {
    sit: 1,
    neck: .3,
    daze: 1
  });
  if (f.st === "atk") {
    const k = f.mt - m.s, n = (f.mt / 5 | 0) & 1, r = (f.mt / 4 | 0) & 3;
    if (m.pose === "leap") return k <= 0 ? done("lw" + n, {
      neck: .5,
      cross: 1,
      rise: 8 + n * 3,
      legs: [ 6, 6, -4, -4 ]
    }) : f.y < 0 ? done("lu" + (f.vy < 0 ? 1 : 0), {
      neck: f.vy < 0 ? .1 : .5,
      cross: 1,
      tip: f.vy < 0 ? -.3 : .2,
      legs: f.vy < 0 ? [ -22, -14, 16, 24 ] : [ -16, -8, 22, 28 ],
      up: f.vy < 0 ? [ 2, 6, 30, 24 ] : [ 18, 12, 4, 8 ]
    }) : done("ld", {
      neck: .7,
      rise: 9,
      legs: [ -8, -4, 10, 14 ]
    });
    if (k <= 0) return done("bw" + n, {
      neck: .8,
      cross: 1,
      rise: 3,
      legs: [ -4, 2, n ? -16 : 14, 2 ],
      up: [ 0, 0, n ? 4 : 16, 0 ]
    });
    if (m.pose === "nudge") return done("nd", {
      neck: 1,
      cross: 1,
      legs: [ -14, -6, 8, 14 ],
      rise: 2
    });
    if (k <= m.a) return done("br" + r, {
      neck: 1,
      cross: 1,
      ...RUN4[r]
    });
    return done("be", {
      neck: .5,
      legs: [ -6, 2, 12, 18 ],
      rise: 3
    });
  }
  if (f.munch > 0) {
    const n = (time * 7 | 0) & 1;
    return done("mu" + n, {
      neck: .25,
      chew: n * 5,
      crust: 1
    });
  }
  if (f.puff > 0) {
    const n = (time * 5 | 0) & 3;
    return done("dz" + n, {
      neck: .35,
      daze: 1,
      nod: [ 0, .16, 0, -.16 ][n],
      legs: [ -10, 8, -8, 12 ],
      rise: [ 3, 5, 3, 5 ][n]
    });
  }
  if (Math.abs(f.vx) > .5 || Math.abs(f.vz) > .4) {
    const n = (f.walk / 18 | 0) & 3;
    return done("wk" + n, {
      neck: .12,
      ...WALKS4[n]
    });
  }
  const n = (time * 2.5 | 0) & 3;
  return done("id" + n, {
    neck: [ 0, .04, .06, .04 ][n],
    chew: n & 1 ? 4 : 0,
    rise: [ 0, .8, 1.6, .8 ][n]
  });
}

const drawGoat = (c, f) => {
  c.save();
  c.translate(f.x, FLOOR + f.y);
  c.scale(f.face * f.def.size * 1.18, f.def.size * 1.18);
  goatBody(c, CLIVE, {
    bell: 1,
    ...Array.isArray(f.pose) ? {} : f.pose
  });
  c.restore();
};

const goatMug = c => {
  c.scale(.3, .3);
  c.translate(-84, 128);
  goatBody(c, CLIVE, {
    cross: 1
  });
};

const penEnd = c => {
  for (const [y, x] of [ [ 0, 0 ], [ 40, -14 ], [ 80, -28 ], [ 118, -42 ] ]) {
    rect(c, x - 9, y - 118, 18, 122, "#0a0c22");
    rect(c, x - 6, y - 114, 12, 116, "#b66d49");
    rect(c, x - 6, y - 114, 4, 116, "#ffb66d");
  }
  for (const v of [ -98, -62, -26 ]) {
    mark(c, "#0a0c22", 17, 0, v, -42, v + 118);
    mark(c, "#db926d", 10, 0, v, -42, v + 118);
    mark(c, "#ffdb92", 3, -1, v - 3, -43, v + 115);
  }
};

STUFF.oranges = c => {
  c.beginPath();
  c.ellipse(0, -6, 38, 9, 0, 0, TAU);
  inked(c, "#ffffff", 3.5);
  for (const [x, y, a] of [ [ -18, -13, -.2 ], [ 4, -12, .1 ], [ 20, -15, .3 ], [ -7, -25, 0 ], [ 11, -27, .2 ] ]) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.beginPath();
    c.arc(0, -3, 14, 0, Math.PI);
    c.closePath();
    inked(c, "#ff6d24", 3.5);
    rect(c, -10, -3, 20, 4, "#ffdb49");
    mark(c, "#ffffff", 2, 0, 0, 0, 7);
    c.restore();
  }
};

STUFF.burger = c => {
  shape(c, "#db9249", "#1a0a20", -29, -10, -28, 1, 0, 1, 28, 1, 29, -10, 0, -10, -29, -10);
  rect(c, -32, -18, 64, 10, "#1a0a20");
  rect(c, -30, -17, 60, 7, "#6d2449");
  poly(c, "#ffdb49", -28, -19, 28, -19, 14, -8, 4, -18, -10, -18);
  rect(c, -31, -24, 62, 6, "#246d49");
  shape(c, "#db9249", "#1a0a20", -30, -24, -28, -50, 0, -50, 28, -50, 30, -24, 0, -24, -30, -24);
  for (const [x, y] of [ [ -14, -38 ], [ 0, -43 ], [ 13, -37 ], [ -3, -33 ] ]) rect(c, x, y, 5, 3, "#ffffdb");
  mark(c, "#ffffff", 3, 0, -56, -5, -63, 1, -71);
};

STUFF.curry = c => {
  shape(c, "#ffffff", "#1a0a20", -40, -22, 40, -22, 34, -2, 0, 0, -34, -2, -40, -22);
  c.beginPath();
  c.ellipse(0, -24, 38, 10, 0, 0, TAU);
  inked(c, "#db9249", 3.5);
  c.save();
  c.beginPath();
  c.rect(-40, -40, 40, 30);
  c.clip();
  c.beginPath();
  c.ellipse(0, -25, 35, 8, 0, 0, TAU);
  c.fillStyle = "#ffffdb";
  c.fill();
  c.restore();
  for (const [x, y] of [ [ 8, -26 ], [ 20, -23 ], [ 16, -30 ], [ 28, -27 ] ]) rect(c, x - 4, y - 3, 9, 6, "#924949");
  for (let i = 0; i < 4; i++) mark(c, "#1a0a20", 7, -32 + i * 9, -27, -28 + i * 9, -46);
  for (let i = 0; i < 4; i++) mark(c, "#ffdb49", 4, -32 + i * 9, -27, -28 + i * 9, -45);
  mark(c, "#ffffff", 3, 12, -40, 7, -48, 13, -57);
  mark(c, "#ffffff", 3, 24, -40, 19, -48, 25, -57);
};

const eggBox = c => {
  rect(c, -30, -20, 60, 22, "#1a0a20");
  rect(c, -27, -17, 54, 16, "#924949");
  rect(c, -27, -17, 54, 4, "#db9249");
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.ellipse(-20 + i * 13.4, -23, 7, 9, 0, 0, TAU);
    inked(c, i % 2 ? "#ffffdb" : "#db9249", 3);
  }
};

PROPS.messages = c => {
  c.rotate(.5);
  c.translate(0, 8);
  mark(c, "#1a0a20", 15, 8, 0, 20, -52);
  mark(c, "#db9249", 10, 8, 0, 19, -49);
  for (const y of [ -20, -32, -43 ]) mark(c, "#ffdb92", 3, 8 + y * -.1, y, 17 + y * -.1, y - 3);
  mark(c, "#1a0a20", 13, -10, 0, -16, -40);
  mark(c, "#ffffdb", 8, -10, 0, -14, -26);
  mark(c, "#49b649", 8, -14, -26, -20, -44);
  mark(c, "#49b649", 6, -13, -26, -8, -44);
  rect(c, -29, -14, 58, 54, "#1a0a20");
  rect(c, -25, -10, 50, 46, "#24926d");
  rect(c, -25, -10, 50, 6, "#6ddb92");
  dot(c, 0, 16, 13, "#ffffdb");
  dot(c, 0, 16, 7, "#db2424");
};

const lineFlag = c => {
  mark(c, "#1a0a20", 11, -20, 0, 104, 0);
  mark(c, "#ffffff", 5, -20, 0, 102, 0);
  poly(c, "#1a0a20", 46, -4, 112, -4, 104, -52, 50, -48);
  poly(c, "#ffdb49", 52, -6, 105, -6, 99, -46, 55, -43);
  poly(c, "#db0000", 78, -6, 105, -6, 102, -26, 78, -25);
  poly(c, "#db0000", 54, -25, 78, -25, 77, -44, 55, -43);
}, tailpipe = c => {
  mark(c, "#1a0a20", 16, -22, 0, 30, 0);
  mark(c, "#b6b6db", 9, -22, 0, 30, 0);
  mark(c, "#1a0a20", 34, 44, 0, 84, 0);
  mark(c, "#92b6ff", 26, 44, 0, 84, 0);
  mark(c, "#ffffff", 5, 40, -7, 86, -7);
  for (const [x, y] of [ [ 50, 4 ], [ 70, 6 ], [ 82, -1 ] ]) rect(c, x, y, 9, 5, "#924949");
  mark(c, "#1a0a20", 15, 98, 0, 118, 5);
  mark(c, "#b6b6db", 8, 98, 0, 117, 5);
};

for (const [n, f, w] of [ [ "flag", lineFlag, 46 ], [ "exhaust", tailpipe, 48 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, -12);
    c.rotate(-.05);
    f(c);
  };
}

STUFF.kitbag = c => {
  shape(c, "#246ddb", "#1a0a20", -50, 0, -54, -38, -36, -42, 0, -50, 36, -42, 54, -38, 50, 0, 0, 3, -50, 0);
  rect(c, -44, -26, 88, 6, "#ffffff");
  mark(c, "#1a0a20", 8, -24, -40, 0, -74, 24, -40);
  mark(c, "#ffffff", 3, -24, -40, 0, -74, 24, -40);
  rect(c, 22, -48, 26, 12, "#1a0a20");
  rect(c, 25, -46, 20, 8, "#ffdb49");
};

STUFF.pallet = c => {
  c.scale(1.12, 1.12);
  for (let j = 0; j < 4; j++) {
    const y = -20 - j * 19;
    rect(c, -48, y, 96, 21, "#1a0a20");
    rect(c, -45, y + 2, 90, 7, "#db9249");
    rect(c, -45, y + 2, 90, 2.5, "#ffffdb");
    for (const x of [ -45, -9, 27 ]) rect(c, x, y + 10, 18, 7, "#924949");
  }
};

STUFF.hay = c => {
  rect(c, -54, -62, 108, 64, "#1a0a20");
  rect(c, -51, -59, 102, 58, "#db9249");
  rect(c, -51, -59, 102, 10, "#ffdb49");
  for (let i = 0; i < 26; i++) {
    const x = -48 + speck(i, 3.7) * 84, y = -50 + speck(i, 8.9) * 44;
    mark(c, i % 2 ? "#ffdb49" : "#924949", 3, x, y, x + 13, y + (i % 3 - 1) * 4);
  }
  for (const x of [ -24, 22 ]) rect(c, x, -59, 4, 58, "#db0000");
};

STUFF.trough = c => {
  poly(c, "#1a0a20", -72, -44, 72, -44, 60, 2, -60, 2);
  poly(c, "#49496d", -67, -40, 67, -40, 56, -2, -56, -2);
  rect(c, -72, -48, 144, 11, "#1a0a20");
  rect(c, -69, -46, 138, 6, "#92b6ff");
  for (let i = 0; i < 9; i++) dot(c, -56 + i * 14, -50 - i % 2 * 4, 9, i % 2 ? "#ffdb49" : "#db9249");
  for (const x of [ -34, 0, 34 ]) rect(c, x - 3, -36, 6, 33, "#92b6ff");
};

PROPS.footy = c => {
  c.translate(0, 19);
  ball(c);
};

PROPS.card = c => {
  c.rotate(.2);
  rect(c, -14, -19, 28, 38, "#1a0a20");
  rect(c, -11, -16, 22, 32, "#db0000");
  rect(c, -11, -16, 22, 5, "#ff6d92");
};

PROPS.stud = c => {
  shape(c, "#24243f", "#1a0a20", -22, -14, -8, -16, -4, -6, 8, -2, 24, 2, 26, 12, 0, 13, -22, 12, -24, 0, -22, -14);
  for (const x of [ -16, -4, 10, 20 ]) rect(c, x, 12, 5, 6, "#ffffff");
  mark(c, "#ffffff", 3, -2, -3, 8, 6);
  mark(c, "#ff6d24", 3, -12, -2, -6, 10);
};

PROPS.tyre = c => {
  dot(c, 0, 0, 29, "#1a0a20");
  dot(c, 0, 0, 25, "#49496d");
  dot(c, 0, 0, 17, "#1a0a20");
  dot(c, 0, 0, 14, "#92b6ff");
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU;
    mark(c, "#1a0a20", 4, 0, 0, Math.cos(a) * 13, Math.sin(a) * 13);
  }
};

PROPS.sponge = c => {
  c.beginPath();
  c.ellipse(0, 0, 21, 14, 0, 0, TAU);
  inked(c, "#ffdb49", 3.5);
  for (const [x, y] of [ [ -9, -3 ], [ 3, 4 ], [ 8, -5 ], [ -2, -7 ] ]) rect(c, x, y, 4, 4, "#db9249");
  for (const [x, y, r] of [ [ -18, -12, 6 ], [ -10, -17, 5 ], [ 16, -13, 6 ] ]) dot(c, x, y, r, "#ffffff");
};

PROPS.binbag = c => {
  shape(c, "#24243f", "#1a0a20", -20, 16, -30, -8, -6, -14, 0, -18, 6, -14, 30, -8, 20, 16, 0, 22, -20, 16);
  poly(c, "#24243f", -7, -14, -12, -27, 0, -20, 12, -27, 7, -14);
  mark(c, "#92b6ff", 3, -15, 8, -17, -2, -8, -8);
  mark(c, "#92b6ff", 3, 6, 10, 12, 2);
};

PROPS.feed = c => {
  poly(c, "#1a0a20", -19, -15, 19, -15, 14, 17, -14, 17);
  poly(c, "#92b6ff", -15, -11, 15, -11, 11, 13, -11, 13);
  for (const [x, y] of [ [ -10, -16 ], [ 0, -19 ], [ 10, -16 ] ]) dot(c, x, y, 6, "#ffdb49");
  rect(c, -14, -3, 28, 5, "#246ddb");
  mark(c, "#1a0a20", 4, -16, -14, 0, -36, 16, -14);
};
