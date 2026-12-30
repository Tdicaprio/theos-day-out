const WET_TOP = 448, WET_END = 604;

const NIGHT = {
  top: "#0b1030"
};

const glow = (c, x, y, r, col, a = .5) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r), n = parseInt(col.slice(1), 16), k = `${n >> 16},${n >> 8 & 255},${n & 255}`;
  g.addColorStop(0, `rgba(${k},${a})`);
  g.addColorStop(1, `rgba(${k},0)`);
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
};

const speck = (i, k) => {
  const v = Math.sin(i * k) * 43758.5453;
  return v - Math.floor(v);
};

let GR = 1;

function bricks(c, x, y, w, h, tones, mortar) {
  rect(c, x, y, w, h, mortar);
  let n = 0;
  const W = GR > 1 ? 28 / GR : 20, H = GR > 1 ? 10 / GR : 9, J = GR > 1 ? 2.6 / GR : 2.2;
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  for (let j = 0; j * H < h; j++) for (let i = -1; i * W < w; i++) {
    n = i * 7919 + j * 104729 + i * j * 31 >>> 0;
    const bx = x + i * W + (j & 1) * W / 2, by = y + j * H, t = tones[n % 11 < 6 ? 0 : n % 11 < 9 ? 1 : 2];
    rect(c, bx, by, W - J, H - J, t);
    if (n % 5 === 0) rect(c, bx, by, W - J, 2 / GR, tones[3]);
  }
  c.restore();
}

function pane(c, x, y, w, h, lit, kind = 0) {
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.3, lit, .32);
  rect(c, x - 5, y - 5, w + 10, h + 10, "#0a0c22");
  rect(c, x - 3, y - 3, w + 6, h + 6, "#9fb0cf");
  rect(c, x, y, w, h, lit ? grad(c, y, y + h, shade(lit, .45), lit, shade(lit, -.35)) : grad(c, y, y + h, "#16245a", "#0c1236"));
  if (lit) {
    const k = shade(lit, -.55);
    if (kind !== 2) {
      poly(c, k, x, y, x + w * .24, y, x + w * .1, y + h, x, y + h);
      poly(c, k, x + w, y, x + w * .76, y, x + w * .9, y + h, x + w, y + h);
    }
    if (kind === 1) {
      c.fillStyle = shade(lit, -.75);
      c.beginPath();
      c.arc(x + w * .55, y + h * .5, 9, 0, TAU);
      c.fill();
      c.fillRect(x + w * .55 - 15, y + h * .5 + 8, 30, h * .5 - 8);
    }
  } else {
    poly(c, "rgba(130,170,240,.3)", x + w * .15, y, x + w * .4, y, x + w * .1, y + h, x, y + h, x, y + h * .5);
  }
  rect(c, x + w / 2 - 2, y, 4, h, "#9fb0cf");
  rect(c, x, y + h * .36, w, 3, "#9fb0cf");
  rect(c, x - 9, y + h + 4, w + 18, 7, "#6f81ad");
  rect(c, x - 9, y + h + 4, w + 18, 2, "#b8c8e4");
  rect(c, x - 9, y + h + 11, w + 18, 4, "rgba(5,6,24,.6)");
}

function neon(c, s, x, y, size, col, font = "Shrikhand") {
  c.font = `${size}px ${font === "px" ? '"Press Start 2P", monospace' : font + ", Georgia, serif"}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  const w = c.measureText(s).width;
  glow(c, x, y, w * .7, col, .4);
  c.strokeStyle = shade(col, -.55);
  c.lineWidth = 8;
  c.strokeText(s, x, y);
  c.strokeStyle = col;
  c.lineWidth = 3.5;
  c.strokeText(s, x, y);
  c.fillStyle = shade(col, .75);
  c.fillText(s, x, y);
}

const tube2 = (c, col, w, ...p) => {
  mark(c, shade(col, -.5), w + 5, ...p);
  mark(c, col, w, ...p);
  mark(c, shade(col, .7), Math.max(1.2, w - 2.4), ...p);
};

const wash = (c, y0, a) => {
  c.save();
  c.globalCompositeOperation = "source-atop";
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(4,6,30,${.1 + i % 4 * .05})`;
    c.fillRect(i * 307 % 1400, y0 + i * 53 % 60, 2 + i % 5, 40 + i * 47 % 170);
  }
  c.fillStyle = grad(c, 300, 452, "rgba(6,6,34,0)", `rgba(6,6,34,${a})`);
  c.fillRect(0, 300, 1400, 160);
  c.restore();
};

function tree(c, x, base, h, col) {
  c.strokeStyle = col;
  c.lineCap = "round";
  const arm = (x0, y0, a, l, w) => {
    const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x0, y0);
    c.lineTo(x1, y1);
    c.stroke();
    if (w > 1.4) {
      arm(x1, y1, a - .42, l * .74, w * .62);
      arm(x1, y1, a + .36, l * .8, w * .62);
    }
  };
  arm(x, base, -1.55, h * .3, h * .05);
}

function shopfront(c, x, w, o) {
  rect(c, x, 236, w, 214, "#141a3c");
  rect(c, x + 6, 288, w - 12, 162, "#0a0c22");
  rect(c, x, 228, w, 56, o.fascia);
  rect(c, x, 228, w, 4, shade(o.fascia, .4));
  rect(c, x, 280, w, 6, "#0a0c22");
  o.body(x + 12, 296, w - 24, 132);
  rect(c, x + 6, 428, w - 12, 22, shade(o.fascia, -.35));
  for (let i = 0; i < w; i += 26) rect(c, x + 8 + i, 432, 22, 12, shade(o.fascia, -.15));
  if (o.neon) neon(c, o.name, x + w / 2, 257, o.size || 34, o.neon, o.font); else {
    c.font = `${o.size || 32}px "Jersey 15", sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#0a0c22";
    c.fillText(o.name, x + w / 2 + 2, 259);
    c.fillStyle = o.ink || "#fff4dc";
    c.fillText(o.name, x + w / 2, 257);
  }
}

function shutter(c, x, y, w, h) {
  rect(c, x, y, w, h, "#3d4a78");
  for (let i = 0; i < h; i += 8) {
    rect(c, x, y + i, w, 2, "#6c7cae");
    rect(c, x, y + i + 5, w, 3, "#232c56");
  }
}

const EAVE = 152, RIDGE = 92, SILL = 406, WALL = 452;

const DASH = {
  cream: [ "#d6b490", "#f0d2a6", "#a8846c" ],
  butter: [ "#e6c07c", "#ffdb92", "#b68a52" ],
  grey: [ "#9a9ab8", "#b8b8d6", "#6c6c90" ],
  rose: [ "#b08c8c", "#cca8a4", "#84606c" ],
  stone: [ "#8c7a80", "#a8969a", "#64546c" ]
};

function dash(c, x, y, w, h, k) {
  const [a, hi, lo] = DASH[k];
  rect(c, x, y, w, h, a);
  for (let i = 0, n = w * h * GR * GR / 58, z = 2.6 / GR; i < n; i++) {
    const u = speck(i + 1, 12.9898), v = speck(i + 1, 78.233);
    c.fillStyle = i % 5 < 2 ? hi : lo;
    c.fillRect(x + u * (w - 3), y + v * (h - 3), z, z);
  }
}

function upvc(c, x, y, w, h, lit, bars = 1, frame = "#ffffff") {
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.1 + 14, lit, .3);
  rect(c, x - 6, y - 5, w + 12, h + 11, "#3a3050");
  rect(c, x - 4, y - 4, w + 8, h + 8, frame);
  rect(c, x, y, w, h, lit ? grad(c, y, y + h, shade(lit, .5), lit) : grad(c, y, y + h, "#24407c", "#101a4a"));
  if (lit) for (let i = 2; i < w; i += 7) rect(c, x + i, y, 2.6, h, shade(lit, -.25)); else poly(c, "#6d92db", x + w * .2, y, x + w * .42, y, x + w * .12, y + h, x, y + h, x, y + h * .6);
  for (let i = 1; i <= bars; i++) rect(c, x + w * i / (bars + 1) - 2, y, 4, h, frame);
  if (w > 44) rect(c, x, y + h * .32, w / (bars + 1), 3, frame);
  rect(c, x - 8, y + h + 4, w + 16, 5, frame);
  rect(c, x - 8, y + h + 9, w + 16, 4, "#4a3a5c");
}

function whiteDoor(c, x, col = "#f4f4f4", glass = 0) {
  rect(c, x - 5, 276, 60, 130, "#3a3050");
  rect(c, x - 3, 278, 56, 128, "#ffffff");
  rect(c, x + 2, 283, 46, 123, grad(c, 283, 406, col, shade(col, -.22)));
  const dk = shade(col, -.4);
  if (glass === 0) {
    c.beginPath();
    c.ellipse(x + 25, 322, 10, 25, 0, 0, TAU);
    c.fillStyle = dk;
    c.fill();
    c.beginPath();
    c.ellipse(x + 25, 322, 7, 21, 0, 0, TAU);
    c.fillStyle = "#ffd98a";
    c.fill();
  } else if (glass === 1) for (const a of [ 8, 28 ]) {
    rect(c, x + a, 294, 14, 46, dk);
    rect(c, x + a + 2, 296, 10, 42, "#ffd98a");
  } else {
    c.beginPath();
    c.arc(x + 25, 312, 17, Math.PI, 0);
    c.fillStyle = "#ffd98a";
    c.fill();
    for (const a of [ -1, 0, 1 ]) mark(c, dk, 2.4, x + 25, 312, x + 25 + a * 11, 299);
  }
  rect(c, x + 14, 354, 22, 5, "#ffc868");
  rect(c, x + 8, 366, 34, 32, dk);
  rect(c, x + 10, 368, 30, 28, shade(col, -.08));
  dot(c, x + 43, 346, 3, "#ffc868");
}

function lampLight(c, x, y) {
  rect(c, x - 4, y - 9, 8, 13, "#1a1a30");
  rect(c, x - 2, y - 6, 5, 8, "#fff4dc");
  glow(c, x, y, 58, "#ffc868", .5);
}

const COVER = {
  slab(c, x, w) {
    rect(c, x, 258, w, 9, "#6d6d92");
    rect(c, x, 258, w, 3, "#dbdbf0");
    rect(c, x, 267, w, 6, "rgba(10,8,36,.55)");
    for (const a of [ 6, w - 12 ]) mark(c, "#24244a", 4, x + a, 268, x + a, 282);
  },
  tiled(c, x, w) {
    poly(c, "#24243f", x + 8, 238, x + w - 8, 238, x + w, 262, x, 262);
    for (let j = 0; j < 3; j++) for (let i = 0; i < w / 11; i++) rect(c, x + 3 + i * 11 + (1 - j) * 2, 240 + j * 7.5, 8, 5, j & 1 ? "#3c3c5e" : "#49496d");
    rect(c, x - 2, 262, w + 4, 8, "#ffffff");
    rect(c, x, 270, w, 6, "rgba(10,8,36,.55)");
    for (const a of [ 4, w - 4 ]) mark(c, "#ffffff", 5, x + a, 290, x + a + (a < 9 ? 14 : -14), 271);
  },
  porch(c, x, w) {
    poly(c, "#24243f", x - 4, 236, x + w + 4, 236, x + w + 12, 264, x - 12, 264);
    for (let j = 0; j < 3; j++) for (let i = 0; i < (w + 14) / 11; i++) rect(c, x - 8 + i * 11, 239 + j * 8, 8, 5, j & 1 ? "#3c3c5e" : "#49496d");
    rect(c, x - 10, 264, w + 20, 6, "#6d2430");
    rect(c, x - 4, 270, w + 8, 136, "#4a1a28");
    bricks(c, x, 374, w, 32, [ "#924938", "#7c3a38", "#a85a42", "#c87850" ], "#3a1c34");
    for (const a of [ 4, w - 38 ]) {
      rect(c, x + a, 280, 34, 90, "#ffd07a");
      for (let i = -2; i < 7; i++) {
        c.save();
        c.beginPath();
        c.rect(x + a, 280, 34, 90);
        c.clip();
        mark(c, "#6d2430", 2, x + a, 280 + i * 18, x + a + 34, 298 + i * 18);
        mark(c, "#6d2430", 2, x + a + 34, 280 + i * 18, x + a, 298 + i * 18);
        c.restore();
      }
    }
    const m = x + w / 2;
    rect(c, m - 28, 276, 56, 130, "#2a1020");
    rect(c, m - 25, 279, 50, 127, "#7c2c34");
    for (const a of [ -19, 3 ]) {
      rect(c, m + a, 290, 16, 62, "#ffd98a");
      rect(c, m + a, 362, 16, 36, "#5a1c2a");
    }
    glow(c, m, 320, 90, "#ffb84a", .3);
  }
};

function roofRun(c, x, w, hipL, hipR, stacks) {
  for (const [s, tv] of stacks) {
    bricks(c, x + s, 52, 36, 56, [ "#a8553c", "#8e4238", "#bd6a42", "#e08a58" ], "#4a2434");
    rect(c, x + s - 4, 50, 44, 7, "#6d3a3c");
    rect(c, x + s + 11, 32, 14, 19, "#d0583a");
    rect(c, x + s + 9, 30, 18, 5, "#f08a5a");
    if (tv) {
      const a = x + s + (tv > 0 ? 44 : -8);
      mark(c, "#9292b6", 2.6, a, 92, a, 14);
      mark(c, "#9292b6", 2.6, a - 24, 26, a + 22, 16);
      for (let k = -2; k < 3; k++) mark(c, "#9292b6", 2, a + k * 9 - 2, 12 - k * 2, a + k * 9 + 2, 32 - k * 2);
    }
  }
  const a = hipL ? 46 : 0, b = hipR ? 46 : 0;
  c.save();
  c.beginPath();
  c.moveTo(x + a, RIDGE);
  c.lineTo(x + w - b, RIDGE);
  c.lineTo(x + w + (hipR ? 10 : 0), EAVE);
  c.lineTo(x - (hipL ? 10 : 0), EAVE);
  c.closePath();
  c.fillStyle = "#242440";
  c.fill();
  c.clip();
  for (let j = 0; j < 6; j++) for (let i = -1; i < w / 12 + 2; i++) {
    const n = (i * 13 + j * 7) % 9;
    rect(c, x - 10 + i * 12, RIDGE + 4 + j * 10, 8.4, 8, n === 3 ? "#6d496d" : n % 3 ? "#3e3e60" : "#49496d");
    rect(c, x - 10 + i * 12, RIDGE + 4 + j * 10, 3, 6, "#6d6d92");
  }
  c.restore();
  rect(c, x + a, RIDGE - 3, w - a - b, 6, "#6d6d92");
  rect(c, x - (hipL ? 12 : 0), EAVE - 2, w + (hipL ? 12 : 0) + (hipR ? 12 : 0), 8, "#e6e6f6");
  rect(c, x, EAVE + 6, w, 7, "rgba(10,8,36,.5)");
}

function house(c, x, w, o) {
  dash(c, x, EAVE, w, SILL - EAVE, o.up);
  if (o.low) {
    dash(c, x, 256, w, SILL - 256, o.low);
    rect(c, x, 254, w, 3, shade(DASH[o.low][0], -.4));
  }
  rect(c, x, 396, w, 10, "#33284a");
  for (const [a, ww, lit, h = 42] of o.wins) upvc(c, x + a, 180, ww, h, lit, ww > 44 ? 1 : 0);
  for (const a of o.vents || []) for (const k of [ 0, 9 ]) {
    rect(c, x + a + k, 167, 6, 6, "#4a3a5c");
  }
  if (o.brickSill) for (const [a, ww] of o.wins) rect(c, x + a - 6, 236, ww + 12, 8, "#a8553c");
  if (o.pass) {
    rect(c, x + o.pass, 268, 42, 138, "#0c0a24");
    rect(c, x + o.pass - 4, 264, 50, 6, shade(DASH[o.low || o.up][0], -.4));
    for (let i = 0; i < 5; i++) mark(c, "#49496d", 2.6, x + o.pass + 5 + i * 8, 292, x + o.pass + 5 + i * 8, 404);
    mark(c, "#49496d", 2.6, x + o.pass, 300, x + o.pass + 42, 300);
  }
  if (o.dish) {
    c.beginPath();
    c.ellipse(x + o.dish, 178, 12, 16, -.5, 0, TAU);
    c.fillStyle = "#9292b6";
    c.fill();
    mark(c, "#dbdbf0", 2.4, x + o.dish, 178, x + o.dish + 13, 171);
  }
  if (o.bay) {
    rect(c, x + o.bay - 6, 276, 92, 78, "#4a1a28");
    rect(c, x + o.bay, 284, 80, 62, "#ffc868");
    for (let i = 0; i < 4; i++) rect(c, x + o.bay + 18 + i * 20, 284, 3, 62, "#6d2430");
    for (const y of [ 304, 324 ]) rect(c, x + o.bay, y, 80, 3, "#6d2430");
    poly(c, "#6d2430", x + o.bay - 14, 278, x + o.bay + 40, 246, x + o.bay + 94, 278);
    poly(c, "#924938", x + o.bay + 4, 272, x + o.bay + 40, 252, x + o.bay + 76, 272);
    glow(c, x + o.bay + 40, 314, 90, "#ffb84a", .3);
  }
  if (o.win) upvc(c, x + o.win[0], 292, o.win[1], o.win[3] || 44, o.win[2], 1);
  if (o.cover) COVER[o.cover[0]](c, x + o.cover[1], o.cover[2]);
  if (o.door) whiteDoor(c, x + o.door[0], o.door[1], o.door[2]);
  if (o.lamp) lampLight(c, x + o.lamp, 300);
  for (const a of o.baskets || []) {
    mark(c, "#24244a", 2, x + a, 272, x + a, 290);
    for (let k = 0; k < 7; k++) dot(c, x + a - 9 + k * 3, 292 + k % 3 * 5, 5, [ "#246d49", "#db3a4a", "#ff8a7a" ][k % 3]);
  }
  if (o.pipe) {
    rect(c, x - 5, EAVE + 4, 9, 252, shade(o.pipe, -.5));
    rect(c, x - 4, EAVE + 4, 6, 252, o.pipe);
    for (const y of [ 200, 290, 370 ]) rect(c, x - 7, y, 12, 4, shade(o.pipe, -.4));
    if (o.elbow) {
      mark(c, o.pipe, 6, x, 268, x + o.elbow, 262);
    }
  }
}

const RED = [ "#a8493c", "#8e3a38", "#bd5a42", "#e0805a" ];

function pier(c, x, top) {
  bricks(c, x, 372, 34, WALL - 372, RED, "#4a1c30");
  rect(c, x - 5, 364, 44, 9, "#dbdbf0");
  rect(c, x - 5, 371, 44, 4, "#6d6d92");
  if (top === "ball") {
    dot(c, x + 17, 352, 13, "#9292b6");
    dot(c, x + 15, 350, 11, "#ffffff");
  } else if (top) poly(c, "#ffffff", x - 3, 364, x + 17, 352, x + 37, 364);
}

const FRONT = {
  wall(c, x, w) {
    bricks(c, x, 390, w, WALL - 390, RED, "#4a1c30");
    rect(c, x, 383, w, 9, "#e08a5a");
    for (let i = 0; i < w; i += 12) rect(c, x + i, 383, 2, 9, "#6d2430");
    rect(c, x, 392, w, 3, "#3a1430");
    for (let i = 50; i < w - 30; i += 86) {
      rect(c, x + i - 14, 416, 28, 9, "#6d2430");
      rect(c, x + i - 5, 407, 10, 27, "#6d2430");
    }
  },
  capped(c, x, w) {
    bricks(c, x, 392, w, WALL - 392, RED, "#4a1c30");
    rect(c, x - 2, 382, w + 4, 11, "#dbdbf0");
    rect(c, x - 2, 391, w + 4, 4, "#6d6d92");
  },
  posts(c, x, w) {
    rect(c, x, 390, w, 48, "#4e4668");
    for (let i = 12; i < w - 6; i += 27) {
      c.fillStyle = "#6d6d92";
      c.beginPath();
      c.ellipse(x + i + 3, 417, 9, 12, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(x + i, 417, 8, 12, 0, 0, TAU);
      c.fill();
      rect(c, x + i - 5, 392, 10, 10, "#ffffff");
      rect(c, x + i - 8, 429, 16, 9, "#dbdbf0");
    }
    rect(c, x - 2, 380, w + 4, 11, "#ffffff");
    rect(c, x - 2, 389, w + 4, 4, "#9292b6");
    rect(c, x - 2, 436, w + 4, 8, "#dbdbf0");
    bricks(c, x, 443, w, 9, RED, "#4a1c30");
  },
  hedge(c, x, w) {
    rect(c, x, 412, w, WALL - 412, "#dbdbf0");
    for (const y of [ 424, 437 ]) rect(c, x, y, w, 3, "#9292b6");
    for (let i = 0; i <= w; i += 74) rect(c, x + Math.min(i, w - 8), 408, 9, WALL - 408, "#ffffff");
    rect(c, x + 2, 362, w - 4, 54, "#1a4a40");
    for (let i = 0; i < w * .9; i++) {
      const u = speck(i + 1, 12.9898), v = speck(i + 1, 78.233);
      dot(c, x + 3 + u * (w - 6), 360 + v * 58, 3.4 + i % 3, v < .22 ? "#6db66d" : i % 3 ? "#1f5a45" : "#246d49");
    }
  },
  gate(c, x, w, col = "#ffffff") {
    const top = i => 372 - Math.sin(i / w * Math.PI) * 18;
    for (let i = 5; i < w; i += 11) mark(c, col, 2.8, x + i, top(i), x + i, WALL - 3);
    c.strokeStyle = col;
    c.lineWidth = 4;
    c.beginPath();
    for (let i = 0; i <= w; i += 4) c.lineTo(x + i, top(i));
    c.stroke();
    for (const y of [ 392, WALL - 6 ]) rect(c, x, y, w, 4, col);
    c.lineWidth = 2.8;
    for (let i = 16; i < w - 8; i += 22) for (const s of [ -1, 1 ]) {
      c.beginPath();
      c.arc(x + i + s * 5, 408, 5, 0, TAU);
      c.stroke();
      c.beginPath();
      c.arc(x + i + s * 5, 432, 5, 0, TAU);
      c.stroke();
    }
  }
};

function garden(c, x, w) {
  rect(c, x, SILL, w, WALL - SILL, grad(c, SILL, WALL, "#49496d", "#5a5a80"));
  for (let i = -1; i < w / 44; i++) mark(c, "#33335a", 2, x + i * 44 + 20, SILL, x + i * 44, WALL);
  rect(c, x, SILL + 16, w, 2, "#33335a");
}

function conifer(c, x, w, y) {
  rect(c, x, y + 8, w, 404 - y, "#143c3a");
  for (let i = 0; i < w * 2.4; i++) {
    const u = speck(i + 1, 12.9898), v = speck(i + 1, 78.233);
    dot(c, x + u * w, y + 6 + v * (398 - y), 5, v < .12 || u > .85 ? "#4a9a5a" : i % 3 ? "#1a4a40" : "#246d49");
  }
}

const nightfall = (c, y0) => {
  c.save();
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = "rgba(30,20,92,.2)";
  c.fillRect(0, 0, 1400, 452);
  for (let i = 0; i < 46; i++) {
    c.fillStyle = `rgba(30,16,60,${.1 + i % 3 * .05})`;
    c.fillRect(i * 307 % 1400, y0 + i * 53 % 40, 2 + i % 4, 20 + i * 47 % 90);
  }
  c.restore();
};

const BASE = 450, DOOR = 196;

function lettering(c, s, x, y, size, ink, font = "Jersey 15", edge, wide) {
  c.font = `${size}px ${font === "px" ? '"Press Start 2P", monospace' : `"${font}", Georgia, serif`}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  if (edge) {
    c.lineJoin = "round";
    c.lineWidth = 6;
    c.strokeStyle = edge;
    c.strokeText(s, x, y, wide);
  }
  c.fillStyle = ink;
  c.fillText(s, x, y, wide);
}

function board(c, x, y, w, h, col) {
  rect(c, x - 3, y - 3, w + 6, h + 8, "#0a0c22");
  rect(c, x, y, w, h, grad(c, y, y + h, shade(col, .14), col, shade(col, -.18)));
  rect(c, x, y, w, 4, shade(col, .5));
  rect(c, x, y + h - 5, w, 5, shade(col, -.45));
  for (let i = 40; i < w; i += 130) {
    rect(c, x + i - 9, y - 9, 18, 7, "#0a0c22");
    glow(c, x + i, y + 6, 52, "#fff4dc", .12);
  }
}

function shutters(c, x, y, w, h, col) {
  rect(c, x, y, w, h, col);
  for (let i = 0; i < h; i += 10) {
    rect(c, x, y + i, w, 2.6, shade(col, .28));
    rect(c, x, y + i + 6, w, 4, shade(col, -.4));
  }
  rect(c, x, y + h - 7, w, 7, shade(col, -.55));
}

function window2(c, x, y, w, h, frame, panes, lit = [ "#fff8d0", "#ffc860" ], inside) {
  rect(c, x, y, w, h, grad(c, y, y + h, ...lit));
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  inside?.(x, y, w, h);
  poly(c, "rgba(255,255,255,.22)", x + w * .1, y, x + w * .24, y, x + w * .08, y + h, x - w * .06, y + h);
  c.restore();
  for (let i = 0; i <= panes; i++) rect(c, x + (w - 8) * i / panes, y, 8, h, frame);
  rect(c, x, y, w, 7, frame);
  rect(c, x, y + 34, w, 6, frame);
  rect(c, x, y + h - 8, w, 8, frame);
}

function person(c, x, y, top, skin = "#c98a68", hat) {
  dot(c, x, y, 17, skin);
  if (hat) rect(c, x - 17, y - 22, 34, 14, hat); else rect(c, x - 16, y - 17, 32, 11, "#33241e");
  poly(c, top, x - 30, y + 90, x - 26, y + 26, x - 12, y + 18, x + 12, y + 18, x + 26, y + 26, x + 30, y + 90);
}

function doorway(c, x, w, frame, lit = "#fff4c0") {
  rect(c, x - 8, DOOR - 8, w + 16, BASE - DOOR + 8, "#0a0c22");
  rect(c, x - 5, DOOR - 5, w + 10, BASE - DOOR + 5, frame);
  rect(c, x + 5, DOOR + 6, w - 10, BASE - DOOR - 6, lit);
}

function bike(c, x, y, col, tip = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(tip);
  for (const a of [ 0, 104 ]) {
    c.strokeStyle = "#0a0c22";
    c.lineWidth = 8;
    c.beginPath();
    c.arc(a, -42, 38, 0, TAU);
    c.stroke();
    c.strokeStyle = "#6d6d92";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(a, -42, 32, 0, TAU);
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const t = i * Math.PI / 4;
      mark(c, "#49496d", 1.6, a - Math.cos(t) * 32, -42 - Math.sin(t) * 32, a + Math.cos(t) * 32, -42 + Math.sin(t) * 32);
    }
  }
  for (const [k, w] of [ [ "#0a0c22", 10 ], [ col, 6 ] ]) {
    mark(c, k, w, 0, -42, 30, -88, 88, -92, 50, -44, 0, -42);
    mark(c, k, w, 30, -88, 50, -44);
    mark(c, k, w, 104, -42, 86, -104);
  }
  mark(c, "#0a0c22", 7, 70, -108, 86, -106, 98, -100);
  mark(c, "#0a0c22", 8, 18, -98, 42, -98);
  c.restore();
}

