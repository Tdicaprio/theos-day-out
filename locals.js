const NAVY = "#24306d", JET = "#24242c", JEANS = "#7ca4d8", WHT = "#f4f4fa", GREY = "#8a8a9c";

const dress = o => {
  for (const id in o) {
    const f = FOES[id], {name: name, ...look} = o[id];
    if (name) f.name = name;
    for (const k in look) if (look[k] === null) delete f.look[k]; else f.look[k] = look[k];
  }
};

dress({
  gaz: {
    name: "Kyle",
    top: JET,
    trim: "#6d6d84",
    legs: JET,
    shoes: WHT,
    ridge: "#48d8c0",
    hood: null,
    ball: "#1c1c24",
    track: 1
  },
  baz: {
    name: "Dooley",
    top: JET,
    trim: GREY,
    legs: JET,
    shoes: GREY,
    ridge: "#b6b6db",
    mask: "#1c1c24",
    beard: null,
    hood: "up",
    track: 1
  },
  shaz: {
    name: "Chelsea",
    top: JET,
    trim: GREY,
    legs: "#6d6d84",
    shoes: WHT,
    ridge: "#ff92b6",
    puffer: 1
  },
  jord: {
    name: "Jake",
    top: "#8a8a9c",
    trim: JET,
    legs: "#8a8a9c",
    shoes: "#494960",
    ridge: "#ff6d24",
    hood: "down",
    beard: null,
    track: 1
  },
  meg: {
    name: "Ellie",
    top: "#dbd0c4",
    trim: JET,
    legs: JET,
    shoes: WHT,
    ridge: "#ff92b6",
    hood: "down"
  },
  ste: {
    top: NAVY,
    trim: WHT,
    legs: NAVY,
    shoes: WHT,
    track: 1
  },
  des: {
    name: "Murphy",
    top: "#48c8a8",
    trim: "#ffffff",
    legs: JEANS,
    shoes: WHT
  },
  mo: {
    name: "Carol"
  },
  jean: {
    name: "Elaine"
  },
  kev: {
    top: JET,
    trim: "#494960",
    beanie: "#1c1c24",
    legs: "#494960",
    ridge: "#b6b6db",
    shoes: GREY
  },
  macca: {
    name: "Maca",
    top: JET,
    trim: "#db2424",
    legs: JET,
    shoes: GREY,
    ridge: "#db2424",
    hood: null,
    puffer: 1,
    track: 1
  },
  tez: {
    name: "Smigger",
    top: "#494960",
    trim: JET,
    legs: "#494960",
    shoes: JET,
    ridge: "#b6ff49",
    hood: "up",
    hair: "crop",
    hairCol: "#5a3020",
    track: 1
  },
  lou: {
    name: "Jess",
    top: "#ffb6c8",
    trim: "#ffffff",
    legs: JET,
    shoes: WHT,
    ridge: "#b6b6db",
    hood: "down"
  },
  milo: {
    name: "Mark the milk"
  },
  bev: {
    name: "Jackie"
  },
  colin: {
    name: "Darren, security",
    hairCol: "#5a3020"
  },
  dom: {
    name: "Connor"
  },
  ry: {
    name: "Ryan",
    hairCol: "#8a4a24"
  },
  rita: {
    name: "Lizzy",
    hair: "rollers"
  },
  san: {
    name: "Joanne"
  },
  janice: {
    name: "Dole Sarah"
  },
  keith: {
    name: "Dole Chris"
  },
  jax: {
    name: "Jay",
    top: NAVY,
    trim: "#7c9cd0",
    legs: JET,
    shoes: WHT,
    ridge: "#7c9cd0",
    puffer: 1
  },
  cody: {
    name: "Dalton",
    top: "#34344e",
    trim: GREY,
    legs: JET,
    shoes: WHT,
    ridge: "#4970ff",
    hood: null,
    ball: "#1c1c24",
    hairCol: "#8a4a24",
    track: 1
  },
  cadge: {
    top: "#a4a4b4",
    trim: "#8a8a9c",
    legs: "#a4a4b4",
    shoes: "#24242c",
    beanie: null,
    coat: null,
    ball: "#1c1c24",
    hood: "down",
    track: 1
  },
  tel: {
    name: "Danny"
  },
  barry: {
    name: "Sean the fish"
  },
  wendy: {
    name: "Teressa Wool",
    hairCol: "#c0402c"
  },
  pauline: {
    name: "Caff Leanne"
  },
  nat: {
    name: "Faye"
  },
  winnie: {
    hair: "rollers"
  },
  robbo: {
    name: "Robo"
  },
  deano: {
    name: "Nicko",
    hairCol: "#5a3020"
  },
  smithy: {
    name: "Whitey"
  },
  woody: {
    name: "Willow"
  },
  mick: {
    name: "Micker, left back"
  },
  trev: {
    name: "Wrighty in goal"
  },
  lenny: {
    name: "Walker the lino"
  },
  ken: {
    name: "Kit man Ben"
  },
  shirl: {
    name: "Mel, front desk"
  },
  tina: {
    name: "Steph Tyres"
  },
  gord: {
    name: "Mick, forklift"
  },
  norm: {
    name: "Jocko, the tip"
  },
  lyn: {
    name: "Jade, the tip"
  },
  josh: {
    name: "Joel, helping",
    hairCol: "#e8c04a"
  },
  reff: {
    name: "Ellis, the ref"
  },
  spence: {
    name: "Anton",
    top: JET,
    trim: "#6d6d84",
    mask: "#1c1c24",
    ridge: "#b6b6db"
  },
  kez: {
    name: "Terri-Ann",
    top: "#343448",
    trim: "#b6b6db",
    legs: "#8a8a9c",
    hairCol: "#e8c04a",
    puffer: 1
  },
  ant: {
    name: "Our Fieldsy",
    top: JET,
    trim: WHT,
    legs: JET,
    shoes: WHT,
    ridge: "#ffb600",
    puffer: null,
    track: 1,
    ball: "#1c1c24"
  },
  lee: {
    name: "Our Fremo",
    top: "#8a8a9c",
    trim: WHT,
    legs: "#8a8a9c",
    shoes: WHT,
    ridge: "#ffb600",
    puffer: null,
    track: 1,
    ball: "#1c1c24"
  },
  fizz: {
    name: "Jodie",
    hair: "tail"
  },
  tank: {
    name: "Johno"
  },
  mags: {
    hair: "rollers",
    gown: 1
  },
  poley: {
    hard: "#ffdb49",
    beanie: null
  },
  chant: {
    name: "Chantell"
  },
  bexx: {
    hair: "bun",
    hairCol: "#6d3a20"
  },
  karl: {
    name: "Kagool Key",
    legs: JET,
    shoes: GREY,
    ridge: "#ffdb49"
  },
  lefty: {
    top: JET,
    legs: JET,
    ridge: "#db2424"
  },
  righty: {
    top: JET,
    legs: JET,
    ridge: "#4970ff"
  },
  peggy: {
    hair: "rollers",
    hairCol: "#b0a8a0"
  }
});

