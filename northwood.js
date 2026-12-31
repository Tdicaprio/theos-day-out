AIR.nightfall = {
  ...AIR.dusk,
  id: "nightfall"
};

const lateRow = (c, W, set, cars) => {
  home(c, 0, () => {
    roofRun(c, 0, W / 1.75, 0, 1, [ [ 90, 1 ], [ 318, -1 ], [ 560, 1 ], [ 770, -1 ] ]);
    set.forEach((o, i) => house(c, i * 225, 225, o));
    nightfall(c, 160);
  });
  garden(c, 0, W);
  for (const [x, k, s] of cars) hatchback(c, x, 440, s || .62, k);
};

const sodium = (c, x, y, f = 1, open) => {
  if (open) {
    halo(c, x + 52 * f, y + 14, 60, "#ffb64a", .4);
    yardLamp(c, x, y, f, 1);
    return;
  }
  beam(c, x + 52 * f, y + 8, 190, "#ff9a3c", .3);
  halo(c, x + 52 * f, y + 30, 84, "#ffb64a", .5);
  yardLamp(c, x, y, f);
};

const HW = "#ffd070", HB = "#7fc4ff", HA = "#ffb84a";

function backLane(c, W) {
  rect(c, 0, 300, W, 152, "#1c4a34");
  hedgerow(c, W, 340, 700);
  rect(c, 0, 400, W, 52, "#33304e");
  palisade(c, 0, 300, 316, "#34445c");
  bricks(c, 330, 330, 220, 122, SOOT, "#3a2430");
  rect(c, 326, 322, 228, 12, "#8a8aa4");
  bricks(c, 600, 290, 100, 162, SOOT, "#3a2430");
  rect(c, 596, 282, 108, 12, "#8a8aa4");
  placard(c, 370, 346, 144, 62, "#f4f4ee", "#24243f", [ [ "NO BALL GAMES", "#24243f", 26 ], [ "NO ANYTHING", "#c4242c", 26 ] ], 0);
  later(c, W, .1);
  sodium(c, 575, 60, -1, 1);
}

function lateTerrace(c, W) {
  lateRow(c, W, [ {
    up: "white",
    low: "brick",
    wins: [ [ 22, 60, HA ], [ 140, 58, "" ] ],
    win: [ 120, 74, HW ],
    cover: [ "slab", 14, 92 ],
    door: [ 38, "#24508c", 1 ],
    lamp: 104
  }, {
    up: "sage",
    wins: [ [ 24, 58, "" ], [ 140, 58, HB ] ],
    win: [ 22, 72, HB ],
    cover: [ "tiled", 118, 96 ],
    door: [ 142, "#f4f4f4", 0 ],
    dish: 112,
    pipe: "#24243f"
  }, {
    up: "butter",
    low: "brick",
    wins: [ [ 22, 60, HW ], [ 146, 46, HW ] ],
    win: [ 120, 74, "" ],
    cover: [ "slab", 14, 92 ],
    door: [ 38, "#8c2434", 2 ],
    lamp: 104,
    pipe: "#e6e6f6"
  }, {
    up: "sky",
    wins: [ [ 24, 58, HA ], [ 140, 58, "" ] ],
    win: [ 22, 72, HA ],
    cover: [ "tiled", 118, 96 ],
    door: [ 142, "#24304e", 1 ],
    pipe: "#24243f"
  } ], [ [ 1010, "#6d6d92" ], [ 430, "#8a2c2c" ] ]);
  fronts(c, 0, () => {
    FRONT.slats(c, 0, 150, "#4c5478");
    pier(c, 150, 1);
    pier(c, 236, 1);
    FRONT.capped(c, 270, 150);
    FRONT.gate(c, 422, 76, "#24243f");
    pier(c, 500, 1);
    FRONT.wall(c, 534, 130);
    pier(c, 664, 1);
    FRONT.slats(c, 700, 200, "#4c5478");
  });
  later(c, W, .16);
  sodium(c, 380, 60);
  sodium(c, 1280, 60, -1);
}

function lockups(c, W) {
  rect(c, 0, 230, W, 222, "#5a5a74");
  bricks(c, 0, 236, W, 216, SOOT, "#3a2430");
  rect(c, -4, 222, W + 8, 18, "#0a0c22");
  rect(c, -4, 224, W + 8, 7, "#8a8aa4");
  const D = [ "#24508c", "#8a2c2c", "#1f6a4c", "#6d6d84", "#24508c", "#b0642c" ];
  for (let i = 0; i < 6; i++) {
    const x = 26 + i * 146;
    rect(c, x - 6, 272, 124, 180, "#0a0c22");
    if (i === 4) {
      rect(c, x, 278, 112, 174, "#ffe2a0");
      shutters(c, x, 278, 112, 30, D[i]);
      for (let j = 0; j < 3; j++) {
        rect(c, x + 6, 326 + j * 34, 44, 5, "#8a5c3c");
        for (let k = 0; k < 3; k++) rect(c, x + 9 + k * 14, 312 + j * 34, 10, 14, [ "#db2424", "#2f74c9", "#1f8a4c" ][(j + k) % 3]);
      }
      person(c, x + 80, 352, "#24243f", "#f0b890", "#6d6d92");
    } else {
      shutters(c, x, 278, 112, 174, D[i]);
      rect(c, x + 46, 384, 20, 6, "#0a0c22");
    }
    rect(c, x + 40, 246, 32, 22, "#0a0c22");
    lettering(c, String(41 + i), x + 56, 257, 21, "#ffffff");
  }
  halo(c, 666, 360, 190, "#ffe2a0", .4);
  later(c, W, .24);
  placard(c, 330, 150, 290, 68, "#f4f4ee", "#24243f", [ [ "DO NOT ASK", "#24243f", 34 ], [ "WHAT IS IN 45", "#24243f", 34 ] ], 0);
  sodium(c, 176, 70);
}

const DUSKBRICK = [ "#a84a3c", "#983e34", "#b85644", "#d07058" ];

function tower(c, x, base, w, floors, h, seed = 0) {
  const f = w * .64, s = w - f, top = base - floors * h, lit = (i, j) => [ HW, "", HB, "", "", HA, "", "" ][(i * 5 + j * 3 + seed) % 8];
  rect(c, x - 4, top - h * 1.1, w + 8, base - top + h * 1.1, "#0a0c22");
  rect(c, x, top - h, f, base - top + h, "#b06a50");
  rect(c, x + f, top - h * .8, s, base - top + h * .8, "#a8a8c4");
  rect(c, x, top - h, f, h, "#8a8aa4");
  rect(c, x, top - h, f, 4, "#dbdbf0");
  rect(c, x + f, top - h * .8, s, 4, "#e8e8f4");
  rect(c, x + f, top - h, 5, base - top + h, "#49496d");
  for (let j = 0; j < floors; j++) {
    const y = top + j * h;
    rect(c, x, y, f, Math.max(2, h * .14), "#e8e8f4");
    rect(c, x + f * .38, y + h * .14, f * .26, h * .5, lit(1, j) ? "#ffe2a0" : "#24243f");
    rect(c, x + f * .38, y + h * .6, f * .26, h * .4, "#6d5a6d");
    if (h > 20) rect(c, x + f * .505, y + h * .14, 3, h * .46, "#b6b6db");
    for (const [i, u] of [ [ 2, .27 ], [ 3, .68 ] ]) {
      rect(c, x + f * u, y + h * .14, f * .1, h * .86, "#e8e8f4");
      rect(c, x + f * u + 2, y + h * .24, f * .1 - 4, h * .6, lit(i, j) || "#24305e");
    }
    for (const [i, u] of [ [ 4, .1 ], [ 5, .85 ] ]) {
      rect(c, x + f * u, y + h * .3, f * .09, h * .42, lit(i, j) || "#24305e");
    }
    for (const [i, u] of [ [ 6, .16 ], [ 7, .42 ], [ 8, .74 ] ]) {
      rect(c, x + f + s * u - 1, y + h * .26, s * .15 + 2, h * .5, "#e8e8f4");
      rect(c, x + f + s * u, y + h * .3, s * .15, h * .42, lit(i, j) || "#24305e");
    }
    rect(c, x + f, y, s, 2, "#8a8aa4");
  }
}

