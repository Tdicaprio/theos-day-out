const INK = "#1d2430", TAU = Math.PI * 2;

const shadeMemo = {};

function shade(hex, k) {
  const id = hex + k;
  if (shadeMemo[id]) return shadeMemo[id];
  const n = parseInt(hex.slice(1), 16), t = k < 0 ? 0 : 255, a = Math.abs(k), rgb = hex[0] === "#" ? [ n >> 16, n >> 8 & 255, n & 255 ] : hex.match(/\d+/g).map(Number);
  return shadeMemo[id] = "rgb(" + rgb.map(v => Math.round(v + (t - v) * a)) + ")";
}

const POSE = {
  idle: [ 0, -97, .05, 24, 0, -20, 0, 36, 4, 40, -6, 0, 0 ],
  idle_theo: [ 0, -97, .05, 24, 0, -20, 0, 42, 0, 29, -5, 0, 0 ],
  idle_bag: [ -1, -98, -.1, 30, 0, -26, 0, 17, 38, -17, 38, -.05, 0 ],
  bag_show: [ 4, -98, -.2, 34, 0, -26, 0, 60, -50, -17, 38, -.06, 0 ],
  sigh: [ -2, -95, -.05, 20, 0, -18, 0, 10, 56, -8, 56, -.16, 0 ],
  wrist: [ 0, -97, .02, 22, 0, -20, 0, 34, 30, 4, 56, .2, 0 ],
  idle_gaz: [ 2, -90, .2, 38, 0, -30, 0, 46, -4, 26, 10, -.1, 0 ],
  idle_baz: [ -4, -92, -.04, 34, 0, -30, 0, 34, 22, 40, -14, .06, 0 ],
  idle_shaz: [ 0, -94, -.08, 32, 0, -20, 0, 22, 40, 34, -12, 0, 0 ],
  idle_kev: [ 0, -90, .1, 44, 0, -38, 0, 40, 30, 46, 12, 0, 0 ],
  idle_h: [ 0, -93, .04, 36, 0, -32, 0, 44, 24, 40, 12, 0, 0 ],
  idle_mo: [ 0, -92, .24, 20, 0, -18, 0, 40, -8, 32, -14, .02, 0 ],
  idle_jean: [ 0, -92, .22, 24, 0, -20, 0, 44, -16, 26, 0, 0, 0 ],
  flurry0: [ -4, -93, .06, 28, 0, -24, 0, 20, -4, 26, -12, 0, 0 ],
  flurry: [ 10, -92, .26, 34, 0, -26, 0, 76, -8, 20, 0, .02, 0 ],
  flurry1: [ 10, -92, .2, 34, 0, -26, 0, 22, 0, 76, -10, 0, 0 ],
  hay0: [ -12, -93, -.24, 36, 0, -36, 0, -44, 4, 34, 6, .06, 0 ],
  hay: [ 16, -90, .3, 50, 0, -38, 0, 72, 6, -26, 30, 0, 0 ],
  heave0: [ -8, -92, -.2, 34, 0, -32, 0, 30, -40, -20, -48, -.12, 0 ],
  heave: [ 12, -90, .34, 46, 0, -34, 0, 66, 12, 56, 24, .06, 0 ],
  sit: [ -8, -22, -.12, 62, -2, 54, -2, 26, 40, -18, 44, -.05, 0 ],
  idle_dunk: [ 0, -97, 0, 28, 0, -26, 0, 38, 16, 40, 6, 0, 0 ],
  idle_nettle: [ 0, -97, .08, 22, 0, -24, 0, 40, -10, 34, -2, 0, 0 ],
  idle_nan: [ 0, -97, .12, 18, 0, -18, 0, 44, 6, 26, 14, .02, 0 ],
  crouch: [ -4, -50, .24, 36, 0, -32, 0, 42, -8, 26, 6, .05, 0 ],
  jump: [ 0, -96, .1, 20, -40, -16, -18, 36, -14, -20, -10, 0, 0 ],
  block: [ -6, -94, -.1, 26, 0, -28, 0, 26, -30, 28, -12, -.05, 0 ],
  cblock: [ -8, -48, .06, 34, 0, -34, 0, 32, -24, 26, -4, -.05, 0 ],
  jab0: [ -4, -95, -.02, 28, 0, -26, 0, 6, 14, 38, -4, 0, 0 ],
  jab: [ 12, -94, .16, 40, 0, -28, 0, 78, -4, 6, 16, .02, 0 ],
  kick0: [ 0, -97, -.08, 22, -48, -14, 0, 30, 0, 20, 12, 0, 0 ],
  kick: [ 8, -97, -.42, 100, -116, -8, 0, 18, 30, -30, 34, .28, 0 ],
  cjab0: [ -4, -50, .1, 36, 0, -32, 0, 8, 10, 34, 0, 0, 0 ],
  cjab: [ 6, -50, .34, 38, 0, -32, 0, 74, 2, 10, 20, .1, 0 ],
  ckick0: [ -6, -48, .15, 20, -18, -30, 0, 30, 4, -10, 34, 0, 0 ],
  ckick: [ 12, -42, -.32, 100, -8, -26, 0, 24, 24, -40, 42, .2, 0 ],
  ajab0: [ 0, -92, .1, 22, -40, -20, -30, -6, -34, 30, 0, 0, 0 ],
  ajab: [ 0, -92, .42, 16, -44, -28, -30, 56, 40, -20, -10, .1, 0 ],
  boot0: [ -2, -95, -.1, 34, -62, -10, 0, 30, 6, 34, 4, .05, 0 ],
  boot: [ 12, -96, -.34, 102, -74, -12, 0, 20, 22, -28, 26, .24, 0 ],
  akick0: [ 0, -92, 0, 20, -50, -16, -44, 34, -8, -20, -10, 0, 0 ],
  akick: [ 4, -92, -.18, 78, -44, -10, -56, 20, 10, -36, -24, .1, 0 ],
  cast0: [ -6, -94, -.12, 28, 0, -30, 0, -26, 20, -34, 4, 0, 0 ],
  cast: [ 10, -94, .16, 38, 0, -30, 0, 74, -6, 62, 4, .02, 0 ],
  lob0: [ -6, -95, -.18, 30, 0, -28, 0, 28, -4, -40, -44, -.08, 0 ],
  lob: [ 10, -94, .24, 38, 0, -30, 0, 58, 26, 50, 38, .06, 0 ],
  spin0: [ 0, -70, .2, 30, 0, -30, 0, -20, 20, -40, 10, 0, 0 ],
  spin: [ 0, -97, 0, 34, -50, -6, 0, 72, -10, -72, -10, 0, 0 ],
  slide0: [ -10, -70, -.1, 34, 0, -36, 0, 16, 20, -30, 20, .05, 0 ],
  slide: [ -10, -24, -.7, 82, -10, 34, -2, 30, 6, -46, 34, .5, 0 ],
  charge0: [ -14, -66, -.1, 30, 0, -40, 0, 10, 26, -26, 26, 0, 0 ],
  charge: [ 12, -76, .62, 40, -8, -44, -4, 34, 34, -10, 44, -.3, 0 ],
  rise0: [ 0, -54, .3, 32, 0, -28, 0, 20, 40, 10, 30, .1, 0 ],
  rise: [ 0, -92, -.05, 12, -48, -18, -10, 26, -68, -20, 30, -.25, 0 ],
  blink0: [ 0, -70, .1, 24, 0, -24, 0, 26, -34, 18, -30, .1, 0 ],
  blink: [ 0, -97, 0, 22, 0, -22, 0, 50, -30, -50, -30, 0, 0 ],
  summon0: [ 0, -70, .1, 30, 0, -30, 0, 20, 30, -10, 30, .1, 0 ],
  summon: [ 0, -97, -.1, 26, 0, -24, 0, 46, -56, -46, -56, -.2, 0 ],
  hit: [ -12, -93, -.42, 22, 0, -32, 0, 40, 14, 2, 42, -.55, 0 ],
  hitlow: [ -12, -88, .62, 24, 0, -30, 0, 16, 42, 6, 46, .4, 0 ],
  fall: [ 0, -84, -.45, 44, -20, 14, -44, 40, -40, -20, -60, -.6, -1 ],
  lie: [ 0, -84, 0, 14, 2, -12, -6, 10, 60, -30, 40, 0, -1.5 ],
  up: [ -6, -46, .5, 30, 0, -30, 0, 26, 44, 0, 48, .2, 0 ],
  theo: [ 14, -96, -.26, 30, 0, -22, 0, 58, -44, -8, 40, .06, 0 ],
  sip0: [ 2, -95, .04, 26, 0, -26, 0, 22, 36, 26, -2, .05, 0 ],
  sip: [ -8, -96, -.2, 28, 0, -24, 0, 18, 40, 24, -40, -.24, 0 ],
  ride: [ -16, -106, .24, 14, -20, -4, -34, 50, 40, 44, 44, 0, 0 ],
  ride1: [ -16, -106, .3, 14, -20, -4, -34, 74, -2, 44, 40, .05, 0 ],
  idle_edna: [ 2, -92, .16, 22, 0, -18, 0, 34, 24, -34, 48, .02, 0 ],
  idle_winnie: [ 2, -92, .2, 22, 0, -18, 0, 36, 12, -34, 48, 0, 0 ],
  idle_dot: [ 2, -90, .14, 24, 0, -20, 0, 30, 34, -34, 48, .04, 0 ],
  idle_queenie: [ 2, -92, .12, 22, 0, -20, 0, 38, 2, -34, 48, -.06, 0 ],
  ram0: [ -8, -88, .1, 26, 0, -34, 0, 36, 44, 30, 48, 0, 0 ],
  ram: [ 4, -84, .42, 40, -4, -46, -6, 44, 30, 38, 34, -.24, 0 ],
  idle_nick: [ 4, -93, .1, 30, 0, -26, 0, 28, 30, 34, 4, .12, 0 ],
  sweep0: [ -12, -72, -.2, 34, 0, -40, 0, -10, 10, -34, 14, 0, 0 ],
  sweep: [ 10, -82, .34, 46, 0, -38, 0, 54, 26, 34, 34, 0, 0 ],
  fling0: [ -8, -95, -.18, 32, 0, -28, 0, 34, -8, -22, -56, -.06, 0 ],
  fling: [ 12, -94, .22, 42, 0, -32, 0, 4, 28, 76, -14, .04, 0 ],
  knee: [ 6, -97, .3, 34, -44, -16, 0, 50, -8, 48, 2, .1, 0 ],
  hold: [ 2, -95, .2, 30, 0, -28, 0, 50, -10, 48, 2, .05, 0 ],
  held: [ -6, -90, .34, 20, 0, -30, 0, 14, 40, 10, 46, .5, 0 ],
  toss: [ 4, -94, .3, 42, 0, -34, 0, 74, -14, 70, -2, .1, 0 ],
  carry: [ 0, -97, .05, 24, 0, -20, 0, 30, 14, 40, -2, 0, 0 ],
  strum0: [ -4, -95, -.16, 34, 0, -28, 0, 14, -66, 44, 26, -.15, 0 ],
  strum: [ 4, -94, -.14, 38, 0, -32, 0, 20, 34, 46, 24, -.1, 0 ],
  dunk: [ 0, -97, -.14, 26, 0, -24, 0, 16, 46, -8, 48, -.1, 0 ],
  nettle: [ -4, -97, -.04, 16, 0, -20, 0, 34, -14, -16, 40, .14, 0 ],
  nan: [ 0, -97, .1, 20, 0, -18, 0, 34, -30, -10, 46, .1, 0 ],
  win: [ 0, -97, -.08, 24, 0, -22, 0, 30, -66, -34, -62, -.12, 0 ]
};

