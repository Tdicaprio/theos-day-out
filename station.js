const CREAM10 = "#ffecb0", RED10 = [ "#a8503c", "#984638", "#b86048", "#d48a60" ], DARK10 = [ "#7c3834", "#6d3030", "#8c443c", "#a85c4c" ], SAND10 = [ "#b86a58", "#a85a4e", "#c87c66", "#dc9c80" ], GIRDER = "#3cc494";

const sash10 = (c, x, y, w, h, o = {}) => {
  rect(c, x - 7, y - 7, w + 14, h + 14, INK9);
  rect(c, x - 4.5, y - 4.5, w + 9, h + 9, o.frame || "#ffffff");
  rect(c, x, y, w, h, "#49689c");
  rect(c, x, y + h * .5, w, h * .5, o.nets === 0 ? "#34508a" : "#dbdbf0");
  if (o.nets !== 0) for (let i = 4; i < w; i += 9) rect(c, x + i, y + h * .5, 2.5, h * .5, "#b6b6db");
  poly(c, "#b6dbff", x + w * .3, y, x + w * .6, y, x + w * .36, y + h * .5, x + w * .06, y + h * .5);
  const n = o.n || 3;
  for (let i = 1; i < n; i++) rect(c, x + w * i / n - 1.5, y, 3, h, o.frame || "#ffffff");
  for (const v of [ .25, .75 ]) rect(c, x, y + h * v - 1.5, w, 3, o.frame || "#ffffff");
  rect(c, x, y + h * .5 - 3, w, 6, o.frame || "#ffffff");
  rect(c, x - 11, y + h + 5, w + 22, 10, o.sill || INK9);
};

const stone10 = (c, x, y, w, h, n = 2) => {
  rect(c, x - 14, y - 16, w + 28, h + 30, INK9);
  rect(c, x - 11, y - 13, w + 22, h + 24, "#f0dcb8");
  rect(c, x - 11, y + h + 4, w + 22, 7, "#c4a888");
  win9(c, x, y, w, h, n, "#fff4dc");
  rect(c, x, y + h * .34, w, 5, "#fff4dc");
};

const notice10 = (c, x, y, w, h, L, bg = "#24243f") => {
  rect(c, x - 4, y - 4, w + 8, h + 8, INK9);
  rect(c, x, y, w, h, bg);
  rect(c, x + 3, y + 3, w - 6, 2.5, "#ffdb49");
  L.forEach((s, i) => lettering(c, s, x + w / 2, y + 7 + (i + .5) * (h - 12) / L.length, Math.min(30, (h - 12) / L.length * 1.2), i ? "#ffffff" : "#ffdb49", "Jersey 15", 0, w - 8));
};

const kerbRail = (c, x, w, y = 384) => {
  rect(c, x, y - 2, w, 11, INK9);
  rect(c, x, y, w, 5, "#dbdbf0");
  rect(c, x, y + 52, w, 7, INK9);
  rect(c, x, y + 53, w, 4, "#b6b6db");
  for (let i = 0; i <= w; i += 13) rect(c, x + i, y + 7, 4, 46, "#9292b6");
  for (let i = 0; i <= w; i += 130) {
    rect(c, x + i - 3, y - 4, 12, 456 - y, INK9);
    rect(c, x + i, y - 1, 6, 452 - y, "#dbdbf0");
  }
};

const slope10 = (c, k, ...p) => slate9(c, k, ...p);

const wall10 = (c, x, w, y = 400, tones = RED10, cap = "#dbb692") => {
  bricks(c, x, y, w, 452 - y, tones, "#5a2c30");
  rect(c, x - 5, y - 9, w + 10, 12, INK9);
  rect(c, x - 3, y - 7, w + 6, 7, cap);
};

const pub10 = (c, x, y, side, d) => stander(c, x, y, {
  trim: "#ffffff",
  ...FOLK[side],
  skin: FAIR[side % 3],
  holds: "pint"
}, d, .88);

function carters(c, W) {
  hedgerow(c, W, 330, 22400);
  path9(c, 0, W, 412);
  const O = INK9, K = CREAM10, lo = "#dbb67c";
  rect(c, 226, 14, 58, 120, O);
  rect(c, 230, 18, 50, 116, "#f4f4ee");
  rect(c, 222, 8, 66, 14, O);
  poly(c, O, 70, 262, 70, 176, 330, 22, 590, 176, 590, 262);
  poly(c, "#ffffff", 84, 262, 84, 182, 330, 38, 578, 182, 578, 262);
  for (const s of [ -1, 1 ]) {
    mark(c, O, 22, 330, 24, 330 + s * 272, 186);
    mark(c, "#49496d", 8, 330, 22, 330 + s * 268, 181);
  }
  for (const x of [ 150, 236 ]) sash10(c, x, 186, 42, 54, {
    n: 2
  });
  for (const [s, y] of [ [ "THE", 118 ], [ "CARTERS", 156 ], [ "ARMS", 194 ] ]) {
    lettering(c, s, 401, y + 4, 48, INK9, "Jersey 15", INK9, 190);
    lettering(c, s, 397, y, 48, "#ffc824", "Jersey 15", INK9, 190);
  }
  rect(c, 36, 240, 580, 212, O);
  rect(c, 40, 262, 572, 190, K);
  rect(c, 34, 236, 584, 26, O);
  rect(c, 38, 240, 576, 10, "#fff4dc");
  rect(c, 40, 300, 572, 5, lo);
  rect(c, 40, 432, 572, 20, O);
  for (const x of [ 76, 196, 440 ]) sash10(c, x, 322, 62, 78);
  sash10(c, 536, 322, 50, 78, {
    n: 2
  });
  rect(c, 422, 262, 6, 190, lo);
  notice10(c, 296, 312, 112, 96, [ "THE CARTERS", "Car park", "Beer garden", "at rear" ], "#6d1430");
  slope10(c, "#5a5a78", 584, 116, 548, 26, 1380, 26, 1440, 116);
  rect(c, 596, 112, 850, 340, O);
  rect(c, 600, 122, 842, 330, K);
  rect(c, 590, 108, 862, 15, O);
  rect(c, 592, 110, 858, 5, "#6d6d92");
  rect(c, 600, 432, 842, 20, O);
  rect(c, 1428, 122, 14, 310, lo);
  poly(c, O, 636, 452, 636, 104, 682, 88, 838, 88, 884, 104, 884, 452);
  poly(c, lo, 640, 432, 640, 112, 684, 98, 684, 432);
  poly(c, "#fff4d0", 684, 98, 836, 98, 836, 432, 684, 432);
  poly(c, lo, 836, 98, 880, 112, 880, 432, 836, 432);
  rect(c, 632, 262, 256, 13, O);
  rect(c, 640, 275, 240, 5, "#ffffff");
  poly(c, O, 622, 104, 690, 52, 830, 52, 898, 104);
  poly(c, "#92b6db", 636, 98, 694, 58, 826, 58, 884, 98);
  for (const [a, b] of [ [ 694, 684 ], [ 738, 734 ], [ 782, 786 ], [ 826, 836 ] ]) mark(c, "#ffffff", 5, a, 58, b, 98);
  mark(c, "#ffffff", 5, 694, 58, 826, 58);
  for (const y of [ 130, 302 ]) {
    const h = y < 200 ? 106 : 110;
    sash10(c, 706, y, 108, h, {
      n: 4
    });
    for (const x of [ 650, 846 ]) {
      rect(c, x - 3, y - 3, 30, h + 6, O);
      rect(c, x, y, 24, h, "#ffffff");
      rect(c, x + 3, y + 4, 18, h * .45, "#6d92db");
      rect(c, x + 3, y + h * .52, 18, h * .45, "#dbdbf0");
      rect(c, x + 10, y, 3, h, "#ffffff");
    }
  }
  rect(c, 936, 262, 182, 190, O);
  rect(c, 942, 268, 22, 184, "#34344e");
  rect(c, 1090, 268, 22, 184, "#34344e");
  rect(c, 976, 290, 102, 162, "#8c1c24");
  rect(c, 981, 295, 92, 157, "#db2424");
  for (const x of [ 990, 1032 ]) for (const [y, h] of [ [ 306, 58 ], [ 378, 54 ] ]) {
    rect(c, x, y, 32, h, "#8c1c24");
    rect(c, x + 3, y + 3, 26, h - 6, "#b62424");
  }
  dot(c, 1066, 374, 5, "#ffdb49");
  slope10(c, "#6d5a5a", 908, 268, 958, 200, 1096, 200, 1146, 268);
  rect(c, 904, 264, 246, 12, O);
  sash10(c, 990, 124, 76, 62);
  sash10(c, 1244, 132, 88, 106);
  sash10(c, 1244, 306, 88, 104);
  notice10(c, 1160, 306, 58, 100, [ "OPEN", "Mon to", "Sun ish" ], "#24243f");
  notice10(c, 1362, 306, 60, 100, [ "TONIGHT", "Darts", "More darts" ], "#24243f");
  for (const x of [ 918, 1212 ]) basket(c, x, 214, [ "#db2449", "#ff6db6", "#ffffff" ]);
  for (const x of [ 612, 1206, 1350 ]) floodlight(c, x, 126);
  rect(c, 1448, 128, 82, 9, O);
  rect(c, 1470, 136, 64, 98, O);
  rect(c, 1475, 141, 54, 88, "#db2424");
  rect(c, 1479, 145, 46, 20, "#ffdb49");
  lettering(c, "CARTERS", 1502, 155, 21, O, "Jersey 15", 0, 44);
  c.lineWidth = 5;
  c.strokeStyle = "#ffdb49";
  c.beginPath();
  c.arc(1502, 196, 20, 0, TAU);
  c.stroke();
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4;
    mark(c, "#ffdb49", 3, 1502 - Math.cos(a) * 20, 196 - Math.sin(a) * 20, 1502 + Math.cos(a) * 20, 196 + Math.sin(a) * 20);
  }
  rect(c, 1440, 262, 216, 190, O);
  rect(c, 1442, 274, 210, 178, K);
  rect(c, 1436, 258, 224, 16, O);
  wall10(c, 1560, W - 1560, 376);
  nameplate(c, 1664, 336, "GLOVERS BROW", 200, 0);
  rect(c, 1176, 210, 0, 0, O);
  rect(c, 1548, 150, 11, 302, O);
  rect(c, 1551, 152, 5, 300, "#6d6d92");
  rect(c, 1534, 150, 40, 96, O);
  for (const [y, k] of [ [ 168, "#ff2424" ], [ 198, "#6d4924" ], [ 228, "#1c4a34" ] ]) dot(c, 1554, y, 11, k);
}

function cartersYard(c, W) {
  hedgerow(c, W, 330, 24300);
  path9(c, 0, W, 408);
  wall10(c, 0, 130, 376);
  boards8(c, 130, W - 130, 268, [ "#8a5a3c", "#a4704a" ]);
  fairy(c, 130, 226, 330, 14);
  fairy(c, 460, 226, 330, 14);
  for (const x of [ 130, 460, 790 ]) {
    rect(c, x - 5, 214, 11, 238, INK9);
    rect(c, x - 2, 216, 5, 236, "#926d49");
  }
  notice10(c, 250, 294, 150, 62, [ "BEER GARDEN", "It is a car park" ], "#6d1430");
  for (const x of [ 190, 470, 720 ]) {
    c.save();
    c.translate(x, 450);
    c.scale(1.15, 1.35);
    picnic(c, 0, -46);
    c.restore();
  }
  pub10(c, 172, 452, 2, 1);
  pub10(c, 452, 452, 6, -1);
  pub10(c, 690, 452, 7, -1);
  for (const x of [ 420, 870 ]) bollardPale(c, x);
}

const bollardPale = (c, x) => {
  rect(c, x - 12, 388, 26, 64, INK9);
  rect(c, x - 8, 392, 18, 60, "#ffffff");
  rect(c, x + 4, 392, 6, 60, "#b6b6db");
  rect(c, x - 12, 384, 26, 9, INK9);
  rect(c, x - 9, 386, 20, 5, "#dbdbf0");
};

const arch10 = (c, x, w, y = 452) => {
  for (let i = 0; i <= w; i += 15) {
    const t = i / w, h = 74 + Math.sin(t * Math.PI) * 24;
    mark(c, INK9, 7, x + i, y, x + i, y - h);
    mark(c, "#6d6d92", 2, x + i - 1, y, x + i - 1, y - h);
  }
  for (const v of [ 18, 66 ]) rect(c, x, y - v, w, 7, INK9);
  c.lineWidth = 7;
  c.strokeStyle = INK9;
  c.beginPath();
  c.moveTo(x, y - 74);
  c.quadraticCurveTo(x + w / 2, y - 124, x + w, y - 74);
  c.stroke();
  c.lineWidth = 4;
  for (const s of [ -1, 1 ]) {
    c.beginPath();
    c.arc(x + w / 2 + s * 15, y - 80, 9, 0, TAU);
    c.stroke();
  }
};

function link10(c, x, o) {
  const y = 418, top = y - 296, w = 470;
  rect(c, x, top, w, 296, INK9);
  bricks(c, x, top + 4, w, 292, DARK10, "#3a1c24");
  const m = a => o.f ? x + w - a : x + a, L = (a, q) => o.f ? x + w - a - q : x + a;
  win9(c, L(40, 124), top + 26, 124, 74, 3);
  win9(c, L(236, 74), top + 26, 74, 70, 2);
  win9(c, L(370, 60), top + 26, 60, 56, 1);
  rect(c, x, top + 132, w, 24, INK9);
  rect(c, x, top + 135, w, 17, o.band || "#ffffff");
  const b = L(34, 200);
  rect(c, b - 8, top + 166, 216, 104, INK9);
  poly(c, "#ffffff", b - 4, top + 170, b + 204, top + 170, b + 204, top + 262, b - 4, top + 262);
  for (let i = 0; i < 5; i++) {
    const u = b + 4 + i * 40;
    rect(c, u, top + 178, 34, 76, i % 4 ? "#6d92db" : "#49689c");
    poly(c, "#b6dbff", u + 12, top + 178, u + 26, top + 178, u + 10, top + 254, u, top + 254);
    rect(c, u, top + 202, 34, 4, "#ffffff");
    rect(c, u, top + 228, 34, 4, "#ffffff");
    rect(c, u + 15, top + 178, 4, 76, "#ffffff");
  }
  rect(c, b - 12, top + 262, 224, 10, "#dbdbf0");
  const d = L(262, 74);
  rect(c, d - 6, top + 158, 86, 138, INK9);
  rect(c, d - 2, top + 162, 78, 134, "#ffffff");
  rect(c, d + 7, top + 170, 60, 126, o.d);
  for (const u of [ 13, 40 ]) {
    rect(c, d + u, top + 180, 21, 30, "#b6dbff");
    rect(c, d + u, top + 226, 21, 52, shade(o.d, -.2));
  }
  rect(c, d + 26, top + 216, 22, 5, "#ffdb49");
  const p = m(392);
  dot(c, p, top + 208, 37, INK9);
  dot(c, p, top + 208, 33, "#ffffff");
  dot(c, p, top + 208, 23, "#49689c");
  poly(c, "#b6dbff", p - 8, top + 187, p + 8, top + 187, p - 10, top + 227, p - 20, top + 219);
  rect(c, p - 2, top + 185, 4, 46, "#ffffff");
  rect(c, p - 23, top + 206, 46, 4, "#ffffff");
  rect(c, x + (o.f ? 0 : w - 7), top, 7, 296, INK9);
}

function linkRow(c, W) {
  hedgerow(c, W, 330, 25200);
  rect(c, 0, 396, W, 56, "#8a8a9c");
  slope10(c, "#7a5a5a", 26, 126, 60, 48, W - 90, 48, W - 56, 126);
  for (const [i, o] of [ {
    d: "#ffffff"
  }, {
    d: "#24508c",
    f: 1
  }, {
    d: "#924949",
    band: "#dbdbf0"
  } ].entries()) link10(c, 40 + i * 470, o);
  rect(c, 26, 122, W - 82, 12, INK9);
  rect(c, 28, 124, W - 86, 6, "#ffffff");
  aerial(c, 540, 50);
  aerial(c, 1180, 50);
  wall10(c, 0, 300, 408, DARK10);
  bush9(c, 6, 280, 418, 116, 3);
  arch10(c, 306, 96);
  wall10(c, 410, 380, 408, DARK10);
  bush9(c, 560, 120, 416, 48, 8);
  arch10(c, 796, 96);
  wall10(c, 900, 330, 408, DARK10);
  bush9(c, 1010, 214, 418, 100, 12);
  arch10(c, 1236, 96);
  wall10(c, 1340, W - 1340, 408, DARK10);
  for (const x of [ 292, 402, 782, 892, 1222, 1332 ]) {
    bricks(c, x, 366, 26, 86, DARK10, "#3a1c24");
    rect(c, x - 5, 358, 36, 11, INK9);
    rect(c, x - 3, 360, 32, 6, "#dbb692");
  }
  binsOut(c, 460, 450, .78, "maroon", "blue");
}