function quarryGreen(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 340, 1400);
  setBack(c, 20, .62, () => {
    const L = 3e3, wall = (x, w, h) => {
      rect(c, x - 6, -h - 6, w + 12, h + 6, "#0a0c22");
      bricks(c, x, -h, w, h, DUSKBRICK, "#4a2030");
      rect(c, x - 10, -h - 12, w + 20, 14, "#e8e8f4");
    };
    wall(0, 480, 640);
    wall(480, 420, 480);
    wall(900, L - 900, 630);
    for (const x of [ 170, 640, 1280, 1860, 2440 ]) {
      const y = x === 640 ? -480 : -640;
      rect(c, x - 6, y - 24, 72, 24, "#0a0c22");
      rect(c, x, y - 20, 60, 20, "#9c5642");
    }
    rect(c, 330, -620, 110, 330, "#c4c4d8");
    for (let j = 0; j < 2; j++) for (const [x, k] of [ [ 40, 0 ], [ 190, 1 ], [ 335, 2 ], ...[ 0, 1 ].map(i => [ 530 + i * 190, 3 + i ]), ...Array.from({
      length: 11
    }, (_, i) => [ 950 + i * 186, 5 + i ]) ]) {
      if (j === 0 && x > 500 && x < 900) continue;
      upvc(c, x, -590 + j * 160 + (x > 500 && x < 900 ? 10 : 0), 100, 92, [ HW, "", "", HB, "", HA, "" ][(k * 3 + j * 2) % 7], 1);
    }
    for (let x = 1090; x < L; x += 558) rect(c, x, -626, 9, 330, "#dbdbf0");
    rect(c, 0, -292, L, 292, "#8a2434");
    rect(c, -8, -304, L + 16, 18, "#0a0c22");
    rect(c, -8, -300, L + 16, 9, "#6d8a4c");
    const U = [ [ 470, "THE LAST CRUMB", "Caff. Shut since two", "#34344e", 0 ], [ 420, "CURL UP AND DYE", "By appointment", "#8a2c6d", 0 ], [ 560, "OPEN ALL HOURS*", "*Not all of them", "#d8202e", 2 ], [ 430, "KNOT NOW", "Rugs. Closed", "#6d2449", 0 ], [ 560, "SOAPY NORMANS", "Launderette", "#24508c", 1 ], [ 560, "BETTER LATE", "Clocks mended", "#db6d24", 0 ] ];
    let x = 0;
    for (const [w, name, sub, col, open] of U) {
      board(c, x + 14, -282, w - 28, 84, col);
      litUp(c, name, x + w / 2, -250, 60, "#ffffff", "Jersey 15", "#0a0c22", w - 50);
      rect(c, x + 26, -212, w - 52, 5, "#0a0c22");
      if (open) {
        rect(c, x + 26, -188, w - 160, 150, "#e8e8f4");
        rect(c, x + 34, -180, w - 176, 134, "#fff0c0");
        if (open === 2) for (let j = 0; j < 2; j++) {
          rect(c, x + 34, -110 + j * 58, w - 176, 7, "#8a5c3c");
          for (let k = 0; k < (w - 176) / 26; k++) rect(c, x + 38 + k * 26, -146 + j * 58, 19, 36, [ "#db2424", "#1f8a4c", "#2f74c9", "#ffdb24" ][(k + j * 3) % 4]);
        } else for (let k = 0; k < 4; k++) {
          rect(c, x + 44 + k * 92, -140, 82, 94, "#e8e8f4");
          dot(c, x + 85 + k * 92, -92, 31, "#24243f");
          dot(c, x + 85 + k * 92, -92, 23, "#6db6ff");
        }
        rect(c, x + w - 118, -190, 92, 190, "#0a0c22");
        rect(c, x + w - 110, -182, 76, 182, "#ffe2a0");
        rect(c, x + w - 110, -96, 76, 8, "#0a0c22");
        halo(c, x + w * .5, -90, 330, "#ffe2a0", .36);
      } else shutters(c, x + 26, -188, w - 52, 188, name[0] === "B" ? "#8a2c2c" : "#6d6d84");
      rect(c, x - 9, -196, 18, 196, "#b03040");
      x += w;
    }
    neonOpen(c, 1196, -150);
  });
  later(c, W, .24);
  hatchback(c, 470, 446, .64, "#6d6d84");
  hatchback(c, 1e3, 446, .64, "#c4c4d8");
  hatchback(c, 1300, 446, .64, "#24508c");
  railings(c, 0, 210, 330);
  railings(c, 1610, W - 1610, 330);
  for (const [x, r] of [ [ 880, 200 ], [ 1520, 170 ] ]) halo(c, x, 262, r, "#fff0d8", .4);
  nameplate(c, 230, 392, "QUARRY GREEN", 270);
  sodium(c, 919, 50);
  sodium(c, 1537, 50, -1);
  relit(c);
}

const LIT6 = [], litUp = (c, ...p) => {
  LIT6.push([ c.getTransform(), p ]);
}, relit = c => {
  for (const [m, p] of LIT6.splice(0)) {
    c.save();
    c.setTransform(m);
    lettering(c, ...p);
    c.restore();
  }
};

const neonOpen = (c, x, y) => {
  rect(c, x - 42, y - 20, 84, 38, "#0a0c22");
  litUp(c, "OPEN", x, y, 40, "#ff6d92");
};

function subway(c, W) {
  rect(c, 0, 130, W, 322, "#5a5a74");
  for (let i = 0; i < W / 90; i++) {
    rect(c, i * 90, 130, 3, 322, "#49496d");
    for (const y of [ 160, 420 ]) dot(c, i * 90 + 45, y, 4, "#3a3a58");
  }
  rect(c, 0, 118, W, 18, "#0a0c22");
  rect(c, 0, 121, W, 7, "#8a8aa4");
  railings(c, 0, W, 14);
  rect(c, 190, 200, 520, 252, "#0a0c22");
  poly(c, "#8a8ab0", 200, 210, 700, 210, 580, 262, 320, 262);
  poly(c, "#3a4a78", 200, 210, 320, 262, 320, 410, 200, 452);
  poly(c, "#3a4a78", 700, 210, 580, 262, 580, 410, 700, 452);
  rect(c, 320, 262, 260, 148, "#000024");
  poly(c, "#49496d", 200, 452, 320, 410, 580, 410, 700, 452);
  for (let j = 0; j < 5; j++) {
    const t = j / 5;
    mark(c, "#6d92db", 2, 200, 240 + j * 44, 320, 284 + j * 26);
    mark(c, "#6d92db", 2, 700, 240 + j * 44, 580, 284 + j * 26);
    const u = 200 + 120 * t;
    mark(c, "#24305e", 2, u, 210 + 52 * t, u, 452 - 42 * t);
    mark(c, "#24305e", 2, 900 - u, 210 + 52 * t, 900 - u, 452 - 42 * t);
  }
  rect(c, 372, 226, 150, 12, "#0a0c22");
  rect(c, 376, 229, 142, 7, "#e8f4ff");
  halo(c, 447, 260, 230, "#c8e4ff", .4);
  for (const x of [ 410, 500 ]) {
    dot(c, x, 340, 3.5, "#ffffff");
    dot(c, x + 13, 340, 3.5, "#ffffff");
  }
  later(c, W, .34);
  placard(c, 326, 150, 250, 42, "#24408c", "#ffffff", [ [ "SUBWAY. SORRY.", "#ffffff", 34 ] ], 0);
  placard(c, 24, 250, 140, 72, "#ffdb49", "#24243f", [ [ "USE THE", "#24243f", 30 ], [ "OTHER ONE", "#24243f", 30 ] ], 0);
}