const FAIR = [ "#ffc8a8", "#f0b890", "#ffbca4" ], OTHERS = {
  paula: "#8a5640",
  joe: "#c08058",
  tina: "#b87850",
  quent: "#b0744c",
  brenda: "#8a5640",
  h: 0
};

Object.values(FOES).forEach((f, i) => {
  if (f.look.goat || OTHERS[f.id] === 0) return;
  f.look.skin = OTHERS[f.id] || FAIR[i % 3];
});

for (const h of FAIR) rampMemo[h] = [ mix(sink(h, .2), "#0a0418", .6), "#d08468", "#f6ac8c", h, "#ffe4d0" ];

Object.assign(FOES, {
  laffo: {
    id: "laffo",
    name: "Laffo, brickie",
    hp: 54,
    speed: 3.1,
    power: .9,
    size: 1.04,
    build: 1.22,
    brain: "cue",
    arm: "spirit9",
    points: 470,
    lines: [ "You are standing on me wet cement!", "Who has had one of me BRICKS?", "That is two days late, that. Cash.", "You are not even LEVEL, lad.", "Tea first. Then I will batter you." ],
    look: {
      skin: FAIR[2],
      hairCol: "#8a4a24",
      hair: "crop",
      beard: "full",
      jaw: 1,
      hard: "#ffffff",
      top: "#d8e020",
      trim: "#c4c4d8",
      legs: "#8a7a5c",
      shoes: "#924924"
    }
  },
  simo: {
    id: "simo",
    name: "Simo, sparky",
    hp: 44,
    speed: 3.3,
    power: .82,
    size: 1.02,
    build: 1.02,
    brain: "thrower",
    throws: "plug9",
    points: 440,
    lines: [ "Who wired YOU up? Cowboys.", "I will knock your lights out. Part P.", "That will be ninety quid call-out.", "Do not touch that. Or that. Or ME.", "Have you tried turning it off?" ],
    look: {
      skin: FAIR[0],
      hairCol: "#5a3020",
      hair: "crop",
      beard: "short",
      top: "#34508c",
      trim: "#ffb600",
      legs: "#34344e",
      shoes: "#924924"
    }
  },
  louise: {
    id: "louise",
    name: "Doorstep Louise",
    hp: 46,
    speed: 3,
    power: .84,
    size: 1,
    build: 1.04,
    brain: "thrower",
    throws: "slip9",
    points: 430,
    lines: [ "I have only come out for me MILK!", "I am not even DRESSED, lad!", "These rollers do not come out till six!", "Get off me begonias!", "I know your mum. And your nan." ],
    look: {
      skin: FAIR[1],
      hairCol: "#e8c04a",
      hair: "rollers",
      coat: "long",
      gown: 1,
      top: "#ff92b6",
      trim: "#ffffff",
      legs: "#ffb6db",
      shoes: "#ffffff"
    }
  }
});