function quoined(c, x, o) {
  const y = 420, w = 620, K = o.k, B = "#7c5a4c", D = "#5a3c38", X = (a, q = 0) => o.f ? x + w - a - q : x + a, tri = (k, ...p) => poly(c, k, ...p.map((v, i) => i % 2 ? v : X(v)));
  chimney9(c, X(120, 42), 34);
  slope10(c, "#49496d", X(-14), 126, X(26), 62, X(360), 62, X(360), 126);
  rect(c, X(0, w), 122, w, 298, INK9);
  rect(c, X(4, w - 8), 126, w - 8, 294, K);
  tri(INK9, 292, 130, 462, -14, 636, 130);
  tri(K, 306, 132, 462, 2, 616, 132);
  for (const [a, b] of [ [ 290, 462 ], [ 462, 638 ] ]) {
    mark(c, INK9, 13, X(a), a === 462 ? -10 : 130, X(b), a === 462 ? 130 : -10);
  }
  rect(c, X(-12, 310), 118, 310, 12, INK9);
  for (const a of [ 0, w - 26 ]) for (let j = 0; j < 11; j++) {
    const q = j % 2 ? 26 : 18, u = a ? X(w - q, q) : X(0, q);
    rect(c, u, 130 + j * 26, q, 23, B);
    rect(c, u, 130 + j * 26, q, 4, "#a4826c");
  }
  const pane = (a, v, q, h, n) => {
    const u = X(a, q);
    rect(c, u - 15, v - 15, q + 30, h + 28, D);
    rect(c, u - 11, v - 11, q + 22, h + 22, B);
    rect(c, u, v, q, h, INK9);
    for (let i = 0; i < n; i++) {
      const s = q / n;
      rect(c, u + i * s + 3, v + 3, s - 6, h - 6, "#49689c");
      rect(c, u + i * s + 3, v + h * .55, s - 6, h * .45 - 3, "#dbdbf0");
      poly(c, "#b6dbff", u + i * s + s * .4, v + 3, u + i * s + s * .7, v + 3, u + i * s + s * .4, v + h * .5, u + i * s + 5, v + h * .5);
      if (i) rect(c, u + i * s - 5, v - 6, 10, h + 12, B);
    }
    rect(c, u - 20, v + h + 8, q + 40, 9, D);
  };
  pane(96, 158, 84, 72, 2);
  pane(396, 150, 128, 80, 3);
  pane(64, 282, 124, 104, 2);
  pane(420, 282, 104, 108, 1);
  const d = X(274, 74);
  rect(c, d - 6, 282, 86, 138, INK9);
  rect(c, d, 288, 74, 132, o.d);
  c.beginPath();
  c.ellipse(d + 37, 336, 17, 28, 0, 0, TAU);
  c.fillStyle = "#b6dbff";
  c.fill();
  for (const u of [ -20, 78 ]) rect(c, d + u, 300, 0, 0, D);
}

const railWall = (c, x, w, k = [ "#c49a5c", "#b68a50", "#d4aa6c", "#e8c48a" ]) => {
  bricks(c, x, 416, w, 36, k, "#8a6440");
  rect(c, x, 412, w, 6, INK9);
  for (let i = 8; i < w; i += 15) {
    rect(c, x + i, 366, 5, 48, INK9);
    poly(c, INK9, x + i - 4, 368, x + i + 2.5, 354, x + i + 9, 368);
  }
  rect(c, x, 376, w, 5, INK9);
  for (let i = 0; i <= w; i += w / Math.max(1, Math.round(w / 280))) {
    bricks(c, x + i - 15, 352, 32, 100, k, "#8a6440");
    poly(c, INK9, x + i - 22, 354, x + i + 1, 334, x + i + 24, 354);
    poly(c, "#926d49", x + i - 15, 351, x + i + 1, 338, x + i + 17, 351);
  }
};

function quoinRow(c, W) {
  hedgerow(c, W, 330, 26800);
  rect(c, 0, 396, W, 56, "#b6a48a");
  quoined(c, 20, {
    k: "#ffdb82",
    d: "#5a2434"
  });
  quoined(c, 640, {
    k: "#ece4d4",
    d: "#24508c",
    f: 1
  });
  railWall(c, 0, 280);
  arch10(c, 296, 80);
  railWall(c, 392, 500);
  arch10(c, 908, 80);
  railWall(c, 1004, W - 1004);
  bush9(c, 440, 150, 420, 44, 4);
}

function archHouse(c, x, o) {
  const y = 420, X = (a, q = 0) => o.f ? x + 600 - a - q : x + a, B = o.b || RED10, W0 = "#ffffff", tri = (k, ...p) => poly(c, k, ...p.map((v, i) => i % 2 ? v : X(v)));
  chimney9(c, X(446, 42), 22);
  slope10(c, "#7a6a72", X(230), 128, X(262), 54, X(592), 54, X(614), 128);
  rect(c, X(240, 360), 124, 360, 296, INK9);
  bricks(c, X(244, 352), 128, 352, 292, B, "#5a2c30");
  rect(c, X(234, 374), 120, 374, 11, INK9);
  tri(INK9, 14, 420, 14, 100, 78, 24, 208, 24, 272, 100, 272, 420);
  c.save();
  c.beginPath();
  for (const [a, b] of [ [ 20, 420 ], [ 20, 104 ], [ 82, 32 ], [ 204, 32 ], [ 266, 104 ], [ 266, 420 ] ]) c.lineTo(X(a), b);
  c.closePath();
  c.clip();
  bricks(c, X(14, 258), 28, 258, 392, B, "#5a2c30");
  for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) if ((i + j) % 4 === 0) rect(c, X(26 + i * 28, 14), 66 + j * 30, 14, 9, "#5a2c30");
  c.restore();
  slope10(c, "#7a6a72", X(70), 32, X(96), 2, X(190), 2, X(216), 32);
  c.lineCap = "butt";
  c.lineWidth = 19;
  c.strokeStyle = INK9;
  c.beginPath();
  c.arc(X(143), 138, 71, Math.PI, TAU);
  c.stroke();
  c.lineWidth = 13;
  c.strokeStyle = W0;
  c.beginPath();
  c.arc(X(143), 138, 71, Math.PI, TAU);
  c.stroke();
  for (const s of [ -1, 1 ]) rect(c, X(143) + s * 71 - 12, 134, 24, 13, W0);
  rect(c, X(92, 102), 128, 102, 92, W0);
  for (const a of [ 100, 148 ]) {
    rect(c, X(a, 38), 136, 38, 76, "#5a2434");
    rect(c, X(a + 4, 30), 140, 30, 68, "#dbdbf0");
    for (let j = 0; j < 7; j++) rect(c, X(a + 4, 30), 146 + j * 9, 30, 3, "#92b6db");
  }
  slope10(c, "#8a7a82", X(38), 262, X(72), 226, X(214), 226, X(248), 262);
  rect(c, X(44, 198), 258, 198, 162, INK9);
  rect(c, X(48, 190), 264, 190, 156, W0);
  for (const [a, q] of [ [ 56, 30 ], [ 94, 98 ], [ 200, 30 ] ]) {
    rect(c, X(a, q), 278, q, 104, "#5a2434");
    rect(c, X(a + 5, q - 10), 283, q - 10, 94, "#dbdbf0");
    for (let j = 0; j < 9; j++) rect(c, X(a + 5, q - 10), 290 + j * 10, q - 10, 3, "#92b6db");
    if (q > 50) rect(c, X(a + q / 2 - 3, 6), 278, 6, 104, "#5a2434");
  }
  rect(c, X(44, 198), 398, 198, 22, "#34344e");
  for (const [a, v, q, h] of [ [ 318, 160, 62, 56 ], [ 312, 288, 90, 90 ] ]) {
    rect(c, X(a - 12, q + 24), v - 20, q + 24, 16, W0);
    rect(c, X(a - 12, q + 24), v + h + 4, q + 24, 11, W0);
    win9(c, X(a, q), v, q, h, 2, "#5a2434");
    rect(c, X(a - 12, q + 24), v - 20, q + 24, 14, W0);
  }
  const d = X(462, 76);
  rect(c, d - 8, 274, 92, 146, INK9);
  rect(c, d - 4, 278, 84, 142, W0);
  rect(c, d + 5, 304, 66, 116, o.d);
  rect(c, d + 5, 284, 66, 16, "#b6dbff");
  for (const u of [ 13, 41 ]) {
    rect(c, d + u, 314, 21, 44, shade(o.d, .3));
    rect(c, d + u, 368, 21, 36, shade(o.d, -.3));
  }
  win9(c, X(470, 56), 160, 56, 56, 1, "#5a2434");
  rect(c, X(244, 352), 402, 352, 18, "#34344e");
}

function archRow(c, W) {
  hedgerow(c, W, 330, 28400);
  rect(c, 0, 400, W, 52, "#dbc49a");
  for (let j = 0; j < 4; j++) {
    rect(c, 0, 402 + j * 14, W, 2.5, "#a88c6c");
    for (let i = 0; i < W / 74; i++) rect(c, i * 74 + (j & 1) * 37, 402 + j * 14, 2.5, 14, "#a88c6c");
  }
  archHouse(c, 30, {
    d: "#24243f"
  });
  archHouse(c, 670, {
    d: "#1c5a4c",
    f: 1,
    b: DARK10
  });
  bush9(c, -10, 84, 448, 90, 4);
  bush9(c, 566, 170, 450, 74, 9);
  bush9(c, 1240, 90, 450, 100, 5);
  hatchback(c, 288, 450, .38, "#24508c");
  binsOut(c, 1160, 450, .74, "grey", "maroon");
}

function mixRow(c, W) {
  hedgerow(c, W, 330, 29900);
  rect(c, 0, 396, W, 56, "#8a8a9c");
  quoined(c, 10, {
    k: "#b6d0c4",
    d: "#db2449"
  });
  slope10(c, "#7a5a5a", 646, 126, 676, 48, W - 40, 48, W - 14, 126);
  link10(c, 664, {
    d: "#ffdb49"
  });
  rect(c, 648, 122, W - 664, 12, INK9);
  rect(c, 650, 124, W - 668, 6, "#ffffff");
  railWall(c, 0, 280);
  arch10(c, 296, 80);
  railWall(c, 392, 240);
  wall10(c, 664, 260, 408, DARK10);
  arch10(c, 932, 90);
  wall10(c, 1030, W - 1030, 408, DARK10);
  bush9(c, 672, 230, 418, 90, 6);
  satellite(c, 1090);
  placard(c, 512, 268, 116, 74, "#ffffff", INK9, [ [ "SOLD", "#db2424", 32 ], [ "to a goose", INK9, 24 ] ], 1);
}

function precinct(c, W) {
  const O = INK9, moss = (x, y, w) => {
    for (let i = 0; i < w / 5; i++) rect(c, x + speck(i, 3.3) * w, y + speck(i, 6.1) * 34, 9, 4, i % 3 ? "#6d8a49" : "#92a45a");
  };
  slope10(c, "#6d6d5a", 500, 214, 520, 172, 1150, 172, 1170, 214);
  moss(520, 176, 620);
  rect(c, 500, 212, 670, 170, O);
  bricks(c, 504, 216, 662, 166, RED10, "#5a2c30");
  for (let i = 0; i < 6; i++) win9(c, 540 + i * 108, 232, 46, 28, 1);
  rect(c, 500, 288, 670, 18, O);
  rect(c, 502, 290, 666, 10, "#ffffff");
  rect(c, 520, 306, 630, 76, "#34344e");
  for (const [x, k, s] of [ [ 530, "#db4992", "NAILED IT" ], [ 690, "#db2424", "TAN LINES" ], [ 850, "#24508c", "KEYS CUT" ], [ 1010, "#1c6a4c", "BAPS" ] ]) {
    rect(c, x, 306, 136, 24, k);
    lettering(c, s, x + 68, 318, 25, "#ffffff", "Jersey 15", 0, 130);
    if (k === "#db2424") shutters(c, x + 4, 332, 128, 50, "#8a8aa4"); else {
      rect(c, x + 4, 332, 128, 50, "#fff0b0");
      rect(c, x + 88, 332, 5, 50, O);
      rect(c, x + 4, 366, 84, 16, k);
    }
  }
  poly(c, "#a89ca4", 500, 382, 1170, 382, 1290, 452, 380, 452);
  for (let i = 0; i < 9; i++) mark(c, "#8a7c8a", 3, 560 + i * 68, 382, 430 + i * 100, 452);
  for (const y of [ 398, 420 ]) rect(c, 420, y, 850, 3, "#8a7c8a");
  rect(c, 700, 352, 26, 44, O);
  rect(c, 704, 356, 18, 38, "#49496d");
  poly(c, O, 360, 66, 510, 200, 510, 392, 360, 452);
  poly(c, "#8c443c", 364, 78, 506, 206, 506, 390, 364, 450);
  for (let i = 0; i < 7; i++) mark(c, "#6d3030", 3, 364, 110 + i * 46, 506, 218 + i * 24);
  for (const [a, b] of [ [ 384, 162 ], [ 424, 190 ], [ 462, 214 ] ]) {
    poly(c, "#ffffff", a, b, a + 26, b + 17, a + 26, b + 45, a, b + 32);
    poly(c, "#49689c", a + 4, b + 7, a + 22, b + 19, a + 22, b + 38, a + 4, b + 28);
  }
  poly(c, O, 364, 300, 510, 300, 510, 318, 364, 322);
  poly(c, "#dbdbf0", 364, 304, 510, 303, 510, 311, 364, 315);
  bricks(c, 0, 60, 362, 392, RED10, "#5a2c30");
  slope10(c, "#6d6d5a", -30, 66, -10, 10, 340, 10, 378, 66);
  moss(0, 16, 350);
  rect(c, 356, 60, 8, 392, O);
  rect(c, 40, 100, 200, 72, O);
  rect(c, 45, 105, 190, 62, "#ffffff");
  lettering(c, "YOUR NAME HERE", 140, 126, 28, "#b6b6db", "Jersey 15", 0, 180);
  lettering(c, "since 1994", 140, 150, 24, "#b6b6db", "Jersey 15", 0, 180);
  notice10(c, 262, 92, 78, 180, [ "UPSTAIRS", "Hair", "Brows", "Teeth", "Gossip" ], "#24243f");
  shutters(c, 44, 250, 128, 202, "#6d6d92");
  rect(c, 36, 238, 144, 16, O);
  win9(c, 210, 310, 110, 80, 2);
  poly(c, O, 1160, 200, 1290, 84, 1290, 452, 1160, 392);
  poly(c, "#7c3834", 1164, 206, 1286, 96, 1286, 446, 1164, 388);
  for (let i = 0; i < 7; i++) mark(c, "#5a2c30", 3, 1164, 224 + i * 24, 1286, 130 + i * 46);
  rect(c, 1206, 300, 34, 104, "#8a8aa4");
  bricks(c, 1286, 86, W - 1286, 366, RED10, "#5a2c30");
  slope10(c, "#6d6d5a", 1262, 90, 1300, 20, W + 20, 20, W + 20, 90);
  moss(1300, 30, W - 1300);
  win9(c, 1326, 116, 80, 58, 2);
  win9(c, 1490, 116, 120, 58, 3);
  slope10(c, "#5a6a4c", 1262, 256, 1292, 200, W + 20, 200, W + 20, 256);
  moss(1292, 206, W - 1292);
  rect(c, 1296, 256, W - 1300, 50, O);
  rect(c, 1300, 260, W - 1308, 42, "#ffffff");
  rect(c, 1300, 294, W - 1308, 8, "#2449b6");
  lettering(c, "NIP IN EXPRESS", 1300 + (W - 1308) / 2, 278, 42, "#db2424", "Jersey 15", 0, W - 1330);
  rect(c, 1300, 306, W - 1304, 146, "#34508a");
  win9(c, 1316, 318, 190, 98, 3, "#dbdbf0");
  goods9(c, 1318, 338, 186);
  for (let i = 1; i < 3; i++) rect(c, 1316 + i * 63, 318, 6, 98, "#dbdbf0");
  rect(c, 1528, 316, 124, 136, O);
  for (const u of [ 0, 60 ]) {
    rect(c, 1533 + u, 321, 54, 131, "#dbffff");
    poly(c, "#ffffff", 1546 + u, 321, 1562 + u, 321, 1546 + u, 452, 1534 + u, 452, 1534 + u, 410);
  }
  wall10(c, 0, 430, 418, RED10);
  wall10(c, 1150, 150, 418, RED10);
  chalk(c, 520, "OPEN", "probably");
  pillar10(c, 1236, 452);
}