function peacock(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 350, 4100);
  tower(c, 60, 400, 150, 13, 19, 3);
  verge(c, 230, 392);
  setBack(c, 330, .66, () => {
    const G = [ "#8a8ab0", "#80809f", "#9494b8", "#b0b0d0" ], g = "#5a5a80", sign = (x, y, w, h, z) => {
      rect(c, x - 6, y - 6, w + 12, h + 12, "#0a0c22");
      rect(c, x, y, w, h, "#e8e8f4");
      rect(c, x + 4, y + 4, w - 8, h - 8, "#33334e");
      if (h > 70) {
        litUp(c, "The", x + w / 2, y + h * .3, z * .8, "#ffffff", "Jersey 15");
        litUp(c, "Peacock", x + w / 2, y + h * .68, z, "#ffffff", "Jersey 15", 0, w - 16);
      } else litUp(c, "The Peacock", x + w / 2, y + h / 2, z, "#ffffff", "Jersey 15", 0, w);
    };
    rect(c, 1010, -590, 170, 76, "#0a0c22");
    bricks(c, 1016, -580, 158, 76, DUSKBRICK, "#4a2030");
    rect(c, 1006, -592, 178, 14, "#24243f");
    mark(c, "#0a0c22", 5, 1150, -590, 1150, -622, 1190, -622);
    rect(c, 420, -520, 860, 520, "#0a0c22");
    bricks(c, 428, -512, 844, 512, G, g);
    rect(c, 420, -522, 860, 62, "#0a0c22");
    rect(c, 426, -516, 848, 50, "#f4f4ff");
    rect(c, 1272, -272, 330, 272, "#0a0c22");
    bricks(c, 1272, -264, 322, 264, G, g);
    rect(c, 1266, -276, 340, 20, "#33334e");
    rect(c, -6, -236, 440, 236, "#0a0c22");
    bricks(c, 0, -230, 430, 230, G, g);
    rect(c, -14, -250, 452, 28, "#24243f");
    rect(c, -14, -250, 452, 6, "#6d6d92");
    rect(c, 150, -220, 230, 220, "#24243f");
    for (const x of [ 150, 226, 302, 372 ]) {
      rect(c, x - 3, -222, 20, 222, "#0a0c22");
      rect(c, x, -222, 14, 222, "#b0b0d0");
    }
    rect(c, 256, -160, 40, 160, "#ffe2a0");
    for (let i = 0; i < 5; i++) {
      upvc(c, 480 + i * 96, -430, 70, 100, i === 3 ? HA : i === 1 ? HW : "", 1);
      mark(c, "#0a0c22", 5, 500 + i * 96, -452, 520 + i * 96, -440);
    }
    sign(1010, -440, 190, 116, 56);
    rect(c, 420, -300, 860, 10, "#6d6d92");
    sign(590, -288, 280, 58, 50);
    for (const [x, w] of [ [ 500, 70 ], [ 650, 170 ], [ 900, 70 ] ]) {
      rect(c, x - 6, -196, w + 12, 134, "#ffffff");
      rect(c, x, -190, w, 122, "#ffd888");
      for (let k = 0; k < w / 17; k++) rect(c, x + k * 17, -190, 8, 122, "#ffb24a");
      rect(c, x - 9, -66, w + 18, 8, "#0a0c22");
    }
    for (const x of [ 582, 832 ]) {
      rect(c, x, -190, 56, 116, "#33334e");
      litUp(c, x > 700 ? "BAR" : "PIE", x + 28, -152, 42, "#ffffff", "Jersey 15");
      rect(c, x + 8, -122, 40, 8, "#ffdb49");
      rect(c, x + 8, -106, 28, 8, "#ffdb49");
    }
    rect(c, 1072, -206, 190, 206, "#0a0c22");
    rect(c, 1080, -198, 90, 198, "#33446d");
    rect(c, 1174, -198, 82, 198, "#c4c4d8");
    halo(c, 1130, -230, 170, "#ffe2a0", .5);
    dot(c, 1130, -232, 10, "#fff4c0");
    halo(c, 1105, -380, 210, "#ffe2a0", .34);
    halo(c, 740, -140, 330, "#ffc860", .34);
  });
  picnic(c, 620, 392);
  picnic(c, 790, 392);
  later(c, W, .3);
  for (let i = 0; i < 9; i++) {
    const x = 330 + i * 128;
    rect(c, x - 13, 392, 26, 60, "#0a0c22");
    poly(c, "#b6b6db", x - 7, 396, x + 7, 396, x + 10, 450, x - 10, 450);
    rect(c, x - 7, 396, 4, 54, "#ffffff");
  }
  halo(c, 1059, 163, 100, "#ffffff", .16);
  halo(c, 812, 243, 90, "#ffffff", .12);
  nameplate(c, 30, 376, [ "QUARRYSIDE", "DRIVE" ], 230);
  sodium(c, 290, 40, -1, 1);
  sodium(c, 1420, 40, -1, 1);
  relit(c);
}

function bigDale(c, W) {
  tarmac(c, W);
  hedgerow(c, W, 350, 6100);
  tower(c, 900, 300, 120, 12, 17, 5);
  tower(c, 1080, 300, 150, 12, 19, 1);
  setBack(c, 0, .56, () => {
    palisade(c, 0, 2680, -190, "#8a2434");
    rect(c, 130, -296, 2330, 296, "#0a0c22");
    rect(c, 138, -270, 2314, 270, "#e2dcc4");
    rect(c, 138, -290, 2314, 22, "#d8202e");
    rect(c, 1680, -330, 780, 330, "#0a0c22");
    rect(c, 1688, -304, 764, 304, "#ece6d0");
    rect(c, 1688, -324, 764, 22, "#d8202e");
    for (let i = 0; i < 16; i++) rect(c, 180 + i * 143, -266 + 0, 9, 40 + i * 37 % 70, "#bcb49c");
    rect(c, 138, -16, 2314, 16, "#33304e");
    shutters(c, 230, -200, 150, 130, "#8a8aa4");
    rect(c, 440, -190, 84, 190, "#0a0c22");
    rect(c, 448, -182, 68, 182, "#e8e8f4");
    rect(c, 460, -168, 44, 50, "#24305e");
    rect(c, 740, -262, 900, 74, "#0a0c22");
    rect(c, 746, -256, 888, 62, "#ffc62e");
    litUp(c, "BIG DALE GARAGE", 1050, -224, 66, "#24002a", "Jersey 15", 0, 560);
    rect(c, 1360, -256, 274, 62, "#5a2a6d");
    litUp(c, "STILL OPEN", 1464, -224, 48, "#ffffff", "Jersey 15", 0, 190);
    for (const [x, w] of [ [ 760, 330 ], [ 1110, 300 ] ]) {
      rect(c, x, -184, w, 134, "#0a0c22");
      rect(c, x + 7, -177, w - 14, 120, "#fff0c0");
      for (let j = 0; j < 2; j++) for (let k = 0; k < (w - 20) / 24; k++) rect(c, x + 12 + k * 24, -162 + j * 56, 17, 36, [ "#db2424", "#1f8a4c", "#2f74c9", "#ffdb24", "#db6db6" ][(k * 2 + j * 3) % 5]);
    }
    rect(c, 1440, -186, 120, 186, "#0a0c22");
    rect(c, 1448, -178, 104, 178, "#ffe2a0");
    rect(c, 1448, -92, 104, 9, "#0a0c22");
    halo(c, 1160, -100, 420, "#ffe2a0", .4);
    rect(c, 1750, -196, 88, 196, "#0a0c22");
    rect(c, 1758, -188, 72, 188, "#e8e8f4");
    rect(c, 1770, -172, 48, 110, "#24305e");
    rect(c, 1900, -210, 480, 210, "#0a0c22");
    for (let j = 0; j < 5; j++) for (let k = 0; k < 9; k++) rect(c, 1908 + k * 52, -202 + j * 40, 46, 34, (j * 9 + k) % 7 === 3 ? "#ffc62e" : "#49496d");
    litUp(c, "PARCELS. PROBABLY.", 2140, -150, 56, "#ffffff", "Jersey 15", "#0a0c22", 450);
    for (const x of [ 850, 1420 ]) {
      rect(c, x - 130, -14, 300, 20, "#8a8caa");
      for (const a of [ -110, 60 ]) {
        rect(c, x + a - 6, -190, 96, 178, "#0a0c22");
        rect(c, x + a, -184, 84, 168, "#d8202e");
        rect(c, x + a + 10, -174, 64, 52, "#f4f4ff");
        rect(c, x + a + 16, -166, 36, 10, "#24243f");
        rect(c, x + a + 16, -148, 48, 10, "#24243f");
        mark(c, "#0a0c22", 9, x + a + 84, -120, x + a + 104, -70, x + a + 84, -40);
      }
    }
    for (const x of [ 690, 1590 ]) {
      rect(c, x - 24, -500, 48, 500, "#0a0c22");
      rect(c, x - 17, -500, 34, 498, "#dbdbf0");
      rect(c, x + 5, -500, 12, 498, "#8a8caa");
    }
    shape(c, "#0a0c22", null, 470, -560, 470, -650, 560, -656, 1140, -668, 1720, -656, 1810, -650, 1810, -560, 1810, -500, 1700, -500, 1140, -492, 580, -500, 470, -500, 470, -560);
    shape(c, "#ffffff", null, 480, -570, 480, -638, 566, -644, 1140, -656, 1714, -644, 1800, -638, 1800, -570, 1800, -534, 1700, -530, 1140, -528, 580, -530, 480, -534, 480, -570);
    rect(c, 480, -612, 1320, 40, "#d8202e");
    rect(c, 520, -526, 1240, 22, "#49496d");
    for (let x = 620; x < 1700; x += 280) {
      rect(c, x, -520, 120, 14, "#ffffff");
      halo(c, x + 60, -450, 150, "#f4f8ff", .24);
    }
    rect(c, 200, -640, 250, 640, "#0a0c22");
    rect(c, 208, -632, 234, 632, "#d8202e");
    rect(c, 208, -632, 180, 470, "#f4f4ff");
    litUp(c, "BIG DALE", 298, -590, 58, "#d8202e", "Jersey 15", 0, 170);
    [ [ "PETROL", "OUCH" ], [ "DIESEL", "WORSE" ], [ "ICE POP", "20p" ] ].forEach(([a, b], i) => {
      litUp(c, a, 298, -532 + i * 124, 46, "#24243f");
      rect(c, 222, -512 + i * 124, 152, 62, "#0a0c22");
      litUp(c, b, 298, -480 + i * 124, 52, "#ff6d24", "Jersey 15", 0, 140);
    });
  });
  later(c, W, .34);
  for (const x of [ 260, 300, 352 ]) {
    poly(c, "#0a0c22", x - 20, 452, x - 5, 388, x + 5, 388, x + 20, 452);
    poly(c, "#ff6d24", x - 15, 446, x - 3, 392, x + 3, 392, x + 15, 446);
    rect(c, x - 9, 416, 18, 10, "#ffffff");
  }
  placard(c, 1180, 366, 104, 76, "#24243f", "#ffffff", [ [ "HOT", "#ff6d92", 34 ], [ "DRINKS", "#ffffff", 30 ] ], 0);
  halo(c, 640, 350, 250, "#fff4d8", .24);
  sodium(c, 1420, 40, -1, 1);
  relit(c);
}