const LIT = [ "#fff8d0", "#ffc860" ];

function townyRow(c) {
  const W = 2420, P = 26;
  bricks(c, 0, 60, W, 390, [ "#5a5878", "#504e70", "#646284", "#7a789a" ], "#2c2a4c");
  rect(c, 0, 60, W, 54, grad(c, 60, 114, "#33304e", "#1a1c3c"));
  const bays = [ [ 26, 440 ], [ 492, 600 ], [ 1118, 440 ], [ 1584, 440 ], [ 2050, 344 ] ];
  {
    const [x, w] = bays[0];
    board(c, x, 112, w, 68, "#24243f");
    lettering(c, "Billy Whizz", x + w / 2, 147, 62, "#ffd23a", "Jersey 15", "#b01020");
    rect(c, x, 184, w, 266, "#16162e");
    window2(c, x + 14, 196, 296, 172, "#24243f", 2, [ "#fff2c8", "#e8b06a" ], (a, b) => {
      for (const m of [ 22, 164 ]) {
        rect(c, a + m, b + 34, 100, 66, "#7a4a3a");
        rect(c, a + m + 6, b + 40, 88, 54, "#bfe6ff");
        poly(c, "#ffffff", a + m + 20, b + 40, a + m + 44, b + 40, a + m + 22, b + 94, a + m + 6, b + 94);
        rect(c, a + m + 18, b + 108, 64, 40, "#a81f34");
        rect(c, a + m + 12, b + 144, 76, 14, "#c83448");
        rect(c, a + m + 44, b + 156, 12, 30, "#8a93b0");
      }
      person(c, a + 142, b + 72, "#24305e");
    });
    rect(c, x + 14, 368, 296, 82, "#24243f");
    for (let i = 0; i < 4; i++) rect(c, x + 24 + i * 72, 380, 60, 58, "#33304e");
    doorway(c, x + 330, 92, "#24243f");
    rect(c, x + 340, 206, 72, 130, "#ffe2a0");
    lettering(c, "Fades", x + 376, 246, 30, "#8c1f3c");
    lettering(c, "and tales", x + 376, 272, 24, "#8c1f3c", "Jersey 15", 0, 64);
    rect(c, x + 335, 344, 82, 106, "#2f2c4c");
    rect(c, x + 400, 338, 8, 34, "#ffe9a8");
  }
  {
    const [x, w] = bays[1];
    board(c, x, 104, w, 82, "#ffd23a");
    lettering(c, "BOSS SCRAN", x + w / 2, 134, 54, "#b01c2c", "Georgia");
    lettering(c, "English & Chinese meals to take away", x + w / 2, 168, 27, "#1c2f9c");
    rect(c, x - 4, 188, w + 8, 26, "#7c2434");
    rect(c, x - 4, 188, w + 8, 5, "#b0485a");
    rect(c, x - 4, 209, w + 8, 6, "#3a1020");
    for (let i = 0; i < 9; i++) rect(c, x + 20 + i * 67, 192, 5, 10 + i * 7 % 13, "#4a1828");
    const room = (a, b, w2) => {
      rect(c, a, b, w2, 60, "#e8f4f4");
      for (let i = 0; i < w2; i += 22) rect(c, a + i, b, 2, 170, "#c8d4dc");
    };
    window2(c, x + 8, 216, 218, 152, "#6d2430", 2, LIT, (a, b, w2) => {
      room(a, b, w2);
      rect(c, a + 16, b + 44, 66, 40, "#24243f");
      for (let i = 0; i < 3; i++) rect(c, a + 22, b + 50 + i * 10, 46 - i * 8, 4, "#fff4dc");
      person(c, a + 134, b + 66, "#3a2a68", "#c98a68", "#ffffff");
      rect(c, a, b + 118, w2, 40, "#8fa0c0");
      rect(c, a, b + 112, w2, 7, "#ffffff");
    });
    window2(c, x + 342, 216, 250, 152, "#6d2430", 2, LIT, (a, b, w2) => {
      room(a, b, w2);
      person(c, a + 78, b + 62, "#a81f34", "#e0a880");
      rect(c, a, b + 118, w2, 40, "#8fa0c0");
      for (let i = 0; i < 3; i++) {
        rect(c, a + 22 + i * 78, b + 92, 50, 28, "#d8323e");
        for (let j = 0; j < 7; j++) rect(c, a + 25 + i * 78 + j * 6.6, b + 78 + (i + j) % 3 * 4, 5, 18, "#ffe27a");
      }
    });
    neon(c, "OPEN", x + 532, 278, 19, "#7dff8a", "px");
    for (const [a, w2] of [ [ 8, 218 ], [ 342, 250 ] ]) {
      rect(c, x + a, 368, w2, 82, "#dfe4f0");
      for (let j = 0; j < 4; j++) for (let i = 0; i < w2 / 20; i++) mark(c, "#a4aac8", 2, x + a + i * 20 + (j & 1) * 10, 370 + j * 20, x + a + i * 20 + 10 + (j & 1) * 10, 388 + j * 20);
      rect(c, x + a, 368, w2, 4, "#ffffff");
    }
    doorway(c, x + 238, 92, "#6d2430", "#f4f8ec");
    for (let i = 0; i < 4; i++) rect(c, x + 244 + i * 21, 204, 2, 200, "#c8d4dc");
    rect(c, x + 244, 404, 80, 46, "#a8604a");
    rect(c, x + 258, 222, 34, 46, "#ffdb49");
    rect(c, x + 262, 230, 26, 4, "#b01c2c");
    rect(c, x + 262, 240, 26, 4, "#b01c2c");
    rect(c, x + 262, 250, 18, 4, "#b01c2c");
  }
  {
    const [x, w] = bays[2];
    board(c, x, 108, w, 76, "#7cb83a");
    c.save();
    c.beginPath();
    c.rect(x, 108, w, 76);
    c.clip();
    c.fillStyle = "#e4e4f0";
    c.beginPath();
    c.ellipse(x + 90, 116, 200, 78, -.06, 0, TAU);
    c.fill();
    c.restore();
    lettering(c, "Second Dibs", x + 142, 140, 44, "#33304e");
    lettering(c, "Pre-loved", x + 366, 138, 27, "#ffffff");
    lettering(c, "treasure", x + 366, 162, 27, "#ffffff");
    rect(c, x, 186, w, 24, "#8a8caa");
    rect(c, x, 186, w, 4, "#c8cade");
    rect(c, x, 210, w, 240, "#4a4c70");
    window2(c, x + 120, 212, 206, 150, "#33304e", 2, [ "#ffe9d0", "#e8a88a" ], (a, b) => {
      for (let i = 0; i < 12; i++) {
        const u = a + 16 + i % 6 * 34, v = b + 54 + (i / 6 | 0) * 48;
        c.fillStyle = [ "#db2449", "#ff6db6", "#ffdb49", "#4fa8e0" ][i % 4];
        if (i % 3) {
          c.beginPath();
          c.arc(u - 5, v, 7, 0, TAU);
          c.arc(u + 5, v, 7, 0, TAU);
          c.fill();
          poly(c, c.fillStyle, u - 12, v + 3, u, v + 18, u + 12, v + 3);
        } else rect(c, u - 10, v - 8, 20, 26, c.fillStyle);
      }
    });
    rect(c, x + 120, 362, 206, 88, "#5a5c84");
    rect(c, x + 334, 214, 98, 236, "#5a5c84");
    rect(c, x + 340, 220, 86, 230, "#50527a");
    doorway(c, x + 16, 90, "#33304e", "#ffdca8");
    person(c, x + 62, 268, "#1f7a4a", "#e0a880");
    rect(c, x + 22, 372, 80, 78, "#8a5a3a");
  }
  {
    const [x, w] = bays[3];
    board(c, x, 104, w, 82, "#24368c");
    rect(c, x, 104, w, 26, "#d8323e");
    lettering(c, "You will not see it coming", x + w / 2, 118, 28, "#ffffff");
    lettering(c, "BLIND LUCK", x + w / 2, 156, 50, "#ffffff");
    rect(c, x, 190, w, 260, "#c8cade");
    rect(c, x, 190, 10, 260, "#2f5cc0");
    rect(c, x + w - 10, 190, 10, 260, "#2f5cc0");
    window2(c, x + 18, 200, 284, 190, "#e8ecf8", 3, [ "#fff0a0", "#ffd23a" ], (a, b, w2, h) => {
      for (let i = 0; i < w2; i += 14) rect(c, a + i, b, 5, h * (i < 96 ? .9 : i < 190 ? .5 : .75), i < 96 ? "#ffffff" : i < 190 ? "#e08a3a" : "#7cb83a");
    });
    rect(c, x + 18, 390, 284, 60, "#e8ecf8");
    rect(c, x + 18, 390, 284, 5, "#8a8caa");
    doorway(c, x + 324, 90, "#8a8caa", "#f4f6ff");
    rect(c, x + 340, 214, 58, 92, "#a8c8f0");
    rect(c, x + 340, 330, 58, 100, "#d8dcf0");
    rect(c, x + 400, 318, 7, 34, "#6d6d92");
  }
  {
    const [x, w] = bays[4];
    board(c, x, 112, w, 70, "#5a5c7c");
    lettering(c, "To let. Again", x + w / 2, 148, 40, "#a4a6c4");
    shutters(c, x, 188, w, 262, "#5a6284");
    for (const [k, ...p] of [ [ "#ff5fa0", 40, 410, 74, 290, 104, 410 ], [ "#ff5fa0", 54, 364, 92, 364 ], [ "#4fd8ff", 134, 292, 134, 410, 178, 410 ], [ "#ffe27a", 206, 410, 240, 292, 272, 410 ], [ "#ffe27a", 220, 364, 258, 364 ] ]) mark(c, k, 9, ...p.map((v, i) => i % 2 ? v : v + x));
  }
  for (const [x] of [ ...bays, [ W ] ]) {
    const a = x - P;
    rect(c, a, 104, P, 346, "#c4b8b0");
    rect(c, a, 104, 6, 346, "#e8dccc");
    rect(c, a + P - 6, 104, 6, 346, "#7c7088");
    for (let i = 0; i < 5; i++) rect(c, a + 4 + i * 5, 380 + i * 23 % 40, 3, 30, "#8c8090");
  }
  wash(c, 230, .28);
  for (let x = 250; x < W; x += 480) {
    rect(c, x - 24, 84, 48, 12, "#0a0c22");
    rect(c, x - 18, 94, 36, 8, "#fff4c0");
    glow(c, x, 110, 150, "#ffe2a0", .34);
  }
  rect(c, 0, 26, W + 10, 40, grad(c, 26, 66, "#d8d0cc", "#a89ca4"));
  rect(c, 0, 26, W + 10, 5, "#ffffff");
  rect(c, 0, 62, W + 10, 8, "#4a4460");
  for (let i = 0; i < 26; i++) rect(c, i * 97 + 12, 34, 4, 16 + i * 13 % 16, "#8a7e90");
  for (let x = 300; x < W; x += 300) rect(c, x, 30, 3, 34, "#7c7088");
  rect(c, 1086, 30, 250, 34, "#24508c");
  lettering(c, "The Towny", 1211, 48, 34, "#ffffff");
  bike(c, 1010, 450, "#4f8ae0", -.06);
  bike(c, 1440, 450, "#ff8a2a", .04);
}