const pillar10 = (c, x, y) => {
  rect(c, x - 32, y - 122, 64, 122, INK9);
  rect(c, x - 28, y - 118, 56, 104, "#db2424");
  rect(c, x - 28, y - 118, 12, 104, "#ff6d49");
  rect(c, x + 16, y - 118, 12, 104, "#8c1c24");
  rect(c, x - 28, y - 16, 56, 14, "#24243f");
  c.beginPath();
  c.ellipse(x, y - 122, 38, 17, 0, Math.PI, TAU);
  c.fillStyle = INK9;
  c.fill();
  c.beginPath();
  c.ellipse(x, y - 122, 33, 12, 0, Math.PI, TAU);
  c.fillStyle = "#ff4934";
  c.fill();
  rect(c, x - 37, y - 124, 74, 8, INK9);
  rect(c, x - 34, y - 122, 68, 4, "#db2424");
  rect(c, x - 20, y - 104, 40, 9, INK9);
  rect(c, x - 13, y - 84, 26, 32, "#ffffff");
  for (let i = 0; i < 4; i++) rect(c, x - 9, y - 78 + i * 6, 18, 2.5, "#6d6d92");
};

function cornerShop(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 33e3);
  bricks(c, 0, 96, 330, 356, RED10, "#5a2c30");
  slope10(c, "#6d6d84", -20, 100, 0, 34, 300, 34, 346, 100);
  win9(c, 60, 130, 90, 60, 2);
  win9(c, 200, 130, 90, 60, 2);
  rect(c, 14, 226, 304, 54, INK9);
  rect(c, 18, 230, 296, 46, "#24243f");
  lettering(c, "THE LAST RESORT", 166, 244, 32, "#ffdb49", "Jersey 15", 0, 280);
  lettering(c, "Holidays. Mostly Rhyl", 166, 265, 23, "#ffffff", "Jersey 15", 0, 280);
  rect(c, 18, 284, 296, 168, "#34344e");
  win9(c, 32, 298, 178, 112, 2, "#dbdbf0", "#b6dbff");
  rect(c, 34, 364, 176, 46, "#ffdb92");
  dot(c, 170, 326, 14, "#ffdb49");
  poly(c, "#24b68c", 60, 364, 74, 326, 40, 336);
  poly(c, "#24b68c", 60, 364, 74, 326, 104, 340);
  mark(c, "#926d49", 5, 74, 328, 82, 366);
  rect(c, 118, 298, 6, 112, "#dbdbf0");
  rect(c, 232, 290, 66, 162, "#db6d24");
  rect(c, 240, 300, 50, 80, "#b6dbff");
  const x = 340, w = 640;
  rect(c, x - 4, 150, w + 8, 302, INK9);
  rect(c, x, 154, w, 298, "#5a5a72");
  for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) rect(c, x + i * 26 + (j & 1) * 13, 158 + j * 21, 22, 3, "#6d6d8a");
  rect(c, x - 10, 140, w + 20, 18, INK9);
  rect(c, x - 7, 143, w + 14, 8, "#8a8aa4");
  rect(c, x + 8, 176, 548, 78, INK9);
  rect(c, x + 12, 180, 540, 70, "#ffffff");
  poly(c, "#2449b6", x + 12, 236, x + 552, 226, x + 552, 250, x + 12, 250);
  lettering(c, "LOCO LOCAL", x + 156, 206, 52, "#db2449", "Jersey 15", 0, 270);
  lettering(c, "Inconvenience Store", x + 418, 206, 34, "#2449b6", "Jersey 15", 0, 240);
  for (const [a, k, s] of [ [ 12, "#6db649", "FRUIT" ], [ 150, "#ffb600", "BREAD" ], [ 288, "#db2449", "NOT TODAY" ] ]) {
    rect(c, x + a, 268, 130, 160, INK9);
    rect(c, x + a + 4, 272, 122, 152, "#ffffff");
    rect(c, x + a + 4, 272, 122, 32, k);
    lettering(c, s, x + a + 65, 289, 29, "#ffffff", "Jersey 15", 0, 116);
    if (a === 12) for (let i = 0; i < 11; i++) {
      dot(c, x + 32 + i % 4 * 30, 346 + (i >> 2) * 28, 17, [ "#db2424", "#ffb600", "#6db649" ][i % 3]);
      dot(c, x + 27 + i % 4 * 30, 340 + (i >> 2) * 28, 5, "#ffffff");
    } else if (a === 150) for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.ellipse(x + 215, 334 + i * 34, 46, 15, 0, 0, TAU);
      c.fillStyle = "#b6702c";
      c.fill();
      for (const u of [ -22, 0, 22 ]) mark(c, "#ffdb92", 5, x + 208 + u, 340 + i * 34, x + 220 + u, 326 + i * 34);
    } else {
      rect(c, x + 306, 316, 94, 94, "#24243f");
      lettering(c, "BACK IN", x + 353, 344, 28, "#ffffff", "Jersey 15", 0, 90);
      lettering(c, "5 MIN", x + 353, 368, 28, "#ffdb49", "Jersey 15", 0, 90);
      lettering(c, "or 6", x + 353, 392, 25, "#ffffff", "Jersey 15", 0, 90);
    }
  }
  rect(c, x + 434, 266, 96, 186, INK9);
  rect(c, x + 440, 272, 84, 180, "#dbffff");
  rect(c, x + 440, 272, 84, 20, "#2449b6");
  person(c, x + 484, 338, "#db2449", "#f0b890");
  rect(c, x + 440, 402, 84, 50, "#8a5a3c");
  rect(c, x + 440, 402, 84, 6, "#dba46a");
  notice10(c, x + 546, 276, 80, 146, [ "WE SELL", "Milk", "Mops", "More mops", "One card" ], "#24243f");
  rect(c, x + w - 4, 184, 24, 9, INK9);
  rect(c, x + w + 14, 168, 138, 72, INK9);
  rect(c, x + w + 18, 172, 130, 64, "#db2492");
  lettering(c, "PAYDAY-ISH", x + w + 83, 194, 32, "#ffffff", "Jersey 15", 0, 122);
  lettering(c, "It is coming", x + w + 83, 219, 24, "#ffdbff", "Jersey 15", 0, 122);
  hatchback(c, 1020, 450, .42, "#24243f");
  wall10(c, 1e3, W - 1e3, 420);
}

function newsAndTea(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 34300);
  dash(c, 0, 40, 720, 180, "stone");
  slope10(c, "#6d6d84", -20, 46, -10, 0, 700, 0, 742, 46);
  for (const x of [ 50, 330, 520 ]) {
    rect(c, x - 14, 74, 118, 106, "#8a7a72");
    win9(c, x, 86, 90, 74, 2);
  }
  rect(c, 6, 216, 190, 236, INK9);
  rect(c, 10, 220, 182, 60, "#ff92db");
  lettering(c, "TALON SHOW", 101, 240, 36, "#ffffff", "Jersey 15", 0, 174);
  lettering(c, "Nails", 101, 264, 25, "#92246d", "Jersey 15", 0, 170);
  shutters(c, 14, 286, 174, 166, "#b692b6");
  const n = 206;
  rect(c, n, 196, 500, 256, INK9);
  rect(c, n + 5, 201, 490, 88, "#24242c");
  rect(c, n + 5, 201, 490, 5, "#6d6d92");
  for (const [d, a, b] of [ [ 4, "#924949", "#242449" ], [ 0, "#ff4949", "#6d6dff" ] ]) {
    lettering(c, "VILLAGE", n + 148 + d, 234 + d, 64, a, "Jersey 15", d ? 0 : "#ffffff", 220);
    lettering(c, "GOSSIP", n + 366 + d, 234 + d, 64, b, "Jersey 15", d ? 0 : "#ffffff", 200);
  }
  rect(c, n + 118, 262, 264, 22, "#ffffff");
  lettering(c, "YOU DID NOT HEAR IT HERE", n + 250, 273, 23, "#24242c", "Jersey 15", 0, 256);
  rect(c, n + 5, 294, 490, 158, "#2449db");
  rect(c, n + 5, 294, 490, 6, "#6d92ff");
  rect(c, n + 22, 312, 148, 116, "#dbffff");
  rect(c, n + 30, 324, 62, 104, "#ffffff");
  rect(c, n + 36, 334, 50, 36, "#db2449");
  for (const y of [ 344, 356 ]) rect(c, n + 42, y, 38, 3, "#ffffff");
  poly(c, INK9, n + 108, 430, n + 122, 366, n + 142, 366, n + 156, 430);
  poly(c, "#ffdb00", n + 113, 428, n + 125, 370, n + 139, 370, n + 151, 428);
  lettering(c, "WET", n + 132, 400, 23, INK9, "Jersey 15", 0, 34);
  rect(c, n + 186, 306, 104, 146, INK9);
  rect(c, n + 192, 312, 92, 140, "#ffe2a0");
  for (let j = 0; j < 4; j++) {
    rect(c, n + 236, 326 + j * 27, 48, 5, "#8a5a3c");
    for (let i = 0; i < 4; i++) rect(c, n + 239 + i * 11, 313 + j * 27, 8, 13, [ "#db2449", "#24b649", "#ffb600", "#2449db" ][(i + j) % 4]);
  }
  rect(c, n + 192, 312, 10, 140, "#2449db");
  rect(c, n + 306, 312, 172, 116, "#b6dbff");
  for (let j = 0; j < 4; j++) {
    rect(c, n + 312, 318 + j * 27, 78, 27, "#db2424");
    for (let i = 0; i < 6; i++) {
      rect(c, n + 317 + i * 12, 324 + j * 27, 8, 17, [ "#24242c", "#db2449", "#ff9224", "#6db649" ][j]);
      rect(c, n + 317 + i * 12, 330 + j * 27, 8, 5, "#ffffff");
    }
  }
  for (let i = 0; i < 9; i++) {
    const u = n + 400 + i % 3 * 25, v = 320 + (i / 3 | 0) * 34;
    rect(c, u, v, 21, 29, [ "#ffffff", "#ffdb49", "#ff92b6" ][i % 3]);
    rect(c, u, v, 21, 8, [ "#db2424", "#2449b6", "#24243f" ][(i + 1) % 3]);
  }
  const t = 740;
  poly(c, INK9, t - 8, 452, t - 8, 80, t + 6, 74, t + 470, 176, t + 470, 452);
  poly(c, "#f4f4ee", t, 452, t, 88, t + 460, 188, t + 460, 452);
  for (let i = 1; i < 6; i++) mark(c, "#c4c4d8", 3, t, 88 + i * 21, t + Math.min(460, i * 97), 88 + i * 21);
  mark(c, INK9, 20, t - 12, 76, t + 480, 182);
  mark(c, "#926d5a", 9, t - 10, 73, t + 478, 178);
  rect(c, t + 8, 196, 446, 70, INK9);
  rect(c, t + 12, 200, 438, 62, "#ffffff");
  for (const [d, k] of [ [ 4, "#6d6d92" ], [ 0, "#b6b6db" ] ]) lettering(c, "SECOND THOUGHTS", t + 231 + d, 222 + d, 50, k, "Jersey 15", d ? 0 : INK9, 420);
  lettering(c, "English. Chinese. Burgers. Kebabs. Doubts.", t + 231, 250, 24, "#2449b6", "Jersey 15", 0, 426);
  rect(c, t + 6, 266, 450, 22, "#2449b6");
  rect(c, t + 6, 266, 450, 6, "#6d92db");
  rect(c, t + 6, 288, 26, 164, "#24408c");
  rect(c, t + 40, 296, 90, 156, INK9);
  rect(c, t + 46, 302, 78, 150, "#ffe2a0");
  person(c, t + 86, 348, "#ffffff", "#f0b890", "#ffffff");
  rect(c, t + 46, 404, 78, 48, "#b6b6db");
  for (let i = 0; i < 3; i++) {
    const a = t + 144 + i * 102;
    rect(c, a, 296, 96, 156, "#ffffff");
    rect(c, a + 6, 302, 84, 72, INK9);
    rect(c, a + 10, 306, 76, 64, "#49689c");
    poly(c, "#b6dbff", a + 36, 306, a + 56, 306, a + 28, 370, a + 10, 370);
    rect(c, a + 10, 384, 76, 58, "#dbdbf0");
    rect(c, a + 16, 390, 64, 46, "#ffffff");
  }
  shutters(c, 1218, 230, 100, 222, "#8a8aa4");
  rect(c, 1210, 218, 116, 16, INK9);
  wall10(c, 1326, W - 1326, 380);
  stander(c, 1180, 452, {
    ...FOLK[6],
    skin: FAIR[1],
    trim: "#ffffff"
  }, 1, .88);
}

function bookies(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 330, 35800);
  bricks(c, 170, 20, 880, 190, [ "#b8503c", "#a84638", "#c86048", "#e08a60" ], "#6d2c30");
  slope10(c, "#6d6d84", 150, 28, 166, -14, 1050, -14, 1070, 28);
  for (const x of [ 240, 520, 800 ]) {
    poly(c, INK9, x - 14, 208, x - 14, 70, x + 20, 48, x + 140, 48, x + 174, 70, x + 174, 208);
    poly(c, "#dbdbf0", x - 8, 206, x - 8, 74, x + 22, 56, x + 22, 206);
    poly(c, "#ffffff", x + 22, 54, x + 138, 54, x + 138, 206, x + 22, 206);
    poly(c, "#b6b6db", x + 138, 56, x + 168, 74, x + 168, 206, x + 138, 206);
    rect(c, x + 34, 72, 92, 112, "#49689c");
    poly(c, "#b6dbff", x + 70, 72, x + 98, 72, x + 62, 184, x + 34, 184);
    rect(c, x + 78, 72, 5, 112, "#ffffff");
    rect(c, x + 34, 108, 92, 5, "#ffffff");
  }
  const N = "#24346d";
  rect(c, 164, 204, 892, 248, INK9);
  rect(c, 168, 208, 884, 244, N);
  rect(c, 168, 208, 884, 84, "#2c3c80");
  rect(c, 168, 208, 884, 5, "#6d6db6");
  rect(c, 160, 288, 900, 12, INK9);
  lettering(c, "NO CHANCE", 610, 240, 66, "#ffb649", "Jersey 15", 0, 400);
  lettering(c, "Bookmakers. Please gamble elsewhere", 610, 274, 27, "#ffffff", "Jersey 15", 0, 420);
  rect(c, 190, 306, 100, 146, INK9);
  rect(c, 196, 312, 88, 140, "#dbffff");
  poly(c, "#ffffff", 220, 312, 244, 312, 218, 452, 196, 452, 196, 440);
  rect(c, 196, 380, 88, 7, "#8a8aa4");
  rect(c, 310, 310, 720, 112, INK9);
  rect(c, 316, 316, 708, 100, "#fff0b0");
  for (let i = 0; i < 6; i++) {
    const x = 326 + i * 117, q = [ [ "FIVER", "Gone" ], [ "3.40 AT", "Aintree" ], [ "2 LEGS", "Four short" ], [ "SURE", "thing" ], [ "ODDS", "and sods" ], [ "FIVER", "Also gone" ] ][i];
    rect(c, x, 318, 104, 96, N);
    lettering(c, q[0], x + 52, 338, 32, "#ffffff", "Jersey 15", 0, 98);
    lettering(c, q[1], x + 52, 362, 25, "#ffdb49", "Jersey 15", 0, 98);
    rect(c, x, 380, 104, 34, "#ffdb00");
    lettering(c, "STOP IT", x + 52, 397, 28, INK9, "Jersey 15", 0, 96);
  }
  rect(c, 168, 424, 884, 28, "#1c2850");
  rect(c, 40, 250, 98, 202, INK9);
  rect(c, 45, 255, 88, 197, "#b6b6c4");
  rect(c, 45, 255, 88, 44, "#49db24");
  lettering(c, "CASH", 89, 270, 30, "#ffffff", "Jersey 15", 0, 84);
  lettering(c, "in theory", 89, 289, 23, INK9, "Jersey 15", 0, 84);
  rect(c, 58, 312, 62, 40, INK9);
  rect(c, 62, 316, 54, 32, "#49b6db");
  for (let i = 0; i < 9; i++) rect(c, 60 + i % 3 * 12, 362 + (i / 3 | 0) * 10, 9, 7, "#49496d");
  rect(c, 100, 366, 22, 7, INK9);
  rect(c, 45, 414, 88, 14, "#49db24");
  litterBin(c, 1110);
  wall10(c, 1070, W - 1070, 420);
}

function gapTen(c, W) {
  hedgerow(c, W, 330, 37e3);
  grass9(c, 0, W, 398, 5);
  tree(c, 120, 410, 320, "#6d4a3c");
  bench9(c, 190);
  placard(c, 390, 236, 96, 74, "#ffffff", INK9, [ [ "TRAINS", "#2449b6", 28 ], [ "Nearly", INK9, 25 ] ], 1);
}