Object.assign(FOE_HITS, {
  plug9: {
    s: 26,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "plug9"
  },
  slip9: {
    s: 22,
    a: 2,
    r: 30,
    pose: "fling",
    kind: "shot",
    prop: "slip9",
    toss: {
      dmg: 7
    }
  }
});

ARMS.spirit9 = 8;

HITS.spirit9 = {
  s: 6,
  a: 5,
  r: 14,
  dmg: 16,
  push: 10,
  x: [ -10, 176 ],
  dz: 32,
  pose: "sweep",
  down: 1,
  swing: 1
};

PROPS.spirit9 = c => {
  rect(c, -40, -12, 172, 24, "#1a0a20");
  rect(c, -36, -8, 164, 16, "#ffdb49");
  rect(c, -36, 3, 164, 5, "#db9224");
  for (const x of [ -24, 36, 98 ]) {
    rect(c, x - 2, -8, 24, 14, "#1a0a20");
    rect(c, x + 1, -5, 18, 8, "#b6ff6d");
    rect(c, x + 8, -5, 5, 8, "#ffffff");
  }
};

STUFF.spirit9 = c => {
  c.translate(-46, -16);
  PROPS.spirit9(c);
};

PROPS.plug9 = c => {
  mark(c, "#1a0a20", 9, -14, 4, -30, 16, -22, 30, -40, 34);
  mark(c, "#ffffff", 4, -14, 4, -30, 16, -22, 30, -40, 34);
  rect(c, -18, -20, 34, 40, "#1a0a20");
  rect(c, -14, -16, 26, 32, "#ffffff");
  rect(c, -14, 6, 26, 10, "#b6b6db");
  for (const y of [ -13, -2, 9 ]) {
    rect(c, 12, y - 2, 18, 9, "#1a0a20");
    rect(c, 14, y, 13, 5, "#ffdb49");
  }
};

PROPS.slip9 = c => {
  shape(c, "#ffffff", "#1a0a20", -34, 2, -30, 14, 28, 14, 34, 4, 26, -8, 8, -16, 0, -4, -30, -2);
  shape(c, "#ff92b6", "#1a0a20", 0, 6, 4, -16, 18, -20, 32, -4, 33, 6);
  for (const [x, y] of [ [ 8, -20 ], [ 17, -23 ], [ 25, -16 ] ]) {
    dot(c, x, y, 8, "#1a0a20");
    dot(c, x, y, 5.4, "#ffffff");
  }
};

SHRED.spirit9 = [ "#ffdb49", "#b6ff6d" ];

{
  const g = WALKS[8].gates;
  g[0].wave = [ [ "louise", 1, 0 ], [ "jan", -1, 60 ], [ "gail", 1, 200 ], [ "louise", 1, 340 ] ];
  g[1].wave = [ [ "laffo", 1, 0 ], [ "frank", -1, 70 ], [ "simo", 1, 200 ], [ "laffo", -1, 340 ] ];
  g[2].wave = [ [ "simo", 1, 0 ], [ "brenda", -1, 100 ], [ "frank", 1, 220 ], [ "laffo", -1, 360 ] ];
  g[3].wave = [ [ "simo", 1, 0 ], [ "gail", -1, 80 ], [ "louise", 1, 220 ], [ "laffo", 1, 380 ] ];
}