function redBlock(c, W, small) {
  bricks(c, 0, -380, W, 470, [ "#94403c", "#80343a", "#a44e42", "#c06a50" ], "#4a1f34");
  rect(c, -8, -394, W + 16, 16, "#dbdbf0");
  rect(c, 0, -378, W, 10, "rgba(10,8,36,.5)");
  for (let x = 160; x < W; x += 520) {
    bricks(c, x, -480, 74, 88, [ "#8a6a5c", "#7a5c54", "#9c7a66", "#b8967c" ], "#3a2838");
    rect(c, x - 6, -488, 86, 12, "#5a4a54");
  }
  for (let i = 0; i * 262 + 60 < W - 90; i++) for (const y of [ -330, -100 ]) {
    const x = i * 262 + 60, n = (i * 7 + (y < -200 ? 3 : 0)) % 5;
    upvc(c, x, y, i % 2 ? 90 : 118, 118, [ "#ffd070", "", "#7fc4ff", "", "#ffb84a" ][n], 1);
  }
  for (let x = 548; x < W; x += 786) {
    rect(c, x, -376, 12, 460, "#e6e6f6");
    rect(c, x + 9, -376, 4, 460, "#6d6d92");
  }
  poly(c, "#3e4058", 0, 66, W, 66, W, 104, 0, 104);
  for (let i = 0; i < W / 9; i++) rect(c, i * 9, 66 + i * 7 % 24, 8, 8, i % 4 ? "#4e5068" : i % 8 ? "#5a6a4a" : "#6c7a52");
  rect(c, 0, 100, W, 8, "#1a1c30");
  rect(c, 0, 108, W, 342, "#8c2030");
  rect(c, 0, 108, W, 82, "#c4243a");
  const shelves = (a, b, w2) => {
    for (let j = 0; j < 3; j++) {
      rect(c, a, b + 62 + j * 48, w2, 7, "#4a5a88");
      for (let i = 0; i < w2 / 15; i++) rect(c, a + 3 + i * 15, b + 34 + j * 48 + (i + j) % 3 * 4, 11, 28 - (i + j) % 3 * 4, [ "#d8323e", "#1f8a58", "#ffc145", "#4fa8e0", "#f4f4ee", "#ff6db6" ][(i * 5 + j * 2) % 6]);
    }
  };
  const kiosk = (x, w, name, sub, col, ink = "#ffffff") => {
    board(c, x, 112, w, 76, col);
    lettering(c, name, x + w / 2, 138, 46, ink, "Jersey 15", ink === "#ffffff" ? shade(col, -.6) : 0);
    lettering(c, sub, x + w / 2, 170, 27, ink);
  };
  {
    const x = 26, w = 520;
    kiosk(x, w, "BOOZE & NEWS", "Bread - Milk - Bad decisions", "#c4243a");
    rect(c, x, 192, w, 258, "#24243f");
    window2(c, x + 8, 200, 180, 190, "#33304e", 2, [ "#e8f8ff", "#8fc8e0" ], shelves);
    window2(c, x + 332, 200, 180, 190, "#33304e", 2, [ "#e8f8ff", "#8fc8e0" ], shelves);
    rect(c, x + 8, 390, 180, 60, "#5a5c78");
    rect(c, x + 332, 390, 180, 60, "#5a5c78");
    doorway(c, x + 206, 108, "#f4f4ff", "#d8f0ff");
    rect(c, x + 257, 200, 6, 250, "#f4f4ff");
    rect(c, x + 211, 312, 98, 8, "#f4f4ff");
    for (const [a, b, k] of [ [ 218, 216, "#ffdb49" ], [ 226, 262, "#ff6db6" ], [ 272, 226, "#4fa8e0" ], [ 274, 272, "#ffffff" ], [ 220, 336, "#d8323e" ], [ 272, 340, "#7cb83a" ] ]) rect(c, x + a, b, 28, 34, k);
  }
  {
    const x = 580, w = 400;
    kiosk(x, w, "BODGE IT DIY", "Measure once, cut twice", "#f0782a");
    shutters(c, x, 192, w, 258, "#a82438");
    rect(c, x - 2, 190, w + 4, 16, "#5c1424");
  }
  {
    const x = 1014, w = 370;
    kiosk(x, w, "NAILED IT", "Walk in, strut out", "#f0eef8", "#33304e");
    rect(c, x, 192, w, 258, "#33304e");
    window2(c, x + 8, 200, 222, 196, "#24243f", 2, [ "#ffd8f0", "#ff9ad0" ], (a, b, w2) => {
      person(c, a + 54, b + 84, "#6a3aa0", "#c98a68");
      person(c, a + 162, b + 84, "#24305e", "#e0a880");
      rect(c, a, b + 144, w2, 60, "#fff0f8");
      for (let i = 0; i < 9; i++) rect(c, a + 12 + i * 24, b + 130, 9, 14, [ "#d8323e", "#ff6db6", "#ffdb49" ][i % 3]);
    });
    doorway(c, x + 252, 96, "#24243f", "#ffc8e8");
    neon(c, "OPEN", x + 300, 262, 18, "#ff6db6", "px");
  }
  if (!small) {
    const x = 1414;
    rect(c, x + 44, 236, 72, 214, "#0a0c22");
    rect(c, x + 48, 252, 64, 184, grad(c, 252, 436, "#f04a4a", "#a81f34"));
    c.fillStyle = "#d8323e";
    c.beginPath();
    c.arc(x + 80, 254, 34, Math.PI, 0);
    c.fill();
    rect(c, x + 44, 252, 72, 9, "#7c1424");
    rect(c, x + 58, 276, 44, 9, "#0a0c22");
    rect(c, x + 60, 300, 40, 44, "#ffffff");
    rect(c, x + 66, 308, 28, 4, "#24243f");
    rect(c, x + 66, 318, 28, 4, "#24243f");
    rect(c, x + 44, 436, 72, 14, "#24243f");
  }
  for (const x of [ 0, 550, 984, 1386 ]) {
    if (x > W) break;
    rect(c, x, 108, 28, 342, "#a01c30");
    rect(c, x, 108, 7, 342, "#d84a58");
    rect(c, x + 22, 108, 6, 342, "#5c1424");
  }
  if (W > 1600) for (let x = 1600; x < W; x += 420) {
    board(c, x + 20, 112, 380, 76, [ "#1f7a4a", "#24368c", "#c4243a" ][(x / 420 | 0) % 3]);
    shutters(c, x + 20, 196, 380, 254, "#a82438");
  }
}

function woksParade(c) {
  rect(c, 0, 118, 1700, 332, "#8f8fac");
  const O = 456;
  board(c, 0, 122, 446, 62, "#2c3458");
  lettering(c, "PAPERS & POP", 190, 154, 42, "#ffffff");
  for (let i = 0; i < 3; i++) rect(c, 346 + i * 32, 140, 22, 28, "#dbdbf0");
  rect(c, 0, 186, 446, 264, "#a4a4c0");
  for (let i = 0; i < 4; i++) rect(c, i * 148, 186, 10, 264, "#6d6d92");
  for (const x of [ 18, 166, 314 ]) {
    window2(c, x, 204, 122, 150, "#49496d", 1, [ "#c8e8ff", "#6d92db" ], (a, b) => {
      c.save();
      c.translate(a + 40, b + 118);
      c.rotate(-.6);
      c.fillStyle = "#2f74c9";
      c.beginPath();
      c.ellipse(0, 0, 40, 20, 0, 0, TAU);
      c.fill();
      for (let i = -1; i < 2; i++) mark(c, "#ffffff", 4, i * 18 - 4, -10, i * 18 + 4, 10);
      c.restore();
      dot(c, a + 92, b + 116, 20, "#ff6db6");
      dot(c, a + 66, b + 138, 17, "#7cb83a");
      rect(c, a + 84, b + 62, 20, 34, "#ffdb49");
      rect(c, a + 90, b + 50, 8, 14, "#d8323e");
    });
  }
  bricks(c, O - 10, 184, 640, 266, [ "#a87850", "#94683f", "#b88a5c", "#d0a878" ], "#4a3240");
  board(c, O - 8, 92, 636, 100, "#d81f2c");
  rect(c, O - 8, 96, 636, 3, "#ff8a7a");
  glow(c, O + 310, 150, 330, "#ff6a4a", .24);
  lettering(c, "WOKS COOKING", O + 310, 132, 66, "#ffffff", "Shrikhand", "#7c0f20", 560);
  lettering(c, "Get your tea here", O + 490, 174, 28, "#ffdb49");
  lettering(c, "Chinese - Chippy - Salt and pepper", O + 190, 174, 25, "#ffdb49");
  rect(c, O + 6, 192, 306, 258, "#1c1624");
  window2(c, O + 12, 214, 176, 164, "#1c1624", 1, LIT, (a, b, w2) => {
    for (let k = 0; k < 3; k++) {
      rect(c, a + 8 + k * 56, b + 42, 50, 30, [ "#ff8a3a", "#ffdb49", "#ff6d92" ][k]);
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(a + 33 + k * 56, b + 58, 17, 9, 0, 0, TAU);
      c.fill();
      c.fillStyle = [ "#a8502c", "#246d49", "#db3a24" ][k];
      c.beginPath();
      c.ellipse(a + 33 + k * 56, b + 56, 11, 5, 0, 0, TAU);
      c.fill();
    }
    person(c, a + 48, b + 102, "#ffffff", "#e0a880", "#ffffff");
    poly(c, "#24243f", a + 88, b + 126, a + 146, b + 126, a + 134, b + 144, a + 100, b + 144);
    mark(c, "#24243f", 7, a + 72, b + 130, a + 92, b + 130);
    for (const [u, v] of [ [ 100, 26 ], [ 116, 40 ], [ 132, 22 ] ]) poly(c, "#ff6d24", a + u - 9, b + 126, a + u, b + 126 - v, a + u + 9, b + 126);
    rect(c, a, b + 144, w2, 30, "#a81f34");
  });
  rect(c, O + 12, 378, 176, 72, "#2a2032");
  rect(c, O + 20, 386, 160, 56, "#3a2c40");
  doorway(c, O + 206, 94, "#1c1624", "#fff0b8");
  rect(c, O + 211, 330, 60, 120, "#a81f34");
  rect(c, O + 211, 324, 60, 8, "#ffffff");
  rect(c, O + 226, 288, 26, 36, "#ffffff");
  mark(c, "#db3a24", 5, O + 230, 304, O + 248, 304);
  rect(c, O + 288, 202, 7, 248, "#1c1624");
  neon(c, "OPEN", O + 60, 238, 15, "#7dff8a", "px");
  shutters(c, O + 6, 190, 306, 22, "#7c5040");
  shutters(c, O + 322, 190, 300, 260, "#7c5040");
  rect(c, O + 312, 190, 10, 260, "#4a2c28");
  glow(c, O + 200, 380, 220, "#ffc868", .26);
  const S = 1090;
  board(c, S, 104, 530, 78, "#e4e6f2");
  lettering(c, "Round The", S + 176, 146, 46, "#33304e");
  lettering(c, "Corner", S + 350, 146, 52, "#d8242e");
  rect(c, S, 184, 530, 14, "#6d6d92");
  rect(c, S, 198, 530, 252, "#d8323e");
  const dark = [ "#33405e", "#1c2440" ], shelf = (a, b, w2) => {
    for (let j = 0; j < 2; j++) for (let i = 0; i < w2 / 14; i++) rect(c, a + i * 14, b + 44 + j * 34, 10, 22, [ "#ffc145", "#d8323e", "#7cb83a", "#f4f4ee" ][(i * 3 + j) % 4]);
  };
  window2(c, S + 10, 206, 196, 176, "#8a8caa", 2, [ "#d8f0ff", "#7fb0d8" ], (a, b, w2) => {
    shelf(a, b, w2);
    rect(c, a, b, 84, 180, dark[0]);
    lettering(c, "Beers", a + 46, b + 62, 24, "#ffffff");
    lettering(c, "Bait", a + 46, b + 90, 24, "#ffffff");
    lettering(c, "Biscuits", a + 46, b + 118, 24, "#ffffff");
    rect(c, a + 98, b + 110, 98, 70, "#d8323e");
    c.save();
    c.translate(a + 146, b + 128);
    c.rotate(-.4);
    rect(c, -11, -26, 22, 60, "#ffffff");
    rect(c, -11, -8, 22, 20, "#24243f");
    c.restore();
  });
  doorway(c, S + 222, 92, "#d8242e", "#bfe0f4");
  for (const [a, b, k] of [ [ 232, 214, "#ffffff" ], [ 268, 220, "#7cb83a" ], [ 234, 262, "#ffdb49" ], [ 268, 268, "#4fa8e0" ], [ 250, 366, "#8fd0ff" ] ]) rect(c, S + a, b, 28, 36, k);
  rect(c, S + 227, 330, 82, 12, "#d8242e");
  window2(c, S + 330, 206, 190, 176, "#8a8caa", 2, [ "#d8f0ff", "#7fb0d8" ], (a, b, w2) => {
    shelf(a, b, w2);
    rect(c, a + 70, b + 74, 120, 106, "#ff6db6");
    c.fillStyle = "#24243f";
    c.beginPath();
    c.ellipse(a + 130, b + 122, 56, 28, -.12, 0, TAU);
    c.fill();
    lettering(c, "scratchies", a + 130, b + 122, 24, "#ffdb49");
  });
  for (const a of [ 212, 320 ]) rect(c, S + a, 198, 8, 252, "#8a8caa");
  for (const [a, w2] of [ [ 10, 196 ], [ 330, 190 ] ]) rect(c, S + a, 390, w2, 52, "#b02430");
  bricks(c, 1626, 92, 78, 358, [ "#c09060", "#a87a4e", "#d0a474", "#e4c08c" ], "#5a3c44");
  rect(c, 1618, 82, 94, 14, "#6d6d92");
  rect(c, 1524, 54, 62, 48, "#c8cade");
  for (let i = 0; i < 4; i++) rect(c, 1532, 62 + i * 9, 30, 4, "#6d6d92");
  rect(c, 0, 108, 448, 14, "#6d6d92");
  rect(c, 0, 108, 448, 4, "#dbdbf0");
  poly(c, "#24243f", 1522, 452, 1544, 338, 1604, 338, 1626, 452);
  poly(c, "#f4f4ff", 1532, 446, 1551, 346, 1597, 346, 1616, 446);
  lettering(c, "99s", 1574, 384, 32, "#d8323e");
  lettering(c, "soon", 1574, 410, 26, "#33304e");
}

const WHEELIE = {
  maroon: "#8a2444",
  grey: "#62647e",
  blue: "#2458b0"
};

function wheelie(c, col, tilt = 0) {
  c.save();
  if (tilt) {
    c.translate(tilt * 34, 0);
    c.rotate(tilt * .5);
    c.translate(-tilt * 34, 0);
  }
  const O = "#0a0c22", H = shade(col, .3), D = shade(col, -.4);
  poly(c, O, -36, -118, 38, -118, 32, 2, -27, 2);
  poly(c, col, -32, -116, 34, -116, 28, -2, -23, -2);
  poly(c, H, -32, -116, -22, -116, -16, -2, -23, -2);
  poly(c, D, 20, -116, 34, -116, 28, -2, 16, -2);
  for (const y of [ -92, -30 ]) rect(c, -25, y, 50, 4, D);
  rect(c, -12, -74, 24, 24, shade(col, .14));
  poly(c, O, -41, -122, -34, -138, 36, -138, 46, -122, 46, -112, -41, -112);
  poly(c, H, -37, -121, -31, -134, 34, -134, 41, -121);
  rect(c, -37, -121, 78, 5, col);
  rect(c, 34, -132, 14, 7, O);
  dot(c, 24, -8, 13, O);
  dot(c, 24, -8, 6, "#8a8caa");
  c.restore();
}

const binsOut = (c, x, y, k, ...cols) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  cols.forEach((n, i) => {
    c.save();
    c.translate(i * 86, i % 2 * 3);
    wheelie(c, WHEELIE[n]);
    c.restore();
  });
  c.restore();
};

function nameplate(c, x, y, name, w, legs = 1) {
  const L = [].concat(name), h = 12 + L.length * 25, wide = Math.max(...L.map(s => s.length)) * 20 + 20;
  x += Math.round((w - wide) / 2);
  w = wide;
  if (legs) for (const a of [ 16, w - 24 ]) {
    rect(c, x + a - 2, y + 10, 12, BASE - y - 8, "#0a0c22");
    rect(c, x + a, y + 10, 6, BASE - y - 8, "#8a8caa");
  }
  rect(c, x - 5, y - 5, w + 10, h + 10, "#0a0c22");
  rect(c, x - 2, y - 2, w + 4, h + 4, "#ffffff");
  rect(c, x + 1, y + 1, w - 2, h - 2, "#10b058");
  L.forEach((s, i) => lettering(c, s, x + w / 2 + 1, y + 20 + i * 25, 20, "#ffffff", "px"));
}

function busFlag(c, p, routes = [ "15A", "217" ]) {
  rect(c, p, 118, 9, 332, "#0a0c22");
  rect(c, p + 2, 118, 4, 332, "#8a8caa");
  rect(c, p + 6, 116, 76, 104, "#0a0c22");
  rect(c, p + 9, 119, 70, 44, "#ffd23a");
  lettering(c, "Bus", p + 44, 132, 25, "#24243f");
  lettering(c, "Stop", p + 44, 151, 25, "#24243f");
  rect(c, p + 9, 163, 70, 54, "#f4f4ff");
  routes.forEach((r, i) => lettering(c, r, p + 27 + i % 2 * 34, 177 + (i >> 1) * 24, 24, "#24243f"));
  rect(c, p - 7, 290, 40, 56, "#0a0c22");
  rect(c, p - 4, 293, 34, 50, "#f4f4ff");
  for (let i = 0; i < 5; i++) rect(c, p, 299 + i * 8, 26, 3, "#8a8caa");
}