function railwayPub(c, W) {
  hedgerow(c, W, 330, 37600);
  path9(c, 0, W, 410);
  const O = INK9;
  chimney9(c, 200, 62);
  slope10(c, "#6d6d84", 20, 146, 50, 92, 430, 92, 450, 146);
  rect(c, 34, 142, 406, 276, O);
  bricks(c, 38, 146, 398, 272, BROWN9, "#5a3c34");
  for (const x of [ 78, 312 ]) {
    win9(c, x, 178, 78, 60, 2);
    win9(c, x, 300, 78, 74, 2);
  }
  rect(c, 192, 282, 104, 136, O);
  rect(c, 198, 288, 92, 130, "#34344e");
  rect(c, 208, 300, 72, 118, "#db2424");
  rect(c, 218, 310, 52, 34, "#ffdb92");
  grass9(c, 0, 440, 414, 4);
  wall10(c, 0, 446, 428);
  for (let i = 4; i < 440; i += 14) rect(c, i, 374, 5, 48, O);
  rect(c, 0, 380, 440, 6, O);
  const L = 470, w = 1200;
  slope10(c, "#6d7080", L - 14, 138, L + 20, 50, L + w - 20, 50, L + w + 14, 138);
  for (let x = L + 24; x < L + w - 24; x += 22) {
    rect(c, x, 42, 18, 12, O);
    rect(c, x + 2, 44, 14, 8, "#db6d49");
  }
  chimney9(c, L + 60, 0);
  chimney9(c, L + 950, 0);
  rect(c, L - 4, 134, w + 8, 318, O);
  bricks(c, L, 138, w, 314, RED10, "#5a2c30");
  rect(c, L, 430, w, 22, "#34344e");
  const gable = (x, q, up) => {
    const m = x + q / 2;
    bricks(c, x, 120, q, 180, RED10, "#5a2c30");
    poly(c, O, x - 20, 146, m, up - 12, x + q + 20, 146);
    poly(c, "#f4ead0", x + 6, 138, m, up + 12, x + q - 6, 138);
    for (const [a, b, d, e] of [ [ m, up + 8, m, 140 ], [ x + 28, 138, m, 92 ], [ x + q - 28, 138, m, 92 ] ]) mark(c, "#24243f", 9, a, b, d, e);
    rect(c, x + 4, 130, q - 8, 11, "#24243f");
    for (const s of [ -1, 1 ]) {
      mark(c, O, 21, m, up - 6, m + s * (q / 2 + 18), 146);
      mark(c, "#4a4a68", 9, m, up - 8, m + s * (q / 2 + 16), 142);
    }
    rect(c, m - 4, up - 34, 9, 30, O);
    dot(c, m, up - 34, 6, O);
    rect(c, x - 4, 146, 5, 284, "#5a2c30");
    rect(c, x + q, 146, 5, 284, "#5a2c30");
  };
  for (const [x, up] of [ [ L + 40, 26 ], [ L + 318, 14 ], [ L + 600, 14 ], [ L + 950, 26 ] ]) {
    gable(x, 200, up);
    stone10(c, x + 48, 172, 104, 78, 2);
  }
  for (const [x, q, n] of [ [ L + 56, 168, 2 ], [ L + 334, 168, 2 ], [ L + 596, 208, 3 ], [ L + 966, 168, 2 ] ]) stone10(c, x, 330, q, 74, n);
  rect(c, L + 30, 272, 480, 46, O);
  rect(c, L + 34, 276, 472, 38, "#24242c");
  rect(c, L + 34, 276, 472, 3, "#dba424");
  rect(c, L + 34, 311, 472, 3, "#dba424");
  lettering(c, "THE RAILWAY", L + 270, 296, 50, "#ffc849", "Jersey 15", 0, 420);
  for (const x of [ L + 20, L + 286, L + 536, L + 840, L + 1180 ]) basket(c, x, 306, [ "#ff6db6", "#ffdb49", "#ffffff" ]);
  notice10(c, L + 246, 336, 60, 84, [ "QUIZ", "We know", "nothing" ], "#1c3a34");
  notice10(c, L + 534, 336, 42, 72, [ "LIVE", "Sports" ], "#24243f");
  notice10(c, L + 1146, 334, 44, 80, [ "OPEN", "MIC", "Sorry" ], "#1c3a34");
  rect(c, L + 826, 250, 112, 202, O);
  rect(c, L + 832, 270, 100, 182, "#5a2434");
  rect(c, L + 842, 290, 80, 162, "#db2424");
  for (const u of [ 850, 886 ]) for (const [y, h] of [ [ 300, 52 ], [ 366, 66 ] ]) rect(c, L + u, y, 28, h, "#8c1c24");
  dot(c, L + 914, 368, 5, "#ffdb49");
  poly(c, O, L + 796, 282, L + 882, 168, L + 968, 282);
  poly(c, "#f4ead0", L + 822, 272, L + 882, 190, L + 942, 272);
  mark(c, "#24243f", 8, L + 882, 180, L + 882, 274);
  mark(c, "#24243f", 8, L + 838, 262, L + 926, 262);
  for (const s of [ -1, 1 ]) {
    mark(c, O, 17, L + 882, 170, L + 882 + s * 84, 280);
    mark(c, "#4a4a68", 7, L + 882, 168, L + 882 + s * 82, 276);
    rect(c, L + 882 + s * 56 - 6, 270, 13, 182, "#24243f");
  }
  wall10(c, L + w + 4, 330, 290, [ "#b8543c", "#a84a38", "#c4664c", "#dc8c64" ]);
  rect(c, L + w + 200, 300, 86, 152, O);
  rect(c, L + w + 206, 306, 74, 146, "#db2424");
  for (let i = 0; i < 5; i++) rect(c, L + w + 218 + i * 13, 306, 3, 146, "#8c1c24");
  notice10(c, L + w + 60, 320, 96, 76, [ "BEER YARD", "Mind Gary" ], "#5a1c2c");
  const p = 2090;
  rect(c, p - 9, 60, 18, 392, O);
  rect(c, p - 5, 62, 6, 390, "#4a4a68");
  rect(c, p - 78, 10, 156, 118, O);
  rect(c, p - 72, 16, 144, 106, "#dba424");
  rect(c, p - 67, 21, 134, 96, "#92b6db");
  poly(c, "#1c5a3a", p - 67, 117, p - 67, 70, p - 8, 58, p + 8, 58, p + 67, 70, p + 67, 117);
  poly(c, "#8a7a72", p - 40, 117, p - 4, 58, p + 4, 58, p + 40, 117);
  for (const s of [ -1, 1 ]) mark(c, "#ffffff", 3, p + s * 26, 117, p + s * 2, 58);
  for (const [y, q] of [ [ 108, 30 ], [ 94, 22 ], [ 82, 15 ], [ 72, 9 ] ]) rect(c, p - q, y, q * 2, 4, "#5a3c34");
  lettering(c, "THE RAILWAY", p, 38, 31, O, "Jersey 15", 0, 128);
  notice10(c, p - 64, 146, 128, 100, [ "LIVE SPORTS", "Function room", "Dysfunction bar" ], "#24243f");
  for (const x of [ 470, 700, 1100, 1440 ]) bollardStone(c, x);
  pub10(c, 1088, 452, 7, 1);
  pub10(c, 1258, 452, 2, -1);
  stander(c, 1490, 452, {
    ...FOLK[9],
    skin: FAIR[0],
    trim: "#ffffff",
    holds: "pint"
  }, -1, .88);
}

const bollardStone = (c, x) => {
  rect(c, x - 12, 392, 26, 60, INK9);
  poly(c, "#b6a89a", x - 8, 452, x - 6, 396, x + 8, 396, x + 10, 452);
  rect(c, x - 6, 396, 5, 56, "#e0d4c4");
};

const meshFence = (c, x, w, y) => {
  mesh(c, x, w, y + 6, 446 - y);
  for (let i = 0; i <= w; i += 92) {
    rect(c, x + i - 3, y - 4, 11, 456 - y, INK9);
    rect(c, x + i, y - 1, 5, 452 - y, "#24906a");
  }
  rect(c, x, y, w, 7, INK9);
  rect(c, x, y + 1, w, 4, "#24b68c");
};

const gritBin = (c, x, y = 452) => {
  poly(c, INK9, x - 6, y, x, y - 48, x + 96, y - 48, x + 102, y);
  poly(c, "#ffc624", x, y - 4, x + 5, y - 44, x + 91, y - 44, x + 96, y - 4);
  poly(c, INK9, x - 8, y - 46, x + 4, y - 72, x + 92, y - 72, x + 104, y - 46);
  poly(c, "#ffdb49", x, y - 50, x + 9, y - 67, x + 87, y - 67, x + 96, y - 50);
  lettering(c, "GRIT", x + 48, y - 24, 30, INK9, "Jersey 15", 0, 80);
};

function stationTop(c, W) {
  stationFront(c);
  c.save();
  c.beginPath();
  c.rect(744, 0, W - 744, 452);
  c.clip();
  c.translate(760, 0);
  hedgerow(c, W - 760, 330, 40600);
  grass9(c, 0, W - 760, 392, 6);
  poly(c, "#a89ca4", 0, 452, 0, 410, W - 760, 430, W - 760, 452);
  meshFence(c, 0, W - 760, 330);
  placard(c, 60, 196, 190, 96, "#ffc62e", INK9, [ [ "TRAINS", INK9, 44 ], [ "Over the bridge", INK9, 27 ] ], 1);
  rect(c, 300, 60, 13, 392, INK9);
  rect(c, 303, 62, 6, 390, "#dbdbf0");
  rect(c, 296, 54, 66, 13, INK9);
  rect(c, 324, 66, 36, 6, "#ffffdb");
  gritBin(c, 400);
  bike(c, 560, 452, "#db2449", .1);
  c.restore();
}

const track10 = (c, cx, y0, y1, w0, w1) => {
  poly(c, "#7a6a6a", cx - w0 * .8, y0, cx + w0 * .8, y0, cx + w1 * .8, y1, cx - w1 * .8, y1);
  for (let i = 0; i < 190; i++) {
    const t = Math.sqrt(speck(i, 3.7)), w = w0 + (w1 - w0) * t, y = y0 + (y1 - y0) * t;
    rect(c, cx + (speck(i, 8.3) - .5) * w * 1.5, y, 3 + t * 6, 2.5, i % 3 ? "#9a8a86" : "#5a4a50");
  }
  for (let i = 0; i < 16; i++) {
    const t = Math.pow(i / 15, 2), w = w0 + (w1 - w0) * t, y = y0 + (y1 - y0) * t;
    rect(c, cx - w * .62, y, w * 1.24, 2.5 + t * 9, "#4a3438");
    rect(c, cx - w * .62, y, w * 1.24, 2.5, "#926d5a");
  }
  for (const s of [ -1, 1 ]) {
    poly(c, INK9, cx + s * w0 * .4 - 2, y0, cx + s * w0 * .4 + 2, y0, cx + s * w1 * .4 + 8, y1, cx + s * w1 * .4 - 8, y1);
    poly(c, "#dbdbf0", cx + s * w0 * .4 - 1, y0, cx + s * w0 * .4 + 1, y0, cx + s * w1 * .4 + 4, y1, cx + s * w1 * .4 - 3, y1);
  }
};

const lattice10 = (c, x, w, y, h) => {
  for (let i = 0; i < w; i += 100) {
    for (const [q, k] of [ [ 11, INK9 ], [ 6, GIRDER ] ]) {
      mark(c, k, q, x + i, y + h, x + i + 50, y);
      mark(c, k, q, x + i + 50, y, x + i + 100, y + h);
    }
    rect(c, x + i - 5, y, 11, h, INK9);
    rect(c, x + i - 2, y, 5, h, "#92ffc8");
  }
  for (const v of [ y, y + h - 14 ]) {
    rect(c, x, v - 4, w, 20, INK9);
    rect(c, x, v - 1, w, 13, GIRDER);
    rect(c, x, v - 1, w, 4, "#dbffdb");
    for (let i = 12; i < w; i += 25) rect(c, x + i, v + 5, 3, 3, "#49926d");
  }
};

const bank10 = (c, x0, x1, y0, y1, foot, seed) => {
  const a = Math.min(x0, x1, foot ?? x1), b = Math.max(x0, x1, foot ?? x1);
  c.save();
  c.beginPath();
  c.moveTo(x0, 460);
  c.lineTo(x0, y0);
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    c.lineTo(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.abs(Math.sin(i * 1.9 + seed)) * 20);
  }
  c.lineTo(foot ?? x1, 460);
  c.closePath();
  c.clip();
  c.translate(a, 0);
  for (let y = 300; y < 540; y += 20) hedgerow(c, b - a, y, seed * 1e3 + y * 7);
  c.restore();
};

function wayDown(c, W) {
  hedgerow(c, W, 300, 42e3);
  bank10(c, 0, 470, 150, 300, 470, 2.7);
  bank10(c, W, 880, 120, 290, 880, 5.1);
  const O = INK9;
  c.save();
  c.beginPath();
  c.rect(330, 120, 700, 332);
  c.clip();
  bricks(c, 330, 150, 700, 302, SAND10, "#7a3c3c");
  rect(c, 326, 140, 708, 24, O);
  rect(c, 330, 144, 700, 15, "#dc9c80");
  rect(c, 330, 186, 700, 10, "#7a3c3c");
  c.beginPath();
  c.moveTo(440, 452);
  c.lineTo(440, 372);
  c.quadraticCurveTo(680, 128, 920, 372);
  c.lineTo(920, 452);
  c.closePath();
  c.fillStyle = O;
  c.fill();
  c.clip();
  rect(c, 440, 180, 480, 272, "#34344e");
  c.save();
  c.beginPath();
  c.moveTo(596, 400);
  c.lineTo(596, 362);
  c.quadraticCurveTo(680, 262, 764, 362);
  c.lineTo(764, 400);
  c.closePath();
  c.fillStyle = "#ffdb92";
  c.fill();
  c.clip();
  hedgerow(c, 1400, 440, 900);
  poly(c, "#ffdb92", 640, 300, 720, 300, 688, 392, 672, 392);
  c.restore();
  track10(c, 680, 392, 452, 22, 190);
  c.restore();
  for (let i = 0; i < 17; i++) {
    const t = i / 16, x = 440 + 480 * t, y = (1 - t) * (1 - t) * 372 + 2 * t * (1 - t) * 128 + t * t * 372, a = Math.atan2(y - 420, x - 680);
    mark(c, "#7a3c3c", 23, x, y, x + Math.cos(a) * 26, y + Math.sin(a) * 26);
    mark(c, i % 2 ? "#dc9c80" : "#c87c66", 17, x, y, x + Math.cos(a) * 25, y + Math.sin(a) * 25);
  }
  for (const x of [ 318, 1006 ]) {
    rect(c, x - 4, 118, 48, 334, O);
    bricks(c, x, 130, 40, 322, SAND10, "#7a3c3c");
    rect(c, x - 9, 116, 58, 16, O);
    rect(c, x - 6, 119, 52, 9, "#f0b898");
  }
  lattice10(c, 0, W, -26, 136);
  rect(c, 0, 108, W, 12, "#5a3c34");
  rect(c, 962, 214, 11, 238, O);
  rect(c, 965, 216, 5, 236, "#b6b6db");
  rect(c, 944, 206, 48, 76, O);
  dot(c, 968, 228, 11, "#34344e");
  dot(c, 968, 258, 13, "#ff2424");
  dot(c, 965, 254, 4, "#ffb6b6");
  dot(c, 968, 314, 27, O);
  dot(c, 968, 314, 23, "#ffffff");
  lettering(c, "20", 968, 305, 25, O);
  rect(c, 951, 314, 34, 3, O);
  lettering(c, "40", 968, 325, 25, O);
  poly(c, "#c4b6b6", 860, 452, 780, 400, W, 400, W, 452);
  poly(c, "#ffffff", 860, 452, 780, 400, 796, 400, 884, 452);
  poly(c, "#ffc62e", 904, 452, 812, 400, 820, 400, 918, 452);
  for (const [a, b, k, d] of [ [ 20, 420, "#ffc62e", "#a8761c" ], [ 1060, W, "#6db6ff", "#24508c" ] ]) {
    for (const y of [ 352, 388 ]) {
      rect(c, a, y - 2, b - a, 13, O);
      rect(c, a, y, b - a, 8, k);
      rect(c, a, y + 6, b - a, 3, d);
    }
    for (let x = a; x < b; x += 78) {
      rect(c, x - 2, 350, 13, 102, O);
      rect(c, x, 352, 8, 100, k);
    }
  }
  gritBin(c, 1120);
}

const BRIDGE = {
  at: 0,
  w: 1900
}, HOME10 = {
  at: 0,
  w: 1800,
  door: 900
};