const FOLK = [ {
  hair: "rollers",
  hairCol: "#8a4a24",
  coat: "long",
  gown: 1,
  top: "#92b6ff",
  legs: "#dbdbf0",
  shoes: "#ff92b6",
  cup: 1
}, {
  hair: "crop",
  hairCol: "#5a3020",
  beard: "short",
  hard: "#ffdb49",
  top: "#ff8a2a",
  trim: "#ffffb6",
  legs: "#6d5a3c",
  shoes: "#924924"
}, {
  hair: "crop",
  hairCol: "#8a4a24",
  ball: "#1c1c24",
  top: JET,
  trim: GREY,
  legs: JET,
  shoes: WHT,
  ridge: "#48d8c0",
  track: 1
}, {
  hair: "perm",
  hairCol: "#d4d4e8",
  old: 1,
  glasses: 1,
  top: "#8a5aa8",
  legs: "#5a4a5c"
}, {
  hair: "crop",
  hairCol: "#e8c04a",
  top: "#34508c",
  trim: "#ffb600",
  legs: "#49496d",
  shoes: "#924924",
  cup: 1
}, {
  hair: "crop",
  hairCol: "#241a20",
  beard: "short",
  coat: "long",
  gown: 1,
  top: "#8c2434",
  legs: "#b6b6db",
  shoes: "#6d4924",
  cup: 1
}, {
  hair: "tail",
  hairCol: "#e8c04a",
  top: JET,
  legs: "#8a8a9c",
  shoes: WHT,
  ridge: "#ff92b6",
  puffer: 1
}, {
  hair: "thin",
  hairCol: "#c4bab0",
  old: 1,
  top: "#5a7a5c",
  trim: "#dba46a",
  legs: "#5a4a3c"
}, {
  hair: "none",
  hard: "#ffffff",
  beard: "full",
  top: "#d8e020",
  trim: "#c4c4d8",
  legs: "#34405a",
  shoes: "#924924"
}, {
  hair: "rollers",
  hairCol: "#c0402c",
  old: 1,
  apron: "#ffffff",
  top: "#48b0a0",
  legs: "#5a4a78",
  shoes: "#ffffff"
}, {
  hair: "crop",
  hairCol: "#5a3020",
  hood: "up",
  top: JET,
  trim: GREY,
  legs: JET,
  shoes: GREY,
  ridge: "#db2424",
  puffer: 1
} ];

const HOMES = [ [ [ 2140, 0, 1 ], [ 2620, 7, -1 ], [ 3280, 1, -1 ], [ 5560, 5, 1 ], [ 6020, 3, -1 ], [ 7200, 4, 1 ], [ 8650, 6, -1 ] ], [ [ 700, 5, 1 ], [ 1530, 8, -1 ], [ 2300, 0, -1 ], [ 3300, 7, 1 ], [ 4300, 2, 1 ], [ 5300, 9, -1 ], [ 6400, 1, 1 ], [ 7400, 6, -1 ] ], [ [ 700, 6, 1 ], [ 2400, 7, -1 ], [ 4100, 4, -1 ], [ 5300, 2, 1 ], [ 6400, 1, -1 ], [ 7600, 0, 1 ] ], [], [], [ [ 1200, 2, 1 ], [ 2500, 9, -1 ], [ 3900, 10, 1 ], [ 5010, 5, -1 ], [ 6700, 0, 1 ] ], [], [ [ 1500, 5, 1 ], [ 4380, 0, -1 ], [ 5060, 10, 1 ], [ 8200, 7, -1 ] ], [ [ 640, 9, 1 ], [ 1080, 5, -1 ], [ 1720, 8, 1 ], [ 2560, 3, -1 ], [ 3020, 0, 1 ], [ 3560, 4, -1 ], [ 4700, 6, 1 ], [ 5215, 7, -1, "#8a5640" ], [ 6097, 1, 1 ], [ 6803, 2, -1 ], [ 13413, 6, 1 ] ] ];