function busStop(c, x, routes = [ "15A", "20", "217" ]) {
  const Y = "#ffd23a", D = "#a87a1c";
  rect(c, x, 142, 250, 12, "#0a0c22");
  rect(c, x + 2, 134, 246, 12, Y);
  rect(c, x + 2, 134, 246, 3, "#fff4a8");
  rect(c, x + 2, 154, 246, 6, D);
  rect(c, x + 14, 160, 222, 226, "rgba(140,190,255,.26)");
  poly(c, "rgba(255,255,255,.2)", x + 60, 160, x + 96, 160, x + 50, 386, x + 14, 386);
  for (const a of [ 4, 82, 160, 238 ]) {
    rect(c, x + a, 158, 9, 292, "#0a0c22");
    rect(c, x + a + 1, 158, 6, 292, Y);
  }
  for (const y of [ 236, 380 ]) rect(c, x + 8, y, 234, 7, Y);
  rect(c, x + 98, 172, 56, 58, "#f4f4ff");
  for (let i = 0; i < 5; i++) rect(c, x + 104, 180 + i * 10, 44 - i % 3 * 10, 4, "#49496d");
  rect(c, x + 16, 396, 220, 10, "#d8323e");
  rect(c, x + 16, 406, 220, 4, "#6d1428");
  glow(c, x + 125, 170, 130, "#fff4c8", .3);
  busFlag(c, x + 292, routes);
}

const railings = (c, x, w, y = 318) => {
  for (const v of [ y, y + 104 ]) {
    rect(c, x, v, w, 7, "#0a0c22");
    rect(c, x, v, w, 4, "#b6b6db");
  }
  for (let i = 0; i <= w; i += 13) rect(c, x + i, y + 4, 4, 104, "#8a8caa");
  for (let i = 0; i <= w; i += 156) {
    rect(c, x + i - 2, y - 4, 10, BASE - y + 4, "#0a0c22");
    rect(c, x + i, y - 2, 5, BASE - y + 2, "#b6b6db");
  }
};

function palisade(c, x, w, top, col = "#1c5a4c") {
  for (let i = 0; i < w; i += 17) {
    rect(c, x + i, top + 8, 11, BASE - top - 8, shade(col, -.45));
    rect(c, x + i, top + 8, 7, BASE - top - 8, col);
    poly(c, shade(col, .35), x + i, top + 9, x + i + 4, top - 4, x + i + 8, top + 9);
  }
  for (const y of [ top + 26, BASE - 44 ]) rect(c, x, y, w, 9, shade(col, -.6));
}

function sideRoad(c, x, w) {
  poly(c, "#24243f", x + w * .4, 372, x + w * .6, 372, x + w + 60, 452, x - 6, 452);
  for (let i = 0; i < 4; i++) rect(c, x + w * .5 + i * 4, 378 + i * 18, 4 + i * 2, 8 + i * 2, "#dbdbf0");
  poly(c, "#8a8caa", x + w * .4 - 6, 372, x + w * .4, 372, x - 6, 452, x - 22, 452);
  poly(c, "#8a8caa", x + w * .6, 372, x + w * .6 + 6, 372, x + w + 76, 452, x + w + 60, 452);
}

const verge = (c, w, y = 372) => {
  rect(c, 0, y, w, 80, "#1d4a44");
  for (let i = 0; i < w / 5; i++) rect(c, i * 97 % w, y + 4 + i * 37 % 70, 4, 3, i % 3 ? "#246d49" : "#1a4a40");
};

function platform(c) {
  const Y = "#ffc62e", G = "#8a8cae";
  for (const [x, h] of [ [ 780, 330 ], [ 860, 380 ], [ 700, 300 ] ]) {
    tree(c, x, 400, h, "#16283c");
  }
  for (let i = 0; i < 90; i++) dot(c, 700 + i * 53 % 210, 120 + i * 37 % 150, 14, i % 3 ? "#143c3a" : "#1c4a40");
  poly(c, "#4a3a44", 690, 450, 690, 330, 900, 230, 900, 450);
  for (let i = 0; i < 60; i++) rect(c, 700 + i * 71 % 198, 340 + i * 29 % 100, 6, 4, i % 3 ? "#5c4a50" : "#2c5a40");
  poly(c, "#6d6d92", 720, 450, 900, 330, 900, 372, 800, 450);
  for (const d of [ 0, 26 ]) {
    mark(c, "#7a5210", 11, 724, 372 + d, 900, 256 + d);
    mark(c, Y, 7, 724, 372 + d, 900, 256 + d);
  }
  for (let i = 0; i < 5; i++) {
    rect(c, 730 + i * 42, 362 - i * 28, 9, 90, "#7a5210");
    rect(c, 730 + i * 42, 362 - i * 28, 6, 90, Y);
  }
  rect(c, 0, 84, 676, 30, "#33304e");
  poly(c, "#33304e", 670, 84, 706, 100, 716, 126, 670, 126);
  rect(c, 0, 80, 672, 7, "#5a5c7c");
  for (let x = 40; x < 660; x += 150) rect(c, x, 74, 60, 8, "#24243f");
  rect(c, 0, 112, 690, 322, grad(c, 112, 434, "#b6b6db", G, "#62647e"));
  rect(c, 0, 126, 690, 6, "#dbdbf0");
  rect(c, 0, 316, 690, 10, Y);
  rect(c, 0, 326, 690, 4, "#a8761c");
  rect(c, 0, 404, 690, 30, "#33304e");
  rect(c, 0, 434, 720, 16, "#0a0c22");
  poly(c, Y, 640, 112, 700, 116, 716, 200, 724, 300, 724, 434, 640, 434);
  poly(c, "#a8761c", 700, 116, 706, 116, 724, 200, 730, 300, 730, 434, 718, 434, 718, 300, 712, 210);
  poly(c, "#16162e", 652, 160, 698, 160, 712, 262, 652, 262);
  poly(c, "#4a6a9c", 660, 170, 676, 170, 668, 254, 660, 254);
  rect(c, 700, 338, 26, 18, "#fff4dc");
  rect(c, 700, 360, 26, 14, "#db2449");
  glow(c, 730, 348, 110, "#fff4dc", .4);
  rect(c, 716, 408, 34, 20, "#24243f");
  const seats = (x, w) => {
    rect(c, x, 172, w, 112, "#0a0c22");
    rect(c, x + 6, 178, w - 12, 100, grad(c, 178, 278, "#fff8d0", "#ffd98a"));
    for (let i = 8; i + 40 < w; i += 54) {
      rect(c, x + i + 4, 236, 38, 42, "#4a3a8c");
      rect(c, x + i + 4, 236, 38, 8, Y);
    }
    rect(c, x + 6, 206, w - 12, 5, "#33304e");
    poly(c, "rgba(255,255,255,.3)", x + w * .3, 178, x + w * .45, 178, x + w * .25, 278, x + w * .1, 278);
  };
  seats(-40, 110);
  seats(262, 176);
  person(c, 330, 218, "#a81f34", "#c98a68", "#24243f");
  rect(c, 262, 278, 176, 40, G);
  rect(c, 262, 278, 176, 6, "#33304e");
  for (const [x, open] of [ [ 92, 1 ], [ 462, 0 ] ]) {
    rect(c, x - 6, 146, 152, 292, "#0a0c22");
    if (open) {
      rect(c, x, 152, 140, 284, grad(c, 152, 436, "#fff8d0", "#ffe2a0", "#c8a878"));
      rect(c, x + 14, 262, 34, 120, "#4a3a8c");
      rect(c, x + 14, 262, 34, 10, Y);
      rect(c, x + 100, 152, 6, 250, "#8a5a18");
      rect(c, x, 404, 140, 32, "#5a5c7c");
      rect(c, x - 6, 152, 20, 284, Y);
      rect(c, x + 126, 152, 20, 284, Y);
      glow(c, x + 70, 330, 200, "#ffe2a0", .35);
    } else {
      for (const a of [ 0, 72 ]) {
        rect(c, x + a, 152, 68, 284, Y);
        rect(c, x + a, 152, 68, 5, "#fff4a8");
        rect(c, x + a + 12, 176, 44, 104, "#16162e");
        rect(c, x + a + 17, 181, 34, 94, "#ffe2a0");
      }
      rect(c, x + 60, 300, 20, 22, "#24243f");
      dot(c, x + 70, 311, 5, "#7dff8a");
    }
  }
  rect(c, 760, 206, 8, 244, "#24243f");
  rect(c, 884, 206, 8, 244, "#24243f");
  rect(c, 744, 156, 156, 62, "#0a0c22");
  rect(c, 747, 159, 150, 56, "#f4f4ff");
  rect(c, 747, 159, 150, 9, Y);
  lettering(c, "Kirkby", 822, 192, 46, "#24243f");
  rect(c, 756, 226, 140, 32, "#0a0c22");
  rect(c, 759, 229, 134, 26, Y);
  lettering(c, "Way out  >", 826, 242, 27, "#24243f");
}

function stationFront(c) {
  verge(c, 760, 330);
  for (let i = 0; i < 150; i++) dot(c, i * 83 % 780, 150 + speck(i, 7.31) * 200, 20, i % 3 ? "#143c3a" : "#1c4a40");
  rect(c, 0, 424, 760, 30, "#7a4a4c");
  for (let i = 0; i < 40; i++) rect(c, i * 20, 424 + i % 2 * 13, 18, 2, "#5c3440");
  c.save();
  c.translate(24, 430);
  c.scale(.66, .66);
  GR = 1.1;
  const Y = "#ffc62e";
  c.save();
  c.beginPath();
  c.moveTo(40, -330);
  c.lineTo(850, -560);
  c.lineTo(850, 0);
  c.lineTo(40, 0);
  c.clip();
  bricks(c, 40, -570, 812, 570, [ "#8c4a40", "#7a3e3c", "#9c5a48", "#b87a5c" ], "#4a2434");
  c.restore();
  poly(c, "#0a0c22", 20, -336, 858, -574, 858, -548, 20, -310);
  mark(c, "#5a5c7c", 5, 20, -334, 858, -572);
  bricks(c, 850, -540, 90, 540, [ "#7a3e3c", "#6a343a", "#8c4a40", "#a86a50" ], "#3a1c30");
  rect(c, 846, -556, 100, 16, "#24243f");
  rect(c, -20, -290, 56, 290, "rgba(160,200,255,.4)");
  for (const x of [ -22, 6, 32 ]) rect(c, x, -290, 8, 290, Y);
  rect(c, -26, -300, 70, 12, Y);
  rect(c, 60, -270, 60, 270, Y);
  rect(c, 70, -256, 40, 90, "#a8761c");
  for (const x of [ 150, 380, 490 ]) {
    rect(c, x - 6, -276, 92, 84, "#0a0c22");
    rect(c, x, -270, 80, 72, "#24305e");
    poly(c, "#5a7ac0", x + 10, -270, x + 34, -270, x + 14, -198, x, -198);
  }
  for (const x of [ 262, 592 ]) {
    rect(c, x, -266, 84, 176, "#a8761c");
    rect(c, x + 3, -263, 78, 170, Y);
    rect(c, x + 13, -250, 58, 130, "#f4f4ff");
    rect(c, x + 19, -242, 46, 40, "#4f8ae0");
    for (let i = 0; i < 5; i++) rect(c, x + 19, -192 + i * 13, 46 - i % 2 * 14, 5, "#49496d");
  }
  glow(c, 304, -290, 130, "#ffe2a0", .5);
  rect(c, 712, -330, 190, 330, Y);
  rect(c, 712, -330, 190, 12, "#a8761c");
  rect(c, 738, -262, 138, 262, "#0a0c22");
  rect(c, 744, -256, 126, 256, grad(c, -256, 0, "#fff8d0", "#ffd98a"));
  rect(c, 760, -170, 44, 70, "#4f8ae0");
  person(c, 832, -196, "#24305e", "#8a5a40", "#ffc62e");
  rect(c, 744, -70, 126, 70, "#a8764c");
  glow(c, 806, -200, 240, "#ffe2a0", .5);
  rect(c, 652, -414, 420, 92, "#0a0c22");
  rect(c, 656, -410, 412, 80, grad(c, -410, -330, "#c8cade", "#8a8caa"));
  rect(c, 656, -410, 412, 6, "#ffffff");
  rect(c, 656, -338, 412, 8, "#5a5c7c");
  rect(c, 744, -398, 230, 58, "#f4f4ff");
  rect(c, 744, -398, 50, 58, Y);
  lettering(c, "Kirkby", 884, -367, 56, "#24243f");
  for (let i = 0; i < 9; i++) rect(c, 946 + i * 20, -210, 12, 210, i % 2 ? "#1c5a4c" : "#24705c");
  rect(c, 946, -180, 180, 10, "#123a34");
  binsOut(c, 992, 0, .95, "grey");
  c.restore();
  GR = 1.6;
  wash(c, 330, .3);
  rect(c, 226, 0, 18, 450, "#0a0c22");
  rect(c, 229, 0, 12, 450, "#1c6a58");
  rect(c, 229, 0, 4, 450, "#4aa88c");
  rect(c, 214, 440, 42, 12, "#0a0c22");
  for (const x of [ 40, 560 ]) {
    for (const a of [ 0, 150 ]) {
      rect(c, x + a, 374, 14, 76, "#0a0c22");
      rect(c, x + a + 2, 376, 9, 74, "#24806a");
      rect(c, x + a + 2, 376, 9, 9, "#f4f4ff");
    }
    rect(c, x, 392, 164, 13, "#0a0c22");
    rect(c, x, 394, 164, 7, "#24806a");
  }
  nameplate(c, 272, 388, "GLOVERS BROW", 200);
}