function theBridge(c, W) {
  hedgerow(c, W, 322, 44e3);
  poly(c, "#499249", 560, 452, 900, 296, 1e3, 296, 1340, 452);
  bank10(c, 0, 905, 30, 300, 800, 1.9);
  bank10(c, W, 985, 30, 300, 1400, 4.3);
  track10(c, 950, 300, 452, 8, 150);
  poly(c, "#6d4949", 958, 304, 964, 304, 1100, 452, 1052, 452);
  poly(c, "#c4b6b6", 962, 304, 984, 304, 1420, 452, 1076, 452);
  poly(c, "#ffffff", 962, 304, 965, 304, 1096, 452, 1076, 452);
  poly(c, "#ffc62e", 968, 304, 970, 304, 1134, 452, 1120, 452);
  poly(c, INK9, 1112, 344, 1112, 296, 1180, 290, 1180, 370);
  poly(c, "#ffc62e", 1117, 341, 1117, 302, 1175, 296, 1175, 363);
  poly(c, "#b6dbff", 1124, 340, 1124, 308, 1168, 303, 1168, 357);
  for (const [x, y, h] of [ [ 1060, 318, 60 ], [ 1220, 376, 120 ], [ 1420, 420, 200 ] ]) {
    rect(c, x, y - h, 4 + h / 40, h, "#dbdbf0");
    rect(c, x - h * .16, y - h, h * .2, 4 + h / 50, INK9);
  }
  for (const x of [ 0, W - 70 ]) {
    rect(c, x, 150, 74, 302, INK9);
    bricks(c, x + 4, 156, 66, 296, SAND10, "#7a3c3c");
    rect(c, x - 6, 140, 86, 20, INK9);
    rect(c, x - 2, 144, 78, 11, "#f0b898");
  }
}

function platform10(c, W) {
  hedgerow(c, W, 300, 46e3);
  bank10(c, 0, W, 240, 250, W, 3.1);
  rect(c, 0, 408, W, 44, "#6d5a5a");
  for (let i = 0; i < W / 5; i++) rect(c, speck(i, 2.9) * W, 410 + speck(i, 6.3) * 40, 6, 3, i % 3 ? "#8a7a7a" : "#4a3a44");
  for (const y of [ 422, 438 ]) {
    rect(c, 0, y, W, 6, INK9);
    rect(c, 0, y, W, 3, "#dbdbf0");
  }
  rect(c, 0, 90, 150, 362, INK9);
  bricks(c, 0, 96, 144, 356, SAND10, "#7a3c3c");
  rect(c, -6, 82, 164, 18, INK9);
  rect(c, -2, 86, 156, 9, "#f0b898");
  lattice10(c, 0, 100, -50, 132);
  placard(c, 24, 200, 100, 70, "#ffc62e", INK9, [ [ "STEPS", INK9, 30 ], [ "were easy", INK9, 23 ] ], 0);
  for (const x of [ 1390, 1600 ]) {
    rect(c, x, 200, 9, 252, INK9);
    rect(c, x + 2, 202, 5, 250, "#dbdbf0");
  }
  rect(c, 1376, 196, 250, 70, INK9);
  rect(c, 1381, 201, 240, 60, "#ffffff");
  rect(c, 1381, 201, 240, 11, "#ffc62e");
  lettering(c, "Kirkby", 1501, 238, 56, "#24243f");
  for (const x of [ 196, 1690 ]) {
    rect(c, x, 60, 12, 392, INK9);
    rect(c, x + 3, 62, 6, 390, "#dbdbf0");
    rect(c, x - 40, 54, 56, 13, INK9);
    rect(c, x - 36, 66, 36, 6, "#ffffdb");
  }
}

function floor10(c, X0) {
  const a = Math.max(-60, BRIDGE.at - X0), z = Math.min(1460, BRIDGE.at + BRIDGE.w - X0);
  if (a < 1400 && z > 0) {
    rect(c, a, 440, z - a, 200, "#8a8494");
    for (let y = 452; y < 608; y += 26) rect(c, a, y, z - a, 3, "#5a5470");
    for (let x = Math.floor((a + X0) / 140) * 140; x < z + X0 + 70; x += 140) {
      const u = x - X0;
      poly(c, "#5a5470", u, 446, u + 4, 446, u - 48, 606, u - 52, 606);
      for (let i = 0; i < 6; i++) {
        const y = 460 + i * 26;
        for (const d of [ 8, 126 ]) rect(c, u + d - (y - 446) * .33, y, 4, 4, "#c4bcd0");
      }
    }
    for (let i = 0; i < (z - a) / 7; i++) {
      const u = speck(i + X0, 4.7) * (z - a), v = 450 + speck(i + X0, 7.9) * 150;
      rect(c, a + u, v, 6, 2.5, i % 3 ? "#a49cb0" : "#6d6580");
    }
    rect(c, a, 600, z - a, 40, INK9);
    rect(c, a, 604, z - a, 16, GIRDER);
    rect(c, a, 604, z - a, 5, "#dbffdb");
    rect(c, a, 624, z - a, 14, "#5a8c74");
    for (let x = 12; x < z - a; x += 25) rect(c, a + x, 612, 4, 4, "#3c6d54");
  }
  const p = Math.max(-60, HOME10.at - X0);
  if (p < 1400) {
    rect(c, p, 446, 1460 - p, 194, "#b6a8a8");
    for (let y = 500; y < 640; y += 34) rect(c, p, y, 1460 - p, 2.5, "#8a7a82");
    for (let x = Math.floor((p + X0) / 92) * 92; x < X0 + 1500; x += 92) {
      const u = x - X0;
      if (u > p) poly(c, "#8a7a82", u, 500, u + 3, 500, u - 44, 640, u - 47, 640);
    }
    rect(c, p, 448, 1460 - p, 6, INK9);
    rect(c, p, 454, 1460 - p, 14, "#ffffff");
    rect(c, p, 482, 1460 - p, 8, "#ffc62e");
  }
}

const ROUTE10 = [ [ 1900, carters, [], {
  place: [ "The Carters Arms", "You can nearly see the station" ],
  from: 40
} ], [ 800, cartersYard, [], {} ], [ 1500, linkRow, [], {
  place: [ "Glovers Brow", "Long, for a short cut" ],
  from: 40
} ], [ 1300, quoinRow, [], {} ], [ 1300, archRow, [], {} ], [ 1200, mixRow, [], {} ], [ 1700, precinct, [], {
  setts: 1,
  place: [ "The precinct", "Three sides of moss" ],
  from: 40
} ], [ 1200, cornerShop, [], {} ], [ 1500, newsAndTea, [], {
  place: [ "The shops", "Do not ask about the nails" ],
  from: 40
} ], [ 1200, bookies, [], {} ], [ 500, gapTen ], [ 2200, railwayPub, [], {
  place: [ "The Railway", "One stop too many" ],
  from: 40
} ], [ 1400, stationTop, [], {
  place: [ "Kirkby Station", "Seen this somewhere before" ],
  from: 40
} ], [ 1300, wayDown, [], {} ], [ BRIDGE.w, theBridge, [], {
  place: [ "The bridge", "Last fight before home" ],
  from: 40
} ], [ HOME10.w, platform10 ] ];

{
  let x = 0;
  for (const r of ROUTE10) {
    if (r[1] === theBridge) BRIDGE.at = x;
    if (r[1] === platform10) HOME10.at = x;
    x += r[0];
  }
  HOME10.len = x;
}

MAPS.push(lay(ROUTE10, {
  noLamp: [ [ 1e3, 1300 ], [ 8e3, 9e3 ], [ BRIDGE.at - 60, 99999 ] ],
  under: floor10,
  bright: [ BRIDGE.at, 99999 ]
}));

Object.assign(FOES, {
  glen: {
    id: "glen",
    name: "One Ten Glen",
    hp: 42,
    speed: 4,
    power: .84,
    size: 1.02,
    build: 1,
    brain: "fast",
    slides: .5,
    points: 460,
    lines: [ "Mind the trainees, lad. Hundred and ten!", "These have never touched GRASS.", "You are not getting past in THEM shoes.", "One scuff. ONE. And I will cry.", "I sleep in this trackie." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#33241e",
      hair: "crop",
      ball: "#1c1c24",
      top: "#24242c",
      trim: "#8a8a9c",
      legs: "#24242c",
      shoes: "#ffffff",
      ridge: "#db2424",
      track: 1
    }
  },
  hally: {
    id: "hally",
    name: "Bally Hally",
    hp: 42,
    speed: 3.9,
    power: .86,
    size: .99,
    build: 1.02,
    brain: "fast",
    slides: .4,
    points: 460,
    lines: [ "You do not know me. Do you?", "It is me. Hally. Oh, bollocks.", "I am roasting in this.", "Me mum knitted it. Shurrup.", "You never saw me face, right?" ],
    look: {
      skin: "#ffbca4",
      hairCol: "#24242c",
      hair: "none",
      hood: "up",
      beard: "full",
      top: "#24242c",
      trim: "#49496d",
      legs: "#24242c",
      shoes: "#6d6d84",
      ridge: "#48d8c0",
      puffer: 1
    }
  },
  denise: {
    id: "denise",
    name: "Darts Night Denise",
    hp: 44,
    speed: 3.1,
    power: .8,
    size: 1,
    build: 1.1,
    brain: "thrower",
    throws: "dart10",
    points: 470,
    lines: [ "ONE HUNDRED AND EIGHTYYY!", "Stand on the line, love!", "Double top! That is your hat!", "I am better after four halves.", "Hold still. You are the board." ],
    look: {
      skin: "#f0b890",
      hairCol: "#e8c04a",
      hair: "tail",
      knit: 1,
      top: "#6d2492",
      band: "#ffdb49",
      trim: "#ffdb49",
      legs: "#34344e",
      shoes: "#ffffff"
    }
  },
  nora: {
    id: "nora",
    name: "Nosy Nora",
    hp: 44,
    speed: 2.9,
    power: .8,
    size: .95,
    build: 1.1,
    brain: "thrower",
    throws: "pot10",
    points: 470,
    lines: [ "I have been watching you since the pub.", "I have wrote down what you are wearing!", "Get off me nets!", "Me geraniums! Have a geranium!", "It is all going on the group chat." ],
    look: {
      skin: "#f0a890",
      hairCol: "#b6b6c4",
      hair: "rollers",
      old: true,
      glasses: 1,
      coat: "long",
      gown: 1,
      top: "#db92b6",
      trim: "#ffffff",
      legs: "#f0c8b0",
      shoes: "#92b6ff"
    }
  },
  hughie: {
    id: "hughie",
    name: "Leaf Blower Hughie",
    hp: 60,
    speed: 3,
    power: .88,
    size: 1.04,
    build: 1.2,
    brain: "cue",
    arm: "blow10",
    points: 500,
    lines: [ "There is one leaf left. ONE.", "WHAT? I CANNOT HEAR YOU!", "Seven in the morning, me. Every Sunday!", "I will blow you back to Maghull.", "Off me drive! It is resin!" ],
    look: {
      skin: "#f0a890",
      hairCol: "#c0402c",
      hair: "crop",
      beard: "full",
      top: "#246d49",
      trim: "#ff9224",
      tee: 1,
      legs: "#6d5a3c",
      shoes: "#924924"
    }
  },
  sheila: {
    id: "sheila",
    name: "Scratchcard Sheila",
    hp: 46,
    speed: 3.2,
    power: .82,
    size: .98,
    build: 1.16,
    brain: "thrower",
    throws: "card10",
    points: 480,
    lines: [ "I have got a FEELING about this one!", "Two pound! I have won TWO POUND!", "Lend us a coin, love. For the scratching.", "That is where me house went.", "One more, then I am stopping." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#92246d",
      hair: "bun",
      puffer: 1,
      top: "#24a0a0",
      trim: "#ffffff",
      legs: "#24242c",
      shoes: "#ffffff",
      ridge: "#ff92b6"
    }
  },
  ray: {
    id: "ray",
    name: "Each Way Ray",
    hp: 48,
    speed: 3.6,
    power: .9,
    size: 1.03,
    build: 1.1,
    brain: "fast",
    slides: .3,
    points: 490,
    lines: [ "I had you down at forty to one!", "It fell at the LAST. The LAST!", "I have got a system. It is shite.", "Do not tell our Linda I was in here.", "You are carrying too much weight, son." ],
    look: {
      skin: "#ffbca4",
      hairCol: "#8a7a70",
      hair: "thin",
      old: true,
      beard: "short",
      top: "#6d5a49",
      trim: "#dbb692",
      knit: 1,
      legs: "#49496d",
      shoes: "#6d4924"
    }
  },
  dean: {
    id: "dean",
    name: "Two Dinners Dean",
    hp: 112,
    speed: 2.4,
    power: 1.02,
    size: 1.1,
    build: 1.62,
    brain: "heavy",
    points: 640,
    lines: [ "I had one at me mum's and one at me nan's.", "You are stood where me pudding goes.", "I am not angry. I am DIGESTING.", "Do you want that hat? I will eat it.", "Third dinner is in ten minutes." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#5a3020",
      hair: "crop",
      beard: "short",
      top: "#34344a",
      trim: "#b6b6db",
      legs: "#34344a",
      shoes: "#ffffff",
      ridge: "#ffb600",
      track: 1
    }
  },
  don: {
    id: "don",
    name: "Domino Don",
    hp: 46,
    speed: 2.7,
    power: .84,
    size: .98,
    build: 1.08,
    brain: "thrower",
    throws: "domino10",
    points: 490,
    lines: [ "I am knocking! *knock knock*", "Fifty years and never lost a double six.", "That is MY stool. Been mine since decimal.", "Traditional pub games, this!", "Shush. I am counting your spots." ],
    look: {
      skin: "#f0b890",
      hairCol: "#dbdbf0",
      hair: "thin",
      old: true,
      glasses: 1,
      knit: 1,
      top: "#924949",
      trim: "#ffdb92",
      legs: "#5a5a6d",
      shoes: "#6d4924"
    }
  },
  kath: {
    id: "kath",
    name: "Karaoke Kath",
    hp: 62,
    speed: 3.2,
    power: .88,
    size: 1.02,
    build: 1.14,
    brain: "cue",
    arm: "mic10",
    points: 510,
    lines: [ "This one goes out to me ex!", "I am NOT done! There is a key change!", "You are clapping on the WRONG BEAT!", "Is this thing on? IS THIS THING ON?", "Somebody give him a tambourine and a slap." ],
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "perm",
      tee: 1,
      top: "#db2492",
      ring: "#ffdb49",
      trim: "#ffdb49",
      legs: "#24242c",
      shoes: "#ffdb49"
    }
  },
  pam: {
    id: "pam",
    name: "Lost Property Pam",
    hp: 50,
    speed: 3,
    power: .84,
    size: 1,
    build: 1.15,
    brain: "thrower",
    throws: "teddy10",
    points: 500,
    lines: [ "Is this yours? IS THIS YOURS?", "Forty umbrellas. No idea. FORTY.", "Somebody left a leg here once.", "Nobody ever comes back for Mister Buttons.", "Sign here, here, and on your face." ],
    look: {
      skin: "#f0b890",
      hairCol: "#c0402c",
      hair: "bun",
      glasses: 1,
      top: "#ff8a2a",
      trim: "#ffffb6",
      bands: 1,
      legs: "#24305e",
      shoes: "#24242c"
    }
  },
  sockrates: {
    id: "sockrates",
    name: "Sockrates",
    boss: 1,
    sock: 1,
    hp: 330,
    hps: [ 240, 260, 280 ],
    speed: 3.1,
    power: .8,
    size: 1.1,
    build: 1.3,
    brain: "boss",
    points: 2e4,
    rains: [ "sock10", "sock10", "sock10" ],
    opens: "I rob, therefore I am.",
    beaten: "Take them. Even the odd ones.",
    lines: [ "To sock, or not to sock?", "I know that I know nothing. About feet.", "One sock is a thought. Two is a pair.", "What IS a foot, really?", "The unwashed sock is not worth wearing.", "You cannot step in the same puddle twice." ],
    look: {
      skin: "#f0b890",
      hairCol: "#f4f4ff",
      hair: "thin",
      beard: "full",
      old: true,
      crown: "#ffb600",
      crownSocks: 1,
      toga: "#db2449",
      tee: 1,
      top: "#ffffff",
      trim: "#db2449",
      legs: "#f0b890",
      shoes: "#924924",
      sits: 1
    }
  }
});

const rematch = (id, more, look) => {
  const {boss: boss, opens: opens, beaten: beaten, ...f} = FOES[id];
  FOES[id + "10"] = {
    ...f,
    again: 1,
    points: 1500,
    look: {
      ...f.look,
      ...look,
      sits: 0
    },
    ...more
  };
};

rematch("nick", {
  name: "Father Nick, again",
  hps: [ 95, 105, 110 ],
  power: .85,
  lines: [ "You never came on SUNDAY!", "It is not wine. It is *hic* research.", "I forgive you. I will still belt you." ]
});