function poseName(f) {
  const m = f.mv;
  switch (f.st) {
   case "atk":
    return f.mt <= m.s ? m.pose + "0" : f.mt <= m.s + m.a + (m.normal ? 3 : 6) ? m.pose : f.crouch ? "crouch" : f.y < 0 ? "jump" : "idle";

   case "rush":
    return f.t % 14 < 7 ? "jab" : "kick";

   case "hit":
    return f.low ? "hitlow" : "hit";

   case "block":
    return f.crouch ? "cblock" : "block";

   case "down":
   case "ko":
    return f.y < 0 ? "fall" : "lie";

   case "up":
    return "up";

   case "taunt":
    return f.def.id in POSE ? f.def.id : "win";

   case "win":
    return "win";

   default:
    return f.y < 0 ? "jump" : f.crouch ? "crouch" : "idle";
  }
}

function animate(f, time) {
  const n = poseName(f), to = (n === "idle" && POSE["idle_" + f.def.id] || POSE[n]).slice();
  if (n === "idle" && f.st === "free") {
    const b = Math.sin(time * 3.4 + f.x * .01) * 1.3;
    if (Math.abs(f.vx) > .5) {
      const p = f.walk * .05, L = 27;
      to[7] -= Math.sin(p) * 5;
      to[9] += Math.sin(p) * 5;
      to[3] = 4 + Math.sin(p) * L;
      to[4] = Math.min(0, -Math.cos(p) * 13);
      to[5] = 4 - Math.sin(p) * L;
      to[6] = Math.min(0, Math.cos(p) * 13);
    } else {
      to[1] += b;
      to[8] += b * 1.6;
      to[10] -= b * 1.4;
    }
  }
  if (f.st === "taunt" || f.st === "win") {
    const b = Math.sin(time * 14) * 7;
    to[8] += b;
    to[1] += Math.abs(b) * .5;
    to[11] += b * .015;
  }
  if (n === "theo") to[0] += Math.sin(time * 14) * 9;
  if (n === "strum") {
    const a = f.mt * TAU / 24;
    to[7] = 18 + Math.sin(a) * 34;
    to[8] = 4 - Math.cos(a) * 52;
  }
  const k = f.st === "atk" || f.st === "rush" ? .55 : f.st === "hit" || f.st === "block" ? .5 : f.st === "free" && Math.abs(f.vx) > .5 ? .45 : .28;
  if (!f.pose) f.pose = to; else for (let i = 0; i < 13; i++) f.pose[i] += (to[i] - f.pose[i]) * k;
}

function joint(ax, ay, bx, by, len, bend) {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1;
  const reach = len * 2 - .5;
  if (d > reach) {
    bx = ax + dx / d * reach;
    by = ay + dy / d * reach;
    dx = bx - ax;
    dy = by - ay;
    d = reach;
  }
  const h = Math.sqrt(len * len - d * d / 4);
  return [ ax + dx / 2 - dy / d * h * bend, ay + dy / 2 + dx / d * h * bend, bx, by ];
}

const dot = (c, x, y, r, col) => {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
};

const inked = (c, col, w = 3.5) => {
  c.fillStyle = col;
  c.fill();
  c.lineWidth = w;
  c.strokeStyle = INK;
  c.stroke();
};

function footSock(c) {
  shape(c, "#ffffff", "#1a1226", -10, 0, 0, -3, 10, 0, 9, 14, 10, 24, 14, 27, 24, 30, 28, 40, 16, 44, 4, 43, -9, 42, -10, 30, -8, 16, -10, 0);
  shape(c, "#b6b6db", null, -9, 2, -5, 14, -5, 30, -2, 38, 8, 42, -6, 43, -9, 30, -8, 16, -9, 2);
  rect(c, -9, 5, 18, 4.4, "#db0000");
  rect(c, -8.4, 13, 16.6, 4.4, "#db0000");
  shape(c, "#db0000", null, 18, 30, 26, 32, 25, 39, 20, 42, 16, 42, 20, 36, 18, 30);
  mark(c, "#b6b6db", 1.8, -3, 30, 3, 32, 6, 38);
}