function stChads(c) {
  const LIT = [ "#aa4444", "#885544", "#eebbaa", "#eebbaa" ], DIM = [ "#885544", "#551111", "#aa4444", "#aa4444" ], M = "#551111", K = "#110000", STONE = "#eebbaa", GOLD = "#ffcc55";
  verge(c, 960, 360);
  for (const [x, h] of [ [ 930, 330 ], [ 890, 260 ], [ 30, 300 ] ]) tree(c, x, 430, h, "#16163c");
  glow(c, 480, 330, 330, "#ff9a4a", .25);
  GR = .62;
  const poly2 = (...p) => {
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath();
  }, inside = (p, f) => {
    c.save();
    poly2(...p);
    c.clip();
    f();
    c.restore();
  };
  const edge = (col, w, ...p) => {
    const q = [];
    for (let i = 0; i < p.length; i += 2) q.push([ p[i], p[i + 1] ]);
    c.lineJoin = "miter";
    mark2(c, col, w, q);
  };
  const wall = (tones, ...p) => inside(p, () => {
    const xs = p.filter((_, i) => !(i & 1)), ys = p.filter((_, i) => i & 1), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    bricks(c, x, y, w, h, tones, M);
    for (let i = 0; i < w * h / 520; i++) {
      const u = speck(i, 9.17), v = speck(i, 5.77);
      rect(c, x + u * w, y + v * v * h, 18, 5, i % 3 ? M : "#333333");
    }
  });
  const box = (tones, x, y, w, h) => wall(tones, x, y, x + w, y, x + w, y + h, x, y + h);
  const roof = (x0, x1, top, low, lean, cols = [ "#ee7722", "#dd5555", "#bb2222" ]) => {
    const p = [ x0, top, x1, top, x1 + lean, low, x0 + lean, low ];
    inside(p, () => {
      rect(c, x0 - 9, top, x1 - x0 + lean + 18, low - top, cols[0]);
      for (let y = top + 10, n = 0; y < low - 4; y += 10, n++) {
        rect(c, x0, y, x1 - x0 + lean, 2.5, cols[1]);
        for (let i = 0; i < (x1 - x0) / 46; i++) rect(c, x0 + speck(i + n * 31, 7.3) * (x1 - x0 + lean), y - 7.5, 15, 7.5, cols[(i + n) % 3 ? 1 : 2]);
      }
    });
    edge(cols[2], 5, x0, top, x1, top);
    edge(K, 5, x0 + lean, low + 2, x1 + lean, low + 2);
  };
  const arch = (x, y, w, h, fill, ring = STONE, d = 4) => {
    const go = d => {
      c.beginPath();
      c.moveTo(x - d, y + h);
      c.lineTo(x - d, y + w / 2);
      c.arc(x + w / 2, y + w / 2, w / 2 + d, Math.PI, 0);
      c.lineTo(x + w + d, y + h);
      c.closePath();
    };
    if (d) {
      go(d);
      c.fillStyle = ring;
      c.fill();
    }
    go(0);
    c.fillStyle = fill;
    c.fill();
  };
  const buttress = (x, w, ...ys) => {
    for (let i = 0; i < ys.length - 1; i++) {
      const g = i * 5, y = ys[i];
      box(LIT, x - g, y, w + g * 2, ys[i + 1] - y);
      rect(c, x - g, y, 5, ys[i + 1] - y, STONE);
      rect(c, x + w + g - 5, y, 5, ys[i + 1] - y, K);
      poly(c, STONE, x - g - 2, y + 2, x - g + 5, y - 9, x + w + g - 5, y - 9, x + w + g + 2, y + 2);
      rect(c, x - g - 2, y + 1, w + g * 2 + 4, 3, K);
    }
  };
  const louvres = (x, y, w, h) => {
    arch(x, y, w, h, K, "#885544", 9);
    arch(x, y, w, h, K, STONE, 5);
    for (let i = 0; i < 3; i++) poly(c, "#ffddee", x + 2, y + h * .42 + i * 14, x + w - 2, y + h * .42 + i * 14 - 3, x + w - 2, y + h * .42 + i * 14 + 5, x + 2, y + h * .42 + i * 14 + 8);
  };
  wall(LIT, 742, 312, 866, 312, 866, 436, 742, 436);
  roof(716, 830, 262, 312, 40);
  roof(738, 858, 346, 372, 10);
  for (const x of [ 776, 824 ]) arch(x, 322, 11, 20, GOLD, STONE, 3);
  arch(792, 384, 26, 44, GOLD);
  rect(c, 803, 384, 3, 44, K);
  buttress(864, 24, 296, 352, 436);
  const TW = 552, TC = 652, TE = 752, EV = 192, TOP = 106, TX = 602;
  wall(LIT, TC, EV, TE, EV, TE, 436, TC, 436);
  wall(DIM, TW, 436, TW, EV, TX, TOP, TC, EV, TC, 436);
  roof(TX, TX + 100, TOP, EV - 2, 50, [ "#885544", "#551111", "#aa4444" ]);
  edge(STONE, 7, TW - 5, EV + 4, TX, TOP - 2, TC + 2, EV + 2);
  edge(K, 3, TW, EV + 8, TX, TOP + 7, TC, EV + 6);
  rect(c, TX - 3, TOP - 14, 6, 14, STONE);
  arch(TX - 6, 146, 12, 24, K, STONE, 3);
  rect(c, TC, EV - 3, 100, 7, STONE);
  rect(c, TC, EV + 4, 100, 4, K);
  louvres(568, 208, 26, 62);
  louvres(610, 208, 26, 62);
  louvres(670, 208, 28, 62);
  louvres(712, 208, 28, 62);
  for (const y of [ 282, 356 ]) {
    rect(c, TW - 3, y, 103, 5, "#aa4444");
    rect(c, TC, y, 102, 6, STONE);
    rect(c, TW - 3, y + 6, 206, 3, K);
  }
  arch(696, 300, 18, 46, K);
  arch(684, 372, 16, 50, GOLD);
  arch(710, 372, 16, 50, GOLD);
  rect(c, TC - 2, EV, 4, 244, STONE);
  box(LIT, 746, 168, 24, 268);
  rect(c, 746, 168, 5, 268, STONE);
  rect(c, 765, 168, 5, 268, K);
  poly(c, "#885544", 740, 168, 758, 108, 776, 168);
  poly(c, STONE, 740, 168, 758, 108, 754, 168);
  rect(c, 740, 166, 36, 6, STONE);
  for (const y of [ 226, 288, 356 ]) rect(c, 744, y, 28, 5, STONE);
  buttress(TC - 6, 18, 366, 400, 436);
  wall(DIM, 104, 436, 104, 314, 150, 256, 198, 314, 198, 436);
  wall(LIT, 198, 312, TC - 6, 312, TC - 6, 436, 198, 436);
  roof(150, 604, 258, 312, 46);
  edge(STONE, 7, 98, 322, 150, 254, 200, 318);
  edge(K, 3, 106, 324, 150, 266, 194, 320);
  rect(c, 147, 230, 6, 24, STONE);
  rect(c, 140, 236, 20, 6, STONE);
  arch(143, 288, 14, 36, GOLD, STONE, 3);
  arch(120, 344, 14, 60, GOLD, STONE, 3);
  arch(143, 336, 14, 68, GOLD, STONE, 3);
  arch(166, 344, 14, 60, GOLD, STONE, 3);
  rect(c, 104, 416, 94, 5, "#aa4444");
  for (let x = 372; x < 630; x += 64) for (const e of [ 0, 22 ]) arch(x + e, 320, 12, 24, x === 436 ? K : GOLD, STONE, 3);
  roof(350, 634, 350, 374, 10);
  roof(206, 262, 350, 374, 8);
  for (const x of [ 400, 462, 524, 586 ]) arch(x, 388, 14, 32, GOLD, STONE, 4);
  buttress(196, 16, 332, 380, 436);
  for (const x of [ 432, 494, 556, 618 ]) buttress(x, 12, 390, 436);
  rect(c, 198, 424, 450, 4, STONE);
  roof(218, 300, 306, 360, -34, [ "#ee7722", "#bb2222", "#dd5555" ]);
  wall(LIT, 250, 436, 250, 356, 304, 284, 358, 356, 358, 436);
  edge(STONE, 8, 244, 362, 304, 282, 364, 362);
  edge(K, 3, 252, 365, 304, 294, 356, 365);
  rect(c, 301, 264, 6, 18, STONE);
  arch(297, 312, 14, 28, K, STONE, 3);
  arch(284, 358, 40, 62, K, "#551111", 20);
  arch(284, 358, 40, 62, K, STONE, 16);
  arch(284, 358, 40, 62, K, "#885544", 11);
  arch(284, 358, 40, 62, K, STONE, 7);
  arch(284, 358, 40, 62, "#ffcc55", "#551111", 3);
  for (let x = 289; x < 322; x += 8) rect(c, x, 360, 3, 60, K);
  rect(c, 284, 384, 40, 3, K);
  glow(c, 304, 392, 80, "#ffc868", .3);
  buttress(240, 14, 372, 402, 440);
  buttress(354, 14, 372, 402, 440);
  GR = 1.6;
  for (let i = 0; i < 150; i++) {
    const x = speck(i, 7.77) * 955;
    if (x < 236 || x > 372) rect(c, x, 398 + speck(i, 3.1) * 14, 4, 22, i % 3 ? "#1d5a44" : "#246d49");
  }
  for (const [x, h] of [ [ 30, 34 ], [ 68, 26 ], [ 410, 26 ], [ 476, 32 ], [ 536, 24 ], [ 790, 36 ], [ 836, 26 ], [ 908, 32 ] ]) {
    rect(c, x - 2, 432 - h, 26, h + 10, K);
    c.fillStyle = "#cc99cc";
    c.beginPath();
    c.arc(x + 11, 436 - h, 11, Math.PI, 0);
    c.fill();
    rect(c, x, 435 - h, 22, h + 4, "#cc99cc");
    rect(c, x, 435 - h, 5, h + 4, "#ffddee");
  }
  for (let i = 0; i < 5; i++) {
    rect(c, 272 - i * 7, 419 + i * 7, 64 + i * 14, 7, i % 2 ? "#eebbaa" : "#ffcc99");
    rect(c, 272 - i * 7, 424 + i * 7, 64 + i * 14, 2, K);
  }
  for (const e of [ -1, 1 ]) {
    const X = v => 304 + e * v;
    poly(c, "#885544", X(34), 408, X(46), 408, X(86), 440, X(86), 454, X(34), 454);
    for (let i = 0; i < 9; i++) rect(c, X(e > 0 ? 38 + i % 3 * 14 : 52 + i % 3 * 14), 424 + (i / 3 | 0) * 10, 12, 4, i % 2 ? "#aa4444" : "#551111");
    edge("#ffddcc", 6, X(34), 407, X(47), 407, X(88), 440);
  }
  for (const [x, h] of [ [ 74, 400 ], [ 222, 360 ] ]) {
    tree(c, x, 450, h, "#885544");
  }
  for (const [x, w] of [ [ 0, 196 ], [ 412, 548 ] ]) {
    bricks(c, x, 418, w, 34, [ "#885544", "#551111", "#aa4444", "#eebbaa" ], K);
    rect(c, x - 2, 411, w + 4, 8, STONE);
    rect(c, x - 2, 418, w + 4, 3, K);
  }
  for (const x of [ 190, 390 ]) {
    bricks(c, x, 386, 28, 66, LIT, M);
    poly(c, "#ffddcc", x - 4, 388, x + 14, 372, x + 32, 388);
    rect(c, x - 4, 387, 36, 3, K);
  }
  busFlag(c, 850);
}

function thePub(c, W) {
  rect(c, 0, 396, W, 56, "#33304e");
  for (let i = 0; i < 120; i++) rect(c, i * 97 % W, 400 + i * 31 % 48, 5, 2, i % 3 ? "#49496d" : "#24243f");
  const R = "#c4202e", CR = "#d0c8c4";
  c.save();
  c.translate(20, 414);
  c.scale(.64, .64);
  GR = 1.1;
  bricks(c, 700, -450, 900, 160, [ "#8c5444", "#7a463e", "#9c6450", "#b88464" ], "#4a2a34");
  poly(c, "#4a4654", 580, -580, 1560, -580, 1624, -440, 700, -440);
  for (let y = -570; y < -444; y += 13) rect(c, 640, y, 950, 3, "#33304a");
  rect(c, 690, -446, 936, 12, "#f4f4ff");
  rect(c, 1120, -622, 56, 60, "#7a463e");
  rect(c, 1114, -628, 68, 10, "#24243f");
  mark(c, "#8a8caa", 4, 1150, -628, 1150, -690, 1130, -690, 1176, -690);
  for (const [x, k] of [ [ 770, "#ffd070" ], [ 960, "" ], [ 1190, "#7fc4ff" ], [ 1400, "#ffb84a" ] ]) upvc(c, x, -424, 110, 84, k, 1);
  poly(c, "#d0c4b0", 400, -290, 400, -450, 570, -584, 740, -450, 740, -290);
  for (let i = 0; i < 60; i++) rect(c, 408 + i * 61 % 320, -440 + i * 37 % 150, 22, 9, i % 3 ? "#b8a898" : "#e8e0d8");
  mark(c, "#f4f4ff", 12, 388, -444, 570, -588, 752, -444);
  bricks(c, 330, -560, 62, 270, [ "#c8b8a0", "#b0a08c", "#d8ccb8", "#f0e8d8" ], "#6a5a5c");
  poly(c, "#0a0c22", 470, -470, 570, -530, 670, -470, 670, -330, 470, -330);
  poly(c, "#24305e", 480, -464, 570, -518, 660, -464, 660, -340, 480, -340);
  lettering(c, "THE JOHNNY", 570, -444, 38, "#ffdb8a");
  lettering(c, "TODD", 570, -410, 42, "#ffdb8a");
  dot(c, 570, -386, 7, "#ffdb8a");
  dot(c, 570, -386, 3, "#24305e");
  mark(c, "#ffdb8a", 5, 570, -380, 570, -350);
  mark(c, "#ffdb8a", 5, 556, -372, 584, -372);
  mark(c, "#ffdb8a", 5, 546, -364, 554, -352, 570, -347, 586, -352, 594, -364);
  rect(c, 40, -290, 2300, 290, CR);
  rect(c, 40, -60, 2300, 60, "#b8a8b0");
  const stone = (x, w) => {
    rect(c, x, -262, w, 262, "#c8c0b8");
    for (let j = 0; j < 9; j++) for (let i = 0; i < w / 40; i++) {
      rect(c, x + i * 40 + (j & 1) * 14, -258 + j * 29, 30, 21, (i + j) % 3 ? "#a49ca4" : "#e8e0d8");
    }
  };
  stone(640, 60);
  stone(1010, 110);
  bricks(c, 40, -262, 380, 262, [ "#6a3438", "#5c2c34", "#7c4040", "#985450" ], "#2c1628");
  const pubWin = (x, w, h, y = -226) => {
    rect(c, x - 12, y - 12, w + 24, h + 24, "#5c1020");
    rect(c, x - 9, y - 9, w + 18, h + 18, R);
    rect(c, x, y, w, h, grad(c, y, y + h, "#ffe08a", "#ff9a3a"));
    for (let i = 24; i < w; i += 52) {
      dot(c, x + i, y + h - 42, 13, "#5a2430");
      rect(c, x + i - 17, y + h - 30, 34, 30, "#5a2430");
    }
    rect(c, x, y + h * .3, w, 7, R);
    for (let i = 1; i < Math.round(w / 80); i++) rect(c, x + w * i / Math.round(w / 80) - 3, y, 7, h, R);
  };
  pubWin(70, 150, 150);
  pubWin(256, 150, 150);
  glow(c, 240, -150, 260, "#ffb84a", .3);
  rect(c, 820, -270, 180, 270, "#5c1020");
  rect(c, 832, -258, 156, 258, "#2c1020");
  for (const x of [ 838, 914 ]) {
    rect(c, x, -244, 70, 244, "#8c1c2c");
    rect(c, x + 12, -226, 46, 90, "#ffd070");
    rect(c, x + 12, -118, 46, 96, "#6a1424");
  }
  glow(c, 910, -190, 190, "#ffc868", .45);
  rect(c, 740, -236, 60, 78, "#24243f");
  rect(c, 746, -230, 48, 66, "#ffe2a0");
  lettering(c, "Live", 770, -210, 26, "#8c1f3c");
  lettering(c, "quiz", 770, -186, 26, "#8c1f3c");
  for (const x of [ 1160, 1440, 1590 ]) pubWin(x, 74, 108);
  rect(c, 1262, -236, 146, 132, "#24243f");
  rect(c, 1267, -231, 136, 122, "#f4f4ff");
  lettering(c, "3D", 1335, -184, 88, "#24243f");
  lettering(c, "Darts in", 1335, -130, 30, "#c4202e");
  lettering(c, "BOOZE TO GO", 1845, -216, 46, "#24243f");
  lettering(c, "OPEN", 1845, -174, 46, "#24243f");
  lettering(c, "7 DAYS A WEEK", 1845, -132, 46, "#24243f");
  rect(c, 2020, -258, 220, 258, "#8a8caa");
  rect(c, 2030, -196, 200, 196, "#f4f4ff");
  for (const x of [ 2040, 2136 ]) {
    rect(c, x, -186, 84, 186, "#c8dcf4");
    rect(c, x + 8, -178, 68, 170, grad(c, -178, 0, "#e8f8ff", "#9cc8e8"));
    for (let i = 0; i < 6; i++) rect(c, x + 14 + i % 2 * 32, -166 + (i >> 1) * 48, 24, 32, [ "#ffdb49", "#d8323e", "#4fa8e0", "#7cb83a", "#ff6db6", "#ffffff" ][i]);
  }
  rect(c, 2024, -254, 212, 50, "#f4f4ff");
  lettering(c, "BOOZE TO GO", 2130, -228, 40, "#c4202e");
  glow(c, 2130, -120, 220, "#cfe8ff", .35);
  bricks(c, 2256, -290, 90, 290, [ "#8c6454", "#7a5448", "#9c7460", "#b89478" ], "#4a3040");
  for (let i = 0; i < 12; i++) {
    const x = 20 + i * 195, y = -346 + [ 0, -8, 4, -4, 6, -6 ][i % 6], w = 208;
    poly(c, "#0a0c22", x - 4, y - 5, x + w + 4, y - 9, x + w + 4, y + 84, x - 4, y + 84);
    poly(c, grad(c, y, y + 80, "#e0343e", R, "#7c1424"), x, y, x + w, y - 4, x + w, y + 78, x, y + 78);
    poly(c, "#ff8a7a", x, y, x + w, y - 4, x + w, y + 3, x, y + 7);
    rect(c, x + w - 6, y, 6, 78, "#7c1424");
  }
  rect(c, 1130, -350, 560, 82, "#0a0c22");
  rect(c, 1136, -344, 548, 70, "#24243f");
  rect(c, 1142, -338, 536, 4, "#ffdb8a");
  rect(c, 1142, -284, 536, 4, "#ffdb8a");
  lettering(c, "THE JOHNNY TODD", 1410, -307, 56, "#fff4c8", "Georgia", 0, 480);
  for (const x of [ 1200, 1410, 1620 ]) glow(c, x, -330, 130, "#ffe2a0", .4);
  rect(c, 900, -300, 20, 34, "#ffe9a8");
  glow(c, 910, -284, 90, "#ffc868", .6);
  c.restore();
  GR = 1.6;
  wash(c, 340, .3);
  for (const x of [ 1010, 1200 ]) {
    rect(c, x, 384, 110, 9, "#a8784c");
    rect(c, x - 12, 406, 134, 7, "#8a5c3c");
    mark(c, "#5a3a2c", 7, x + 20, 390, x + 4, 430);
    mark(c, "#5a3a2c", 7, x + 90, 390, x + 106, 430);
  }
  bricks(c, 0, 366, 860, 86, [ "#6a4840", "#5c3e3c", "#7c564a", "#947060" ], "#2c1c28");
  rect(c, -4, 358, 868, 10, "#a48a78");
  rect(c, -4, 367, 868, 4, "#24182c");
  for (const x of [ 940, 1130, 1330 ]) {
    rect(c, x - 14, 370, 28, 82, "#0a0c22");
    rect(c, x - 11, 374, 22, 76, "#8a7e7c");
    rect(c, x - 11, 374, 7, 76, "#c8bcb0");
    poly(c, "#c8bcb0", x - 12, 376, x, 360, x + 12, 376);
  }
  railings(c, 560, 316);
  c.save();
  c.translate(262, 0);
  rect(c, 404, 150, 104, 300, "#0a0c22");
  rect(c, 410, 156, 92, 22, "#49496d");
  lettering(c, "Phone", 456, 167, 24, "#ffffff");
  rect(c, 412, 182, 88, 262, grad(c, 182, 444, "#cfe0f8", "#7c94c4"));
  poly(c, "rgba(255,255,255,.5)", 440, 182, 466, 182, 440, 444, 414, 444);
  rect(c, 462, 250, 30, 60, "#24243f");
  rect(c, 410, 180, 6, 268, "#8a8caa");
  rect(c, 496, 180, 6, 268, "#8a8caa");
  rect(c, 410, 340, 92, 6, "#8a8caa");
  c.restore();
  rect(c, 52, 60, 9, 390, "#0a0c22");
  rect(c, 54, 60, 4, 390, "#b6b6db");
  rect(c, 14, 70, 86, 124, "#0a0c22");
  rect(c, 17, 73, 80, 118, "#f4f4ff");
  dot(c, 57, 112, 33, "#d8202e");
  dot(c, 57, 112, 24, "#f4f4ff");
  lettering(c, "20", 57, 113, 38, "#16162e");
  lettering(c, "ZONE", 57, 170, 32, "#16162e");
  nameplate(c, 146, 376, [ "WHITEFIELD", "DRIVE" ], 230, 0);
  binsOut(c, 1440, 450, 1, "maroon");
  rect(c, 800, 352, 60, 98, "#0a0c22");
  rect(c, 804, 356, 52, 92, "#1c5a4c");
  rect(c, 804, 356, 52, 8, "#4aa88c");
  rect(c, 812, 372, 36, 12, "#0a0c22");
}

const life = (c, k, x0, fn) => {
  c.save();
  c.translate(0, 450);
  c.scale(k, k);
  c.translate(-x0, -450);
  fn();
  c.restore();
};

const home = (c, x0, fn) => {
  c.save();
  c.translate(0, 416);
  c.scale(1.75, 1.75);
  c.translate(-x0, -SILL);
  fn();
  c.restore();
};

const fronts = (c, x0, fn) => {
  c.save();
  c.translate(0, WALL);
  c.scale(1.75, 1.6);
  c.translate(-x0, -WALL);
  fn();
  c.restore();
};

const tarmac = (c, W) => {
  rect(c, 0, 396, W, 56, "#33304e");
  for (let i = 0; i < W / 13; i++) rect(c, i * 97 % W, 400 + i * 31 % 48, 5, 2, i % 3 ? "#49496d" : "#24243f");
};

const setBack = (c, x, k, fn, y = 414) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  GR = 1.1;
  fn();
  c.restore();
  GR = 1.6;
};

function barWindow(c, x, y, w, h, cols, rows, frame = "#ffffff") {
  rect(c, x - 9, y - 9, w + 18, h + 20, "#24243f");
  rect(c, x - 5, y - 5, w + 10, h + 10, frame);
  rect(c, x, y, w, h, grad(c, y, y + h, "#ffe89a", "#ffa03a"));
  for (let i = 40; i < w - 20; i += 96) {
    dot(c, x + i, y + h - 46, 15, "#5a2430");
    rect(c, x + i - 21, y + h - 32, 42, 32, "#5a2430");
  }
  for (let i = 1; i < cols; i++) rect(c, x + w * i / cols - 4, y, 8, h, frame);
  for (let j = 1; j < rows; j++) rect(c, x, y + h * j / rows - 4, w, 7, frame);
  glow(c, x + w / 2, y + h / 2, w * .7, "#ffb84a", .22);
}

const basket = (c, x, y, ks = [ "#e8344a", "#ff8ac0", "#ffffff" ]) => {
  mark(c, "#24243f", 4, x, y - 40, x, y);
  for (let i = 0; i < 26; i++) dot(c, x - 30 + speck(i, 9.1) * 60, y - 6 + speck(i, 5.7) * 44, 8, i % 5 < 2 ? "#1f8a4c" : i % 5 === 2 ? "#2fae5c" : ks[i % 3]);
};

const floodlight = (c, x, y) => {
  rect(c, x - 20, y, 40, 14, "#24243f");
  rect(c, x - 16, y + 12, 32, 7, "#ffffff");
  glow(c, x, y + 60, 110, "#ffc868", .22);
};