rematch("queenie", {
  name: "Queenie, again",
  hps: [ 85, 95, 105 ],
  power: .85,
  puffs: [ "Me hip. Me GOOD hip.", "Hang on, me trolley has a wobble." ],
  lines: [ "I want that bag BACK, sunshine!", "I turned eighty-two for THIS.", "Reduced to clear! That is YOU!" ]
});

rematch("h", {
  name: "H, again",
  hps: [ 95, 105, 110 ],
  power: .8,
  lines: [ "You never left a REVIEW!", "I work here now. Do NOT ask.", "Extra salt! In your EYES!" ]
});

rematch("cadge", {
  name: "Ged Jacko, again",
  hps: [ 85, 95, 100 ],
  power: .85,
  puffs: [ "Two secs. Counting me change.", "Me legs have gone. Lend us yours?" ],
  lines: [ "It is 30p now. INFLATION.", "I put that 20p on a horse.", "You owe me from LAST time, lad." ]
});

rematch("davey", {
  name: "Davey No No, again",
  hps: [ 95, 110, 120 ],
  power: .7,
  lines: [ "No no no no NO!", "NO! No no! NO!", "Yes. NO! NO NO!" ]
});

Object.assign(FOE_HITS, {
  dart10: {
    s: 22,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "dart10",
    fan: [ -.3, .3 ],
    toss: {
      dmg: 5,
      flat: 1
    }
  },
  pot10: {
    s: 30,
    a: 2,
    r: 34,
    pose: "fling",
    kind: "shot",
    prop: "pot10",
    toss: {
      r: 20,
      dmg: 9,
      push: 6
    }
  },
  card10: {
    s: 18,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "card10",
    fan: [ -.4, 0, .4 ],
    toss: {
      dmg: 4
    }
  },
  domino10: {
    s: 20,
    a: 2,
    r: 28,
    pose: "fling",
    kind: "shot",
    prop: "domino10",
    fan: [ -.2, .2 ],
    toss: {
      dmg: 5
    }
  },
  teddy10: {
    s: 26,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "teddy10",
    toss: {
      r: 22,
      dmg: 8,
      push: 7
    }
  },
  cosh: {
    s: 26,
    a: 6,
    r: 30,
    dmg: 11,
    push: 9,
    x: [ -10, 142 ],
    dz: 20,
    pose: "sweep",
    down: 1,
    swing: 1,
    arm: "cosh",
    armour: 1
  },
  wet: {
    s: 24,
    a: 2,
    r: 28,
    pose: "fling",
    kind: "shot",
    prop: "sock10",
    toss: {
      dmg: 6
    }
  },
  feet: {
    s: 42,
    a: 42,
    r: 26,
    dmg: 7,
    push: 5,
    x: [ -20, 74 ],
    dz: 20,
    pose: "charge",
    down: 1,
    kind: "dash",
    speed: 8.6,
    armour: 1,
    low: 1,
    steals: 1
  }
});

Object.assign(FOOD, {
  egg10: 25,
  finger10: 50,
  trifle10: 100
});

Object.assign(ARMS, {
  blow10: 8,
  mic10: 8
});

POSE.idle_sockrates = [ 0, -96, -.02, 26, 0, -25, 0, 30, 34, -20, 40, 0, 0 ];