const PROPS = {
  sock(c) {
    c.rotate(.5);
    footSock(c);
  },
  ebike(c, col = "#ff6d24", turn = 0) {
    for (const x of [ -56, 60 ]) {
      c.beginPath();
      c.arc(x, -31, 27, 0, TAU);
      c.lineWidth = 8;
      c.strokeStyle = "#1a1226";
      c.stroke();
      c.lineWidth = 2.6;
      c.strokeStyle = "#b6b6db";
      c.beginPath();
      c.arc(x, -31, 20, 0, TAU);
      c.stroke();
      for (let i = 0; i < 3; i++) {
        const a = turn + i * Math.PI / 3;
        mark(c, "#b6b6db", 2.4, x - Math.cos(a) * 19, -31 - Math.sin(a) * 19, x + Math.cos(a) * 19, -31 + Math.sin(a) * 19);
      }
      dot(c, x, -31, 6, "#1a1226");
    }
    for (const [k, w] of [ [ "#1a1226", 12 ], [ col, 6 ] ]) {
      mark(c, k, w, -56, -31, -22, -72);
      mark(c, k, w, -22, -72, 40, -76);
      mark(c, k, w, -56, -31, 2, -30);
      mark(c, k, w, 2, -30, -22, -72);
      mark(c, k, w, 2, -30, 40, -76);
      mark(c, k, w, 60, -31, 38, -98);
    }
    mark(c, "#1a1226", 14, 10, -40, 30, -64);
    mark(c, "#49496d", 7, 11, -41, 29, -63);
    rect(c, 16, -56, 5, 5, "#48ff92");
    mark(c, "#1a1226", 11, -40, -88, -10, -88);
    mark(c, "#1a1226", 8, -24, -74, -26, -86);
    mark(c, "#1a1226", 8, 36, -104, 50, -108);
    dot(c, 48, -92, 6, "#1a1226");
    dot(c, 49, -92, 4, "#ffdb49");
    dot(c, 2, -30, 9, "#1a1226");
    dot(c, 2, -30, 4, "#b6b6db");
  },
  clipboard(c) {
    mark(c, "#1a1226", 9, -8, 0, 20, 0);
    rect(c, 12, -28, 74, 56, "#1a1226");
    rect(c, 16, -24, 66, 48, "#ffb600");
    rect(c, 26, -20, 52, 40, "#ffffff");
    rect(c, 12, -11, 13, 22, "#b6b6db");
    for (const x of [ 36, 47, 58, 69 ]) rect(c, x, -15, 4, x === 69 ? 16 : 30, "#49496d");
  },
  form(c) {
    poly(c, "#1a1226", -19, -21, 15, -24, 21, 20, -14, 24);
    poly(c, "#ffffff", -15, -17, 12, -20, 17, 16, -11, 20);
    for (const y of [ -11, -4, 3 ]) mark(c, "#49496d", 3, -9, y, 10, y - 2);
    mark(c, "#db0000", 4, -4, 13, 10, 10);
  },
  yarn(c) {
    dot(c, 0, 0, 18, "#1a1226");
    dot(c, 0, 0, 15, "#db49b6");
    for (const a of [ -7, -1, 5 ]) mark(c, "#ffb6db", 2.6, -11, a + 4, 0, a - 5, 11, a + 2);
    mark(c, "#1a1226", 6, 14, 6, 28, 12, 34, 4);
    mark(c, "#db49b6", 3, 14, 6, 28, 12, 34, 4);
  },
  cabbage(c) {
    dot(c, 0, 0, 21, "#1a1226");
    dot(c, 0, 0, 18, "#6db649");
    shape(c, "#92db49", null, -14, -6, -4, -18, 8, -12, 4, 0, -4, 8, -14, 4, -14, -6);
    for (const p of [ [ -12, 8, 0, -2, 4, -15 ], [ 0, 14, 6, 2, 14, -6 ] ]) mark(c, "#dbffb6", 3, ...p);
  },
  peas(c) {
    rect(c, -14, -17, 28, 34, "#1a1226");
    rect(c, -11, -14, 22, 28, "#246d49");
    rect(c, -11, -14, 22, 5, "#b6b6db");
    rect(c, -11, 9, 22, 5, "#b6b6db");
    rect(c, -11, -5, 22, 10, "#ffffff");
    for (const x of [ -6, 0, 6 ]) dot(c, x, 0, 3, "#6db649");
  },
  handbag(c) {
    mark(c, "#1a1226", 7, 0, 0, 44, -12);
    mark(c, "#1a1226", 7, 0, 0, 44, 12);
    shape(c, "#7a1020", "#1a1226", 42, -24, 70, -29, 96, -24, 98, 0, 96, 24, 70, 29, 42, 24, 38, 0, 42, -24);
    rect(c, 44, -5, 12, 10, "#ffb600");
    mark(c, "#ff6a5a", 3, 60, -20, 88, -18);
  },
  wool(c) {
    dot(c, 0, 8, 27, "#1a1226");
    dot(c, 0, 8, 23, "#1f8a4c");
    for (const a of [ -10, -2, 6 ]) mark(c, "#7fd070", 4, -17, a + 12, 0, a - 2, 17, a + 10);
    mark(c, "#1a1226", 7, -8, -10, 14, -34);
    mark(c, "#1a1226", 7, 6, -12, -10, -36);
    mark(c, "#ffc145", 3.4, -8, -10, 14, -34);
    mark(c, "#ffc145", 3.4, 6, -12, -10, -36);
  },
  book(c) {
    rect(c, -19, -14, 38, 28, "#1a1226");
    rect(c, -16, -11, 32, 22, "#2449db");
    rect(c, -16, -11, 6, 22, "#24246d");
    rect(c, -15, 7, 31, 4, "#ffffff");
    rect(c, -5, -6, 16, 4, "#ffdb49");
    rect(c, -5, 0, 10, 3, "#ffdb49");
  },
  stool(c) {
    for (const [a, b] of [ [ -15, -22 ], [ 15, 22 ], [ -5, -7 ], [ 5, 7 ] ]) {
      mark(c, "#1a1226", 9, a, -12, b, 26);
      mark(c, "#db9249", 5, a, -12, b, 25);
    }
    mark(c, "#1a1226", 7, -17, 10, 17, 10);
    mark(c, "#924949", 3, -17, 10, 17, 10);
    c.beginPath();
    c.ellipse(0, -16, 25, 8, 0, 0, TAU);
    inked(c, "#db0000", 3.5);
    mark(c, "#ff6d92", 3, -14, -19, 8, -20);
  },
  mower(c) {
    mark(c, "#1a1226", 9, -18, 4, -52, -44, -64, -46);
    mark(c, "#b6b6db", 5, -18, 4, -52, -44, -64, -46);
    shape(c, "#db0000", "#1a1226", -30, 12, -26, -8, 4, -10, 30, -8, 36, 12, 0, 16, -30, 12);
    rect(c, -16, -24, 32, 16, "#1a1226");
    rect(c, -13, -21, 26, 12, "#49496d");
    rect(c, -6, -29, 14, 6, "#1a1226");
    rect(c, -22, -3, 40, 4, "#ff6d92");
    for (const x of [ -22, 26 ]) {
      dot(c, x, 14, 11, "#1a1226");
      dot(c, x, 14, 5, "#b6b6db");
    }
    mark(c, "#6db649", 3, 34, 6, 46, -2);
    mark(c, "#6db649", 3, 32, 0, 42, -9);
  },
  goblet(c) {
    mark(c, "#1a1226", 9, 0, -2, 0, 14);
    mark(c, "#1a1226", 7, -9, 15, 9, 15);
    mark(c, "#ffdb6d", 4, 0, -2, 0, 14);
    mark(c, "#ffdb6d", 3, -8, 15, 8, 15);
    shape(c, "#ffdb6d", "#1a1226", -12, -22, 0, -20, 12, -22, 13, -8, 0, 0, -13, -8, -12, -22);
    c.fillStyle = "#b62449";
    c.beginPath();
    c.ellipse(0, -21, 10, 4.5, 0, 0, TAU);
    c.fill();
    mark(c, "#ffffff", 2.4, -7, -14, -6, -8);
  },
  mic(c) {
    c.lineCap = "round";
    for (const [w, s] of [ [ 11, INK ], [ 5, "#c3ccd3" ] ]) {
      c.lineWidth = w;
      c.strokeStyle = s;
      c.beginPath();
      c.moveTo(0, -30);
      c.lineTo(0, 112);
      c.stroke();
    }
    c.beginPath();
    c.ellipse(0, 114, 24, 8, 0, 0, TAU);
    inked(c, "#3c4657", 4);
    c.beginPath();
    c.ellipse(0, -38, 9, 13, 0, 0, TAU);
    inked(c, "#8996a3", 4);
  },
  guitar(c) {
    const R = "#c8202c", D = "#7a1020", H = "#ff6a5a", W = "#f4f4ee", body = () => {
      c.beginPath();
      c.moveTo(34, -9);
      c.bezierCurveTo(47, -13, 45, -27, 31, -27);
      c.bezierCurveTo(20, -28, 14, -20, 4, -21);
      c.bezierCurveTo(-10, -23, -14, -34, -30, -32);
      c.bezierCurveTo(-52, -29, -56, -14, -56, 0);
      c.bezierCurveTo(-56, 14, -52, 29, -30, 32);
      c.bezierCurveTo(-14, 34, -10, 23, 4, 21);
      c.bezierCurveTo(14, 20, 20, 28, 31, 27);
      c.bezierCurveTo(45, 27, 47, 13, 34, 9);
      c.closePath();
    };
    rect(c, 28, -7, 84, 14, INK);
    rect(c, 28, -4, 84, 8, "#4a2c22");
    rect(c, 28, -4, 84, 2.4, "#8a5a33");
    for (const x of [ 50, 62, 74, 86, 98 ]) rect(c, x, -1.4, 4, 3.6, W);
    poly(c, INK, 108, -8, 116, -14, 142, -12, 138, 0, 142, 12, 116, 14, 108, 8);
    poly(c, "#33241e", 112, -5, 118, -10, 136, -8, 133, 0, 136, 8, 118, 10, 112, 5);
    for (const x of [ 118, 125, 132 ]) {
      rect(c, x, -17, 4, 5, W);
      rect(c, x, 12, 4, 5, W);
    }
    body();
    c.lineWidth = 8;
    c.lineJoin = "round";
    c.strokeStyle = INK;
    c.stroke();
    c.fillStyle = W;
    c.fill();
    c.save();
    c.translate(-5, 0);
    c.scale(.94, .92);
    body();
    c.fillStyle = R;
    c.fill();
    c.clip();
    poly(c, D, -60, 12, -30, 20, 0, 12, 20, 15, 48, 14, 48, 40, -60, 40);
    poly(c, H, -48, -16, -38, -27, -24, -28, -14, -23, -30, -22, -42, -10);
    poly(c, H, 20, -21, 30, -25, 38, -21, 28, -20);
    c.restore();
    for (const e of [ -1, 1 ]) {
      mark(c, INK, 3.6, -26, e * 21, -20, e * 17, -10, e * 17, -4, e * 13);
      dot(c, -26, e * 20, 2.8, INK);
      dot(c, -4, e * 14, 2.8, INK);
    }
    poly(c, W, 22, 7, -8, 7, -14, 14, 2, 17, 22, 12);
    for (const x of [ -12, 12 ]) {
      rect(c, x - 5, -9, 11, 18, INK);
      rect(c, x - 3, -7, 7, 14, "#c3ccd3");
    }
    rect(c, -29, -8, 5, 16, "#c3ccd3");
    rect(c, -42, -5, 5, 10, "#c3ccd3");
    for (const [x, y] of [ [ -42, 15 ], [ -34, 20 ], [ -46, 7 ] ]) dot(c, x, y, 2.6, "#ffc145");
    mark(c, W, 1.3, -40, -1.6, 112, -1.6);
    mark(c, W, 1.3, -40, 2, 112, 2);
  },
  slice(c, f) {
    const s = ramp("#ecb997"), cut = 41 - f.bites * 13, gnaw = go => {
      c[go](cut, -24);
      c.lineTo(cut, -14);
      c.arc(cut, -7, 7, -Math.PI / 2, Math.PI / 2, true);
      c.arc(cut, 7, 7, -Math.PI / 2, Math.PI / 2, true);
      c.lineTo(cut, 24);
    };
    c.rotate(f.tip);
    c.scale(1, -1);
    c.save();
    c.scale(.64, .64);
    c.translate(12, 0);
    if (f.bites) {
      c.beginPath();
      gnaw("moveTo");
      c.lineTo(-30, 24);
      c.lineTo(-30, -24);
      c.clip();
    }
    poly(c, INK, -9, -17, 45, 0, -9, 17);
    poly(c, "#ffb600", -7, -13, 40, 0, -7, 13);
    poly(c, "#ffdb49", -7, 13, 30, 3, -7, 4);
    mark(c, INK, 11, -10, -13, -10, 13);
    mark(c, "#b8703a", 6.5, -10, -13, -10, 13);
    mark(c, "#eeb070", 2, -11.4, 12, -11.4, -6);
    for (const [x, y, k] of [ [ 3, -5, 4.2 ], [ 5, 6, 4 ], [ 18, 0, 4 ] ]) {
      dot(c, x, y, k, "#c8202c");
      dot(c, x - 1, y + 1.2, 1.4, "#ff6a5a");
    }
    if (f.bites) {
      c.beginPath();
      c.moveTo(-9, -17);
      c.lineTo(45, 0);
      c.lineTo(-9, 17);
      c.clip();
      c.beginPath();
      gnaw("moveTo");
      c.strokeStyle = INK;
      c.lineWidth = 5;
      c.stroke();
    }
    c.restore();
    for (let i = 0; i < 3; i++) {
      rect(c, -5, -7 + i * 4.6, 10, 4.8, s[0]);
      rect(c, -4, -6.2 + i * 4.6, 8, 3.4, s[3]);
    }
  },
  chord(c) {
    c.lineCap = "round";
    for (const [w, s] of [ [ 15, INK ], [ 8, "#ffc145" ] ]) {
      c.lineWidth = w;
      c.strokeStyle = s;
      for (const [x, r] of [ [ -26, 16 ], [ -20, 32 ], [ -14, 48 ] ]) {
        c.beginPath();
        c.arc(x, 0, r, -.75, .75);
        c.stroke();
      }
    }
  },
  record(c) {
    c.beginPath();
    c.arc(0, 0, 25, 0, TAU);
    inked(c, "#26232e", 3);
    c.strokeStyle = "#5b5870";
    c.lineWidth = 1.5;
    for (const r of [ 20, 15 ]) {
      c.beginPath();
      c.arc(0, 0, r, .3, 1.8);
      c.stroke();
      c.beginPath();
      c.arc(0, 0, r, 3.4, 5);
      c.stroke();
    }
    dot(c, 0, 0, 9, "#ef3e36");
    dot(c, 3, 0, 2, "#fff4dc");
  },
  biscuit(c) {
    c.beginPath();
    for (let i = 0; i <= 28; i++) {
      const a = i / 28 * TAU, r = i % 2 ? 26 : 23;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath();
    inked(c, "#dd9a4e", 3);
    dot(c, 0, 0, 16, "#e9b06a");
    for (let i = 0; i < 6; i++) dot(c, Math.cos(i) * 11, Math.sin(i * 1.05) * 11, 2, "#8a5426");
  },
  pie(c) {
    shape(c, "#c3ccd3", INK, -27, 2, 0, 26, 27, 2, 0, 12, -27, 2);
    poly(c, "#c3ccd3", -24, 4, 24, 4, 17, 18, -17, 18);
    c.beginPath();
    c.ellipse(0, 0, 28, 12, 0, 0, TAU);
    inked(c, "#dd9a4e", 4);
    c.beginPath();
    c.ellipse(0, -3, 20, 7, 0, 0, TAU);
    c.fillStyle = "#ffdb92";
    c.fill();
    for (const x of [ -9, 0, 9 ]) mark(c, "#8a5426", 3, x - 2, -7, x + 2, 0);
  },
  sausage(c) {
    mark(c, INK, 25, -22, 3, 0, -8, 22, 3);
    mark(c, "#b0502c", 18, -22, 3, 0, -8, 22, 3);
    mark(c, "#ff8a5a", 4.5, -20, -2, 0, -12, 18, -2);
    mark(c, "#6d2449", 3, -8, 2, -4, 6);
    mark(c, "#6d2449", 3, 6, 1, 10, 5);
  },
  kebab(c) {
    mark(c, INK, 11, 0, -62, 0, 62);
    mark(c, "#c3ccd3", 6, 0, -61, 0, 61);
    shape(c, "#b0582e", INK, -25, -44, 0, -54, 25, -44, 30, -8, 15, 42, 0, 50, -15, 42, -30, -8, -25, -44);
    mark(c, "#e89a5a", 7, -13, -40, -17, -8, -8, 34);
    for (const [x, y] of [ [ 4, -36 ], [ 14, -20 ], [ 0, -12 ], [ 12, 4 ], [ -2, 14 ], [ 6, 28 ] ]) mark(c, "#6d2424", 4.5, x - 8, y, x, y + 4, x + 8, y);
    for (const [x, y] of [ [ -6, -28 ], [ 6, -4 ], [ -10, 6 ], [ 2, 22 ] ]) mark(c, "#ffdb92", 3.5, x - 4, y, x + 5, y + 1);
  },
  jar(c) {
    c.beginPath();
    c.roundRect(-16, -20, 32, 42, 8);
    inked(c, "#c9304e", 3);
    rect(c, -11, -14, 5, 28, "rgba(255,255,255,.45)");
    rect(c, -14, -2, 28, 14, "#fff4dc");
    c.beginPath();
    c.roundRect(-18, -28, 36, 11, 3);
    inked(c, "#ffc145", 3);
  },
  pizza(c) {
    c.beginPath();
    c.moveTo(-15, -19);
    c.lineTo(32, 0);
    c.lineTo(-15, 19);
    c.closePath();
    inked(c, "#ffc145", 4);
    c.fillStyle = "#ffe9a8";
    c.beginPath();
    c.moveTo(-10, -14);
    c.lineTo(16, -3);
    c.lineTo(-10, -5);
    c.fill();
    c.beginPath();
    c.moveTo(-14, -23);
    c.quadraticCurveTo(-29, 0, -14, 23);
    c.quadraticCurveTo(-9, 21, -11, 16);
    c.quadraticCurveTo(-19, 0, -11, -16);
    c.quadraticCurveTo(-9, -21, -14, -23);
    inked(c, "#dd9a4e", 3.5);
    for (const [x, y, r] of [ [ -5, -8, 5.4 ], [ -3, 8, 5.4 ], [ 11, 0, 4.8 ] ]) {
      dot(c, x, y, r, "#8e1f2c");
      dot(c, x - 1, y - 1, r * .62, "#ef3e36");
    }
  },
  splat(c) {
    c.beginPath();
    for (let i = 0; i <= 26; i++) {
      const a = i / 26 * TAU, r = i % 2 ? 19 + i * 7 % 6 : 32 + i * 11 % 15;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .9);
    }
    c.closePath();
    c.lineJoin = "round";
    inked(c, "#ef3e36", 4);
    c.beginPath();
    for (let i = 0; i <= 22; i++) {
      const a = i / 22 * TAU + .2, r = i % 2 ? 14 : 21 + i * 5 % 9;
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .9);
    }
    c.closePath();
    c.fillStyle = "#ffc145";
    c.fill();
    dot(c, -5, -6, 5, "#ffe9a8");
    dot(c, 7, 5, 7, "#8e1f2c");
    dot(c, 6, 4, 4.4, "#ef3e36");
  },
  puddle(c) {
    c.beginPath();
    c.ellipse(0, 0, 34, 7, 0, 0, TAU);
    inked(c, "#ef3e36", 3);
    c.beginPath();
    c.ellipse(-3, -2, 24, 5, 0, 0, TAU);
    c.fillStyle = "#ffc145";
    c.fill();
    dot(c, -10, -3, 4, "#8e1f2c");
    dot(c, 9, -2, 4, "#8e1f2c");
  },
  marrow(c) {
    c.beginPath();
    c.ellipse(0, 0, 17, 33, 0, 0, TAU);
    inked(c, "#4f8f3a", 3);
    c.strokeStyle = "#a5d070";
    c.lineWidth = 3;
    c.beginPath();
    for (const x of [ -9, 0, 9 ]) {
      c.moveTo(x * .4, -26);
      c.quadraticCurveTo(x * 1.4, 0, x * .4, 26);
    }
    c.stroke();
    rect(c, -4, -41, 8, 10, "#6b4a2a");
  },
  brolly(c) {
    c.strokeStyle = INK;
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, 22);
    c.lineTo(0, -70);
    c.stroke();
    c.beginPath();
    c.moveTo(-58, -38);
    c.bezierCurveTo(-46, -92, 46, -92, 58, -38);
    c.quadraticCurveTo(39, -52, 20, -38);
    c.quadraticCurveTo(0, -52, -20, -38);
    c.quadraticCurveTo(-39, -52, -58, -38);
    inked(c, "#ffc145", 4);
    c.beginPath();
    c.moveTo(-20, -38);
    c.quadraticCurveTo(-18, -66, 0, -79);
    c.quadraticCurveTo(18, -66, 20, -38);
    c.quadraticCurveTo(0, -52, -20, -38);
    c.fillStyle = "#ef3e36";
    c.fill();
  },
  scooter(c) {
    c.lineCap = "round";
    const go = (w, s) => {
      c.lineWidth = w;
      c.strokeStyle = s;
      c.beginPath();
      c.moveTo(-44, -14);
      c.lineTo(34, -14);
      c.lineTo(48, -100);
      c.moveTo(36, -102);
      c.lineTo(58, -98);
      c.stroke();
    };
    go(13, INK);
    go(7, "#ffc145");
    for (const x of [ -46, 40 ]) {
      c.beginPath();
      c.arc(x, -9, 10, 0, TAU);
      inked(c, "#3c4657", 4);
      dot(c, x, -9, 3, "#fff");
    }
  }
};