const picnic = (c, x, y = 384) => {
  rect(c, x, y, 110, 9, "#a8784c");
  rect(c, x - 12, y + 22, 134, 7, "#8a5c3c");
  mark(c, "#5a3a2c", 7, x + 20, y + 6, x + 4, y + 46);
  mark(c, "#5a3a2c", 7, x + 90, y + 6, x + 106, y + 46);
};

const PIER = [ "#b8483a", "#983a38", "#cc5e44", "#e88a62" ];

function ironWall(c, x, w, n) {
  const s = w / n;
  bricks(c, x, 412, w, 40, PIER, "#4a1c30");
  rect(c, x, 408, w, 6, "#7c4a44");
  for (let i = 0; i < n; i++) {
    const a = x + i * s + 34, b = s - 34, top = u => 352 - Math.sin(u * Math.PI) * 14;
    for (let k = 8; k < b; k += 15) mark(c, "#16162e", 5, a + k, top(k / b), a + k, 410);
    for (let k = 0; k < b; k += 8) rect(c, a + k, top(k / b) - 2, 9, 6, "#16162e");
    rect(c, a, 398, b, 5, "#16162e");
  }
  for (let i = 0; i <= n; i++) {
    const a = x + i * s;
    bricks(c, a, 334, 36, 118, PIER, "#4a1c30");
    rect(c, a - 5, 324, 46, 11, "#c86a50");
    rect(c, a - 5, 334, 46, 4, "#3a1430");
  }
}

const houseShape = (c, x, y, w, h, col, trim) => {
  poly(c, "#16162e", x - 7, y + h + 7, x - 7, y + 32, x + w / 2, y - 8, x + w + 7, y + 32, x + w + 7, y + h + 7);
  poly(c, trim, x, y + h, x, y + 36, x + w / 2, y, x + w, y + 36, x + w, y + h);
  poly(c, col, x + 6, y + h - 6, x + 6, y + 40, x + w / 2, y + 7, x + w - 6, y + 40, x + w - 6, y + h - 6);
};

const drinker = (c, x, top, hair, long) => {
  const S = x % 4 ? "#ffb884" : "#c87040";
  rect(c, x - 22, -92, 44, 92, "#24305e");
  poly(c, "#16162e", x - 36, -82, x - 32, -176, x - 12, -188, x + 14, -188, x + 34, -176, x + 38, -82);
  poly(c, top, x - 31, -86, x - 27, -172, x - 10, -182, x + 12, -182, x + 29, -172, x + 33, -86);
  if (long) rect(c, x - 23, -226, 46, 58, hair);
  rect(c, x - 9, -190, 18, 14, S);
  dot(c, x, -206, 21, S);
  rect(c, x - 21, -230, 42, 17, hair);
  mark(c, top, 15, x + 26, -160, x + 48, -128);
  mark(c, S, 12, x + 48, -128, x + 54, -158);
  rect(c, x + 42, -196, 28, 38, "#16162e");
  rect(c, x + 45, -192, 22, 32, "#ffb020");
  rect(c, x + 45, -194, 22, 9, "#ffffff");
};

function theMainey(c, W) {
  tarmac(c, W);
  const R = "#d8202e", M = "#7a1428", Y = "#ffd070";
  setBack(c, 300, .64, () => {
    bricks(c, 520, -462, 800, 200, [ "#a04c3c", "#8a403a", "#b45c46", "#d08058" ], "#4a2434");
    for (const [x, k] of [ [ 600, Y ], [ 850, "" ], [ 1100, "#7fc4ff" ] ]) upvc(c, x, -430, 120, 70, k, 1);
    poly(c, "#16162e", 484, -462, 900, -500, 1356, -470, 1356, -434, 900, -464, 484, -428);
    poly(c, R, 490, -458, 900, -494, 1350, -465, 1350, -440, 900, -470, 490, -434);
    bricks(c, 1190, -540, 60, 76, [ "#8a403a", "#7a3a38", "#a04c3c", "#c06a50" ], "#4a2434");
    const top = [ [ 0, -262 ], [ 640, -322 ], [ 1180, -286 ], [ 2060, -352 ] ];
    poly(c, "#fffff4", 0, 0, ...top.flat(), 2060, 0);
    poly(c, "#d4d4ec", 0, -210, ...top.flat(), 2060, -298, 1180, -240, 640, -274);
    rect(c, 0, -46, 2060, 46, "#24243f");
    rect(c, 0, -50, 2060, 5, "#8a8caa");
    rect(c, 2060, -330, 250, 330, "#33304e");
    rect(c, 2060, -46, 250, 46, "#24243f");
    for (let i = 0; i < 5; i++) drinker(c, ...[ [ 34, "#2f74c9", "#5a3020" ], [ 118, "#e8344a", "#241a20", 1 ], [ 1902, "#1fae68", "#5a3020" ], [ 1990, "#f08a28", "#e8c04a", 1 ], [ 1330, "#d84a94", "#5a3020", 1 ] ][i]);
    rect(c, 2290, -350, 18, 350, "#fffff4");
    barWindow(c, 2110, -240, 140, 110, 2, 1);
    barWindow(c, 250, -220, 400, 128, 4, 2);
    for (const x of [ 800, 920 ]) barWindow(c, x, -206, 62, 84, 1, 2);
    rect(c, 1040, -262, 184, 262, "#16162e");
    rect(c, 1048, -254, 168, 254, grad(c, -254, 0, "#ffe8a0", "#ffa84a"));
    rect(c, 1048, -254, 90, 254, R);
    rect(c, 1048, -254, 12, 254, "#ff6a5a");
    rect(c, 1070, -224, 48, 84, "#8c1420");
    rect(c, 1070, -116, 48, 84, "#8c1420");
    dot(c, 1126, -122, 6, "#ffd070");
    glow(c, 1140, -140, 190, "#ffb84a", .35);
    rect(c, 1010, -10, 250, 12, "#8a8caa");
    rect(c, 990, 2, 290, 12, "#6d6d92");
    rect(c, 1258, -252, 26, 44, "#16162e");
    rect(c, 1262, -246, 18, 32, "#ffe9a8");
    glow(c, 1270, -230, 80, "#ffc868", .35);
    rect(c, 230, -292, 440, 56, "#16162e");
    rect(c, 236, -286, 428, 44, M);
    lettering(c, "MARINERS INN", 450, -262, 50, Y, "Georgia", 0, 400);
    houseShape(c, 1450, -270, 290, 172, M, Y);
    lettering(c, "MARINERS", 1595, -196, 58, Y, "Georgia", 0, 250);
    lettering(c, "INN", 1595, -146, 54, Y, "Georgia");
    rect(c, 1470, -296, 250, 9, "#16162e");
    const far = [ 2330, -372 ], f = [ [ -40, -258 ], ...top.slice(1), far ];
    poly(c, "#16162e", ...f.flatMap(([x, y]) => [ x, y - 44 ]), ...f.slice().reverse().flatMap(([x, y]) => [ x, y + 8 ]));
    poly(c, R, ...f.flatMap(([x, y]) => [ x, y - 38 ]), ...f.slice().reverse().flatMap(([x, y]) => [ x, y ]));
    poly(c, "#ff7a6a", ...f.flatMap(([x, y]) => [ x, y - 38 ]), ...f.slice().reverse().flatMap(([x, y]) => [ x, y - 29 ]));
    for (const [x, y] of [ [ 120, -262 ], [ 760, -302 ], [ 1370, -296 ], [ 1880, -330 ] ]) floodlight(c, x, y);
    for (const [x, y] of [ [ 216, -196 ], [ 716, -200 ], [ 980, -206 ], [ 1840, -230 ], [ 2010, -240 ] ]) basket(c, x, y);
  });
  wash(c, 330, .18);
  picnic(c, 1690);
  rect(c, 172, 226, 20, 226, "#16162e");
  rect(c, 175, 226, 13, 226, "#7a4a34");
  rect(c, 118, 104, 128, 134, "#16162e");
  rect(c, 126, 112, 112, 118, R);
  rect(c, 126, 112, 112, 5, "#ff8a7a");
  lettering(c, "The", 182, 131, 32, "#ffffff");
  lettering(c, "Mariners", 182, 156, 33, "#ffffff", "Jersey 15", 0, 106);
  lettering(c, "Inn", 182, 181, 32, "#ffffff");
  mark(c, "#ffffff", 5, 182, 198, 182, 222);
  mark(c, "#ffffff", 5, 170, 212, 176, 222, 182, 224, 188, 222, 194, 212);
  ironWall(c, 16, 780, 3);
  ironWall(c, 1190, 570, 2);
}

function hatchback(c, x, y, k, col) {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  const O = "#0a0c22";
  poly(c, O, -6, -40, 8, -108, 96, -122, 160, -196, 360, -200, 430, -122, 452, -100, 452, -30, -6, -30);
  poly(c, col, 4, -44, 16, -100, 100, -114, 166, -188, 354, -192, 420, -116, 442, -96, 442, -38, 4, -38);
  poly(c, "#4a7ac0", 122, -118, 172, -178, 246, -180, 246, -118);
  poly(c, "#4a7ac0", 260, -118, 260, -180, 346, -182, 396, -118);
  rect(c, 10, -100, 426, 8, shade(col, .4));
  rect(c, 4, -58, 438, 20, shade(col, -.4));
  rect(c, 4, -92, 26, 18, "#fff4dc");
  rect(c, 424, -92, 18, 22, "#ff3a3a");
  for (const a of [ 92, 354 ]) {
    dot(c, a, -36, 42, O);
    dot(c, a, -36, 22, "#8a8caa");
  }
  c.restore();
}

function theGarage(c, W) {
  tarmac(c, W);
  const G = "#10c060", L = "#a8e83a", D = "#24243f";
  for (const [x, h] of [ [ 60, 330 ], [ 420, 360 ], [ 1230, 350 ], [ 1590, 380 ] ]) tree(c, x, 400, h, "#16283c");
  for (let i = 0; i < 260; i++) dot(c, speck(i, 3.3) * W, 170 + speck(i, 8.8) * 170, 17, i % 3 ? "#143c3a" : "#1c5a40");
  setBack(c, 0, .52, () => {
    palisade(c, -20, 3240, -190 + 0, "#5a6284");
    rect(c, 0, -30, 3240, 30, "#33304e");
    rect(c, 560, -372, 1980, 372, "#16162e");
    rect(c, 566, -366, 1968, 92, "#33304e");
    lettering(c, "WESTVALE GARAGE", 1360, -318, 84, L, "Jersey 15", 0, 580);
    lettering(c, "OPEN LATE", 2040, -318, 76, "#ffffff");
    rect(c, 566, -270, 250, 270, "#e4e4ec");
    for (let i = 0; i < 9; i++) rect(c, 566 + i * 28, -270, 5, 270, "#a8a8c4");
    lettering(c, "24", 690, -178, 110, G);
    lettering(c, "hours-ish", 690, -110, 56, D);
    bricks(c, 820, -270, 1714, 270, [ "#a04c3c", "#8a403a", "#b45c46", "#d08058" ], "#4a2434");
    rect(c, 850, -256, 210, 256, D);
    for (const x of [ 860, 958 ]) {
      rect(c, x, -246, 92, 246, grad(c, -246, 0, "#f4fff4", "#a8e8c8"));
      rect(c, x + 10, -140, 72, 8, D);
    }
    glow(c, 955, -130, 240, "#e8fff0", .35);
    for (const [x, w] of [ [ 1110, 420 ], [ 1590, 420 ], [ 2070, 420 ] ]) {
      rect(c, x - 8, -248, w + 16, 172, "#ffffff");
      rect(c, x, -240, w, 156, grad(c, -240, -84, "#f4ffe0", "#b8f0c0"));
      for (let j = 0; j < 2; j++) {
        rect(c, x, -166 + j * 70, w, 8, "#4a5a88");
        for (let i = 0; i < w / 30; i++) rect(c, x + 5 + i * 30, -210 + j * 70 + (i + j) % 3 * 6, 21, 44 - (i + j) % 3 * 6, [ "#d8323e", "#ffc145", "#4fa8e0", "#ff6db6", "#1f8a58" ][(i * 3 + j) % 5]);
      }
      rect(c, x + w / 2 - 5, -248, 10, 172, "#ffffff");
    }
    houseShape(c, 1730, -232, 150, 110, "#ffd23a", D);
    lettering(c, "HOT", 1805, -178, 46, "#b01020");
    lettering(c, "PASTIES", 1805, -146, 42, "#b01020", "Jersey 15", 0, 132);
    for (const x of [ 1020, 1700, 2380 ]) {
      rect(c, x - 200, -16, 400, 22, "#8a8caa");
      rect(c, x - 200, -16, 400, 6, "#dbdbf0");
      rect(c, x - 32, -540, 64, 526, "#16162e");
      rect(c, x - 25, -540, 50, 524, "#f4f4ff");
      rect(c, x + 8, -540, 17, 524, "#a8a8c4");
      rect(c, x - 25, -540, 50, 190, G);
      rect(c, x - 25, -540, 14, 190, "#5ad88a");
      for (const a of [ -160, 70 ]) {
        rect(c, x + a - 6, -236, 104, 222, "#16162e");
        rect(c, x + a, -230, 92, 212, "#f4f4ff");
        rect(c, x + a, -230, 92, 44, G);
        rect(c, x + a + 12, -172, 68, 44, "#16162e");
        rect(c, x + a + 18, -164, 40, 10, "#7dff8a");
        rect(c, x + a + 18, -146, 52, 10, "#7dff8a");
        rect(c, x + a, -62, 92, 44, L);
        mark(c, "#16162e", 10, x + a + 94, -150, x + a + 122, -90, x + a + 94, -44);
      }
    }
    rect(c, 590, -520, 2110, 26, "#33304e");
    for (let x = 760; x < 2560; x += 330) {
      rect(c, x, -512, 130, 14, "#ffffff");
      glow(c, x + 65, -420, 330, "#e8fff0", .3);
    }
    rect(c, 570, -606, 2150, 92, "#16162e");
    rect(c, 578, -598, 2134, 76, "#ffffff");
    rect(c, 578, -582, 2134, 50, G);
    rect(c, 578, -564, 2134, 12, L);
    rect(c, 2762, -600, 386, 426, "#16162e");
    rect(c, 2770, -592, 370, 410, G);
    rect(c, 2770, -592, 370, 150, "#ffffff");
    lettering(c, "WESTVALE", 2955, -546, 80, "#0a7a3c", "Jersey 15", 0, 330);
    lettering(c, "GARAGE", 2955, -486, 80, "#0a7a3c");
    [ [ "Petrol", "Dear" ], [ "Diesel", "Dearer" ], [ "Pasty", "99p" ] ].forEach(([a, b], i) => {
      rect(c, 2952, -432 + i * 82, 180, 70, "#16162e");
      lettering(c, a, 2862, -396 + i * 82, 66, "#ffffff", "Jersey 15", 0, 164);
      lettering(c, b, 3042, -396 + i * 82, 66, "#ffdb49", "Jersey 15", 0, 166);
    });
    for (const x of [ 2820, 3060 ]) {
      rect(c, x - 6, -182, 42, 182, "#16162e");
      rect(c, x, -182, 30, 182, "#f4f4ff");
    }
  });
  hatchback(c, 34, 436, .6, "#b8203a");
  wash(c, 340, .16);
  bricks(c, 1130, 386, 480, 66, PIER, "#4a1c30");
  for (let x = 1130; x < 1606; x += 22) rect(c, x, 376, 14, 11, "#c86a50");
  rect(c, 1130, 386, 480, 4, "#3a1430");
  bricks(c, 1104, 350, 40, 102, PIER, "#4a1c30");
  rect(c, 1098, 340, 52, 11, "#c86a50");
  for (const [x, a] of [ [ 276, -.06 ], [ 336, -.1 ] ]) {
    c.save();
    c.translate(x, 452);
    c.rotate(a);
    rect(c, -7, -300, 14, 300, "#16162e");
    rect(c, -4, -300, 8, 300, "#b6b6db");
    if (a < -.09) {
      rect(c, -26, -300, 52, 92, "#16162e");
      rect(c, -23, -297, 46, 86, "#f4f4ff");
      dot(c, 0, -272, 19, "#d8202e");
      dot(c, 0, -272, 12, "#f4f4ff");
      lettering(c, "END", 0, -230, 28, D);
    }
    c.restore();
  }
  nameplate(c, 1230, 372, [ "RICHARD", "HESKETH DRIVE" ], 214);
}

function courses(c, tones, joint, seed, H, W, ...p) {
  c.save();
  poly(c, joint, ...p);
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.clip();
  const xs = p.filter((_, i) => !(i % 2)), ys = p.filter((_, i) => i % 2), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let n = seed;
  for (let y = y0; y < y1; y += H) for (let x = x0 - speck(++n, 4.1) * W; x < x1; ) {
    const w = W * (.6 + speck(++n, 7.7) * .8), t = tones[speck(n, 2.9) * tones.length | 0];
    rect(c, x, y, w - 4, H - 4, t);
    rect(c, x, y, w - 4, 4, shade(t, .22));
    x += w;
  }
  c.restore();
}