HITS.blow10 = {
  s: 6,
  a: 5,
  r: 12,
  dmg: 15,
  push: 16,
  x: [ -10, 158 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.mic10 = {
  s: 5,
  a: 5,
  r: 11,
  dmg: 15,
  push: 11,
  x: [ -10, 166 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

WALKS.push({
  name: "Kirkby Station",
  to: "the train home",
  job: "Get the train home",
  air: "golden",
  len: HOME10.at + HOME10.w,
  shop: HOME10.at + HOME10.door,
  end: "home",
  loud: 1,
  bridge: [ BRIDGE.at, BRIDGE.at + BRIDGE.w ],
  socks: 1,
  tour: [ "Get the train home", "Ten levels, for a bag of chips. The station is at the end of this road. So is whoever has been getting all your socks." ],
  gates: [ {
    at: 1e3,
    quip: "carters",
    wave: [ [ "denise", 1, 0 ], [ "glen", -1, 60 ], [ "denise", 1, 200 ], [ "hally", 1, 340 ] ]
  }, {
    at: 2300,
    quip: "church",
    wave: [ [ "nick10", 1, 20 ], [ "glen", -1, 300 ], [ "denise", 1, 460 ] ]
  }, {
    at: 3500,
    quip: "link",
    wave: [ [ "nora", 1, 0 ], [ "glen", -1, 60 ], [ "hughie", 1, 200 ], [ "hally", 1, 340 ] ]
  }, {
    at: 5400,
    quip: "posh",
    wave: [ [ "hughie", 1, 0 ], [ "nora", 1, 60 ], [ "hally", -1, 180 ], [ "dean", 1, 320 ] ]
  }, {
    at: 7250,
    quip: "sold",
    wave: [ [ "nora", 1, 0 ], [ "glen", -1, 40 ], [ "hally", 1, 180 ], [ "hughie", -1, 320 ] ]
  }, {
    at: 8850,
    quip: "queen",
    wave: [ [ "queenie10", 1, 20 ], [ "sheila", -1, 240 ] ]
  }, {
    at: 10350,
    quip: "corner",
    wave: [ [ "sheila", 1, 0 ], [ "ray", -1, 60 ], [ "hally", 1, 200 ], [ "dean", 1, 360 ] ]
  }, {
    at: 11950,
    quip: "aitch",
    wave: [ [ "h10", 1, 20 ], [ "sheila", 1, 280 ] ]
  }, {
    at: 13050,
    quip: "pest",
    wave: [ [ "cadge10", 1, 20 ], [ "ray", -1, 220 ], [ "ray", 1, 420 ] ]
  }, {
    at: 14950,
    quip: "railway",
    wave: [ [ "don", 1, 0 ], [ "kath", -1, 80 ], [ "ray", 1, 220 ], [ "kath", 1, 380 ] ]
  }, {
    at: 15850,
    quip: "davey",
    wave: [ [ "davey10", 1, 20 ], [ "don", 1, 300 ], [ "denise", -1, 460 ] ]
  }, {
    at: 17050,
    quip: "station",
    wave: [ [ "pam", 1, 0 ], [ "glen", -1, 60 ], [ "hally", 1, 200 ], [ "dean", 1, 340 ] ]
  }, {
    at: 18350,
    quip: "down",
    wave: [ [ "pam", 1, 0 ], [ "kath", -1, 80 ], [ "glen", 1, 200 ], [ "dean", -1, 340 ], [ "hally", 1, 460 ] ]
  }, {
    at: BRIDGE.at + 950,
    boss: 1,
    wave: [ [ "sockrates", 1, 30 ] ]
  } ],
  clutter: [ [ "chairs10", 640, 14, "egg10" ], [ "chairs10", 1240, 104, "egg10" ], [ "maroon", 1660, 14, "finger10" ], [ "chairs10", 1980, 104, "finger10" ], [ "plant10", 2620, 14, "egg10" ], [ "plant10", 3e3, 104, "finger10" ], [ "blue", 3280, 14, "egg10" ], [ "plant10", 3860, 104, "blow10" ], [ "maroon", 4260, 14, "trifle10" ], [ "plant10", 4620, 104, "egg10" ], [ "plant10", 5080, 14, "finger10" ], [ "grey", 5700, 104, "egg10" ], [ "plant10", 6040, 14, "trifle10" ], [ "blue", 6400, 104, "finger10" ], [ "plant10", 6900, 14, "egg10" ], [ "maroon", 7560, 104, "finger10" ], [ "pop10", 8240, 14, "egg10" ], [ "pop10", 8560, 104, "blow10" ], [ "pop10", 9200, 14, "trifle10" ], [ "pop10", 9560, 104, "egg10" ], [ "grey", 10040, 14, "trifle10" ], [ "pop10", 10680, 104, "finger10" ], [ "pop10", 11150, 14, "egg10" ], [ "pop10", 11500, 104, "trifle10" ], [ "maroon", 12280, 14, "egg10" ], [ "pop10", 12640, 104, "finger10" ], [ "blue", 13400, 14, "trifle10" ], [ "plant10", 13860, 104, "mic10" ], [ "chairs10", 14460, 14, "egg10" ], [ "chairs10", 14740, 104, "finger10" ], [ "chairs10", 15300, 14, "mic10" ], [ "grey", 15560, 104, "finger10" ], [ "chairs10", 16160, 14, "trifle10" ], [ "case10", 16560, 104, "egg10" ], [ "case10", 16840, 14, "finger10" ], [ "case10", 17420, 104, "mic10" ], [ "case10", 17820, 14, "egg10" ], [ "case10", 18140, 104, "finger10" ], [ "case10", 18700, 14, "trifle10" ], [ "basket10", BRIDGE.at + 560, 10, "finger10" ], [ "basket10", BRIDGE.at + 1330, 106, "finger10" ] ],
  taunts: [ "I have a train to catch. You are not it.", "Ten levels, and THIS is what is left?", "I started today with chips. Look at me.", "You are the last of a bad bunch.", "I can see the platform from here.", "Do you know how many of yous I have done?", "Out the way, I am on a day return.", "I have fought a GOAT, mate.", "Your mates sent you last. Think about it.", "I will send you a postcard. From Maghull.", "Get your steps in. Backwards.", "You are between me and a sit down." ],
  chat: {
    start: [ "Kirkby Station. Just down there. Easy.", "Took all day, that walk. ONE mile.", "One road. Two pubs. No stopping." ],
    wave: [ "I had a nice quiet explore planned.", "Is there a queue for hitting me?", "I've got sore knuckles and no socks.", "Can we do this on the way?", "Every. Single. Corner." ],
    carters: [ "Not a pint. Not a half. TRAIN.", "Darts? OUTSIDE? Fucking hell." ],
    church: [ "Father Nick! In a beer garden. Shocker." ],
    link: [ "That house has got a PORTHOLE.", "Ooh, curtains. Hiya, Nora." ],
    posh: [ "Nice stonework. Awful neighbours.", "It's like a cake with a garage." ],
    sold: [ "Who sells a house to a GOOSE?", "Is this road getting LONGER?" ],
    queen: [ "Oh no. It's HER. With the trolley." ],
    corner: [ "Inconvenience store. Well, they're honest.", "Back in five minutes. Or six." ],
    aitch: [ "H?! How many chippies have you GOT?" ],
    pest: [ "Don't say it, Ged. Do NOT say it." ],
    railway: [ "The Railway! That means RAILWAY!", "Open mic. No. Please, no." ],
    davey: [ "Yes yes, Davey. We know. No no." ],
    station: [ "There she is! I got off here at DINNERTIME.", "Same bins. Same bench. Less socks." ],
    down: [ "Over the bridge and I'm home. Ish.", "Lost property? Got any SOCKS?" ],
    boss: [ "That's Descartes, dick 'ed." ],
    haggle: [ "They don't even MATCH, mate!", "What do you DO with them all?", "Is that somebody's bedsheet?", "Put some trousers on!", "I've been in BARE FEET since Tuesday!" ],
    snatch: [ "Me SOCK! Oi! Toga!", "Knock him over! Get it BACK!" ],
    shaky: [ "Train! Hold on to something!", "It's wobbling. Bridges shouldn't WOBBLE." ],
    slip: [ "He's slipped on his own sheet. NOW!", "Down he goes. Kick him up the arse!" ],
    again: [ "I've ALREADY beaten you!", "Did you not learn the first time?", "We did this. You LOST.", "Is there a reunion on?" ],
    whirl: [ "Here come the arms. AGAIN." ],
    puffed: [ "Out of puff. Same as last time." ],
    found: [ "That coat is a skip with sleeves." ],
    pies: [ "Pies again! I'm full, H!" ],
    hit: [ "All change, please.", "You've missed your connection.", "End of the line, that.", "Next stop: the floor.", "Mind the gap in your teeth." ],
    pizza: [ "Last slice of the day.", "Tell your mates it was pepperoni." ],
    hurt: [ "I was nearly HOME.", "Not the flares! They're the last clean pair!", "Shite. That'll be a bruise.", "I'm writing to the council." ],
    low: [ "Not here. Not in sight of the TRAIN.", "I've got one leg left, and it's sulking." ],
    food: [ "Tea's ready. Finally.", "I'm saving some of that for the train.", "Beautiful. No idea what it is." ],
    back: [ "Up. Not missing that train.", "I'll lie down when I'm in MAGHULL." ],
    go: [ "Station. That way. I can smell the brakes.", "Nearly. Very nearly.", "Keep going. There's a seat with me name on." ],
    idle: [ "If you're waiting for the train, so am I.", "Nice sky, though. Give it that.", "I could just sit on that wall. For a year.", "What did I even come here for? Oh yeah. Chips." ],
    sorry: [ "That's MINE. And that. That's me nan's." ],
    board: [ "Is this one going to MAGHULL?" ],
    fare: [ "I'll pay you in socks." ],
    win: [ "Nice day out, that. Not doing it again." ]
  }
});

BAGTALK.push({
  on: [ "LAST ORDERS, KIRKBY!", "One night only! Final performance!" ],
  hit: [ "THIS is the finale, dickhead!", "Encore! ENCORE!", "Roll the fucking CREDITS!", "And THAT is a wrap!" ],
  tough: [ "Ten levels deep and still ABSORBENT!", "I am recyclable, not BEATABLE!" ],
  taunts: [ "I will be in your lunch FOREVER!", "Tell them a BAG did this!" ],
  off: [ "Did we win? What's that smell?", "That bag has seen things." ]
});

SOCKS.push({
  rob: [ "The King will love this one!", "That is the full set! Ta-ra!" ],
  gone: [ "I had a DRAWER full, once.", "So THAT is where they all go. A king." ],
  found: [ "Sock! And it's nearly dry!" ]
});

Object.assign(CLEAN, {
  "It is me. Hally. Oh, bollocks.": "It is me. Hally. Oh, no.",
  "I have got a system. It is shite.": "I have got a system. It is awful.",
  "Darts? OUTSIDE? Fucking hell.": "Darts? OUTSIDE? Flipping heck.",
  "That's Descartes, dick 'ed.": "That's Descartes, you wally.",
  "Down he goes. Kick him up the arse!": "Down he goes. Get IN there!",
  "Shite. That'll be a bruise.": "Ow. That'll be a bruise.",
  "THIS is the finale, dickhead!": "THIS is the finale, sunshine!",
  "Roll the fucking CREDITS!": "Roll the CREDITS!"
});

function sockrates(b, f, h, dist, dz, side, go, hitIt) {
  const n = b.stage || 0;
  if (f.puff > 0) {
    f.puff--;
    f.vx = f.vz = 0;
    return;
  }
  if (f.hp < f.def.hp * (n ? .34 : .67) && n < 2) {
    b.stage = n + 1;
    speakUp(b, f, n ? "Then let it rain SOCKS!" : "Fetch me some FEET!");
    if (n) hitIt("tin"); else strikeWith(f, {
      s: 40,
      a: 1,
      r: 14,
      pose: "summon",
      armour: 1
    });
    b.items.push({
      kind: n ? "trifle10" : "finger10",
      x: b.cam + (h.x < b.cam ? 90 : -90),
      z: 20,
      y: -190,
      vy: -3,
      t: 0
    });
    if (b.foes.length < 3) b.queue.push(...n ? [ [ "hally", 1, 160 ] ] : [ [ "glen", -1, 70 ] ]);
    return;
  }
  if (dist < 128 && Math.abs(dz) < 18) return hitIt("cosh");
  if (dist > 150) {
    if (f.last !== "feet" && f.cd < -10) {
      if (Math.abs(dz) < 13) {
        f.last = "feet";
        if (!h.loud) say(f, nextLine([ "Give us your FOOT!", "Lift your leg up!", "The left! No, the right!" ]));
        return hitIt("feet");
      }
      return go(f.x, h.z, 1.3);
    }
    if (f.last === "feet" && f.cd < -4) {
      f.last = "wet";
      return hitIt("wet", {
        fan: n ? [ -.8, 0, .8 ] : [ -.4, .4 ]
      });
    }
    return go(f.x, h.z, .9);
  }
  return go(h.x + side * 96, h.z, 1.05);
}

function snatched(b, f, h) {
  if (b.lives < 2 || f.arm === "sock" || h.bagT > 0 || !h.flash) return;
  b.lives--;
  f.arm = "sock";
  f.left = 2;
  b.sockT = 90;
  b.ev.push({
    k: "robbed",
    x: h.x,
    y: h.z - 30
  });
  quip(b, "snatch", 1, 1);
}

const slipped = (b, f) => {
  f.puff = f.mv0 ? 18 : [ 140, 104, 74 ][b.level];
  if (!f.mv0) {
    b.ev.push({
      k: "thud",
      x: f.x,
      z: f.z
    });
    if (!quip(b, "slip", b.told10 ? .25 : 1, 1) && !b.hero.loud) say(f, nextLine([ "Me toga! Wet toga!", "I have stood on a peg.", "One moment. I am thinking." ]));
    b.told10 = 1;
  }
  f.mv0 = 0;
};

const TRAIN10 = {
  gap: [ 900, 700, 560 ],
  come: 170
};

function bridgeTick(b, h) {
  if (b.quake > 0) b.quake--;
  const on = b.phase === "walk" && b.locked && b.gate === GATES.length - 1;
  b.rail = (b.rail || 0) + 1;
  if (!on && b.rail > 500) b.rail = 500;
  const T = TRAIN10.gap[b.level], C = TRAIN10.come;
  if (!on) return;
  if (b.rail === T - C) {
    b.ev.push({
      k: "horn10",
      x: b.cam
    });
    quip(b, "shaky", b.shook ? .2 : 1, 1);
    b.shook = 1;
  }
  if (b.rail === T - 34) b.ev.push({
    k: "jumpnow",
    x: h.x,
    y: h.z - 260
  });
  if (b.rail >= T) {
    b.rail = 0;
    b.quake = 70;
    b.ev.push({
      k: "screech10",
      x: b.cam
    });
    for (const f of [ h, ...b.foes ]) if (f.y > -12 && !lying(f) && f.st !== "held" && f.st !== "hold" && !(f.inv > 0) && !(f.bagT > 0)) {
      if (f === h && !b.level) continue;
      if (f.def.sock) {
        set(f, "free");
        f.mv = null;
        f.puff = Math.max(f.puff || 0, [ 130, 90, 60 ][b.level]);
        f.turn = 0;
      } else if (f.st !== "atk" || f !== h) {
        set(f, "hit");
        f.stun = 26;
        f.vx = (Math.random() < .5 ? -1 : 1) * 2;
        if (f === h) {
          h.hp = Math.max(1, h.hp - 3);
          h.buf = {};
        }
      }
    }
  }
}

const DRIVER10 = {
  ...FOES.terry,
  name: "Terminus Terry",
  boss: 0
};

function homeward(b, h, n) {
  const N = b.foes.find(f => f.def.sock);
  h.inv = 0;
  if (!N || !N.sorry) return n;
  const k = b.pt - N.sorry;
  if (h.arm) dropArm(b, h);
  if (k === 95) {
    b.sockRain = 1;
    b.lives = MAX_SOCKS;
    b.sockT = 160;
    h.hp = h.def.hp;
    b.ev.push({
      k: "yum",
      x: h.x,
      y: h.z - 150,
      kind: "sockset"
    });
    quip(b, "sorry", 1, 1);
  }
  if (b.sockRain) b.sockRain++;
  if (k < 250) return n;
  h.off = 1;
  b.locked = 0;
  if (!b.home10) {
    if (h.x < SHOP - 6) {
      n.r = 1;
      if (h.x > SHOP - 900) b.train10 = Math.min(1, (b.train10 || 0) + .0065);
    } else if (h.z > 8) n.u = 1; else {
      b.home10 = 1;
      h.vx = h.vz = 0;
    }
    return n;
  }
  const j = b.home10++, talk = (def, s, x) => {
    const w = b.pc = newWalker(def, x, 0, -1, 0);
    w.on = 9;
    w.inside = 9;
    speakUp(b, w, s, 100);
  };
  b.train10 = Math.min(1, (b.train10 || 0) + .0065);
  if (b.pc?.say && --b.pc.sayT <= 0) b.pc.say = null;
  if (j < 400) h.vx = h.vz = 0;
  if (j === 30) {
    b.open10 = 1;
    b.ev.push({
      k: "door"
    });
    quip(b, "board", 1, 1);
  }
  if (j === 150) {
    h.say = null;
    talk(DRIVER10, "YOU again. Ticket?", SHOP + 330);
  }
  if (j === 270) {
    b.pc = null;
    quip(b, "fare", 1, 1);
  }
  if (j === 385) {
    h.say = null;
    talk(DRIVER10, "Get in. Touch NOTHING.", SHOP + 330);
  }
  if (j === 500) {
    b.pc = null;
    h.inside = 1;
    b.open10 = 0;
    b.ev.push({
      k: "door"
    });
  }
  if (j === 520) {
    b.ev.push({
      k: "horn10",
      x: b.cam
    });
    b.off10 = 1;
  }
  if (b.off10) b.off10 += 1 + b.off10 * .012;
  if (j === 540) {
    h.say = null;
    speakUp(b, h, nextLine(WALK.chat.win), 130);
  }
  if (j === 690) {
    h.say = null;
    const c = b.pc = newWalker(PCPAUL, b.cam - b.viewW / 2 - 90, 26, 1, 0);
    c.on = 9;
  }
  const c = b.pc;
  if (j > 690 && c) {
    c.vx = 0;
    if (c.x < b.cam - 40) {
      c.vx = 4.4;
      c.x += 4.4;
      c.walk += 4.4;
      c.at10 = j;
    } else if (j === c.at10 + 20) speakUp(b, c, "Right! NOBODY MOVE! ...Hello?", 130); else if (j === c.at10 + 190) speakUp(b, c, "Ooh. A sock.", 120);
    if (j === c.at10 + 250) {
      b.end10 = 1;
      b.fin10 = b.pt + 330;
      b.ev.push({
        k: "end"
      });
    }
  }
  if (b.end10) b.end10++;
  h.still = 0;
  return n;
}

function coach10(c, open, aboard) {
  const Y = "#ffc62e", O = INK9, G = "#9292b6", L = -700, R0 = 440;
  rect(c, L, -366, R0 - L - 40, 30, O);
  rect(c, L, -362, R0 - L - 46, 7, "#6d6d92");
  for (let x = L + 60; x < R0 - 160; x += 190) {
    rect(c, x, -376, 90, 14, O);
    rect(c, x + 3, -373, 84, 8, "#49496d");
  }
  rect(c, L, -340, R0 - L, 322, O);
  rect(c, L, -334, R0 - L - 4, 300, G);
  rect(c, L, -334, R0 - L, 20, "#dbdbf0");
  rect(c, L, -130, R0 - L, 14, Y);
  rect(c, L, -116, R0 - L, 4, "#a8761c");
  rect(c, L, -52, R0 - L, 18, "#49496d");
  poly(c, O, R0 - 70, -340, R0 - 4, -336, R0 + 26, -240, R0 + 36, -140, R0 + 36, -18, R0 - 70, -18);
  poly(c, Y, R0 - 64, -334, R0 - 8, -330, R0 + 20, -238, R0 + 30, -138, R0 + 30, -24, R0 - 64, -24);
  poly(c, O, R0 - 46, -296, R0 - 8, -296, R0 + 10, -186, R0 - 46, -186);
  poly(c, "#49689c", R0 - 40, -290, R0 - 12, -290, R0 + 4, -192, R0 - 40, -192);
  poly(c, "#b6dbff", R0 - 34, -290, R0 - 22, -290, R0 - 30, -192, R0 - 40, -192);
  person(c, R0 - 26, -244, "#24305e", "#f0a890", "#24305e");
  rect(c, R0 - 64, -186, 90, 80, Y);
  rect(c, R0 + 6, -112, 26, 18, "#ffffdb");
  rect(c, R0 + 6, -90, 26, 12, "#db2424");
  rect(c, R0 - 330, -318, 220, 40, O);
  rect(c, R0 - 326, -314, 212, 32, "#24242c");
  lettering(c, "ANYWHERE BUT HERE", R0 - 220, -297, 28, "#ffb600", "Jersey 15", 0, 206);
  for (const x of [ -660, -360, 120 ]) {
    rect(c, x, -280, 250, 118, O);
    rect(c, x + 6, -274, 238, 106, "#ffe2a0");
    for (let i = 0; i < 4; i++) {
      rect(c, x + 14 + i * 60, -204, 42, 36, "#49499a");
      rect(c, x + 14 + i * 60, -204, 42, 7, Y);
    }
    if (x < -600) {
      person(c, x + 90, -232, "#24906a", "#ffc8a8");
      person(c, x + 180, -230, "#db4992", "#8a5640");
      rect(c, x + 6, -178, 238, 14, G);
    }
    if (x === 120 && aboard) {
      person(c, x + 80, -232, "#6d8ab6", "#ffc8a8", "#3c7a3a");
      rect(c, x + 48, -192, 64, 18, "#ffe2a0");
      rect(c, x + 6, -178, 238, 14, G);
    }
    poly(c, "#ffffdb", x + 70, -274, x + 92, -274, x + 50, -168, x + 28, -168);
    rect(c, x, -240, 250, 5, O);
  }
  for (const x of [ -450, -70 ]) {
    rect(c, x - 6, -300, 152, 270, O);
    if (open && x === -70) {
      rect(c, x, -294, 140, 258, "#fff0b0");
      rect(c, x + 20, -190, 34, 110, "#49499a");
      rect(c, x + 20, -190, 34, 10, Y);
      rect(c, x + 98, -294, 6, 230, "#a8761c");
      rect(c, x, -64, 140, 28, "#6d6d92");
      rect(c, x - 2, -294, 16, 258, Y);
      rect(c, x + 126, -294, 16, 258, Y);
    } else for (const a of [ 0, 72 ]) {
      rect(c, x + a, -294, 68, 258, Y);
      rect(c, x + a, -294, 68, 6, "#fff4a8");
      rect(c, x + a + 12, -272, 44, 100, O);
      rect(c, x + a + 17, -267, 34, 90, "#ffe2a0");
    }
  }
  for (let x = L + 80; x < R0 - 60; x += 260) {
    rect(c, x, -34, 150, 26, O);
    for (const u of [ 30, 116 ]) {
      dot(c, x + u, -12, 21, O);
      dot(c, x + u, -12, 14, "#8a8aa4");
      dot(c, x + u, -12, 5, O);
    }
  }
  rect(c, R0 + 24, -40, 30, 16, O);
}

const nose10 = c => {
  poly(c, INK9, -34, -178, 34, -178, 104, -118, -104, -118);
  poly(c, "#6d6d92", -31, -174, 31, -174, 94, -120, -94, -120);
  for (const y of [ -162, -144 ]) rect(c, -30, y, 60, 8, "#49496d");
  rect(c, -106, -124, 212, 126, INK9);
  rect(c, -100, -118, 200, 112, "#ffc62e");
  rect(c, -100, -118, 200, 7, "#fff4a8");
  for (const [x, w] of [ [ -90, 54 ], [ -28, 56 ], [ 36, 54 ] ]) {
    rect(c, x, -106, w, 48, INK9);
    rect(c, x + 4, -102, w - 8, 40, "#49689c");
    poly(c, "#b6dbff", x + 14, -102, x + 26, -102, x + 14, -62, x + 4, -62);
  }
  for (const x of [ -76, 76 ]) {
    dot(c, x, -36, 15, INK9);
    dot(c, x, -36, 11, "#ffffdb");
  }
  rect(c, -100, -16, 200, 10, "#24242c");
  rect(c, -26, -40, 52, 14, "#24242c");
};

const throne10 = c => {
  c.scale(.88, .88);
  rect(c, -120, -40, 240, 42, INK9);
  for (let i = 0; i < 4; i++) {
    rect(c, -114 + i * 58, -34, 54, 32, i % 2 ? "#db2424" : "#2449b6");
    for (let j = 0; j < 3; j++) rect(c, -108 + i * 58 + j * 16, -26, 9, 14, INK9);
  }
  shape(c, "#6d2492", INK9, -84, -40, -88, -180, -60, -214, 0, -224, 60, -214, 88, -180, 84, -40, -84, -40);
  shape(c, "#92499a", null, -62, -60, -64, -170, -40, -194, 0, -200, 40, -194, 64, -170, 62, -60, -62, -60);
  for (const [x, y] of [ [ -30, -160 ], [ 0, -166 ], [ 30, -160 ], [ -16, -130 ], [ 16, -130 ] ]) dot(c, x, y, 4, INK9);
  rect(c, -104, -106, 34, 70, INK9);
  rect(c, -99, -101, 24, 62, "#92499a");
  rect(c, 70, -106, 34, 70, INK9);
  rect(c, 75, -101, 24, 62, "#92499a");
  rect(c, -72, -74, 144, 36, INK9);
  rect(c, -67, -69, 134, 28, "#b66dc4");
  for (let i = 0; i < 34; i++) {
    const s = i % 2 ? 1 : -1, a = s * (96 + speck(i, 5) * 108), b = -8 - speck(i, 8) * 62 * (1 - Math.abs(Math.abs(a) - 140) / 90);
    oneSock(c, a, b - 34, .95, YARN[i * 5 % 8], speck(i, 7.7) * 2.4 - 1.2);
  }
};

const rack10 = c => {
  const T = -330, dk = "#24926d";
  rect(c, -100, -44, 200, 42, INK9);
  rect(c, -100, -40, 200, 34, "#2f8a68");
  rect(c, -100, -40, 200, 5, "#6ddbab");
  for (let i = 6; i < 200; i += 25) rect(c, -100 + i, -24, 4, 4, "#1c5a46");
  for (const [q, k] of [ [ 14, INK9 ], [ 8, dk ] ]) {
    mark(c, k, q, -100, -44, 0, T);
    mark(c, k, q, 0, T, 100, -44);
  }
  for (const s of [ -1, 1 ]) mark(c, "#49c496", 2.5, s * 98, -44, s * 2, T);
  for (const [q, k, o] of [ [ 17, INK9, 0 ], [ 10, GIRDER, 0 ], [ 3, "#dbffdb", -3 ] ]) for (const x of [ -100, 100 ]) {
    mark(c, k, q, x + o, -2, x + o, T);
    mark(c, k, q, x + o, T, x + o + 2, T - 44, x + o + 14, T - 74);
  }
  for (const [y, h] of [ [ T, 20 ], [ -150, 13 ] ]) {
    rect(c, -100, y - 4, 200, h + 7, INK9);
    rect(c, -100, y - 1, 200, h, GIRDER);
    rect(c, -100, y - 1, 200, 4, "#dbffdb");
    if (h > 15) for (let i = 12; i < 200; i += 25) rect(c, -100 + i, y + 9, 4, 4, "#2f8a68");
  }
  poly(c, INK9, -26, T + 14, 26, T + 14, 16, T + 40, -16, T + 40);
  poly(c, GIRDER, -20, T + 17, 20, T + 17, 13, T + 36, -13, T + 36);
  for (const x of [ -9, 6 ]) rect(c, x, T + 23, 4, 4, "#2f8a68");
};

const washing10 = seed => c => pegged(c, -300, 300, 0, 34, 9, 1.05, seed);

function bridgeBack(px, b, X, Y, t, stuff, calm) {
  const half = b.viewW / 2 + 160, [a, z] = WALK.bridge, wob = calm || !(b.quake > 0) ? 0 : (b.quake >> 1) % 2 ? 1 : -1;
  if (b.cam + half > a && b.cam - half < z) {
    const T = TRAIN10.gap[b.level], left = T - (b.rail || 0), C = TRAIN10.come;
    if (left < C && left > 0) {
      const u = 1 - left / C, k = .05 + u * u * u * 1.5, s = Math.max(1, Math.round(k * 24)), v = stuff("nose10" + s, Math.ceil(230 * s / 24) + 8, Math.ceil(200 * s / 24) + 8, c => {
        c.scale(s / 24, s / 24);
        nose10(c);
      }, Math.ceil(115 * s / 24) + 4, Math.ceil(186 * s / 24) + 4), q = MD, y = 300 + 152 * k;
      px.save();
      px.beginPath();
      px.rect(0, 0, 9999, Y(450));
      px.clip();
      px.drawImage(v, X(a + 950) - (v.width >> 1), Math.round(Y(y) - v.height * (Math.ceil(186 * s / 24) + 4) / (Math.ceil(200 * s / 24) + 8)));
      px.restore();
    }
    for (let x = a + 100; x < z; x += 200) if (Math.abs(x - b.cam) < half) {
      const v = stuff("rack10", 240, 430, rack10, 110, 420);
      px.drawImage(v, X(x) - Math.round(v.width * 110 / 240), Y(452) + wob - Math.round(v.height * 420 / 430));
    }
    for (const [i, x] of [ a + 300, a + 900, a + 1500 ].entries()) if (Math.abs(x - b.cam) < half + 220) {
      const v = stuff("wash10" + i, 640, 150, washing10(i * 3), 320, 40), sag = calm ? 0 : Math.round(Math.sin(t * 1.3 + i * 2) * 1.4);
      px.drawImage(v, X(x) - (v.width >> 1), Y(64) + sag + wob * 2);
    }
    {
      const x = a + 1420, v = stuff("throne10", 480, 260, throne10, 240, 240);
      if (Math.abs(x - b.cam) < half + 100) px.drawImage(v, X(x) - (v.width >> 1), Y(454) + wob - Math.round(v.height * 240 / 260));
    }
  }
  if (b.train10) {
    const u = 1 - b.train10, off = u * u * 1500, away = b.off10 || 0, key = away || b.home10 > 499 ? "coachC" : b.open10 ? "coachB" : "coachA", v = stuff(key, 1240, 400, c => coach10(c, key === "coachB", key === "coachC"), 720, 384), x = SHOP - off + away * 1.6;
    if (x < SHOP + 2600) {
      px.save();
      px.beginPath();
      px.rect(X(HOME10.at + 150), 0, 9999, 9999);
      px.clip();
      px.drawImage(v, X(x) - Math.round(v.width * 720 / 1240), Y(452) - Math.round(v.height * 384 / 400) + (away && !calm && (t * 12 | 0) % 7 === 0 ? 1 : 0));
      px.restore();
    }
  }
}

function finale10(px, b, w, H2, X, Y, t, band, stuff) {
  if (b.sockRain && !b.home10) for (let i = 0; i < 26; i++) {
    const k = b.sockRain, y = -60 - speck(i, 3) * 420 + k * (3 + speck(i, 5) * 1.6), x = speck(i, 7) * w;
    if (y > 640) continue;
    const v = stuff("drop10" + i % 8 + (k >> 3 & 1), 70, 80, c => {
      c.rotate(k >> 3 & 1 ? .3 : -.3);
      oneSock(c, 0, -24, 1.1, YARN[i % 8]);
    }, 35, 40);
    px.drawImage(v, Math.round(x), Y(y));
  }
  if (b.home10 > 700 && !b.pc?.got10) {
    const v = stuff("left10", 70, 80, c => {
      oneSock(c, 0, -20, 1.1, YARN[0], 1.3);
    }, 35, 40);
    px.drawImage(v, X(b.cam + 24) - (v.width >> 1), Y(FLOOR + 40) - (v.height >> 1));
  }
  if (b.end10) {
    const top = Y(100), low = top < (band || 0) + 20, y = low ? Y(500) : top, big = Math.min(24, Math.floor(w / 9)), n = Math.min(7, b.end10 >> 2);
    text("THE END".slice(0, n), w / 2, y, big, "#ffffff", "#ffdb49", .5);
    if (b.end10 > 60) text(w > 290 && !low ? "All socks accounted for. Bar one." : "All socks back. Bar one.", w / 2, y + big + 12, 8, "#ffdb49", null, .5);
  }
}

const K10 = "#1a0a20";

STUFF.egg10 = c => {
  rect(c, -22, -62, 44, 64, K10);
  rect(c, -18, -46, 36, 44, "#dbdb92");
  for (const [x, y] of [ [ -8, -14 ], [ 8, -20 ], [ -6, -32 ] ]) {
    c.beginPath();
    c.ellipse(x, y, 9, 11, .3, 0, TAU);
    c.fillStyle = K10;
    c.fill();
    c.beginPath();
    c.ellipse(x, y, 7, 9, .3, 0, TAU);
    c.fillStyle = "#ffffff";
    c.fill();
  }
  rect(c, -25, -66, 50, 14, K10);
  rect(c, -21, -62, 42, 7, "#db2424");
  rect(c, -15, -44, 4, 36, "#ffffdb");
};

STUFF.finger10 = c => {
  poly(c, K10, -44, 3, -48, -14, 48, -14, 44, 3);
  rect(c, -42, -11, 84, 11, "#ffffff");
  rect(c, -42, -3, 84, 4, "#dba46a");
  for (let i = 0; i < 4; i++) {
    rect(c, -46 + i * 23, -27, 23, 15, K10);
    rect(c, -43 + i * 23, -24, 17, 9, i % 2 ? "#ff9224" : "#ffb649");
  }
  shape(c, "#db2424", null, -40, -26, -20, -21, 0, -26, 20, -20, 42, -27, 40, -32, -40, -32);
  shape(c, "#ffffff", K10, -46, -28, -46, -44, -30, -50, 30, -50, 46, -44, 46, -28, 0, -31, -46, -28);
  mark(c, "#dba46a", 4, -42, -45, -28, -49, 28, -49, 42, -45);
};

STUFF.trifle10 = c => {
  poly(c, K10, -46, -62, 46, -62, 34, -8, 26, 2, -26, 2, -34, -8);
  poly(c, "#db2449", -30, -14, 30, -14, 24, -2, -24, -2);
  poly(c, "#ffb66d", -35, -28, 35, -28, 30, -14, -30, -14);
  poly(c, "#ffdb49", -39, -42, 39, -42, 35, -28, -35, -28);
  poly(c, "#ffffff", -42, -57, 42, -57, 39, -42, -39, -42);
  for (const [x, r] of [ [ -24, 13 ], [ 0, 16 ], [ 24, 13 ] ]) {
    dot(c, x, -62, r + 3, K10);
  }
  for (const [x, r] of [ [ -24, 13 ], [ 0, 16 ], [ 24, 13 ] ]) dot(c, x, -62, r, "#ffffff");
  dot(c, 0, -80, 9, K10);
  dot(c, 0, -80, 6, "#db2424");
  for (let i = 0; i < 8; i++) rect(c, -30 + i * 8, -64 + i % 3 * 5, 4, 3, [ "#db2449", "#2449db", "#24b649" ][i % 3]);
  poly(c, "#ffffff", -36, -52, -31, -52, -23, -8, -26, -8);
};

const blower = c => {
  mark(c, K10, 15, -28, -10, 6, -16, 22, -4);
  rect(c, -20, -8, 52, 38, K10);
  rect(c, -15, -3, 42, 28, "#ff6d24");
  rect(c, -15, -3, 42, 7, "#ffb66d");
  rect(c, -8, 10, 22, 6, K10);
  mark(c, K10, 27, 28, 8, 70, 6);
  mark(c, "#49496d", 18, 28, 8, 70, 6);
  mark(c, K10, 23, 70, 6, 134, 6);
  mark(c, "#24243f", 15, 70, 6, 132, 6);
  mark(c, "#8a8aa4", 4, 34, 2, 128, 1);
  poly(c, K10, 126, -9, 150, -14, 150, 26, 126, 21);
  poly(c, "#ff6d24", 130, -4, 145, -8, 145, 20, 130, 16);
};

const micStand = c => {
  mark(c, K10, 15, -40, 0, 112, 0);
  mark(c, "#b6b6db", 7, -38, 0, 110, 0);
  mark(c, "#ffffff", 2.4, -36, -2, 108, -2);
  mark(c, K10, 13, -42, -20, -42, 20);
  mark(c, "#6d6d92", 6, -42, -18, -42, 18);
  mark(c, K10, 20, 108, 0, 128, 0);
  mark(c, "#24243f", 13, 108, 0, 126, 0);
  dot(c, 140, 0, 17, K10);
  dot(c, 140, 0, 13, "#b6b6db");
  for (const [x, y] of [ [ 134, -5 ], [ 142, -5 ], [ 138, 3 ], [ 146, 3 ] ]) dot(c, x, y, 2.4, "#49496d");
  rect(c, 118, -7, 5, 14, "#db2492");
};

for (const [n, f, w] of [ [ "blow10", blower, 56 ], [ "mic10", micStand, 50 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, -26);
    c.rotate(-.04);
    f(c);
  };
}

PROPS.cosh = c => {
  mark(c, K10, 21, -14, 0, 74, 3);
  mark(c, "#ffffff", 14, -12, 0, 74, 3);
  for (const x of [ 2, 22, 42 ]) rect(c, x, -7, 9, 15, "#db2449");
  shape(c, "#ffffff", K10, 66, -10, 78, -26, 104, -26, 128, -22, 128, 2, 126, 26, 100, 26, 76, 24, 66, 10, 64, 0, 66, -10);
  for (const [x, y] of [ [ 88, -9 ], [ 108, -8 ], [ 96, 10 ], [ 115, 8 ] ]) {
    dot(c, x, y, 9, "#db6d24");
    dot(c, x - 2, y - 2, 6, "#ffb600");
  }
};

PROPS.dart10 = c => {
  mark(c, K10, 9, -22, 0, 26, 0);
  mark(c, "#dbdbf0", 4, 0, 0, 27, 0);
  mark(c, "#ffb600", 6, -8, 0, 9, 0);
  poly(c, K10, -34, -15, -12, -4, -12, 4, -34, 15, -28, 0);
  poly(c, "#db2424", -30, -10, -15, -2, -15, 2, -30, 10, -25, 0);
};

PROPS.pot10 = c => {
  poly(c, K10, -22, -8, 22, -8, 16, 26, -16, 26);
  poly(c, "#db6d49", -17, -4, 17, -4, 12, 22, -12, 22);
  rect(c, -26, -14, 52, 12, K10);
  rect(c, -22, -11, 44, 6, "#ff9249");
  for (const [x, y] of [ [ -14, -22 ], [ 0, -30 ], [ 14, -22 ], [ 0, -18 ] ]) {
    dot(c, x, y, 12, K10);
  }
  for (const [x, y] of [ [ -14, -22 ], [ 14, -22 ], [ 0, -18 ] ]) dot(c, x, y, 9, "#24924a");
  for (const [x, y] of [ [ -14, -25 ], [ 0, -31 ], [ 14, -25 ] ]) {
    dot(c, x, y, 7, "#ff4949");
    dot(c, x - 2, y - 2, 2.4, "#ffdbdb");
  }
};

PROPS.card10 = c => {
  rect(c, -22, -16, 44, 32, K10);
  rect(c, -18, -12, 36, 24, "#ff4992");
  rect(c, -18, -12, 36, 8, "#ffdb49");
  rect(c, -13, 0, 26, 8, "#b6b6db");
  mark(c, "#ffffff", 2.4, -9, 6, -3, 1, 1, 6, 8, 1);
};

PROPS.domino10 = c => {
  rect(c, -14, -25, 28, 50, K10);
  rect(c, -10, -21, 20, 42, "#ffffff");
  rect(c, -10, -1.5, 20, 3, K10);
  for (const s of [ -1, 1 ]) for (const x of [ -5, 5 ]) for (const y of [ 5, 10.5, 16 ]) dot(c, x, y * s, 2.3, K10);
};

PROPS.teddy10 = c => {
  const B = "#b6824c";
  for (const [x, y, r] of [ [ -13, -26, 8 ], [ 13, -26, 8 ], [ 0, -16, 17 ], [ 0, 10, 18 ], [ -19, 4, 8 ], [ 19, 4, 8 ], [ -12, 26, 9 ], [ 12, 26, 9 ] ]) dot(c, x, y, r + 3, K10);
  for (const [x, y, r] of [ [ -13, -26, 8 ], [ 13, -26, 8 ], [ 0, -16, 17 ], [ 0, 10, 18 ], [ -19, 4, 8 ], [ 19, 4, 8 ], [ -12, 26, 9 ], [ 12, 26, 9 ] ]) dot(c, x, y, r, B);
  dot(c, 0, -10, 8, "#ffdb92");
  dot(c, 0, 12, 10, "#ffdb92");
  dot(c, 0, -13, 3, K10);
  dot(c, -7, -20, 2.6, K10);
  mark(c, K10, 2.4, 4, -23, 10, -17);
  mark(c, K10, 2.4, 10, -23, 4, -17);
};

PROPS.sock10 = c => {
  c.save();
  c.translate(-10, -26);
  oneSock(c, 0, 0, 1.15, YARN[1]);
  c.restore();
};

STUFF.chairs10 = c => {
  for (const [x, k] of [ [ -34, "#dbdbf0" ], [ 22, "#db2424" ] ]) {
    mark(c, K10, 11, x - 14, 0, x - 10, -46, x - 16, -96);
    mark(c, K10, 11, x + 20, 0, x + 16, -46);
    mark(c, k, 5, x - 14, -2, x - 10, -46, x - 16, -94);
    mark(c, k, 5, x + 20, -2, x + 16, -46);
    rect(c, x - 17, -54, 42, 14, K10);
    rect(c, x - 13, -50, 34, 6, k);
  }
  c.beginPath();
  c.ellipse(0, -72, 44, 11, 0, 0, TAU);
  c.fillStyle = K10;
  c.fill();
  c.beginPath();
  c.ellipse(0, -74, 39, 7, 0, 0, TAU);
  c.fillStyle = "#b6824c";
  c.fill();
  rect(c, -5, -66, 10, 66, K10);
  rect(c, -2, -64, 4, 62, "#8a8aa4");
  rect(c, -26, -4, 52, 7, K10);
  for (const x of [ -16, 12 ]) {
    c.save();
    c.translate(x, -92);
    PROPS.pint(c);
    c.restore();
  }
};

STUFF.plant10 = c => {
  poly(c, K10, -44, -44, 44, -44, 34, 3, -34, 3);
  poly(c, "#db6d49", -38, -38, 38, -38, 29, -2, -29, -2);
  rect(c, -49, -52, 98, 14, K10);
  rect(c, -45, -48, 90, 7, "#ff9249");
  for (const [x, y, r] of [ [ -26, -66, 22 ], [ 0, -80, 26 ], [ 26, -66, 22 ] ]) dot(c, x, y, r + 3, K10);
  for (const [x, y, r] of [ [ -26, -66, 22 ], [ 0, -80, 26 ], [ 26, -66, 22 ] ]) dot(c, x, y, r, "#24924a");
  for (let i = 0; i < 12; i++) {
    const x = -40 + speck(i, 3) * 80, y = -98 + speck(i, 6) * 44;
    dot(c, x, y, 7, [ "#ff4949", "#ffdb49", "#ff92db" ][i % 3]);
    dot(c, x, y, 2.6, "#ffffdb");
  }
};

STUFF.pop10 = c => {
  for (let j = 0; j < 3; j++) {
    const y = -36 - j * 34;
    for (let i = 0; i < 6; i++) {
      rect(c, -41 + i * 14, y - 13, 12, 26, K10);
      rect(c, -39 + i * 14, y - 11, 8, 22, [ "#24b649", "#ff9224", "#6d2449" ][j]);
      rect(c, -39 + i * 14, y - 11, 8, 4, "#ffffff");
    }
    rect(c, -50, y + 6, 100, 31, K10);
    rect(c, -46, y + 10, 92, 23, "#db2424");
    rect(c, -46, y + 10, 92, 5, "#ff6d49");
    rect(c, -18, y + 18, 36, 8, K10);
  }
};

STUFF.case10 = c => {
  rect(c, -54, -62, 108, 64, K10);
  rect(c, -49, -57, 98, 54, "#db9249");
  rect(c, -49, -57, 98, 6, "#ffdb92");
  for (const x of [ -36, 26 ]) rect(c, x, -57, 10, 54, "#6d3a24");
  mark(c, K10, 11, -14, -60, -14, -76, 14, -76, 14, -60);
  mark(c, "#6d3a24", 5, -14, -60, -14, -75, 14, -75, 14, -60);
  rect(c, -36, -104, 60, 44, K10);
  rect(c, -32, -100, 52, 36, "#2449b6");
  rect(c, -32, -86, 52, 5, "#ffdb49");
  rect(c, -20, -40, 34, 22, "#ffffff");
  lettering(c, "?", -3, -28, 26, K10);
};

STUFF.basket10 = c => {
  for (const [x, y, i, r] of [ [ -34, -66, 0, -.5 ], [ -6, -80, 2, .2 ], [ 20, -72, 3, .6 ], [ -20, -76, 1, -.1 ] ]) oneSock(c, x, y, 1.05, YARN[i], r);
  poly(c, K10, -56, -52, 56, -52, 44, 3, -44, 3);
  poly(c, "#db2492", -50, -46, 50, -46, 40, -2, -40, -2);
  for (let i = 0; i < 6; i++) for (const y of [ -36, -22 ]) rect(c, -38 + i * 14, y, 7, 9, K10);
  rect(c, -58, -56, 116, 13, K10);
  rect(c, -54, -52, 108, 6, "#ff92db");
};

Object.assign(SHRED, {
  chairs10: [ "#ffffff", "#db2424", "#b6824c", "#ffb600" ],
  plant10: [ "#db6d49", "#24924a", "#ff4949", "#ffdb49" ],
  pop10: [ "#db2424", "#24b649", "#ff9224", "#ffffff" ],
  case10: [ "#db9249", "#2449b6", "#ffffff" ],
  basket10: [ "#db2492", "#ffffff", "#ffdb49" ],
  blow10: [ "#ff6d24", "#49496d" ],
  mic10: [ "#b6b6db", "#24243f" ],
  pot10: [ "#db6d49", "#24924a", "#ff4949" ],
  dart10: [ "#db2424", "#dbdbf0" ],
  card10: [ "#ff4992", "#ffdb49" ],
  domino10: [ "#ffffff", "#1a0a20" ],
  teddy10: [ "#b6824c", "#ffdb92" ],
  sock10: [ "#ffffff", "#db2449" ]
});