function roughwood(c, W) {
  tower(c, 1540, 398, 214, 13, 25, 2);
  tower(c, 40, 398, 190, 12, 23, 6);
  hedgerow(c, W, 356, 7e3);
  tower(c, 640, 420, 400, 13, 28.5, 0);
  verge(c, W, 388);
  rect(c, 700, 356, 200, 80, "#0a0c22");
  rect(c, 708, 364, 184, 72, "#ffe2a0");
  rect(c, 690, 344, 220, 16, "#0a0c22");
  rect(c, 694, 347, 212, 8, "#e8e8f4");
  for (const x of [ 752, 798, 844 ]) rect(c, x, 364, 6, 72, "#24508c");
  halo(c, 800, 390, 190, "#ffe2a0", .5);
  rect(c, 0, 432, W, 20, "#33304e");
  for (const [x, h] of [ [ 470, 250 ], [ 1130, 300 ], [ 1420, 220 ], [ 1880, 280 ] ]) {
    tree(c, x, 440, h, "#24243f");
    for (let i = 0; i < 46; i++) {
      const a = speck(i, x) * TAU, q = Math.sqrt(speck(i, x + 3)) * h * .3;
      dot(c, x + Math.cos(a) * q, 440 - h * .68 + Math.sin(a) * q * .9, 15, [ "#1c4a34", "#24603c", "#1a3a34" ][i % 3]);
    }
  }
  later(c, W, .46);
  palisade(c, 0, 420, 340, "#34445c");
  hatchback(c, 1190, 448, .62, "#8a2c2c");
  hatchback(c, 1490, 448, .62, "#24508c");
  railings(c, 1790, W - 1790, 340);
  placard(c, 940, 318, 230, 78, "#24408c", "#ffffff", [ [ "ROUGHWOOD", "#ffffff", 40 ], [ "HEIGHTS", "#ffffff", 40 ] ]);
  sodium(c, 560, 40, 1, 1);
  sodium(c, 1360, 40, -1, 1);
  sodium(c, 2060, 40, -1, 1);
}

function lateCorner(c, W) {
  lateRow(c, W, [ {
    up: "rose",
    wins: [ [ 24, 58, "" ], [ 140, 58, "" ] ],
    win: [ 22, 72, HW ],
    cover: [ "tiled", 118, 96 ],
    door: [ 142, "#1f6a4c", 1 ],
    pipe: "#24243f"
  }, {
    up: "white",
    low: "stone",
    wins: [ [ 22, 60, "" ], [ 146, 46, HA ] ],
    win: [ 120, 74, "" ],
    cover: [ "slab", 14, 92 ],
    door: [ 38, "#f4f4f4", 2 ],
    lamp: 104,
    dish: 210
  }, {
    up: "grey",
    low: "brick",
    wins: [ [ 24, 58, HB ], [ 140, 58, "" ] ],
    win: [ 22, 72, "" ],
    cover: [ "tiled", 118, 96 ],
    door: [ 142, "#8c2434", 0 ],
    pipe: "#e6e6f6"
  }, {
    up: "cream",
    low: "brick",
    wins: [ [ 22, 60, "" ], [ 146, 46, "" ] ],
    win: [ 120, 74, HA ],
    cover: [ "slab", 14, 92 ],
    door: [ 38, "#24304e", 1 ],
    lamp: 104
  } ], [ [ 170, "#24508c" ], [ 900, "#c4c4d8" ] ]);
  fronts(c, 0, () => {
    FRONT.capped(c, 0, 90);
    pier(c, 90, 1);
    FRONT.gate(c, 126, 74, "#24243f");
    pier(c, 200, 1);
    FRONT.slats(c, 236, 220, "#4c5478");
    pier(c, 456, 1);
    FRONT.wall(c, 560, 120);
    pier(c, 680, 1);
    FRONT.gate(c, 716, 70, "#24243f");
    pier(c, 788, 1);
    FRONT.capped(c, 824, 76);
  });
  later(c, W, .46);
  sodium(c, 1100, 60, -1);
}

function viaduct(c, W) {
  bricks(c, 0, 90, W, 362, SOOT, "#3a2430");
  rect(c, 0, 74, W, 18, "#0a0c22");
  rect(c, 0, 78, W, 7, "#8a8aa4");
  for (const x of [ 240, 660 ]) {
    c.beginPath();
    c.moveTo(x - 150, 452);
    c.lineTo(x - 150, 290);
    c.arc(x, 290, 150, Math.PI, 0);
    c.lineTo(x + 150, 452);
    c.closePath();
    c.fillStyle = "#c87850";
    c.fill();
    c.beginPath();
    c.moveTo(x - 132, 452);
    c.lineTo(x - 132, 290);
    c.arc(x, 290, 132, Math.PI, 0);
    c.lineTo(x + 132, 452);
    c.closePath();
    c.fillStyle = "#000024";
    c.fill();
    for (const [u, v] of [ [ -60, 330 ], [ 30, 352 ], [ 70, 318 ] ]) for (const e of [ 0, 13 ]) dot(c, x + u + e, v, 3.5, "#ffdb49");
  }
  rect(c, 0, 20, W, 54, "#24243f");
  for (let i = 0; i < 7; i++) rect(c, 14 + i * 134, 28, 100, 28, "#ffe2a0");
  rect(c, 0, 62, W, 6, "#ffc62e");
  later(c, W, .5);
  placard(c, 372, 150, 166, 72, "#ffdb49", "#24243f", [ [ "LOW BRIDGE", "#24243f", 32 ], [ "DUCK", "#24243f", 32 ] ], 0);
}

function lastLamp(c, W) {
  hedgerow(c, W, 340, 5200);
  rect(c, 0, 396, W, 56, "#33304e");
  palisade(c, 0, 520, 316, "#34445c");
  bricks(c, 520, 360, 330, 92, SOOT, "#3a2430");
  rect(c, 516, 352, 338, 12, "#8a8aa4");
  palisade(c, 860, W - 860, 316, "#34445c");
  later(c, W, .5);
  placard(c, 560, 196, 270, 124, "#24408c", "#ffffff", [ [ "KIRKBY", "#ffffff", 48 ], [ "STATION", "#ffffff", 40 ], [ "Last train soon", "#ffdb49", 28 ] ]);
  halo(c, 695, 250, 190, "#ffffff", .12);
  sodium(c, 900, 50, 1, 1);
  sodium(c, 200, 50, 1, 1);
}

MAPS.push(lay([ [ 700, backLane, [], {
  place: [ "Northwood", "Walk like you live here" ],
  from: 40
} ], [ 1575, lateTerrace ], [ 900, lockups, [], {
  place: [ "The garages", "Number 45 is open. Do not look" ],
  from: 60
} ], [ 1900, quarryGreen, [], {
  setts: 1,
  place: [ "Quarry Green", "One shop open. Just about" ],
  from: 40
} ], [ 900, subway, [], {
  place: [ "The subway", "Every film says no" ],
  from: 60
} ], [ 1500, peacock, [], {
  place: [ "The Peacock", "Keep walking. Smells of pies" ],
  from: 60
} ], [ 1500, bigDale, [], {
  place: [ "Big Dale garage", "You do not have a car" ],
  from: 60
} ], [ 1575, lateCorner, [], {
  place: [ "Lights out", "Oh, that is just perfect" ],
  from: 40
} ], [ 900, viaduct, [], {
  place: [ "Under the line", "That was your train" ],
  from: 40
} ], [ 2200, roughwood, [], {
  place: [ "Roughwood Heights", "Can you hear an engine?" ],
  from: 60
} ], [ 1100, lastLamp, [], {
  place: [ "The last lamp", "Is that a train? THAT IS A TRAIN" ],
  from: 60
} ] ], {
  noLamp: [ [ -500, 2e4 ] ]
}));

const LURKERS = [ "Proper ket wig that.", "Phone, wallet, chips.", "You picked a bad short cut, lad.", "Nobody walks through here.", "Step into the dark a minute.", "Is that real sheepskin?", "We only come out at night.", "What have you got in the bag?", "Run. I like it when they run." ];

const TWINS = [ "Get his arms!", "No, YOU get his arms!", "He is mine!", "Mum said share!", "Which one of us are you scared of?", "You always get first go!" ];

const ROCKETS = [ "Light the blue one!", "It is always bonfire night here.", "Stand well back!", "That one was meant to go up.", "Ooooh. Aaaah." ];

const WATCH = [ "Do you know what time it is?", "I have written down your trousers.", "I see EVERYTHING.", "This is a respectable hour!", "You are going in the newsletter." ];