function pigeonHouse(c, W) {
  verge(c, W, 340);
  bricks(c, 0, 300, W, 62, PIER, "#4a1c30");
  rect(c, 0, 294, W, 8, "#c86a50");
  tree(c, 540, 340, 380, "#16283c");
  for (let i = 0; i < 90; i++) dot(c, 470 + speck(i, 6.1) * 150, 90 + speck(i, 2.3) * 190, 18, i % 3 ? "#143c3a" : "#1c5a40");
  railings(c, 0, 150, 262);
  poly(c, "#5a5a80", 110, 452, 170, 408, 440, 408, 500, 452);
  for (let i = 0; i < 9; i++) mark(c, "#33335a", 3, 180 + i * 32, 408, 118 + i * 47, 452);
  mark(c, "#33335a", 3, 142, 428, 470, 428);
  glow(c, 330, 420, 200, "#ffc868", .4);
  setBack(c, 300, .68, () => {
    const dark = [ "#a84a34", "#94402e", "#b85a3c", "#8a4a3a" ], lit = [ "#e08a50", "#d07844", "#c86a40", "#eea060", "#b85a3c" ], J = "#5a2430";
    mark(c, "#16162e", 11, 4, -500, 4, -720);
    mark(c, "#b6b6db", 5, 4, -500, 4, -720);
    poly(c, "#16162e", -142, 6, -142, -100, -124, -106, -104, -446, -124, -452, -124, -474, -98, -480, -96, -526, 98, -526, 100, -480, 128, -474, 128, -452, 106, -446, 124, -106, 142, -100, 142, 6);
    courses(c, dark, J, 5, 21, 40, -117, -100, -98, -446, -20, -446, -34, -100);
    courses(c, lit, J, 60, 21, 46, -34, -100, -20, -446, 99, -446, 117, -100);
    courses(c, dark, J, 100, 25, 48, -136, 0, -136, -100, -34, -100, -34, 0);
    courses(c, lit, J, 140, 25, 54, -34, 0, -34, -100, 136, -100, 136, 0);
    rect(c, -92, -404, 44, 92, "#5a2430");
    rect(c, -88, -400, 36, 84, "#d89a62");
    rect(c, -98, -290, 52, 160, "#5a2430");
    rect(c, -94, -286, 44, 152, "#d89a62");
    c.fillStyle = "#5a2430";
    c.beginPath();
    c.arc(-86, -44, 36, Math.PI, 0);
    c.rect(-122, -44, 72, 44);
    c.fill();
    c.fillStyle = "#d89a62";
    c.beginPath();
    c.arc(-86, -42, 25, Math.PI, 0);
    c.rect(-111, -42, 50, 42);
    c.fill();
    rect(c, -104, -64, 34, 26, "#24243f");
    rect(c, -90, -40, 6, 40, "#24243f");
    rect(c, -118, -470, 240, 16, "#e8a870");
    rect(c, -118, -470, 98, 16, "#b85a3c");
    rect(c, -118, -456, 240, 6, J);
    for (let x = -8; x < 104; x += 26) rect(c, x, -452, 13, 16, "#d07844");
    for (let x = -98; x < -26; x += 26) rect(c, x, -452, 13, 16, "#94402e");
    courses(c, dark, J, 200, 23, 40, -90, -474, -90, -512, -18, -520, -18, -474);
    courses(c, lit, J, 220, 23, 46, -18, -474, -18, -520, 60, -514, 92, -518, 92, -474);
    for (let i = 0; i < 16; i++) rect(c, -80 + i * 11, -474 - i * 7 % 24, 9, 5, "#5a9a4a");
    mark(c, J, 4, -34, 0, -34, -100, -20, -446);
    for (const [x, f] of [ [ -70, 1 ], [ 40, -1 ], [ 74, 1 ] ]) {
      c.save();
      c.translate(x, -518);
      c.scale(f, 1);
      c.fillStyle = "#b6b6db";
      c.beginPath();
      c.ellipse(0, -11, 17, 10, -.2, 0, TAU);
      c.fill();
      dot(c, 14, -23, 7, "#8a8caa");
      rect(c, 20, -24, 7, 4, "#ffc145");
      poly(c, "#6d6d92", -30, -6, -10, -16, -10, -4);
      c.restore();
    }
  }, 436);
  for (let i = 0; i < 46; i++) rect(c, 160 + i * 47 % 300, 430 + i * 13 % 9, 5, 4, "#2fae5c");
}

const fantailBird = (c, x, y, k = 1) => {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  for (let i = -3; i <= 3; i++) mark(c, "#ffffff", 9, -2, 8, -8 + Math.sin(i * .36) * 32, 8 - Math.cos(i * .36) * 36);
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.ellipse(8, 10, 17, 12, 0, 0, TAU);
  c.fill();
  dot(c, 24, -4, 8, "#ffffff");
  rect(c, 30, -5, 8, 5, "#ffc145");
  c.restore();
};

function theFantail(c, W) {
  tarmac(c, W);
  const N = "#1c3c9c", CR = "#ecc890", M = "#8c1c34", Y = "#ffe2a0", BR = [ "#a84c38", "#8e4036", "#bc5c44", "#dc8658" ];
  setBack(c, 90, .64, () => {
    bricks(c, 210, -462, 1060, 190, BR, "#4a2434");
    poly(c, "#4a4060", 250, -620, 1440, -620, 1290, -452, 170, -452);
    for (let y = -606; y < -456; y += 17) rect(c, 190, y, 1160, 4, "#2c2848");
    rect(c, 170, -458, 1130, 13, "#24243f");
    for (const [x, k] of [ [ 330, "#ffd070" ], [ 600, "" ], [ 840, "#ffb84a" ], [ 1060, "#7fc4ff" ] ]) upvc(c, x, -430, 124, 74, k, 1);
    c.save();
    c.beginPath();
    c.moveTo(1250, -270);
    c.lineTo(1250, -470);
    c.lineTo(1500, -640);
    c.lineTo(1750, -470);
    c.lineTo(1750, -270);
    c.clip();
    bricks(c, 1250, -640, 500, 370, BR, "#4a2434");
    c.restore();
    mark(c, "#24243f", 20, 1232, -462, 1500, -644);
    mark(c, "#24243f", 20, 1500, -644, 1768, -462);
    rect(c, 1310, -470, 380, 84, "#16162e");
    rect(c, 1317, -463, 366, 70, M);
    lettering(c, "THE FANTAIL", 1500, -426, 62, Y, "Georgia", 0, 330);
    glow(c, 1500, -470, 200, "#fff4c8", .3);
    const band = (x, w, y) => {
      poly(c, "#16162e", x - 26, y - 58, x + w + 26, y - 58, x + w + 5, y + 8, x - 5, y + 8);
      poly(c, N, x - 20, y - 52, x + w + 20, y - 52, x + w, y, x, y);
      poly(c, "#5a86f0", x - 20, y - 52, x + w + 20, y - 52, x + w + 17, y - 43, x - 17, y - 43);
      for (let i = 60; i < w; i += 90) mark(c, "#122a78", 4, x + i, y - 44, x + i, y);
      rect(c, x, y, w, 15, "#ffffff");
      rect(c, x, y + 15, w, 8, "#a87850");
    };
    const wall = (x, w, y) => {
      rect(c, x, y, w, -y, grad(c, y, 0, "#ffcc88", "#f0b468", "#d8944c"));
      rect(c, x, -20, w, 20, "#33304e");
    };
    wall(0, 440, -290);
    rect(c, 0, -290, 440, 290, "rgba(70,20,40,.4)");
    rect(c, 170, -240, 200, 240, "#16162e");
    for (const x of [ 178, 274 ]) {
      rect(c, x, -232, 88, 232, N);
      rect(c, x + 16, -210, 56, 84, "#ffd98a");
      rect(c, x + 16, -108, 56, 88, "#122a78");
    }
    glow(c, 270, -150, 210, "#ffdb8a", .4);
    rect(c, -16, -262, 470, 18, "#ffffff");
    rect(c, -16, -246, 470, 7, "#8a8caa");
    for (const x of [ -4, 128, 430 ]) {
      rect(c, x - 3, -244, 18, 244, "#16162e");
      rect(c, x, -244, 11, 244, "#ffffff");
    }
    band(0, 440, -292);
    wall(1300, 350, -296);
    wall(1650, 640, -280);
    wall(440, 860, -326);
    rect(c, 1290, -300, 10, 300, "#a87850");
    rect(c, 1650, -280, 9, 280, "#a87850");
    barWindow(c, 500, -258, 740, 176, 10, 3);
    band(1650, 640, -282);
    band(1300, 350, -298);
    band(440, 860, -328);
    for (const x of [ 600, 880, 1160 ]) basket(c, x, -262, [ "#ffffff", "#ffffff", "#ff8ac0" ]);
    rect(c, 1410, -262, 130, 206, "#16162e");
    rect(c, 1416, -256, 118, 194, N);
    rect(c, 1424, -248, 102, 178, M);
    fantailBird(c, 1470, -204, 1);
    lettering(c, "Darts", 1475, -146, 44, Y);
    lettering(c, "Pool", 1475, -114, 44, Y);
    lettering(c, "Pies", 1475, -84, 44, Y);
    rect(c, 1730, -236, 480, 96, "#16162e");
    rect(c, 1737, -229, 466, 82, N);
    rect(c, 1746, -220, 448, 64, M);
    lettering(c, "FANTAIL", 1970, -186, 72, Y, "Georgia", 0, 280);
    fantailBird(c, 1782, -192, .8);
    fantailBird(c, 2152, -192, .8);
    floodlight(c, 1970, -262);
    floodlight(c, 1475, -282);
    rect(c, 1690, -258, 13, 240, "#122a78");
  });
  wash(c, 340, .16);
  picnic(c, 470);
  picnic(c, 640);
  poly(c, "#4a1c30", 760, 452, 820, 384, 1440, 384, 1440, 452);
  bricks(c, 820, 384, 620, 68, PIER, "#4a1c30");
  for (let i = 0; i < 4; i++) bricks(c, 760 + i * 15, 437 - i * 17, 62 - i * 15, 17, PIER, "#4a1c30");
  rect(c, 816, 376, 628, 9, "#e0a080");
  nameplate(c, 1e3, 398, "INGOE LANE", 190);
  rect(c, 1500, 250, 22, 202, "#16162e");
  rect(c, 1504, 250, 14, 202, "#8c3a34");
  for (const x of [ 1468, 1546 ]) {
    rect(c, x, 116, 11, 120, "#16162e");
    rect(c, x + 3, 116, 5, 120, "#5a86f0");
  }
  mark(c, "#16162e", 11, 1474, 234, 1490, 254, 1511, 256, 1532, 254, 1551, 234);
  rect(c, 1456, 104, 114, 15, "#16162e");
  rect(c, 1460, 107, 106, 7, "#8c3a34");
  rect(c, 1478, 268, 68, 62, "#16162e");
  rect(c, 1482, 272, 60, 54, "#4ae88a");
  for (let i = 0; i < 4; i++) rect(c, 1489, 279 + i * 11, 44 - i % 2 * 12, 5, "#1c5a40");
  for (const [x, w] of [ [ 1586, 88 ], [ 1690, 96 ] ]) {
    rect(c, x, 306, w, 146, "#0a0c22");
    rect(c, x + 4, 312, w - 8, 136, "#1c5a4c");
    rect(c, x + 4, 312, 8, 136, "#2c806a");
    rect(c, x - 4, 302, w + 8, 12, "#0a0c22");
    rect(c, x - 1, 304, w + 2, 6, "#4aa88c");
    rect(c, x + w / 2 - 2, 322, 4, 122, "#0a0c22");
  }
}

function terraceA(c) {
  const W = "#ffd070", B = "#7fc4ff", A = "#ffb84a";
  home(c, 0, () => {
    roofRun(c, 0, 900, 0, 1, [ [ 70, 1 ], [ 286, 0 ], [ 352, -1 ], [ 640, 1 ] ]);
    house(c, 0, 300, {
      up: "cream",
      wins: [ [ 26, 28, "" ], [ 112, 28, W ], [ 204, 62, A ] ],
      vents: [ 84, 172 ],
      win: [ 96, 62, A ],
      cover: [ "slab", 84, 164 ],
      door: [ 180, "#f4f4f4", 2 ],
      lamp: 254,
      pipe: "#24243f",
      pass: 24
    });
    house(c, 300, 300, {
      up: "rose",
      low: "butter",
      wins: [ [ 24, 28, B ], [ 116, 28, "" ], [ 200, 66, "" ] ],
      vents: [ 66, 160 ],
      win: [ 76, 60, W ],
      cover: [ "tiled", 62, 158 ],
      door: [ 152, "#f4f4f4", 0 ],
      baskets: [ 74, 216 ],
      lamp: 236,
      pipe: "#24243f",
      dish: 280
    });
    house(c, 600, 300, {
      up: "grey",
      brickSill: 1,
      wins: [ [ 28, 62, W ], [ 130, 28, "" ], [ 226, 28, B ] ],
      vents: [ 104, 200 ],
      win: [ 98, 66, B ],
      cover: [ "tiled", 22, 160 ],
      door: [ 36, "#24304e", 1 ],
      lamp: 192,
      pipe: "#e6e6f6",
      dish: 276
    });
    nightfall(c, 160);
  });
  garden(c, 0, 1575);
  fronts(c, 0, () => {
    FRONT.wall(c, 0, 150);
    pier(c, 150, "ball");
    FRONT.gate(c, 186, 66);
    pier(c, 254, "ball");
    FRONT.capped(c, 288, 90);
    FRONT.gate(c, 414, 128);
    pier(c, 380, 1);
    pier(c, 544, 1);
    FRONT.posts(c, 580, 180);
    pier(c, 760, 1);
    FRONT.gate(c, 796, 64, "#24243f");
    pier(c, 862, 1);
  });
  binsOut(c, 60, 452, 1, "maroon", "grey");
  binsOut(c, 588, 452, 1, "blue");
  binsOut(c, 1130, 452, 1, "grey", "maroon");
}

function gapRow(c) {
  const W = "#ffd070", B = "#7fc4ff", A = "#ffb84a";
  rect(c, 0, 360, 620, 90, "#1d4a44");
  for (let i = 0; i < 130; i++) rect(c, i * 97 % 620, 362 + i * 37 % 80, 4, 3, i % 3 ? "#246d49" : "#1a4a40");
  c.save();
  c.translate(34, 366);
  c.scale(.62, .62);
  c.translate(0, -SILL);
  GR = .8;
  roofRun(c, 0, 900, 1, 1, [ [ 70, 1 ], [ 330, -1 ], [ 600, 1 ] ]);
  house(c, 0, 300, {
    up: "butter",
    wins: [ [ 26, 28, W ], [ 112, 28, "" ], [ 204, 62, A ] ],
    win: [ 96, 62, B ],
    cover: [ "slab", 84, 164 ],
    door: [ 180, "#f4f4f4", 2 ],
    pipe: "#24243f"
  });
  house(c, 300, 300, {
    up: "grey",
    low: "stone",
    wins: [ [ 24, 28, "" ], [ 116, 28, W ], [ 200, 66, W ] ],
    win: [ 76, 60, "" ],
    cover: [ "tiled", 62, 158 ],
    door: [ 152, "#8c2434", 0 ],
    pipe: "#e6e6f6"
  });
  house(c, 600, 300, {
    up: "cream",
    wins: [ [ 28, 62, B ], [ 130, 28, "" ], [ 226, 28, W ] ],
    win: [ 98, 66, A ],
    cover: [ "tiled", 22, 160 ],
    door: [ 36, "#f4f4f4", 1 ],
    pipe: "#a83a3a"
  });
  nightfall(c, 160);
  c.restore();
  GR = 1.6;
  rect(c, 0, 366, 620, 6, "#49496d");
  rect(c, 0, 372, 620, 12, "#24243f");
  sideRoad(c, 440, 130);
  fronts(c, 0, () => {
    FRONT.wall(c, 0, 210);
    pier(c, 210, 1);
  });
  busStop(c, 24);
}

function terraceB(c) {
  const W = "#ffd070", B = "#7fc4ff", A = "#ffb84a";
  home(c, 0, () => {
    roofRun(c, 40, 760, 1, 1, [ [ 60, 1 ], [ 318, -1 ], [ 560, 1 ] ]);
    conifer(c, -10, 44, 250);
    house(c, 40, 250, {
      up: "grey",
      low: "rose",
      wins: [ [ 28, 28, W ], [ 104, 28, "" ], [ 174, 52, B ] ],
      vents: [ 74, 150 ],
      win: [ 84, 58, W ],
      cover: [ "slab", 70, 164 ],
      door: [ 164, "#8c2434", 1 ],
      lamp: 234,
      dish: 236
    });
    house(c, 290, 260, {
      up: "butter",
      wins: [ [ 24, 60, A ], [ 120, 28, B ], [ 200, 28, "" ] ],
      vents: [ 100, 176 ],
      win: [ 92, 60, "" ],
      cover: [ "tiled", 78, 160 ],
      door: [ 168, "#f4f4f4", 0 ],
      baskets: [ 90, 236 ],
      pipe: "#e6e6f6",
      pass: 18
    });
    house(c, 550, 250, {
      up: "stone",
      low: "cream",
      wins: [ [ 26, 28, "" ], [ 96, 28, W ], [ 166, 56, W ] ],
      vents: [ 70, 142 ],
      win: [ 28, 62, A ],
      cover: [ "slab", 14, 156 ],
      door: [ 104, "#f4f4f4", 2 ],
      lamp: 178,
      pipe: "#a83a3a"
    });
    rect(c, 800, 300, 60, 106, "#4a2430");
    for (let i = 0; i < 6; i++) rect(c, 802 + i * 11, 302, 8, 104, i % 2 ? "#6d3a3c" : "#7c443c");
    nightfall(c, 160);
  });
  garden(c, 0, 1491);
  fronts(c, 0, () => {
    FRONT.hedge(c, 0, 130);
    pier(c, 130, 1);
    FRONT.gate(c, 166, 72, "#24243f");
    pier(c, 240, 1);
    FRONT.posts(c, 276, 160);
    pier(c, 436, "ball");
    FRONT.gate(c, 472, 70);
    pier(c, 544, "ball");
    FRONT.capped(c, 580, 66);
    FRONT.gate(c, 648, 84);
    pier(c, 734, 1);
    FRONT.wall(c, 768, 84);
  });
  binsOut(c, 90, 452, 1, "maroon", "blue");
  binsOut(c, 1070, 452, 1, "maroon", "grey", "blue");
}

const hedgeEnd = c => {
  rect(c, 0, 210, 130, 230, "#4a2430");
  for (let i = 0; i < 7; i++) rect(c, 3 + i * 19, 214, 15, 226, i % 2 ? "#6d3a3c" : "#7c443c");
  conifer(c, 18, 96, 150);
  garden(c, 0, 130);
  fronts(c, 0, () => FRONT.wall(c, 0, 76));
};

const lay = (route, more) => {
  const m = {
    blocks: [],
    glows: [],
    roads: [],
    cages: [],
    places: [],
    posts: [],
    setts: [],
    ...more
  };
  let x = 0;
  for (const [w, paint, lights = [], o = {}] of route) {
    m.blocks.push([ x, w, c => paint(c, w) ]);
    for (const g of lights) m.glows.push([ x + g[0], g[1], g[2] ]);
    if (o.place) m.places.push([ x + (o.from || 0), ...o.place ]);
    if (o.road) m.roads.push([ x + o.road[0], o.road[1] ]);
    if (o.cage) m.cages.push([ x + o.cage[0], o.cage[1] ]);
    if (o.setts) m.setts.push([ x - 30, x + w - 20 ]);
    for (const p of o.posts || []) m.posts.push([ x + p[0], p[1] ]);
    x += w;
  }
  m.len = x;
  m.lamps = Array.from({
    length: Math.ceil(x / 694)
  }, (_, i) => 336 + i * 694).filter(l => l < x && !(more.noLamp || []).some(r => l > r[0] && l < r[1]) && !m.roads.some(r => l > r[0] - 60 && l < r[0] + r[1] + 40));
  return m;
};

const cutThrough = (c, w) => {
  verge(c, w);
  sideRoad(c, 24, 150);
};