function neighbours(c, i) {
  for (const [at, n, d, skin] of HOMES[WALKS.indexOf(WALK)] || []) {
    const x = at - i * 1400;
    if (x < -90 || x > 1490) continue;
    const {cup: cup, ...look} = FOLK[n];
    stander(c, x, 452, {
      skin: skin || FAIR[n % 3],
      trim: "#ffffff",
      ...look,
      holds: cup ? "mug" : null
    }, d, .86);
  }
}

dress({
  frank: {
    name: "Postman Frank",
    top: "#db2424",
    trim: "#ffffff",
    cap: null,
    ball: "#24305e",
    beard: "short",
    hairCol: "#8a4a24",
    tee: 1,
    shorts: "#24305e",
    legs: "#24243f",
    shoes: "#24242c",
    pack: "#db2424",
    post: 1
  },
  paula: {
    top: "#db2424",
    trim: "#ffffff",
    shorts: "#24305e",
    legs: "#24243f",
    shoes: "#24242c"
  },
  poley: {
    name: "Scaffold Gaz"
  }
});

FOLK.push({
  hair: "thin",
  hairCol: "#8a7a70",
  beard: "short",
  ball: "#24305e",
  top: "#db2424",
  trim: "#ffffff",
  tee: 1,
  shorts: "#24305e",
  legs: "#24243f",
  shoes: "#24242c",
  pack: "#db2424",
  post: 1
});

HOMES[0].push([ 1800, 11, 1 ]);

HOMES[2].push([ 3560, 11, -1 ]);

const PAUL = {
  0: [ 3, "Right! What is all this, then?", "You've missed it, Paul. ALL of it." ],
  1: [ 2, "I came as soon as I finished me pasty.", "You'd have loved it, Paul." ],
  2: [ 4, "Nothing to see here! ...Was there?", "There was LOADS to see, Paul." ],
  3: [ 3, "Has anyone seen a disturbance?", "I AM the disturbance, Paul." ],
  4: [ 4, "Sorry. I could not get parked.", "You take your time, Paul. No rush." ],
  7: [ 3, "Nice quiet night, this.", "Paul. The bins are MOVING." ],
  8: [ 6, "Morning! Did I miss anything?", "NINE LEVELS, Paul. Nine." ],
  9: [ 6, "Afternoon! All quiet, I see!", "Look BEHIND you, Paul." ]
};

const PCPAUL = {
  id: "pcpaul",
  name: "PC Paul",
  size: 1.06,
  build: 1.16,
  speed: 3,
  power: 1,
  look: {
    skin: FAIR[2],
    hairCol: "#8a4a24",
    hair: "crop",
    helmet: 1,
    vis: 1,
    jaw: .6,
    top: "#24243f",
    trim: "#dbdbf0",
    legs: "#24243f",
    shoes: "#1c1c24"
  }
};

POSE.idle_pcpaul = [ 0, -97, .02, 13, 0, -13, 0, 16, 44, -14, 46, 0, 0 ];

function copperTick(b, h) {
  const p = PAUL[WALKS.indexOf(WALK)];
  if (!p || b.phase !== "walk") return;
  const was = b.gateP ?? b.gate;
  b.gateP = b.gate;
  const half = b.viewW / 2;
  if (b.gate === p[0] + 1 && was === p[0] && !b.pc) {
    const c = b.pc = newWalker(PCPAUL, b.cam - half - 90, 22, 1, 0);
    c.on = 0;
    c.n = 0;
  }
  const c = b.pc;
  if (!c) return;
  if (c.say && --c.sayT <= 0) c.say = null;
  c.n++;
  if (b.locked && c.on < 3) {
    c.say = null;
    c.on = 3;
  }
  const walk = d => {
    c.vx = d * 3.6;
    c.x += c.vx;
    c.walk += 3.6;
    c.face = d;
  };
  if (!c.on) {
    const gap = h.x - c.x;
    if (gap > 170) walk(1); else {
      c.vx = 0;
      c.on = 1;
      c.n = 0;
      speakUp(b, c, p[1], 110);
    }
    if (c.n > 500) c.on = 3;
  } else if (c.on === 1) {
    c.vx = 0;
    c.face = Math.sign(h.x - c.x) || 1;
    if (!c.say) {
      c.on = 2;
      c.n = 0;
      if (!(h.bagT > 0)) speakUp(b, h, p[2], 110);
    }
  } else if (c.on === 2) {
    c.vx = 0;
    if (c.n > 130) c.on = 3;
  } else {
    walk(-1);
    if (c.x < b.cam - half - 160) b.pc = null, b.gateP = b.gate;
  }
}