Object.assign(FOES, {
  spence: {
    id: "spence",
    name: "Spence",
    hp: 40,
    speed: 4,
    power: 1.1,
    size: 1.02,
    build: .98,
    brain: "fast",
    slides: .55,
    points: 260,
    lines: LURKERS,
    look: {
      skin: "#ffbca4",
      hairCol: "#241a20",
      hair: "crop",
      top: "#34344e",
      trim: "#db2424",
      legs: "#24243f",
      shoes: "#e8e8f4",
      ridge: "#db2424",
      hood: "up",
      track: 1
    }
  },
  kez: {
    id: "kez",
    name: "Kez",
    hp: 36,
    speed: 4.3,
    power: 1.05,
    size: .96,
    build: .88,
    brain: "fast",
    slides: .5,
    points: 260,
    lines: LURKERS,
    look: {
      skin: "#ffc8a8",
      hairCol: "#241a20",
      hair: "tail",
      top: "#6d2449",
      trim: "#ffdb49",
      legs: "#24243f",
      shoes: "#e8e8f4",
      ridge: "#ffdb49",
      hood: "down",
      track: 1
    }
  },
  ant: {
    id: "ant",
    name: "Our Ant",
    hp: 58,
    speed: 3.1,
    power: 1.15,
    size: 1.06,
    build: 1.2,
    brain: "fast",
    slides: .4,
    points: 320,
    lines: TWINS,
    look: {
      skin: "#f0b890",
      hairCol: "#c0402c",
      hair: "crop",
      beard: "short",
      jaw: 1,
      top: "#1f8a4c",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      puffer: 1
    }
  },
  lee: {
    id: "lee",
    name: "Our Lee",
    hp: 58,
    speed: 3.1,
    power: 1.15,
    size: 1.06,
    build: 1.2,
    brain: "fast",
    slides: .4,
    points: 320,
    lines: TWINS,
    look: {
      skin: "#f0b890",
      hairCol: "#c0402c",
      hair: "crop",
      beard: "short",
      jaw: 1,
      top: "#db6d24",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      puffer: 1
    }
  },
  fizz: {
    id: "fizz",
    name: "Fizz",
    hp: 40,
    speed: 3.3,
    power: 1,
    size: .98,
    build: .95,
    brain: "thrower",
    throws: "rocket",
    points: 340,
    lines: ROCKETS,
    look: {
      skin: "#ffbca4",
      hairCol: "#ff6db6",
      hair: "puff",
      top: "#2449b6",
      trim: "#ffdb49",
      legs: "#34344e",
      shoes: "#ff6d24"
    }
  },
  mags: {
    id: "mags",
    name: "Mags, the watch",
    hp: 74,
    speed: 2.8,
    power: 1.15,
    size: .94,
    build: 1.15,
    brain: "cue",
    arm: "torch",
    points: 420,
    lines: WATCH,
    look: {
      skin: "#f0b890",
      hairCol: "#c9d2da",
      hair: "perm",
      glasses: true,
      old: true,
      top: "#db6db6",
      trim: "#ffffff",
      legs: "#6db6ff",
      shoes: "#ffb6db",
      coat: "long"
    }
  },
  tank: {
    id: "tank",
    name: "Tank",
    hp: 118,
    speed: 2.1,
    power: 1.35,
    size: 1.14,
    build: 1.7,
    brain: "heavy",
    points: 520,
    lines: [ "I was having a nap.", "I do doors. You are not a door.", "Small, are you not?", "Mind out. I can not stop.", "You have woke me up now." ],
    look: {
      skin: "#ffc8a8",
      hairCol: "#241a20",
      hair: "bald",
      beard: "full",
      jaw: 1,
      top: "#24243f",
      trim: "#b6b6db",
      legs: "#34344e",
      shoes: "#24243a",
      coat: "blazer"
    }
  },
  poley: {
    id: "poley",
    name: "Scaffold Paul",
    hp: 84,
    speed: 2.6,
    power: 1.15,
    size: 1.05,
    build: 1.2,
    brain: "cue",
    arm: "pole",
    points: 460,
    lines: [ "Heads!", "That is load bearing, that.", "Night shift. Double time.", "I put that up. I can take you down.", "Where is your hard hat?" ],
    look: {
      skin: "#f0a890",
      hairCol: "#5a3020",
      hair: "none",
      beanie: "#ffb600",
      beard: "short",
      top: "#ff8a2a",
      trim: "#ffffb6",
      legs: "#5a4a5c",
      shoes: "#924924"
    }
  },
  tony: {
    id: "tony",
    name: "Two Stroke Tony",
    boss: 1,
    moto: "#49db24",
    hp: 270,
    speed: 3.2,
    power: 1.15,
    size: 1.06,
    build: 1.3,
    brain: "boss",
    points: 6e3,
    opens: "This is MY road, lad!",
    beaten: "Station is just there. Last train, lad.",
    lines: [ "Get out the road!", "No lights, no tax, no fear!", "Listen to that engine!", "She does nought to thirty!", "Mind your toes!" ],
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "none",
      beard: "short",
      lid: "#ffffff",
      top: "#49b624",
      trim: "#ffffff",
      legs: "#24243f",
      shoes: "#ffffff",
      sits: 1
    }
  }
});

FOE_HITS.spanner = {
  s: 24,
  a: 2,
  r: 28,
  pose: "fling",
  kind: "shot",
  prop: "spanner",
  toss: {
    y: -112,
    vx: 0,
    r: 16,
    dmg: 9,
    push: 5
  }
};

FOE_HITS.lid = {
  s: 26,
  a: 40,
  r: 34,
  dmg: 12,
  push: 10,
  x: [ -20, 66 ],
  dz: 20,
  pose: "charge",
  down: 1,
  kind: "dash",
  speed: 8.4,
  armour: 1
};

FOE_HITS.rocket = {
  s: 34,
  a: 2,
  r: 40,
  pose: "fling",
  kind: "shot",
  prop: "rocket",
  toss: {
    y: -104,
    r: 18,
    dmg: 11,
    push: 8,
    down: 1,
    life: 120,
    flat: 1
  }
};

Object.assign(FOOD, {
  crisps: 25,
  pasty: 50,
  saltpep: 100
});

Object.assign(ARMS, {
  torch: 8,
  pole: 6
});