const MAPS = [ lay([ [ 900, platform, [ [ 92, 140, "#ffe2a0" ], [ 270, 160, "#ffd98a" ], [ 700, 60, "#fff4dc" ] ], {
  place: [ "Kirkby", "You can smell the chips" ]
} ], [ 760, stationFront, [ [ 160, 90, "#ffe2a0" ], [ 540, 110, "#ffd98a" ] ], {
  setts: 1,
  posts: [ [ 230, "beacon" ], [ 630, "beacon" ] ]
} ], [ 130, hedgeEnd ], [ 1575, terraceA, [ [ 168, 90, "#ffb84a" ], [ 402, 75, "#ffc868" ], [ 648, 105, "#ffd070" ], [ 892, 75, "#ffc868" ], [ 1225, 105, "#7fc4ff" ], [ 1365, 75, "#ffc868" ] ], {
  place: [ "Westvale", "Home turf" ]
} ], [ 230, cutThrough, [], {
  road: [ 30, 170 ]
} ], [ 1800, theMainey, [ [ 440, 200, "#ffc868" ], [ 760, 130, "#ffb84a" ], [ 1140, 170, "#ff6d4a" ] ], {
  place: [ "The Mainey", "No time for a pint" ],
  from: -60
} ], [ 620, gapRow, [ [ 35, 230, "#ffdb49" ], [ 163, 90, "#ffd070" ], [ 393, 80, "#7fc4ff" ] ], {
  road: [ 445, 150 ],
  cage: [ 25, 400 ]
} ], [ 1491, terraceB, [ [ 105, 105, "#ffd070" ], [ 350, 90, "#ffc868" ], [ 647, 120, "#ffb84a" ], [ 997, 120, "#ffb84a" ] ] ], [ 1650, theGarage, [ [ 330, 240, "#e8fff0" ], [ 700, 260, "#7dff8a" ], [ 1080, 200, "#e8fff0" ], [ 1440, 120, "#7dff8a" ] ], {
  place: [ "Westvale Garage", "Pasties do not count" ],
  from: -60
} ], [ 620, pigeonHouse, [ [ 230, 120, "#ffc868" ] ], {
  place: [ "Pigeon House", "Nobody in" ],
  from: -20
} ], [ 1800, theFantail, [ [ 190, 120, "#7fc4ff" ], [ 480, 380, "#ffdb8a" ], [ 1200, 200, "#ff8a6a" ] ], {
  place: [ "The Fantail", "Still no time for one" ],
  from: 60
} ], [ 230, cutThrough, [], {
  road: [ 30, 170 ]
} ], [ 1560, thePub, [ [ 60, 190, "#ffb84a" ], [ 530, 130, "#ffc868" ], [ 730, 340, "#ffdb8a" ], [ 1320, 130, "#cfe8ff" ] ], {
  place: [ "Johnny Todd", "Last pub. Keep walking" ],
  from: -40
} ], [ 1704, woksParade, [ [ 24, 110, "#6d92db" ], [ 174, 110, "#6d92db" ], [ 324, 100, "#6d92db" ], [ 474, 170, "#ffc860" ], [ 514, 380, "#ff5a4a" ], [ 664, 100, "#fff0b8" ], [ 1104, 180, "#7fb0d8" ], [ 1314, 90, "#bfe0f4" ], [ 1424, 180, "#ff6db6" ] ], {
  setts: 1,
  place: [ "Woks Cooking", "And there is a queue" ],
  posts: [ 94, 374, 1034, 1314, 1594 ].map(x => [ x, "rust" ])
} ] ], {
  zebra: [ 1170, 320 ],
  tunes: [ 4240, 250 ],
  noLamp: [ [ 13870, 14280 ] ]
}) ];

let MAP = MAPS[0];

const STREET = {
  far(c) {
    rect(c, 0, 0, 1400, 460, grad(c, 0, 440, "#0b1030", "#1b1f5a", "#43307a", "#7c3f74"));
    for (let i = 0; i < 60; i++) dot(c, i * 211 % 1400, i * 67 % 170, i % 5 ? 1.1 : 2, "#8fa8e8");
    clouds(c, [ "#141a48", "#232764", "#38347c", "#51408c" ], 30, 240);
    glow(c, 240, 420, 260, "#ff8a5a", .3);
    glow(c, 1040, 430, 300, "#ff6fa8", .25);
    for (const [x, w, h] of [ [ 150, 190, 300 ], [ 380, 150, 270 ], [ 860, 200, 310 ], [ 1180, 170, 280 ] ]) {
      const y = 440 - h;
      rect(c, x, y, w, h, "#1a2052");
      rect(c, x + w - 26, y, 26, h, "#11153c");
      rect(c, x - 4, y - 6, w + 8, 8, "#2b3474");
      rect(c, x + w * .4, y - 26, 34, 22, "#151a44");
      for (let j = 0; j < 7; j++) {
        rect(c, x, y + 32 + j * 38, w - 26, 4, "#333c80");
        for (let i = 0; i < (w - 40) / 26; i++) {
          const n = i * 13 + j * 29 + x;
          rect(c, x + 10 + i * 26, y + 12 + j * 38, 15, 17, n % 5 < 2 ? [ "#ffc868", "#ffe2a0", "#8fd0ff" ][n % 3] : "#0d1136");
        }
      }
    }
    for (let i = 0; i < 13; i++) {
      const x = i * 112 - 20, y = 356 + i * 37 % 22;
      poly(c, "#0d1138", x, 460, x, y + 26, x + 56, y, x + 112, y + 26, x + 112, 460);
      rect(c, x + 78, y - 12, 14, 30, "#0d1138");
      if (i % 3) {
        rect(c, x + 26, y + 40, 14, 16, "#ffc868");
      }
    }
  },
  seg: i => c => {
    for (const [x, w, paint] of MAP.blocks) if (x < (i + 1) * 1400 && x + w > i * 1400) {
      c.save();
      c.translate(x - i * 1400, 0);
      c.beginPath();
      c.rect(0, 0, w, 460);
      c.clip();
      GR = 1.6;
      paint(c);
      GR = 1;
      c.restore();
    }
  },
  shine: i => MAP.glows.filter(g => g[0] + g[1] > i * 1400 && g[0] < i * 1400 + 1400).map(([x, w, k]) => [ x - i * 1400, w, k ]),
  ground: i => Object.assign(c => {
    const L = STREET.shine(i);
    if (!L.length) L.push([ 600, 60, "#6d92db" ]);
    rect(c, 0, 440, 1400, 200, "#000024");
    const rows = [ 448, 466, 488, 515, 547, 584, 606 ], sk = y => (y - 448) * .34;
    for (let j = 0; j < 6; j++) for (let k = -2; k < 26; k++) {
      const x = k * 60 + (j & 1) * 30, a = rows[j], b = rows[j + 1], at = i * 1400 + x, n = Math.abs(k * 73 + j * 151 + i * 37) % 9, setts = MAP.setts.some(r => at > r[0] && at < r[1]), tone = n < 2 ? "#242449" : "#002449", edge = n === 4 ? "#4992b6" : "#24496d", m = (a + b) / 2;
      const slab = (x0, x1, y0, y1, t) => {
        poly(c, t, x + x0 + 3 - sk(y0), y0 + 2.6, x + x1 - sk(y0), y0 + 2.6, x + x1 - sk(y1), y1, x + x0 + 3 - sk(y1), y1);
        rect(c, x + x0 + 5 - sk(y0), y0 + 2.6, (x1 - x0) * .7, 2.5, edge);
      };
      if (setts) {
        slab(0, 30, a, m, tone);
        slab(30, 60, a, m, "#002449");
        slab(-15, 15, m, b, "#002449");
        slab(15, 45, m, b, tone);
      } else slab(0, 60, a, b, tone);
      if (n === 7) {
        const gx = x + 24 - sk(m), gy = m + 2;
        rect(c, gx, gy, 10, 2.5, "#6db6ff");
        rect(c, gx + 15, gy, 5, 2.5, "#6db6ff");
        rect(c, gx - 3, gy + 2.5, 3, 2.5, "#24496d");
      }
    }
    rect(c, 0, 440, 1400, 11, "#000000");
    for (const [x, w, k] of L) for (let y = 454, n = 0; y < 560; y += 10, n++) {
      const ww = w * (.5 - n * .03) * (.5 + n * 37 % 10 * .05), at = x + w / 2 - ww / 2 + Math.sin(n * 1.9) * w * .16;
      c.globalAlpha = n < 4 ? .75 : .45;
      rect(c, at, y, ww * .62, 2.5, k);
      rect(c, at + ww * .74, y, ww * .2, 2.5, k);
    }
    c.globalAlpha = 1;
    const X0 = i * 1400, white = "#dbdbf0", gold = "#ffc62e";
    for (const [rx, rw] of MAP.roads) {
      const x = rx - X0;
      if (x > 1500 || x + rw < -120) continue;
      poly(c, "#242424", x, 446, x + rw, 446, x + rw - 53, 640, x - 53, 640);
      for (let k = 0; k < 70; k++) {
        const y = 452 + k * 41 % 150;
        rect(c, x - sk(y) + 6 + k * 67 % (rw - 14), y, 5, 2, k % 3 ? "#33304e" : "#49496d");
      }
      for (const [a, b] of [ [ -46, 0 ], [ rw, rw + 46 ] ]) {
        poly(c, "#a8785c", x + a - sk(520), 520, x + b - sk(520), 520, x + b - sk(584), 584, x + a - sk(584), 584);
        for (let y = 526; y < 584; y += 11) for (let u = a + 5; u < b - 4; u += 12) rect(c, x + u - sk(y), y, 5, 3, "#dba884");
      }
      for (const a of [ 0, rw ]) {
        mark(c, "#24496d", 7, x + a, 448, x + a - sk(604), 604);
        mark(c, "#4992b6", 2, x + a - 2, 448, x + a - 2 - sk(604), 604);
      }
      for (const y of [ 586, 597 ]) for (let u = 6; u + 16 < rw; u += 27) rect(c, x + u - sk(y), y, 18, 5, white);
      for (let y = 462; y < 570; y += 34) poly(c, white, x + rw / 2 - sk(y) - 2, y, x + rw / 2 - sk(y) + 4, y, x + rw / 2 - sk(y + 16) + 4, y + 16, x + rw / 2 - sk(y + 16) - 2, y + 16);
    }
    for (let x = 0; x < 1400; x += 10) {
      const at = X0 + x;
      if (at < 880) {
        rect(c, x, 604, 10, 12, "#24496d");
        rect(c, x, 604, 10, 3, "#6db6ff");
        rect(c, x, 616, 10, 24, x % 40 < 20 ? "#5c4a50" : "#4a3a44");
        continue;
      }
      const mouth = MAP.roads.some(r => at >= r[0] - 54 && at < r[0] + r[1] - 54), zeb = at >= MAP.zebra[0] && at < MAP.zebra[0] + MAP.zebra[1], zig = !zeb && at >= MAP.zebra[0] - 200 && at < MAP.zebra[0] + MAP.zebra[1] + 200, cage = MAP.cages.find(r => at >= r[0] && at < r[0] + r[1]);
      if (!mouth) {
        rect(c, x, 604, 10, 9, "#24496d");
        rect(c, x, 604, 10, 3, "#6db6ff");
        if (at % 70 < 10) rect(c, x, 604, 2, 9, "#49496d");
      }
      rect(c, x, mouth ? 604 : 613, 10, 36, "#242424");
      if (mouth) continue;
      rect(c, x, 613, 10, 3, "#0a0c22");
      if (zeb) {
        if ((at - MAP.zebra[0]) % 80 < 40) rect(c, x, 616, 10, 24, white);
        rect(c, x, 606, 10, 5, "#a8785c");
      } else if (zig) rect(c, x, 620 + Math.abs((at / 10 | 0) % 8 - 4) * 3, 10, 5, white); else if (cage) {
        if (at % 40 < 30) rect(c, x, 634, 10, 5, gold);
      } else {
        rect(c, x, 621, 10, 3, gold);
        rect(c, x, 628, 10, 3, gold);
      }
    }
    for (const [bx, bw] of MAP.cages) {
      const x = bx - X0;
      if (x < 1400 && x + bw > 0) {
        rect(c, x, 616, 5, 23, gold);
        rect(c, x + bw, 616, 5, 23, gold);
        c.save();
        c.translate(x + bw / 2, 625);
        c.scale(2.2, 1);
        lettering(c, "BUS STOP", 0, 0, 24, gold);
        c.restore();
      }
    }
    if (!i) {
      rect(c, 0, 450, 720, 7, "#0a0c22");
      rect(c, 0, 458, 900, 9, "#f4f4ff");
      rect(c, 0, 482, 900, 4, gold);
    }
    for (const x of [ 470, 1210 ]) {
      rect(c, x, 608, 44, 8, "#0a0c22");
      for (let k = 0; k < 6; k++) rect(c, x + 4 + k * 7, 609, 4, 6, "#39437c");
    }
  }, {
    lit: 1
  })
};

const STUFF = {
  ...Object.fromEntries(Object.entries(WHEELIE).flatMap(([n, k]) => [ [ n, c => wheelie(c, k) ], [ n + 1, c => wheelie(c, k, 1) ], [ n + -1, c => wheelie(c, k, -1) ] ])),
  crate(c) {
    c.scale(1.15, 1.15);
    for (const y of [ -26, -52 ]) {
      rect(c, -28, y - 2, 56, 28, "#1a0a20");
      rect(c, -26, y, 52, 24, "#c9303e");
      rect(c, -26, y, 52, 3, "#ff8a7a");
      for (const x of [ -20, -3, 13 ]) rect(c, x, y + 7, 10, 9, "#4a1428");
    }
    for (const x of [ -18, -6, 6, 18 ]) {
      rect(c, x - 4, -68, 8, 16, "#1a0a20");
      rect(c, x - 2, -66, 4, 14, "#7fd070");
    }
  },
  chips(c) {
    for (let i = 0; i < 9; i++) {
      c.save();
      c.translate(-14 + i * 3.6, -16);
      c.rotate((i - 4) * .09);
      rect(c, -2.5, -17 - i % 3 * 4, 5, 22, "#7a4a14");
      rect(c, -1.6, -16 - i % 3 * 4, 3.4, 20, i % 2 ? "#ffe27a" : "#ffc145");
      c.restore();
    }
    shape(c, "#f4f4ee", "#1a0a20", -20, -18, 0, -14, 20, -18, 17, -6, 14, 0, 0, 0, -14, 0, -17, -6, -20, -18);
    rect(c, -11, -11, 22, 4, "#c9303e");
  },
  butty(c) {
    shape(c, "#e8c890", "#1a0a20", -24, -8, 0, -11, 24, -8, 25, -2, 20, 0, 0, 1, -20, 0, -25, -2, -24, -8);
    for (const x of [ -15, 0, 15 ]) {
      c.beginPath();
      c.ellipse(x, -13, 9, 6, 0, 0, TAU);
      inked(c, "#a8502c", 3);
      rect(c, x - 5, -16, 6, 2, "#e0884a");
    }
    mark(c, "#4a1c18", 2.6, -20, -9, -8, -6, 6, -10, 20, -7);
    shape(c, "#fff0d0", "#1a0a20", -25, -17, -24, -34, 0, -34, 24, -34, 25, -17, 0, -20, -25, -17);
    shape(c, "#d9a05a", null, -23, -22, -22, -33, 0, -33, 22, -33, 23, -22, 0, -26, -23, -22);
    rect(c, -12, -30, 14, 2, "#f4c880");
  },
  pizza(c) {
    rect(c, -34, -10, 68, 11, "#1a0a20");
    rect(c, -32, -8, 64, 7, "#c8b088");
    poly(c, "#1a0a20", -34, -10, -28, -50, 28, -50, 34, -10);
    poly(c, "#fff4dc", -31, -12, -26, -47, 26, -47, 31, -12);
    c.beginPath();
    c.ellipse(0, -14, 29, 10, 0, 0, TAU);
    inked(c, "#d98a3a", 3);
    c.beginPath();
    c.ellipse(0, -15, 24, 7.5, 0, 0, TAU);
    c.fillStyle = "#ffd050";
    c.fill();
    for (const [x, y] of [ [ -14, -16 ], [ -3, -12 ], [ 9, -17 ], [ 16, -13 ], [ -2, -19 ] ]) dot(c, x, y, 3.4, "#c9303e");
    rect(c, -14, -38, 28, 5, "#c9303e");
    rect(c, -8, -30, 16, 4, "#1f8a58");
  },
  brolly(c) {
    c.save();
    c.translate(0, -8);
    c.rotate(-.12);
    mark(c, "#1a0a20", 7, -40, 0, 42, 0);
    shape(c, "#2f74c9", "#1a0a20", -34, 0, -20, -9, 20, -5, 34, 0, 20, 5, -20, 9, -34, 0);
    mark(c, "#7fc4ff", 2, -26, -3, 16, -2);
    mark(c, "#fff4dc", 2, 36, 0, 48, 0);
    mark(c, "#a8602c", 4, -38, 0, -50, 0, -50, 8);
    c.restore();
  },
  sign(c) {
    c.scale(1.35, 1.35);
    poly(c, "#1a0a20", -20, 2, -12, -56, 12, -56, 20, 2);
    poly(c, "#ffc145", -16, -1, -9, -53, 9, -53, 16, -1);
    poly(c, "#1a0a20", 0, -48, -9, -28, 9, -28);
    rect(c, -1.5, -42, 3, 7, "#ffc145");
    rect(c, -10, -20, 20, 3, "#1a0a20");
    rect(c, -8, -13, 16, 3, "#1a0a20");
  },
  cue(c) {
    c.save();
    c.translate(0, -8);
    c.rotate(-.06);
    mark(c, "#1a0a20", 11, -62, 0, 66, 0);
    mark(c, "#7a1020", 6, -62, 0, -22, 0);
    mark(c, "#e8b060", 5, -22, 0, 62, 0);
    mark(c, "#ffffff", 5, 62, 0, 66, 0);
    c.restore();
  },
  bag(c) {
    shape(c, "#f4f4ee", "#1a0a20", -20, -34, 0, -40, 20, -34, 23, -16, 19, 0, 0, 1, -19, 0, -23, -16, -20, -34);
    mark(c, "#1a0a20", 6, -8, -36, -11, -54, 0, -58, 11, -54, 8, -36);
    mark(c, "#f4f4ee", 3, -8, -36, -11, -54, 0, -58, 11, -54, 8, -36);
    rect(c, -12, -24, 24, 12, "#db0000");
    rect(c, -9, -20, 18, 3, "#ffdb49");
    mark(c, "#92b6ff", 2.4, -17, -10, -15, -28);
  },
  egg(c) {
    c.beginPath();
    c.ellipse(0, 0, 13, 9.5, 0, 0, TAU);
    inked(c, "#fff4dc", 3.5);
    rect(c, -7, -5, 7, 3, "#fff");
    mark(c, "#b8a4c8", 2, -6, 5, 1, 7, 8, 3);
  }
};

PROPS.egg = STUFF.egg;

PROPS.bag = c => {
  c.rotate(.5);
  c.translate(0, 52);
  STUFF.bag(c);
};

PROPS.brolly2 = c => {
  c.translate(44, 0);
  STUFF.brolly(c);
};

PROPS.sign = c => {
  c.rotate(Math.PI / 2);
  STUFF.sign(c);
};

PROPS.cue = c => {
  mark(c, "#1a0a20", 11, -24, 0, 128, 0);
  mark(c, "#7a1020", 6, -24, 0, 24, 0);
  mark(c, "#e8b060", 5, 24, 0, 122, 0);
  mark(c, "#ffffff", 5, 122, 0, 128, 0);
};