const SIZE = {
  torch: .52,
  clipboard: .5,
  case: .62,
  bat: .6,
  pan: .64,
  nana: .8,
  loaf: .78,
  exhaust: .78,
  carpet: .86,
  skate9: .76,
  noodle9: .84,
  flag: .84,
  fish: .8,
  handbag: .55,
  wool: .68,
  kebab: .76,
  marrow: .7,
  biscuit: .56,
  sausage: .68,
  jar: .62,
  milk: .8,
  cabbage: .82,
  number: .74,
  spud: .76,
  card: .74,
  stud: .86,
  record: .8,
  messages: .8,
  sponge: .68,
  feed: .76,
  rocket: .72,
  spanner: .66,
  daily: .74,
  tamb: .68,
  fine: .56,
  brew: .74,
  hubcap: .72,
  bauble: .6,
  bream: .74,
  haddock: .62,
  maggots: .68,
  boot8: .76,
  gnome: .86,
  keys9: .56,
  parcel9: .84,
  mat9: .6,
  cup9: .66,
  brick9: .56,
  blow10: .78,
  mic10: .82,
  dart10: .7,
  pot10: .8,
  card10: .62,
  domino10: .5,
  teddy10: .82,
  sock10: .8,
  cosh: .8,
  plug9: .58,
  slip9: .66,
  spirit9: .8,
  peas: .8,
  book: .82,
  form: .82,
  yarn: .84
};

const SCRAN = {
  tea: .82,
  burger: .78,
  crisps: .78,
  pasty: .84,
  saltpep: .84,
  sarnie: .8,
  mealdeal: .78,
  noodles: .7,
  whack: .66,
  nelly: .74,
  lasagne: .76,
  crumpet: .84,
  eggbanjo: .74,
  pancakes: .74,
  egg10: .7,
  finger10: .72,
  trifle10: .72,
  donut: .9,
  toastie: .9,
  roast: .92
};

const sized = (box, k, s) => {
  const f = box[k];
  if (f) box[k] = (c, ...a) => {
    c.save();
    c.scale(s, s);
    f(c, ...a);
    c.restore();
  };
};

for (const k in SIZE) {
  sized(PROPS, k, SIZE[k]);
  if (![ "brick9", "spirit9" ].includes(k)) sized(STUFF, k, SIZE[k]);
}

for (const k in SCRAN) sized(STUFF, k, SCRAN[k]);

sized(STUFF, "sign", .86);

for (const k in SIZE) if (ARMS[k] && HITS[k]) HITS[k].x[1] = Math.round(HITS[k].x[1] * (.6 + .4 * SIZE[k]));

PROPS.pint = c => {
  poly(c, "#1a0a20", -9, -19, 9, -19, 7, 13, -7, 13);
  poly(c, "#ffb600", -6, -12, 6, -12, 5, 10, -5, 10);
  rect(c, -6.4, -17, 12.8, 6, "#ffffff");
  rect(c, 2, -9, 2.4, 16, "#ffdb92");
};

PROPS.mug = c => {
  rect(c, 5, -8, 8, 12, "#1a0a20");
  rect(c, 6, -5, 4, 6, "#dbdbf0");
  rect(c, -8, -12, 16, 20, "#1a0a20");
  rect(c, -5, -9, 10, 14, "#ffffff");
  rect(c, -5, -4, 10, 4, "#db2424");
  mark(c, "#ffffff", 2, -2, -16, 1, -23);
};

for (const f of Object.values(FOES)) if (!f.look.goat) f.look.neat = 1;

PCPAUL.look.neat = 1;

dress({
  norm: {
    bands: 1
  },
  lyn: {
    bands: 1
  },
  laffo: {
    bands: 1
  },
  poley: {
    bands: 1
  },
  gord: {
    bands: 1
  }
});