HITS.torch = {
  s: 4,
  a: 5,
  r: 10,
  dmg: 13,
  push: 9,
  x: [ -10, 142 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

HITS.pole = {
  s: 9,
  a: 5,
  r: 17,
  dmg: 21,
  push: 12,
  x: [ -10, 196 ],
  dz: 34,
  pose: "sweep",
  down: 1,
  swing: 1
};

WALKS.push({
  name: "Northwood",
  to: "Kirkby station",
  job: "Get back to the station",
  air: "nightfall",
  len: 14750,
  shop: 14150,
  end: "walk",
  tour: [ "Get back to the station", "It is getting late, and the only way back is through Northwood. Do not trust the street lights." ],
  gates: [ {
    at: 700,
    quip: "lane",
    wave: [ [ "spence", 1, 0 ], [ "kez", -1, 30 ], [ "spence", 1, 180 ], [ "kez", 1, 320 ] ]
  }, {
    at: 1960,
    quip: "curtain",
    wave: [ [ "mags", 1, 0 ], [ "kez", -1, 60 ], [ "spence", 1, 160 ], [ "fizz", 1, 300 ], [ "kez", -1, 460 ] ]
  }, {
    at: 3e3,
    quip: "garage",
    wave: [ [ "poley", 1, 0 ], [ "spence", -1, 60 ], [ "kez", 1, 200 ], [ "poley", -1, 420 ] ]
  }, {
    at: 4150,
    quip: "late",
    wave: [ [ "ant", 1, 0 ], [ "lee", -1, 0 ], [ "spence", 1, 240 ], [ "fizz", 1, 380 ], [ "kez", -1, 480 ] ]
  }, {
    at: 5500,
    quip: "under",
    wave: [ [ "tank", 1, 0 ], [ "kez", -1, 80 ], [ "spence", -1, 260 ], [ "poley", 1, 420 ] ]
  }, {
    at: 6860,
    quip: "peacock",
    wave: [ [ "fizz", 1, 0 ], [ "fizz", -1, 100 ], [ "mags", 1, 200 ], [ "spence", -1, 360 ], [ "kez", 1, 460 ] ]
  }, {
    at: 8220,
    quip: "bigdale",
    wave: [ [ "ant", 1, 0 ], [ "lee", 1, 30 ], [ "tank", -1, 220 ], [ "kez", 1, 420 ], [ "fizz", -1, 520 ] ]
  }, {
    at: 9760,
    quip: "dark",
    dark: 1,
    wave: [ [ "spence", 1, 40 ], [ "kez", -1, 90 ], [ "spence", -1, 260 ], [ "kez", 1, 340 ], [ "tank", 1, 480 ] ]
  }, {
    at: 11e3,
    quip: "arch",
    wave: [ [ "poley", 1, 0 ], [ "tank", -1, 120 ], [ "ant", 1, 260 ], [ "lee", -1, 280 ], [ "fizz", 1, 460 ] ]
  }, {
    at: 12560,
    boss: 1,
    wave: [ [ "tony", 1, 30 ] ]
  } ],
  clutter: [ [ "maroon", 420, 14, "crisps" ], [ "telly", 900, 104, "" ], [ "grey", 1240, 14, "pasty" ], [ "drum", 1560, 100, "" ], [ "maroon", 1840, 104, "crisps" ], [ "sofa", 2260, 16, "torch" ], [ "drum", 2620, 104, "crisps" ], [ "telly", 2860, 14, "pole" ], [ "grey", 3240, 104, "pasty" ], [ "maroon", 3560, 14, "crisps" ], [ "telly", 3900, 104, "" ], [ "blue", 4420, 14, "saltpep" ], [ "drum", 4680, 100, "torch" ], [ "drum", 5120, 14, "crisps" ], [ "maroon", 5600, 104, "pasty" ], [ "sofa", 6020, 16, "pole" ], [ "drum", 6380, 104, "crisps" ], [ "grey", 6700, 14, "" ], [ "telly", 7100, 104, "pasty" ], [ "sofa", 7460, 16, "crisps" ], [ "drum", 7840, 104, "saltpep" ], [ "maroon", 8060, 14, "torch" ], [ "drum", 8500, 104, "crisps" ], [ "grey", 8840, 14, "pasty" ], [ "drum", 9260, 16, "" ], [ "maroon", 9420, 104, "crisps" ], [ "drum", 9760, 102, "pasty" ], [ "sofa", 10180, 16, "pole" ], [ "drum", 10480, 104, "saltpep" ], [ "telly", 10920, 104, "crisps" ], [ "drum", 11240, 14, "pasty" ], [ "sofa", 11640, 16, "crisps" ], [ "maroon", 11900, 104, "saltpep" ], [ "drum", 12200, 10, "pasty" ], [ "drum", 12540, 106, "crisps" ], [ "drum", 12900, 10, "pasty" ] ],
  taunts: [ "Should of just went to Town.", "I am not scared. I am cold.", "I have seen worse at a wedding.", "Boo.", "You are stood in me light.", "I bet you are lovely at home.", "Is it past your bedtime?", "I have got two per cent battery and no patience.", "Do you want a hug, lad?", "Oh no. A hood. How original.", "I will miss me train for this.", "Very spooky. Well done." ],
  chat: {
    start: [ "Northwood. At night. On me own. Great.", "Station's through here. Course it is.", "Head down. Look hard. Not in flares, though." ],
    wave: [ "Should of just went to Town.", "I don't have any money. I spent it on spuds.", "Can yous not be scared of ME for once?", "You lot must be freezing.", "I've been fighting since dinnertime, lads." ],
    lane: [ "Did that hedge just say something?", "Nice dark alley. Lovely. Perfect." ],
    curtain: [ "That curtain moved. And that one.", "It's all right, love. I'm just lost." ],
    garage: [ "I saw nothing. I don't even know what that is.", "Nobody fixes a telly at this hour." ],
    late: [ "There's two of him. I'm seeing double.", "Is it one fight each, or do I pay per twin?" ],
    under: [ "No. No. Fuck off. Fine.", "If I die in a subway I'll be livid." ],
    peacock: [ "Can I not just have a quiet half?", "Who's got fireworks in July?" ],
    bigdale: [ "I haven't even got a car, lads.", "I only came in to use the light." ],
    dark: [ "Who turned the lights off? Hang on. Phone.", "Two per cent battery. Make it quick." ],
    arch: [ "Ah, fuck's sake. That was MY TRAIN.", "One more bridge. What's under it? Course." ],
    boss: [ "Is that a lawn mower? Oh. No.", "Smile, Theo. The whole block's watching." ],
    haggle: [ "Can we do this in daylight?", "Have you got lessons on that?", "You'll wake the babies!", "What's that do to the gallon?" ],
    stall: [ "Flooded it, have you?", "Need a push, lad?", "Have you tried turning it off and on?" ],
    murk: [ "Great. One light left, and it's aimed at me." ],
    hit: [ "Night night.", "Lights out, lad.", "Sweet dreams.", "Tucked in.", "That's you till morning." ],
    pizza: [ "Midnight snack.", "Glows in the dark, that." ],
    hurt: [ "I didn't even see that one!", "That'll be purple tomorrow.", "Were you holding the phone upside down?", "Ow. In the dark and all." ],
    low: [ "Tell the train to wait.", "I can see a light. Oh. It's a kebab van." ],
    food: [ "Can't see what it is. Eating it.", "Late tea. Very late.", "Still in date. Just." ],
    back: [ "Not dying here. Imagine the paperwork.", "Up. Quick. Before they take me shoes." ],
    go: [ "Keep to the lamps.", "Don't look back. I looked back.", "Bit further. Bit darker." ],
    idle: [ "Please don't stop HERE.", "You've gone quiet. I don't like it.", "Something just coughed.", "Me mum thinks I'm at a museum." ],
    sorry: [ "Right. Which way now?" ],
    win: [ "There's a train in! ANY train! Run!", "Hold the doors! HOLD THE DOORS!" ]
  }
});

STUFF.crisps = c => {
  poly(c, "#1a0a20", -26, -60, 26, -60, 23, -30, 28, 2, -28, 2, -23, -30);
  poly(c, "#db2449", -21, -50, 21, -50, 18, -30, 22, -10, -22, -10, -18, -30);
  for (const y of [ -56, -9 ]) {
    rect(c, -22, y, 44, 6, "#ffffff");
    for (let x = -20; x < 22; x += 6) rect(c, x, y, 2.5, 6, "#b6b6db");
  }
  dot(c, 0, -31, 14, "#ffdb49");
  dot(c, 0, -31, 10, "#ff9224");
  shape(c, "#ffdb92", null, -8, -30, -4, -40, 6, -36, 10, -26, 0, -24, -8, -30);
  mark(c, "#ff92b6", 4, -14, -46, -12, -34);
};

STUFF.pasty = c => {
  shape(c, "#db9249", "#1a0a20", -34, -4, -28, -40, 0, -40, 28, -40, 34, -4, 0, 3, -34, -4);
  mark(c, "#924949", 4, -30, -8, 0, 0, 30, -8);
  for (let i = 0; i < 6; i++) mark(c, "#ffdb92", 3, -24 + i * 9, -8, -21 + i * 9, -14);
  for (const x of [ -10, 2, 14 ]) mark(c, "#924949", 4, x, -28, x + 5, -20);
  mark(c, "#ffffff", 3, -4, -44, -9, -52, -3, -60);
};

STUFF.saltpep = c => {
  poly(c, "#1a0a20", -36, -30, 36, -30, 28, 2, -28, 2);
  poly(c, "#b6b6db", -31, -26, 31, -26, 25, -2, -25, -2);
  poly(c, "#ffffff", -31, -26, -22, -26, -18, -2, -25, -2);
  for (let i = 0; i < 9; i++) dot(c, -25 + i * 6.2, -31 - i * 5 % 9, 9, "#1a0a20");
  for (let i = 0; i < 9; i++) dot(c, -25 + i * 6.2, -31 - i * 5 % 9, 6.5, i % 3 ? "#db9249" : "#ffb600");
  for (const [x, y, k] of [ [ -14, -40, "#db2424" ], [ 4, -42, "#49b649" ], [ 17, -37, "#db2424" ], [ -3, -34, "#49b649" ] ]) rect(c, x, y, 8, 5, k);
  mark(c, "#ffffff", 3, -8, -50, -13, -58, -7, -67);
  mark(c, "#ffffff", 3, 9, -50, 4, -58, 10, -67);
};

const torchLight = c => {
  mark(c, "#1a0a20", 19, -20, 0, 46, 0);
  mark(c, "#db2449", 12, -20, 0, 44, 0);
  poly(c, "#1a0a20", 42, -11, 66, -19, 66, 19, 42, 11);
  poly(c, "#db2449", 45, -8, 61, -14, 61, 14, 45, 8);
  rect(c, 60, -16, 9, 32, "#ffffb6");
  rect(c, 4, -9, 10, 5, "#ffffff");
}, scaffPole = c => {
  mark(c, "#1a0a20", 17, -44, 0, 124, 0);
  mark(c, "#92b6ff", 10, -42, 0, 122, 0);
  mark(c, "#ffffff", 3, -40, -3, 118, -3);
  for (const x of [ -20, 92 ]) {
    rect(c, x, -12, 17, 24, "#1a0a20");
    rect(c, x + 3, -9, 11, 18, "#ffb600");
  }
};

for (const [n, f, w] of [ [ "torch", torchLight, 22 ], [ "pole", scaffPole, 40 ] ]) {
  PROPS[n] = f;
  STUFF[n] = c => {
    c.translate(-w, -12);
    c.rotate(-.05);
    f(c);
  };
}

PROPS.rocket = c => {
  mark(c, "#1a0a20", 7, -56, 5, 6, 5);
  mark(c, "#db9249", 3, -54, 5, 4, 5);
  poly(c, "#ff6d24", -26, -8, -58, -14, -46, 0, -64, 8, -26, 8);
  poly(c, "#ffffb6", -26, -4, -44, 0, -26, 5);
  rect(c, -27, -11, 44, 22, "#1a0a20");
  rect(c, -24, -8, 38, 16, "#2449db");
  for (const x of [ -18, -4 ]) rect(c, x, -8, 7, 16, "#ffdb49");
  poly(c, "#1a0a20", 14, -16, 38, 0, 14, 16);
  poly(c, "#db0000", 17, -10, 32, 0, 17, 10);
};

const drum = n => c => {
  for (const [x, h, k] of [ [ -20, 40, "#ff6d24" ], [ 0, 62, "#ff6d24" ], [ 20, 44, "#ff6d24" ], [ -10, 34, "#ffdb49" ], [ 10, 38, "#ffdb49" ], [ 0, 24, "#ffffdb" ] ]) {
    const u = h + [ 0, 14, -8 ][(n + (x + 20) / 10) % 3 | 0], s = [ -6, 5, 0 ][(n + (x + 30) / 10) % 3 | 0];
    shape(c, k, k === "#ff6d24" ? "#1a0a20" : null, x - 15, -84, x - 14, -84 - u * .6, x + s, -84 - u, x + 14, -84 - u * .5, x + 15, -84, x, -78, x - 15, -84);
  }
  rect(c, -38, -86, 76, 88, "#1a0a20");
  rect(c, -34, -82, 68, 80, "#b64924");
  rect(c, -34, -82, 14, 80, "#ff9249");
  rect(c, 22, -82, 12, 80, "#6d2424");
  for (const y of [ -58, -32 ]) rect(c, -38, y, 76, 6, "#1a0a20");
  for (const x of [ -14, 6 ]) rect(c, x, -22, 10, 10, "#ffdb49");
};

for (let n = 0; n < 3; n++) STUFF["drum" + n] = drum(n);

STUFF.telly = c => {
  mark(c, "#1a0a20", 7, 0, -76, -24, -112);
  mark(c, "#1a0a20", 7, 0, -76, 26, -108);
  mark(c, "#b6b6db", 2.6, 0, -76, -24, -112);
  mark(c, "#b6b6db", 2.6, 0, -76, 26, -108);
  rect(c, -50, -80, 100, 76, "#1a0a20");
  rect(c, -45, -75, 90, 66, "#924924");
  rect(c, -45, -75, 90, 6, "#db9249");
  for (const y of [ -60, -44, -28 ]) rect(c, -45, y, 90, 2.5, "#6d3624");
  rect(c, -39, -67, 62, 52, "#1a0a20");
  shape(c, "#246d92", null, -34, -60, -34, -63, -8, -63, 18, -63, 18, -41, 18, -20, -8, -20, -34, -20, -34, -41, -34, -60);
  poly(c, "#6ddbff", -30, -58, -14, -58, -27, -34, -31, -34);
  mark(c, "#ffffff", 2.6, 2, -58, -6, -42, 6, -34, 0, -24);
  rect(c, 26, -67, 16, 52, "#dbb692");
  for (const y of [ -58, -44 ]) {
    dot(c, 34, y, 7, "#1a0a20");
    dot(c, 34, y, 4, "#ffdb49");
  }
  for (const y of [ -33, -28, -23 ]) rect(c, 29, y, 10, 2.5, "#6d3624");
  for (const x of [ -36, 24 ]) rect(c, x, -5, 12, 8, "#1a0a20");
};

STUFF.sofa = c => {
  rect(c, -62, -88, 124, 62, "#1a0a20");
  rect(c, -58, -84, 116, 54, "#249292");
  rect(c, -58, -84, 116, 8, "#6ddbdb");
  rect(c, -2, -80, 4, 46, "#1a0a20");
  for (const x of [ -32, 28 ]) dot(c, x, -60, 4, "#1a0a20");
  rect(c, -50, -44, 100, 32, "#1a0a20");
  rect(c, -46, -40, 44, 20, "#6ddbdb");
  rect(c, 2, -40, 44, 20, "#6ddbdb");
  for (const x of [ -76, 48 ]) {
    rect(c, x, -62, 28, 60, "#1a0a20");
    rect(c, x + 4, -58, 20, 48, "#249292");
    rect(c, x + 4, -58, 20, 8, "#6ddbdb");
  }
  rect(c, -50, -18, 100, 14, "#246d6d");
  for (const x of [ -68, 56 ]) rect(c, x, -4, 12, 7, "#924924");
  poly(c, "#ffffdb", 14, -46, 32, -58, 42, -44, 26, -36);
};

PROPS.spanner = c => {
  mark(c, "#1a0a20", 15, -20, 0, 18, 0);
  mark(c, "#92b6ff", 8, -20, 0, 18, 0);
  for (const s of [ -1, 1 ]) {
    dot(c, s * 24, 0, 13, "#1a0a20");
    dot(c, s * 24, 0, 9, "#92b6ff");
    poly(c, "#1a0a20", s * 24, -5, s * 40, -7, s * 40, 7, s * 24, 5);
  }
  mark(c, "#ffffff", 2.4, -14, -2, 14, -2);
};

PROPS.scram = (c, col = "#49db24", turn = 0) => {
  for (const [x, r] of [ [ -62, 29 ], [ 68, 32 ] ]) {
    for (let i = 0; i < 10; i++) {
      const a = turn * .6 + i / 10 * TAU;
      dot(c, x + Math.cos(a) * (r + 2), -r - 2 + Math.sin(a) * (r + 2), 4.5, "#1a1226");
    }
    c.beginPath();
    c.arc(x, -r - 2, r - 3, 0, TAU);
    c.lineWidth = 8;
    c.strokeStyle = "#1a1226";
    c.stroke();
    for (let i = 0; i < 3; i++) {
      const a = turn + i * Math.PI / 3, q = r - 8;
      mark(c, "#b6b6db", 2.4, x - Math.cos(a) * q, -r - 2 - Math.sin(a) * q, x + Math.cos(a) * q, -r - 2 + Math.sin(a) * q);
    }
    dot(c, x, -r - 2, 7, "#1a1226");
    dot(c, x, -r - 2, 3.5, "#b6b6db");
  }
  mark(c, "#1a1226", 13, 68, -34, 40, -104);
  mark(c, "#b6b6db", 6, 68, -34, 40, -104);
  mark(c, "#1a1226", 12, -62, -31, -4, -40);
  mark(c, "#49496d", 6, -62, -31, -4, -40);
  rect(c, -20, -66, 48, 40, "#1a1226");
  rect(c, -15, -61, 38, 30, "#49496d");
  for (const y of [ -56, -48, -40 ]) rect(c, -15, y, 38, 3, "#b6b6db");
  mark(c, "#1a1226", 13, 16, -40, 2, -26, -44, -46, -84, -64);
  mark(c, "#b6b6db", 7, 16, -40, 2, -26, -44, -46, -84, -64);
  shape(c, col, "#1a1226", 44, -98, 24, -104, -8, -94, -26, -72, 4, -58, 32, -66, 44, -98);
  rect(c, -4, -86, 26, 15, "#ffffff");
  lettering(c, "2", 9, -78, 18, "#1a1226");
  mark(c, "#1a1226", 15, -62, -92, -14, -92);
  mark(c, "#1a1226", 10, -98, -84, -60, -86, -40, -74);
  mark(c, col, 5, -96, -84, -60, -86);
  mark(c, "#1a1226", 11, 46, -74, 78, -80, 100, -62);
  mark(c, col, 6, 46, -74, 78, -80, 99, -62);
  mark(c, "#1a1226", 8, 38, -106, 52, -114);
  rect(c, 46, -106, 20, 24, "#1a1226");
  rect(c, 52, -102, 12, 16, "#ffffdb");
};

STUFF.scram = c => {
  c.translate(0, 2);
  c.rotate(.05);
  PROPS.scram(c);
};

function scramble(b, f, h) {
  const half = b.viewW / 2, n = b.stage || 0, T = f.lit = [ 70, 58, 48 ][b.level], over = b.phase !== "walk";
  f.vz = 0;
  f.vx = 0;
  if (!over && !(b.lastT > 0)) {
    b.last = f;
    b.lastT = 90;
  }
  if (over) {
    f.vx = f.face * 9;
    f.walk += 8;
    return;
  }
  if (f.hp < f.def.hp * .34) {
    set(f, "down");
    f.y = -2;
    f.vy = -8;
    f.vx = f.face * 4;
    f.lie = 0;
    b.stage = 2;
    b.murk = 0;
    f.stall = 0;
    b.ev.push({
      k: "thud",
      x: f.x,
      z: f.z
    }, {
      k: "smash",
      x: f.x,
      y: f.z - 40,
      kind: "scram"
    });
    speakUp(b, f, "Me bike! You have SCRATCHED it!");
    f.cd = 70;
    return;
  }
  if (f.hp < f.def.hp * .67 && !n) {
    b.stage = 1;
    f.stall = 0;
    f.hitOne = 1;
    b.murk = 1;
    b.murkT = b.tick + 170;
    speakUp(b, f, "Kill the street lights!");
    b.queue.push([ "kez", -1, 260 ], [ "spence", 1, 420 ]);
  }
  if (b.murkT && b.tick > b.murkT) {
    b.murkT = 0;
    quip(b, "murk", 1, 1);
  }
  if (f.opener) {
    f.opener = 0;
    b.opened = b.gate;
    f.side = 1;
    f.pass = 0;
    f.wait = T + 130;
    speakUp(b, f, f.def.opens);
  }
  if (f.wait > 0) {
    f.inv = 2;
    f.x = b.cam + f.side * (half + 170);
    f.face = -f.side;
    if (h.st === "ko" || h.y < -200) {
      f.wait = Math.max(f.wait, T + 20);
      return;
    }
    if (f.wait === T) b.ev.push({
      k: "rev"
    });
    if (f.wait <= T && f.wait > (n ? 20 : 30)) f.z = Math.max(6, Math.min(DEPTH - 6, f.wait === T ? h.z : f.z + Math.max(-2, Math.min(2, h.z - f.z))));
    if (! --f.wait) {
      f.x = b.cam + f.side * (half + 110);
      f.hitOne = 0;
      f.took = 0;
      f.dies = ++f.pass % (n ? 3 : 2) === 0;
      b.ev.push({
        k: "zoom"
      });
    }
    return;
  }
  if (f.stall > 0) {
    if (f.stall === 100) quip(b, "stall", .8, 1);
    if (f.stall % 26 === 0) b.ev.push({
      k: "cough",
      x: f.x - f.face * 80,
      y: f.z - 50
    });
    f.lean = f.stall % 26 < 9;
    f.took ||= 0;
    if (--f.stall <= 0 || f.took > f.def.hp * .26) {
      f.stall = 0;
      f.hitOne = 1;
      f.lean = 0;
      b.ev.push({
        k: "zoom"
      });
    }
    return;
  }
  f.vx = f.face * 10.8 * [ .82, 1, 1.12 ][b.level];
  f.walk += 9;
  const at = (f.x - b.cam) * f.face, dx = Math.abs(h.x - f.x);
  if (n && !f.hitOne) f.vz = Math.max(-.6, Math.min(.6, (h.z - f.z) / 40));
  if (!f.hitOne && dx < 78 && Math.abs(h.z - f.z) < 18 && h.y > -62 && wallop(b, f, h, {
    dmg: 11,
    push: 10,
    down: 1
  }, f.face)) f.hitOne = 1;
  for (const j of b.junk) if (j.hp > 0 && Math.abs(j.x - f.x) < 70 && Math.abs(j.z - f.z) < 20) {
    j.hp = 0;
    b.ev.push({
      k: "smash",
      x: j.x,
      y: j.z - 30,
      kind: j.kind
    });
    if (j.gift) b.items.push({
      kind: j.gift,
      x: j.x,
      z: Math.max(8, j.z),
      y: -30,
      vy: -5,
      t: 0,
      left: ARMS[j.gift]
    });
  }
  if (Math.abs(at) < half - 60 && !f.dies) remark(b, f, f.def.lines, .02);
  if (f.dies && at > (f.hitOne ? 60 : -20)) {
    f.dies = 0;
    f.stall = [ 170, 140, 108 ][b.level];
    f.took = 0;
    b.ev.push({
      k: "cough",
      x: f.x - f.face * 80,
      y: f.z - 50
    });
    if (!h.loud) say(f, nextLine([ "Come ON!", "Not now, girl!", "It never does this!", "It just needs a kick!" ]));
    return;
  }
  if (at > half + 120) {
    f.side = Math.sign(f.x - b.cam);
    f.wait = T + [ 90, 60, 36 ][b.level] + (n ? 0 : 20);
  }
}

function onFoot(b, f, h, dist, dz, side, go, hitIt) {
  if (!(b.lastT > 0)) {
    b.last = f;
    b.lastT = 90;
  }
  if (dist < 96 && Math.abs(dz) < 17) return hitIt(Math.random() < .5 ? "kick" : "jab");
  if (dist > 150 && f.cd < -12) {
    if (Math.random() < .5 && Math.abs(dz) < 20) return hitIt("lid");
    if (Math.abs(dz) < 40) return hitIt("spanner", {
      toss: {
        ...FOE_HITS.spanner.toss,
        vx: f.face * 8
      }
    });
  }
  return go(h.x + side * (f.cd < -60 ? 80 : 180), h.z, 1.1);
}

const lamplight = f => {
  if (!f.def.moto || f.st !== "ride") return 0;
  const T = f.lit || 60;
  return f.wait > 0 ? f.wait <= T ? 160 + (T - f.wait) * 5 : 0 : f.stall > 0 && f.stall % 26 > 20 ? 0 : 430;
};

function headlight(px, b, X, Y, q) {
  for (const f of b.foes) {
    const L = lamplight(f);
    if (!L) continue;
    const x0 = X(f.x + f.face * 66), y0 = Y(FLOOR + f.z - 92), n = Math.round(L * q) + (f.wait > 0 ? 40 : 0);
    px.fillStyle = "#ffff92";
    for (let i = 0; i < n; i++) {
      const w = 2 + i * .15, y = y0 + i * .13, m = i > n * .7 ? 15 : i > n * .4 ? 7 : 3;
      for (let j = -w | 0; j <= w; j++) if ((i * (m === 7 ? 3 : 1) + j * (m > 7 ? 6 : 2) & m) === 0) px.fillRect(x0 + f.face * i, Math.round(y + j), 1, 1);
    }
  }
}

let gloom = 0;

const shroud = document.createElement("canvas"), sieve = {};

function lightsOut(px, time, b, w, H, X, Y, y0) {
  const on = (GATES[b.gate]?.dark || b.murk) && b.locked && (b.phase === "walk" || b.wreck === 2);
  gloom = Math.max(0, Math.min(1, gloom + (on ? .03 : -.05)));
  if (!gloom || gloom < .5 && (time * 14 | 0) % 2) return 0;
  if (shroud.width !== w || shroud.height !== H) {
    shroud.width = w;
    shroud.height = H;
  }
  const g = shroud.getContext("2d");
  const mesh2 = n => sieve[n] ||= (() => {
    const v = document.createElement("canvas");
    v.width = v.height = 4;
    const k = v.getContext("2d");
    k.fillStyle = "#000024";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (n ? !(x % 4 === y % 2 * 2 && y % 2 === 0 || x === 2 && y === 2) : x + y & 1) k.fillRect(x, y, 1, 1);
    return g.createPattern(v, "repeat");
  })();
  const holes = [ [ X(b.hero.x + b.hero.face * 34), Y(FLOOR + b.hero.z - 90), 78 ], ...b.junk.filter(j => j.kind === "drum" && Math.abs(j.x - b.cam) < b.viewW / 2 + 160).map(j => [ X(j.x), Y(FLOOR + j.z - 70), 44 + (time * 9 | 0) % 3 ]), ...doorLights(b, X, Y), ...b.shots.filter(s => s.prop === "rocket").map(s => [ X(s.x), Y(FLOOR + s.z + s.y), 26 ]), ...b.foes.flatMap(f => {
    const L = lamplight(f);
    return L ? Array.from({
      length: 1 + L / 52 | 0
    }, (_, i) => [ X(f.x + f.face * (20 + i * 62 + (f.wait > 0 ? 100 : 0))), Y(FLOOR + f.z - 86 + i * 9), 17 + i * 3.4 ]) : [];
  }) ];
  const disc = (r, fill) => {
    g.fillStyle = fill;
    for (const [x, y, q] of holes) {
      const R0 = Math.round(q * r);
      for (let j = -R0; j < R0; j += 2) {
        const s = Math.round(Math.sqrt(R0 * R0 - j * j));
        g.fillRect(x - s, y + j, s * 2, 2);
      }
    }
  };
  g.globalCompositeOperation = "source-over";
  g.clearRect(0, 0, w, H);
  g.fillStyle = mesh2(1);
  g.fillRect(0, y0, w, 256);
  g.globalCompositeOperation = "destination-out";
  disc(1, "#000");
  g.globalCompositeOperation = "source-over";
  disc(1, mesh2(0));
  g.globalCompositeOperation = "destination-out";
  disc(.78, "#000");
  g.globalCompositeOperation = "source-over";
  px.drawImage(shroud, 0, 0);
  for (const f of b.foes) if (!lying(f) && f.st !== "ride") {
    const x = X(f.x + f.face * 6), y = Y(FLOOR + f.z + f.y - 196 * (f.def.size || 1));
    if (holes.some(([a, c, r]) => Math.hypot(x - a, y - c) < r * .8) || (time * 3 + f.x | 0) % 17 === 0) continue;
    px.fillStyle = f.st === "atk" ? "#ff2449" : "#ffffdb";
    px.fillRect(x - 3, y, 2, 2);
    px.fillRect(x + 2, y, 2, 2);
  }
  return 1;
}