const BAYER = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ].map(v => v / 16 - .47), BULBS = [ -30, 230, 470, 830, 1090, 1430 ];

const snap = v => Math.max(0, Math.min(7, Math.round(v / 36.43))) * 36.43;

function palette(look) {
  const cols = [ "#1a1226", "#ffffff", "#c3ccd3", "#6e7a8a", "#3c4657", "#ffc145", "#ef3e36", "#8e1f2c", "#fff4dc", "#dd9a4e", "#8a5426", "#26150f", "#dff4ff" ].filter(h => !(look.kit && [ "#dd9a4e", "#8a5426" ].includes(h))).map(rgbOf);
  for (const k of [ "skin", "top", "legs", "hairCol", "trim", "shoes", "tie", "apron", "eyes" ]) if (look[k]) for (const h of ramp(look[k])) cols.push(rgbOf(h));
  if (look.fisher) for (const h of ramp(look.fisher)) cols.push(rgbOf(h));
  if (look.sherpa) for (const k of look.sherpa) for (const h of ramp(k)) cols.push(rgbOf(h));
  for (const h of [ ...look.kit || [] ]) cols.push(rgbOf(h));
  if (look.trainers) for (const h of ramp(look.trainers)) cols.push(rgbOf(h));
  return {
    cols: cols,
    lut: new Int16Array(4096).fill(-1)
  };
}