const kitted = k => {
  const D = k === "#db2424" ? "#8c1c24" : "#1c2c6d", W = "#ffffff", Y = "#ffdb49";
  return [ {
    top: k,
    knit: 1,
    scarf: [ k, W ],
    hair: "crop",
    hairCol: "#5a3020",
    beard: "short",
    legs: JEANS,
    shoes: WHT
  }, {
    top: k,
    tee: 1,
    ring: W,
    hair: "none",
    hairCol: "#33241e",
    beard: "full",
    legs: "#49496d",
    shoes: "#924924"
  }, {
    top: W,
    knit: 1,
    band: k,
    beanie: k,
    bobble: W,
    hair: "tail",
    hairCol: "#e8c04a",
    legs: JET,
    shoes: WHT
  }, {
    top: D,
    trim: W,
    hood: "down",
    scarf: [ W, k ],
    hair: "crop",
    hairCol: "#c0402c",
    legs: "#6d6d84",
    shoes: WHT
  }, {
    top: k,
    knit: 1,
    band: W,
    hair: "perm",
    hairCol: "#d4d4e8",
    old: 1,
    glasses: 1,
    legs: "#5a4a5c",
    shoes: "#6d4924"
  }, {
    top: k,
    puffer: 1,
    ball: W,
    hair: "crop",
    hairCol: "#241a20",
    beard: "short",
    legs: JET,
    shoes: WHT
  }, {
    top: "#c4c4d8",
    tee: 1,
    ring: k,
    scarf: [ k, Y ],
    hair: "thin",
    hairCol: "#8a7a70",
    old: 1,
    legs: JEANS,
    shoes: "#924924"
  }, {
    top: k,
    trim: W,
    beanie: D,
    bobble: Y,
    hair: "bun",
    hairCol: "#5a3020",
    legs: "#34344e",
    shoes: WHT
  } ];
};

const REDS = kitted("#db2424"), BLUES = kitted("#2449b6");

dress({
  roy: {
    hoops: null,
    top: "#db2424",
    knit: 1,
    scarf: [ "#db2424", "#ffffff" ],
    legs: JEANS
  },
  bluey: {
    hoops: null,
    top: "#2449b6",
    knit: 1,
    beanie: "#2449b6",
    bobble: "#ffffff",
    scarf: [ "#ffffff", "#2449b6" ],
    legs: "#49496d"
  }
});

const another = (id, of, name, look, lines) => {
  const {skin: skin, ...rest} = look, f = FOES[of];
  FOES[id] = {
    ...f,
    id: id,
    name: name,
    lines: lines,
    look: {
      trim: "#ffffff",
      neat: 1,
      ...rest,
      skin: f.look.skin
    }
  };
};

another("rhona", "roy", "Red Rhona", REDS[2], [ "Red to the BONE, me. Ask me nan!", "You are stood in OUR half, love!", "I knitted this hat. In INJURY TIME." ]);

another("reggie", "roy", "Red Reggie", REDS[1], [ "It is T-shirt weather, this!", "Nobody sits down till we win!", "I lost me voice in the warm-up!" ]);

another("babs", "bluey", "Blue Babs", BLUES[7], [ "Once a blue, always FREEZING!", "I have had this hat since the good days!", "Do NOT say the score to me!" ]);

another("bernie", "bluey", "Blue Bernie", BLUES[5], [ "We go again. We ALWAYS go again.", "Every season, lad. EVERY season.", "Mind the coat, it is me lucky one!" ]);

{
  const g = WALKS[8].gates, a = g.find(q => q.quip === "reds"), z = g.find(q => q.quip === "blues"), d = g.find(q => q.quip === "derby");
  a.wave = [ [ "roy", 1, 0 ], [ "rhona", -1, 60 ], [ "lorna", 1, 200 ], [ "reggie", 1, 340 ] ];
  z.wave = [ [ "bluey", 1, 0 ], [ "lorna", 1, 60 ], [ "babs", -1, 180 ], [ "bernie", 1, 340 ] ];
  const swap = {
    roy: [ "roy", "reggie", "rhona" ],
    bluey: [ "bluey", "babs", "bernie" ]
  }, n = {};
  d.wave = d.wave.map(([id, ...r]) => [ swap[id] ? swap[id][(n[id] = (n[id] ?? -1) + 1) % 3] : id, ...r ]);
}

const fan9 = (c, x, side, n, d = 1, s = .84) => stander(c, x, 450, {
  skin: FAIR[n % 3],
  trim: "#ffffff",
  ...side[n % 8],
  holds: "pint"
}, d, s);

for (const [k, s] of Object.entries({
  keg9: .82,
  cool: .74,
  tackle: .76,
  papers: .84
})) sized(STUFF, k, s);