function crunch(v, pal, dither) {
  const c = v.getContext("2d", {
    willReadFrequently: true
  }), im = c.getImageData(0, 0, v.width, v.height), d = im.data, w = v.width;
  for (let i = 0, n = 0; i < d.length; i += 4, n++) {
    if (!dither || d[i + 3] < 128) {
      if (d[i + 3] < 128) {
        d[i + 3] = 0;
        continue;
      }
    }
    d[i + 3] = 255;
    if (pal) {
      const key = d[i] >> 4 << 8 | d[i + 1] >> 4 << 4 | d[i + 2] >> 4;
      let b = pal.lut[key];
      if (b < 0) {
        let best = 1e9;
        pal.cols.forEach((q, j) => {
          const e = (q[0] - d[i]) ** 2 * .9 + (q[1] - d[i + 1]) ** 2 * 1.4 + (q[2] - d[i + 2]) ** 2 * .7;
          if (e < best) {
            best = e;
            b = j;
          }
        });
        pal.lut[key] = b;
      }
      const q = pal.cols[b];
      d[i] = q[0];
      d[i + 1] = q[1];
      d[i + 2] = q[2];
    } else {
      const o = dither ? BAYER[(n % w & 3) + ((n / w | 0) & 3) * 4] * 20 : 0;
      for (let j = 0; j < 3; j++) d[i + j] = snap(d[i + j] + o);
    }
  }
  if (pal) {
    const H = v.height, solid = (x, y) => x >= 0 && y >= 0 && x < w && y < H && d[(y * w + x) * 4 + 3] === 255, edge = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) if (!d[(y * w + x) * 4 + 3] && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) edge.push((y * w + x) * 4);
    for (const i of edge) {
      d[i] = 26;
      d[i + 1] = 18;
      d[i + 2] = 38;
      d[i + 3] = 254;
    }
  }
  c.putImageData(im, 0, 0);
  return v;
}

function sprite(v, w, h, ox, oy, q, draw, pal) {
  v ||= document.createElement("canvas");
  const W = Math.ceil(w * q), H = Math.ceil(h * q);
  if (v.width !== W || v.height !== H) {
    v.width = W;
    v.height = H;
  }
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H);
  c.setTransform(q, 0, 0, q, ox * q, oy * q);
  draw(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  return crunch(v, pal);
}

function layer(res, paint, h = 540) {
  const v = document.createElement("canvas");
  v.width = Math.ceil(STAGE_W * res);
  v.height = Math.ceil(h * res);
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  c.scale(res, res);
  paint(c);
  return crunch(v, null, true);
}

const grad = (c, y0, y1, ...s) => {
  const g = c.createLinearGradient(0, y0, 0, y1);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k));
  return g;
};

const rect = (c, x, y, w, h, f) => {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
};

const poly = (c, f, ...p) => {
  c.fillStyle = f;
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.fill();
};

function awning(c, x, y, w, h, a, b, n) {
  const s = w / n;
  for (let i = 0; i < n; i++) {
    c.fillStyle = i % 2 ? b : a;
    c.beginPath();
    c.moveTo(x + 10 + i * (w - 20) / n, y);
    c.lineTo(x + 10 + (i + 1) * (w - 20) / n, y);
    c.lineTo(x + (i + 1) * s, y + h);
    c.arc(x + (i + .5) * s, y + h, s / 2, 0, Math.PI);
    c.closePath();
    c.fill();
  }
  rect(c, x, y + h - 4, w, 4, "rgba(29,36,48,.18)");
}

function sign(c, text, x, y, size, col, font = "Shrikhand") {
  c.font = `${size}px ${font}, Georgia, serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = col;
  c.fillText(text, x, y);
}

function wheel(c, x, y, r, a, col, lit) {
  c.strokeStyle = col;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(x - r * .5, y + r * 1.35);
  c.lineTo(x, y);
  c.lineTo(x + r * .5, y + r * 1.35);
  c.stroke();
  c.lineWidth = 5;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.stroke();
  c.lineWidth = 2;
  c.beginPath();
  c.arc(x, y, r * .86, 0, TAU);
  for (let i = 0; i < 12; i++) {
    const t = a + i * TAU / 12;
    c.moveTo(x, y);
    c.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r);
  }
  c.stroke();
  for (let i = 0; i < 24; i++) {
    const t = a + i * TAU / 24;
    dot(c, x + Math.cos(t) * r, y + Math.sin(t) * r, 3, i % 2 ? "#ffe9a8" : "#ff8a5a");
  }
  for (let i = 0; i < 12; i++) {
    const t = a + i * TAU / 12, X = x + Math.cos(t) * r, Y = y + Math.sin(t) * r;
    c.fillStyle = lit[i % lit.length];
    c.beginPath();
    c.arc(X, Y + 10, 11, 0, Math.PI);
    c.fill();
    c.fillRect(X - 11, Y + 2, 22, 3);
  }
}

function weather(c, y0, boards) {
  c.save();
  c.globalCompositeOperation = "source-atop";
  for (let i = 0; i < 900; i++) {
    const y = y0 + i * 137 % 18 * 14, x = i * 211 % 1400;
    c.fillStyle = i % 4 ? "rgba(28,12,44,.07)" : "rgba(255,210,160,.09)";
    if (!boards) c.fillRect(x + (y / 14 & 1) * 13, y, 25, 12);
  }
  for (let i = 0; i < 46; i++) {
    const x = i * 307 % 1400, h = 30 + i * 47 % 90;
    c.fillStyle = "rgba(24,10,34,.09)";
    c.fillRect(x, y0 + 8, 3 + i % 6, h);
    c.fillRect(x + 2, y0 + 8, 2, h * 1.5);
  }
  c.fillStyle = grad(c, y0, 440, "rgba(30,20,54,0)", "rgba(30,20,54,.1)", "rgba(22,14,44,.34)");
  c.fillRect(0, 0, 1400, 440);
  c.restore();
}

function clouds(c, cols, y0, y1) {
  for (let b = 0; b < 15; b++) {
    const bx = b * 397 % 1500 - 60, by = y0 + b * 61 % (y1 - y0), s = .7 + b * 29 % 7 * .12;
    cols.forEach((k, n) => {
      c.fillStyle = k;
      for (let i = 0; i < 9; i++) {
        const u = i / 8 - .5;
        c.beginPath();
        c.ellipse(bx + u * 230 * s + n * 9, by - u * 26 + (i * 5 % 3 - 1) * 5 - n * 5, (46 - n * 9) * s * (1.15 - Math.abs(u)), (12 - n * 2.6) * s * (1.2 - Math.abs(u)), -.14, 0, TAU);
        c.fill();
      }
    });
  }
}

const shadeUnder = (c, list) => {
  for (const [x, y, w, h] of list) {
    c.fillStyle = grad(c, y, y + h, "rgba(18,6,36,.7)", "rgba(18,6,36,0)");
    c.fillRect(x, y, w, h);
  }
};

function crowd(c, stage, n) {
  const skins = [ "#e8b090", "#d9a07c", "#f0c0a0", "#e0a484", "#d89a7c" ], tops = [ "#3a6a78", "#a8483c", "#c9963a", "#5a4a78", "#4f7a4a", "#b8a890", "#2f3a58" ], hairs = [ "#241820", "#6b3a28", "#b8905a", "#8a8a98", "#1a1226" ];
  const spots = stage.bulbs ? [ 430, 1062, 1100 ] : [ 246, 862, 1300 ];
  spots.forEach((x, i) => {
    const k = .8 + i * 37 % 5 * .045, beat = i ? 0 : n, up = false, base = 442, dim = h => ramp(mix(h, stage.bulbs ? "#4a2448" : "#1c2c4a", .2)), sk = dim(skins[i % 5]), tp = dim(tops[i * 3 % 7]), lg = dim(tops[(i * 5 + 6) % 7]), hr = dim(hairs[i * 2 % 5]);
    c.save();
    c.translate(x, base - (up && beat ? 5 : 0));
    c.scale((i % 2 ? -1 : 1) * k, k);
    for (const s of [ -1, 1 ]) twoBone(c, [ s * 6, -72, s * 9, -36, s * 9, -3 ], [ 10, 10, 7, 7, 6 ], lg, lg);
    c.fillStyle = "#120a1c";
    for (const s of [ -9, 9 ]) c.fillRect(s - 7, -5, 17, 6);
    const arm = (s, p) => {
      twoBone(c, [ s * 17, -122, ...p ], [ 7, 6.5, 5, 5, 4 ], tp, sk);
    };
    if (up) {
      arm(-1, [ -28, -140, -22, -166 - beat * 8 ]);
      arm(1, [ 28, -140, 24, -170 + beat * 8 ]);
    }
    c.beginPath();
    c.moveTo(-10, -132);
    c.quadraticCurveTo(-22, -130, -20, -112);
    c.lineTo(-15, -66);
    c.lineTo(15, -66);
    c.lineTo(20, -112);
    c.quadraticCurveTo(22, -130, 10, -132);
    c.closePath();
    c.strokeStyle = tp[0];
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = hard(c, 16, -130, -16, -70, tp);
    c.fill();
    if (i % 4 === 1) {
      c.fillStyle = tp[4];
      c.fillRect(-17, -108, 34, 7);
    }
    if (!up) {
      arm(-1, [ -24, -100, -4, -92 + beat * 2 ]);
      arm(1, [ 24, -100, 6, -96 - beat * 3 ]);
      if (i % 3 === 1) {
        c.fillStyle = "#e9dcc0";
        c.fillRect(-3, -108, 15, 14);
        c.fillStyle = "#ffc145";
        for (const q of [ 0, 4, 8 ]) c.fillRect(q - 2, -114 - q % 3 * 2, 3, 8);
      }
    }
    const hy = -149 - beat * 2;
    if (i % 5 === 2) {
      c.fillStyle = hr[1];
      c.fillRect(-13, hy - 6, 26, 28);
    }
    c.beginPath();
    c.ellipse(0, hy, 11, 14, 0, 0, TAU);
    c.strokeStyle = sk[0];
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = hard(c, 9, hy - 12, -9, hy + 12, sk);
    c.fill();
    c.fillStyle = hr[2];
    c.beginPath();
    c.arc(0, hy - 3, 13, Math.PI, 0);
    c.lineTo(11, hy - 6);
    c.lineTo(-11, hy - 5);
    c.fill();
    c.fillStyle = hr[4];
    c.fillRect(1, hy - 14, 6, 2);
    if (i % 4 === 3) {
      c.fillStyle = tp[3];
      c.fillRect(-13, hy - 9, 32, 4);
      c.fillRect(-11, hy - 17, 22, 9);
    }
    c.fillStyle = "#120a1c";
    c.fillRect(1, hy - 1, 3, 2.4);
    c.fillRect(7, hy - 1, 3, 2.4);
    c.fillRect(2, hy + 6, 6, up ? 4 : 1.6);
    c.restore();
  });
}

const STAGES = [ {
  id: "pier",
  name: "End of the pier",
  top: "#5b7f98",
  foot: "#6b3a2a",
  bulbs: 1,
  far(c) {
    rect(c, 0, 0, 1400, 400, grad(c, 0, 350, "#5b7f98", "#8fa6ab", "#cdbb9d", "#f0b77e"));
    for (const [r, a] of [ [ 190, .12 ], [ 140, .18 ], [ 96, .3 ] ]) dot(c, 640, 330, r, `rgba(255,240,190,${a})`);
    dot(c, 640, 330, 62, "#fff0b8");
    clouds(c, [ "#6f8c9d", "#a9b5b2", "#ddd0b4", "#fbe9c6" ], 20, 250);
    poly(c, "#7d8f7a", 0, 345, 0, 262, 90, 250, 190, 268, 260, 300, 330, 318, 380, 345);
    poly(c, "#a3ab86", 0, 262, 90, 250, 190, 268, 120, 272, 40, 280, 0, 278);
    for (let i = 0; i < 9; i++) rect(c, 20 + i * 24, 238 + i * 3 + i % 3 * 4, 17, 24, [ "#e9dcc0", "#d9a07c", "#f3e3b8" ][i % 3]);
    rect(c, 0, 342, 1400, 200, grad(c, 342, 450, "#c9b38f", "#5f8f94", "#2f6470"));
    c.fillStyle = "#ffe9a8";
    for (let i = 0; i < 16; i++) {
      const w = 100 - i * 4 + i * 37 % 40;
      c.beginPath();
      c.ellipse(640 + (i * 53 % 30 - 15), 348 + i * 6, w / 2, 1.8, 0, 0, TAU);
      c.fill();
    }
  },
  live(c, t) {
    wheel(c, 1010, 205, 128, t * .12, "#8f3f4a", [ "#ffc145", "#ef3e36", "#fff4dc", "#1c7c8c" ]);
  },
  mid(c) {
    const P = "#fff0d8", Q = "#e7c9a4";
    rect(c, 40, 250, 360, 190, P);
    rect(c, 40, 250, 70, 190, Q);
    rect(c, 30, 238, 380, 16, "#ef3e36");
    for (const [x, r] of [ [ 95, 44 ], [ 220, 72 ], [ 345, 44 ] ]) {
      c.fillStyle = grad(c, 238 - r, 238, "#3aa2a5", "#17717d");
      c.beginPath();
      c.moveTo(x - r, 238);
      c.bezierCurveTo(x - r * 1.1, 238 - r * .8, x - 10, 238 - r, x, 238 - r * 1.5);
      c.bezierCurveTo(x + 10, 238 - r, x + r * 1.1, 238 - r * .8, x + r, 238);
      c.fill();
      rect(c, x - 1.5, 238 - r * 1.5 - 24, 3, 26, INK);
      poly(c, "#ffc145", x, 238 - r * 1.5 - 24, x + 24, 238 - r * 1.5 - 16, x, 238 - r * 1.5 - 8);
    }
    c.beginPath();
    c.roundRect(110, 262, 220, 48, 8);
    c.fillStyle = "#17606c";
    c.fill();
    sign(c, "Penny Arcade", 220, 287, 29, "#ffe9a8");
    for (const x of [ 70, 155, 240, 325 ]) {
      c.fillStyle = "#7a3340";
      c.beginPath();
      c.moveTo(x - 24, 440);
      c.lineTo(x - 24, 350);
      c.arc(x, 350, 24, Math.PI, 0);
      c.lineTo(x + 24, 440);
      c.fill();
      rect(c, x - 14, 356, 28, 40, "#ffc145");
      rect(c, x - 14, 356, 28, 12, "#ffe9a8");
    }
    for (const [x, w, a, t] of [ [ 560, 170, "#ef3e36", "Whelks" ], [ 1130, 200, "#17717d", "Rock & floss" ] ]) {
      rect(c, x + 8, 300, w - 16, 140, "#8a4a38");
      rect(c, x + 18, 330, w - 36, 52, "#4d2529");
      rect(c, x + 2, 382, w - 4, 58, "#fff0d8");
      awning(c, x - 8, 268, w + 16, 40, a, "#fff4dc", 9);
      sign(c, t, x + w / 2, 411, 25, a);
      for (let i = 0; i < 6; i++) dot(c, x + 34 + i * (w - 68) / 5, 366, 9, [ "#ffc145", "#ff8fa3", "#fff4dc" ][i % 3]);
    }
    c.strokeStyle = "#0f4c58";
    c.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const a = BULBS[i], b = BULBS[i + 1];
      c.beginPath();
      c.moveTo(a, 176);
      c.quadraticCurveTo((a + b) / 2, 250, b, 176);
      c.stroke();
    }
    c.strokeStyle = "#0f4c58";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, 384);
    c.lineTo(1400, 384);
    c.moveTo(0, 428);
    c.lineTo(1400, 428);
    c.stroke();
    c.lineWidth = 3;
    c.beginPath();
    for (let x = 420; x < 1400; x += 22) if (!(x > 552 && x < 738) && !(x > 1120)) {
      c.moveTo(x, 384);
      c.lineTo(x, 428);
    }
    c.stroke();
    for (const x of [ 470, 830, 1090 ]) {
      rect(c, x - 4, 190, 8, 250, "#0f4c58");
      rect(c, x - 9, 420, 18, 20, "#0f4c58");
      c.beginPath();
      c.moveTo(x - 26, 206);
      c.quadraticCurveTo(x, 176, x + 26, 206);
      c.lineWidth = 5;
      c.stroke();
      for (const s of [ -26, 26 ]) {
        dot(c, x + s, 216, 24, "rgba(255,233,168,.28)");
        dot(c, x + s, 216, 12, "#fff0b8");
      }
    }
    weather(c, 236, 1);
    shadeUnder(c, [ [ 552, 312, 186, 60 ], [ 1122, 312, 216, 60 ], [ 40, 254, 360, 26 ] ]);
  },
  front(c) {
    for (const x of [ 150, 1250 ]) {
      rect(c, x, 470, 30, 80, "#0d0a18");
      rect(c, x - 6, 462, 42, 12, "#1d1830");
      rect(c, x - 6, 462, 42, 3, "#8a4a52");
    }
    c.strokeStyle = "#0d0a18";
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-20, 500);
    c.quadraticCurveTo(70, 560, 160, 486);
    c.moveTo(1270, 486);
    c.quadraticCurveTo(1350, 560, 1420, 500);
    c.stroke();
  },
  ground(c) {
    rect(c, 0, 432, 1400, 108, grad(c, 432, 540, "#a85f46", "#6b3436"));
    rect(c, 0, 432, 1400, 5, "#f0b27f");
    c.strokeStyle = "rgba(70,28,24,.5)";
    c.lineWidth = 2.5;
    c.beginPath();
    for (let i = -14; i < 50; i++) {
      c.moveTo(700 + (i * 40 - 700) * .92, 436);
      c.lineTo(700 + (i * 40 - 700) * 1.3, 540);
    }
    c.stroke();
    for (let i = 0; i < 60; i++) dot(c, i * 97 % 1400, 446 + i * 41 % 88, 1.8, "rgba(40,14,24,.8)");
    for (let i = -14; i < 50; i++) {
      const p = y => 700 + (i * 40 - 700) * (.92 + (y - 436) / 104 * .38), n = i * 7919 % 13;
      poly(c, n % 3 ? `rgba(40,14,40,${.06 + n % 5 * .045})` : "rgba(255,170,90,.14)", p(436), 437, p(436) + 37, 437, p(540) + 52, 540, p(540), 540);
      for (let g = 0; g < 3; g++) {
        const y = 446 + (n * 17 + g * 31) % 80;
        mark(c, "rgba(48,18,32,.55)", 1.4, p(y) + 10 + g * 9, y, p(y) + 11 + g * 9.5, y + 14);
      }
    }
    for (const [x, y, w] of [ [ 260, 500, 70 ], [ 700, 520, 100 ], [ 1120, 486, 60 ] ]) {
      c.fillStyle = "rgba(24,20,48,.55)";
      c.beginPath();
      c.ellipse(x, y, w, 9, 0, 0, TAU);
      c.fill();
      c.fillStyle = "rgba(255,160,100,.5)";
      c.beginPath();
      c.ellipse(x - 8, y - 2, w * .6, 2, 0, 0, TAU);
      c.fill();
    }
    rect(c, 0, 437, 1400, 9, "rgba(24,10,34,.5)");
  }
}, {
  id: "chippy",
  name: "Chippy at closing",
  top: "#1b2c4a",
  foot: "#1b3a40",
  bulbs: 0,
  far(c) {
    rect(c, 0, 0, 1400, 460, grad(c, 0, 440, "#1b2c4a", "#3f5673", "#8a8f8f"));
    clouds(c, [ "#24395a", "#35496a", "#4f627e", "#74839a" ], 30, 230);
    for (let i = 0; i < 50; i++) dot(c, i * 211 % 1400, i * 67 % 210, i % 4 ? 1.2 : 2.2, "#dff3dc");
    dot(c, 1010, 96, 70, "rgba(255,248,214,.12)");
    dot(c, 1010, 96, 44, "#fff6d2");
    dot(c, 998, 88, 8, "#ecdcae");
    dot(c, 1024, 108, 6, "#ecdcae");
    for (let i = 0; i < 12; i++) {
      const x = i * 122 - 10, h = 215 + i * 53 % 46;
      rect(c, x, h + 30, 122, 300, i % 2 ? "#1a5557" : "#175052");
      poly(c, "#124447", x - 4, h + 32, x + 61, h - 8, x + 126, h + 32);
      rect(c, x + 88, h - 22, 18, 40, "#124447");
      for (const [a, b] of [ [ 20, 50 ], [ 72, 50 ], [ 20, 100 ], [ 72, 100 ] ]) rect(c, x + a, h + b, 24, 30, (i * 7 + a + b) % 3 ? "#0f3c40" : "#ffd77e");
    }
  },
  live() {},
  mid(c) {
    const shop = (x, w, wall, trim) => {
      rect(c, x, 190, w, 250, wall);
      rect(c, x, 182, w, 12, trim);
      c.strokeStyle = "rgba(29,36,48,.16)";
      c.lineWidth = 2;
      c.beginPath();
      for (let y = 206; y < 440; y += 14) {
        c.moveTo(x, y);
        c.lineTo(x + w, y);
      }
      c.stroke();
    };
    shop(330, 520, "#b6483c", "#ffe9c8");
    shop(850, 330, "#d9a05b", "#fff4dc");
    shop(0, 330, "#7a5a4e", "#c9a88f");
    shop(1180, 220, "#8d4a44", "#ffe9c8");
    rect(c, 352, 300, 476, 140, "#fff4dc");
    rect(c, 366, 312, 330, 104, grad(c, 312, 416, "#fff2b0", "#ffc65a"));
    rect(c, 716, 312, 92, 128, "#17606c");
    rect(c, 728, 324, 68, 78, "#fff2b0");
    rect(c, 366, 384, 330, 32, "#7f95a0");
    rect(c, 366, 380, 330, 6, "#dce7ea");
    for (let i = 0; i < 5; i++) {
      rect(c, 384 + i * 42, 352, 30, 28, "#ef3e36");
      for (let j = 0; j < 5; j++) rect(c, 385 + i * 42 + j * 6, 340 + (i + j) % 3 * 4, 4, 16, "#ffe08a");
    }
    rect(c, 604, 322, 80, 48, "#1d2430");
    c.fillStyle = "#fff4dc";
    for (let i = 0; i < 4; i++) {
      c.fillRect(612, 330 + i * 9, 40 - i * 5, 3);
      c.fillRect(664, 330 + i * 9, 12, 3);
    }
    rect(c, 344, 226, 492, 56, "#0f4c58");
    rect(c, 344, 226, 492, 5, "#3aa2a5");
    sign(c, "The Cheeky Chip", 590, 256, 38, "#ffe9a8");
    awning(c, 344, 280, 492, 22, "#ef3e36", "#fff4dc", 21);
    rect(c, 872, 226, 286, 44, "#fff4dc");
    sign(c, "Sock It To Me", 1015, 249, 28, "#17717d");
    rect(c, 880, 286, 200, 154, "#bfe3e0");
    for (let i = 0; i < 4; i++) {
      rect(c, 888 + i * 48, 344, 44, 72, "#fff");
      dot(c, 910 + i * 48, 382, 16, "#17717d");
      dot(c, 906 + i * 48, 378, 9, "#79c7c9");
    }
    rect(c, 1096, 286, 58, 154, "#17606c");
    rect(c, 1106, 298, 38, 60, "#bfe3e0");
    for (const [x, k] of [ [ 70, "#2f7d5b" ], [ 140, "#3c4657" ], [ 1220, "#2f7d5b" ] ]) {
      poly(c, k, x, 350, x + 58, 350, x + 52, 440, x + 6, 440);
      rect(c, x - 5, 340, 68, 13, shade(k, -.25));
      rect(c, x + 8, 366, 42, 5, shade(k, .2));
    }
    rect(c, 40, 230, 120, 80, "#fff4dc");
    sign(c, "Lost: one", 100, 256, 20, INK);
    sign(c, "dignity", 100, 282, 22, "#ef3e36");
    for (const x of [ 270, 1165 ]) {
      rect(c, x - 4, 130, 8, 310, "#0b2a30");
      rect(c, x - 4, 126, 54, 7, "#0b2a30");
      rect(c, x + 26, 132, 28, 9, "#fff6d2");
      poly(c, "rgba(255,240,180,.16)", x + 26, 140, x + 54, 140, x + 130, 440, x - 60, 440);
    }
    weather(c, 190, 0);
    shadeUnder(c, [ [ 344, 304, 492, 34 ], [ 872, 270, 286, 24 ] ]);
    rect(c, 838, 194, 8, 246, "#3a2430");
    rect(c, 838, 194, 2, 246, "#8a5a52");
    for (const y of [ 230, 310, 390 ]) rect(c, 834, y, 16, 5, "#24141f");
    for (const [x, y, k] of [ [ 180, 250, "#d9b45a" ], [ 214, 262, "#8fb8b0" ], [ 1196, 236, "#d98a5a" ], [ 1240, 224, "#c9c0a0" ] ]) {
      rect(c, x, y, 30, 42, k);
      rect(c, x + 5, y + 6, 20, 14, "#3a2430");
      rect(c, x + 5, y + 25, 20, 3, "#5a3a3a");
      rect(c, x + 5, y + 31, 13, 3, "#5a3a3a");
      poly(c, "#4a2c30", x + 30, y + 42, x + 18, y + 42, x + 30, y + 30);
    }
  },
  front(c) {
    rect(c, 90, 476, 90, 80, "#0a1218");
    rect(c, 82, 468, 106, 12, "#16262e");
    rect(c, 82, 468, 106, 3, "#5f9e94");
    rect(c, 1262, 484, 70, 60, "#0a1218");
    poly(c, "#16262e", 1256, 484, 1296, 464, 1338, 484);
    poly(c, "#ffc98a", 1284, 470, 1290, 450, 1296, 470);
    poly(c, "#ffc98a", 1294, 470, 1306, 452, 1304, 472);
  },
  ground(c) {
    rect(c, 0, 434, 1400, 16, "#a7b4ae");
    rect(c, 0, 448, 1400, 5, "#6c7d7b");
    rect(c, 0, 452, 1400, 88, grad(c, 452, 540, "#2b3b4a", "#151d2c"));
    c.fillStyle = "rgba(255,205,110,.25)";
    for (let i = 0; i < 9; i++) {
      c.beginPath();
      c.ellipse(530 + i * 61 % 50, 460 + i * 9, 150 - i * 9, 3, 0, 0, TAU);
      c.fill();
    }
    c.fillStyle = "rgba(160,220,215,.2)";
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.ellipse(985, 462 + i * 11, 90 - i * 9, 2.5, 0, 0, TAU);
      c.fill();
    }
    for (let i = 0; i < 260; i++) rect(c, i * 379 % 1400, 455 + i * 53 % 84, 2 + i % 3, 1.6, i % 3 ? "rgba(8,10,22,.6)" : "rgba(150,170,180,.35)");
    for (const [x, y] of [ [ 180, 480 ], [ 620, 500 ], [ 980, 474 ], [ 1290, 505 ] ]) mark(c, "#0c101c", 2.2, x, y, x + 24, y + 6, x + 38, y + 1, x + 66, y + 12, x + 74, y + 24);
    for (const [x, w] of [ [ 430, 90 ], [ 1080, 70 ] ]) {
      c.fillStyle = "#101728";
      c.beginPath();
      c.ellipse(x, 492, w, 9, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#ffb35a";
      c.beginPath();
      c.ellipse(x + 10, 490, w * .5, 2, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#d6503f";
      c.fillRect(x - 30, 494, 40, 2);
    }
    for (let x = 0; x < 1400; x += 62) rect(c, x, 434, 2, 16, "#5a6a6c");
    for (const [x, k] of [ [ 300, "#e9dcc0" ], [ 760, "#d23a30" ], [ 905, "#e9dcc0" ] ]) {
      poly(c, k, x, 446, x + 14, 438, x + 24, 447, x + 12, 452);
    }
    rect(c, 0, 520, 1400, 4, "#c9963a");
    rect(c, 0, 529, 1400, 4, "#c9963a");
    for (let i = 0; i < 70; i++) rect(c, i * 83 % 1400, 519 + i % 2 * 9, 5 + i % 7, 6, "#1a2433");
  }
} ];
