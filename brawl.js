const DEPTH = 118;

const PATTER = [ "Heavy this.", "Get on this lad.", "Scatty kid you, la.", "Do one, la.", "State of them flares.", "What you saying, lad?", "Go 'ed then.", "Not even bothered, la.", "Where you going, lad?", "You what, la?" ];

const LIVELY = [ "It is me birthday, la.", "Is this a queue?", "Who is getting them in?", "Tune, this.", "I have work at six.", "Hold me pint.", "One more then home." ];

const REGULAR = [ "You lost, lad?", "That was my stool.", "We were watching that.", "I had winner stays on.", "You are letting the heat out.", "My round. Your problem." ];

const FOES = {
  gaz: {
    id: "gaz",
    name: "Gaz",
    hp: 28,
    speed: 2.8,
    power: 1,
    size: .98,
    build: .95,
    brain: "fast",
    points: 100,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "crop",
      top: "#4a5a94",
      trim: "#c3ccd3",
      legs: "#42486c",
      shoes: "#8088b0",
      ridge: "#48d8c0",
      hood: "down",
      track: 1
    }
  },
  baz: {
    id: "baz",
    name: "Baz",
    hp: 32,
    speed: 3.5,
    power: 1.05,
    size: 1,
    build: .9,
    brain: "fast",
    points: 150,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "none",
      beard: "short",
      top: "#1c9cb8",
      trim: "#343a52",
      legs: "#42486c",
      shoes: "#8088b0",
      ridge: "#48d8c0",
      hood: "up",
      track: 1
    }
  },
  shaz: {
    id: "shaz",
    name: "Shaz",
    hp: 28,
    speed: 3,
    power: 1,
    size: .95,
    build: .86,
    brain: "thrower",
    points: 200,
    look: {
      skin: "#e0a880",
      hairCol: "#e8c04a",
      hair: "tail",
      top: "#d84a94",
      trim: "#343a52",
      legs: "#42486c",
      shoes: "#8088b0",
      ridge: "#d84a94",
      puffer: 1,
      track: 1
    }
  },
  jord: {
    id: "jord",
    name: "Jord",
    hp: 16,
    speed: 3.7,
    power: .7,
    size: 1,
    build: .9,
    brain: "fast",
    points: 80,
    lines: LIVELY,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "crop",
      beard: "short",
      top: "#2f74c9",
      trim: "#ffffff",
      legs: "#42486c",
      shoes: "#e8e8f4"
    }
  },
  meg: {
    id: "meg",
    name: "Meg",
    hp: 15,
    speed: 3.9,
    power: .7,
    size: .95,
    build: .84,
    brain: "fast",
    points: 80,
    lines: LIVELY,
    look: {
      skin: "#e0a880",
      hairCol: "#c0402c",
      hair: "tail",
      top: "#1f9a68",
      trim: "#ffe08a",
      legs: "#42486c",
      shoes: "#e8e8f4"
    }
  },
  ste: {
    id: "ste",
    name: "Big Ste",
    hp: 92,
    speed: 2,
    power: 1.3,
    size: 1.09,
    build: 1.45,
    brain: "heavy",
    points: 450,
    lines: REGULAR,
    look: {
      skin: "#e0a880",
      hairCol: "#b8aca0",
      hair: "bald",
      beard: "full",
      jaw: 1,
      old: true,
      top: "#8c2434",
      trim: "#e8d8b8",
      legs: "#34405a",
      shoes: "#5a3a2c"
    }
  },
  ged: {
    id: "ged",
    name: "Ged",
    hp: 74,
    speed: 2.4,
    power: 1.2,
    size: 1.03,
    build: 1.15,
    brain: "cue",
    arm: "cue",
    points: 400,
    lines: REGULAR,
    look: {
      skin: "#e0a880",
      hairCol: "#c4bab0",
      hair: "crop",
      beard: "short",
      old: true,
      top: "#2c4a7c",
      trim: "#e8d8b8",
      legs: "#4a4038",
      shoes: "#5a3a2c"
    }
  },
  kev: {
    id: "kev",
    name: "Big Kev",
    hp: 70,
    speed: 1.9,
    power: 1.25,
    size: 1.1,
    build: 1.6,
    brain: "heavy",
    points: 300,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "none",
      beanie: "#c9303e",
      top: "#e07a28",
      trim: "#343a52",
      legs: "#42486c",
      shoes: "#8088b0",
      ridge: "#e07a28",
      beard: "full",
      jaw: 1,
      puffer: 2,
      track: 1
    }
  }
};

const WALKS = [ {
  name: "Westvale",
  to: "Woks Cooking",
  len: 15070,
  shop: 14075,
  gates: [ {
    at: 640,
    wave: [ [ "gaz", 1, 0 ], [ "gaz", 1, 50 ], [ "gaz", -1, 300 ] ]
  }, {
    at: 2560,
    wave: [ [ "baz", 1, 0 ], [ "gaz", -1, 60 ], [ "gaz", 1, 200 ], [ "shaz", 1, 330 ] ]
  }, {
    at: 4480,
    quip: "mainey",
    wave: [ [ "jord", 1, 0 ], [ "meg", 1, 30 ], [ "jord", -1, 80 ], [ "meg", 1, 220 ], [ "jord", 1, 260 ], [ "meg", -1, 400 ], [ "jord", 1, 430 ], [ "meg", 1, 560 ], [ "jord", -1, 600 ] ]
  }, {
    at: 6640,
    wave: [ [ "shaz", 1, 0 ], [ "gaz", 1, 40 ], [ "baz", -1, 160 ], [ "gaz", 1, 330 ], [ "gaz", -1, 420 ] ]
  }, {
    at: 8300,
    wave: [ [ "baz", 1, 0 ], [ "gaz", -1, 30 ], [ "shaz", -1, 220 ], [ "baz", 1, 260 ], [ "kev", 1, 460 ], [ "gaz", -1, 560 ] ]
  }, {
    at: 9560,
    wave: [ [ "kev", 1, 0 ], [ "shaz", 1, 90 ], [ "gaz", -1, 200 ], [ "baz", 1, 420 ] ]
  }, {
    at: 10800,
    quip: "fantail",
    wave: [ [ "ged", 1, 0 ], [ "ste", 1, 90 ], [ "ged", -1, 480 ], [ "ste", 1, 640 ] ]
  }, {
    at: 12560,
    wave: [ [ "baz", 1, 0 ], [ "baz", -1, 50 ], [ "gaz", 1, 200 ], [ "shaz", 1, 320 ], [ "gaz", -1, 460 ] ]
  }, {
    at: 14075,
    boss: 1,
    quip: "boss",
    wave: [ [ "dunk", 1, 0 ] ]
  } ],
  clutter: [ [ "maroon", 420, 14, "chips" ], [ "grey", 560, 100, "" ], [ "crate", 1040, 104, "brolly" ], [ "blue", 1500, 12, "butty" ], [ "maroon", 2080, 14, "chips" ], [ "grey", 2180, 14, "" ], [ "blue", 2900, 100, "" ], [ "crate", 3560, 104, "sign" ], [ "crate", 4240, 16, "butty" ], [ "crate", 4330, 20, "" ], [ "maroon", 4980, 104, "chips" ], [ "grey", 5600, 104, "" ], [ "crate", 5960, 106, "brolly" ], [ "grey", 6420, 14, "chips" ], [ "blue", 6520, 14, "" ], [ "maroon", 7080, 104, "pizza" ], [ "crate", 7700, 104, "sign" ], [ "grey", 8060, 14, "" ], [ "crate", 8640, 100, "chips" ], [ "maroon", 9080, 12, "butty" ], [ "crate", 10240, 104, "cue" ], [ "maroon", 10560, 12, "chips" ], [ "crate", 11180, 16, "pizza" ], [ "grey", 11300, 104, "" ], [ "blue", 11960, 104, "" ], [ "crate", 12300, 12, "sign" ], [ "maroon", 12900, 12, "butty" ], [ "maroon", 13520, 12, "chips" ], [ "grey", 13900, 104, "" ] ]
} ];

let WALK, STREET_LEN, SHOP, GATES, CLUTTER;

const setWalk = n => {
  WALK = WALKS[n];
  ({len: STREET_LEN, shop: SHOP, gates: GATES, clutter: CLUTTER} = WALK);
};

setWalk(0);

const WHEELS = [ "maroon", "grey", "blue" ];

const FOOD = {
  chips: 25,
  butty: 50,
  pizza: 100
}, ARMS = {
  brolly: 8,
  sign: 6,
  cue: 7
};

const HITS = {
  p0: {
    normal: 1,
    s: 3,
    a: 3,
    r: 8,
    dmg: 4,
    stun: 24,
    push: 2,
    x: [ -8, 104 ],
    pose: "jab"
  },
  p1: {
    normal: 1,
    s: 3,
    a: 3,
    r: 8,
    dmg: 4,
    stun: 24,
    push: 2,
    x: [ -8, 104 ],
    pose: "jab"
  },
  p2: {
    normal: 1,
    s: 4,
    a: 3,
    r: 9,
    dmg: 5,
    stun: 26,
    push: 3,
    x: [ -8, 108 ],
    pose: "cast"
  },
  p3: {
    normal: 1,
    s: 6,
    a: 5,
    r: 14,
    dmg: 10,
    push: 8,
    x: [ -20, 124 ],
    pose: "kick",
    down: 1
  },
  kick: {
    normal: 1,
    s: 8,
    a: 4,
    r: 15,
    dmg: 9,
    stun: 34,
    push: 13,
    x: [ -10, 146 ],
    dz: 26,
    pose: "boot"
  },
  brolly: {
    s: 5,
    a: 5,
    r: 13,
    dmg: 13,
    push: 9,
    x: [ -10, 172 ],
    dz: 32,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  cue: {
    s: 6,
    a: 5,
    r: 14,
    dmg: 15,
    push: 9,
    x: [ -10, 180 ],
    dz: 30,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  sign: {
    s: 9,
    a: 5,
    r: 17,
    dmg: 19,
    push: 11,
    x: [ -10, 150 ],
    dz: 34,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  knee: {
    s: 5,
    a: 3,
    r: 8,
    dmg: 7,
    pose: "knee",
    kind: "knee"
  },
  apunch: {
    normal: 1,
    air: 1,
    s: 3,
    a: 16,
    r: 20,
    dmg: 6,
    stun: 30,
    push: 3,
    x: [ -14, 82 ],
    pose: "ajab",
    dz: 28
  },
  air: {
    normal: 1,
    air: 1,
    s: 4,
    a: 18,
    r: 30,
    dmg: 9,
    push: 7,
    x: [ -20, 100 ],
    pose: "akick",
    down: 1,
    dz: 30
  }
};

const KITS = {
  theo: {
    far: {
      s: 9,
      a: 2,
      r: 13,
      pose: "fling",
      kind: "shot",
      prop: "pizza"
    },
    near: {
      s: 9,
      a: 7,
      r: 17,
      dmg: 12,
      push: 9,
      x: [ -90, 172 ],
      dz: 52,
      pose: "sweep",
      prop: "mic",
      down: 1,
      inv: 14
    },
    big: {
      s: 14,
      a: 60,
      r: 14,
      pose: "strum",
      prop: "chord",
      kind: "chord"
    }
  }
};

const FOE_HITS = {
  jab: {
    normal: 1,
    s: 17,
    a: 3,
    r: 20,
    dmg: 6,
    stun: 18,
    push: 4,
    x: [ 0, 92 ],
    pose: "jab"
  },
  kick: {
    normal: 1,
    s: 22,
    a: 4,
    r: 24,
    dmg: 9,
    push: 7,
    x: [ 0, 104 ],
    pose: "kick",
    down: 1
  },
  cue: {
    s: 30,
    a: 5,
    r: 32,
    dmg: 13,
    push: 9,
    x: [ -10, 168 ],
    pose: "sweep",
    down: 1,
    swing: 1,
    armour: 1
  },
  egg: {
    s: 26,
    a: 2,
    r: 34,
    pose: "fling",
    kind: "shot",
    prop: "egg"
  },
  dash: {
    s: 20,
    a: 20,
    r: 26,
    dmg: 9,
    push: 7,
    x: [ -20, 56 ],
    pose: "charge",
    down: 1,
    kind: "dash",
    speed: 8.6
  },
  barge: {
    s: 34,
    a: 44,
    r: 34,
    dmg: 13,
    push: 10,
    x: [ -20, 62 ],
    pose: "charge",
    down: 1,
    armour: 1,
    kind: "dash",
    speed: 7.4
  },
  lob: {
    s: 28,
    a: 2,
    r: 30,
    pose: "lob",
    kind: "lob",
    prop: "biscuit"
  },
  tin: {
    s: 34,
    a: 100,
    r: 40,
    pose: "summon",
    kind: "tin",
    armour: 1
  }
};

function newWalker(def, x, z, face, team) {
  return Object.assign(newFighter(def, x, face), {
    z: z,
    vz: 0,
    team: team,
    cd: 40 + Math.random() * 50,
    lane: Math.random()
  });
}

function newStreet(hero, level, viewW, gate = 0, keep) {
  const from = gate ? GATES[gate - 1].at : 0, b = {
    hero: newWalker({
      ...hero,
      hp: 100
    }, gate ? from + 60 : 160, gate ? 60 : 2, 1, 1),
    foes: [],
    items: [],
    shots: [],
    ev: [],
    queue: [],
    hold: 0,
    tick: 0,
    pt: 0,
    level: level,
    viewW: viewW,
    gate: gate,
    locked: 0,
    cam: 0,
    lives: 3,
    score: 0,
    phase: "walk",
    go: gate ? 0 : 150,
    ...keep
  };
  b.cam = Math.max(viewW / 2, from);
  b.hero.slices = 3;
  b.hero.ovenT = 0;
  b.hero.sweepT = 0;
  b.hero.chain = -1;
  b.junk = CLUTTER.filter(c => c[1] > from - 200).map(([kind, x, z, gift]) => ({
    junk: 1,
    kind: kind,
    x: x,
    z: z,
    y: 0,
    gift: gift,
    hp: 1,
    shake: 0
  }));
  return b;
}

const inLane = z => Math.max(0, Math.min(DEPTH, z));

const lying = f => f.st === "down" || f.st === "up" || f.st === "ko";

const strikeWith = (f, m, extra) => {
  begin(f, m, extra);
  f.mv.hit = new Set;
  f.crouch = 0;
};

const letGo = f => {
  const v = f.held;
  f.held = null;
  if (v && v.st === "held") {
    set(v, "hit");
    v.stun = 26;
  }
  if (f.st === "hold") set(f, "free");
};

const dropArm = (b, f) => {
  if (f.left > 1) b.items.push({
    kind: f.arm,
    x: f.x - f.face * 30,
    z: f.z,
    y: -60,
    vy: -4,
    t: -20,
    left: f.left - 1
  });
  f.arm = null;
};

const hurl = (b, a, v, dir) => {
  a.held = null;
  set(v, "down");
  v.lie = 0;
  v.bounced = 0;
  v.x = a.x + dir * 30;
  v.z = a.z;
  v.y = -70;
  v.vy = -7;
  v.vx = dir * 10.5;
  v.face = -dir;
  v.thrown = new Set([ v ]);
  a.landed = 0;
  b.ev.push({
    k: "throw",
    x: a.x,
    z: a.z
  });
};

const say = (f, s, loud = 0, t = 0) => {
  f.say = s;
  f.loud = loud;
  f.sayT = Math.max(t, 100 + s.length * 3.5 | 0);
};

const speakUp = (b, f, s, t) => {
  for (const o of [ b.hero, ...b.foes ]) {
    o.say = null;
    o.loud = 0;
  }
  say(f, s, 1, t);
  b.lull = 70;
  b.hush = b.tick + f.sayT + 90;
};

const remark = (b, f, list, odds) => {
  if (b.tick < (b.hush || 0) || Math.random() > odds || b.phase !== "walk" || b.hero.say || b.foes.some(o => o.say)) return;
  say(f, nextLine(list));
  b.hush = b.tick + f.sayT + 110;
};

const quip = (b, key, odds = 1, loud = 0) => {
  const list = b.hero.def.chat?.[key];
  if (!list || Math.random() > odds) return false;
  if (loud) {
    speakUp(b, b.hero, nextLine(list));
    return true;
  }
  if (b.tick < (b.hush || 0) || b.hero.say || b.foes.some(o => o.say)) return false;
  say(b.hero, nextLine(list));
  b.hush = b.tick + b.hero.sayT + 150;
  return true;
};

function wallop(b, a, v, m, dir) {
  if (v.junk) {
    if (v.hp <= 0) return false;
    if (v.roll) return false;
    if (WHEELS.includes(v.kind) && (m.pose === "boot" || m.pose === "akick")) {
      v.roll = dir * 13;
      v.by = new Set;
      b.hold = 3;
      b.ev.push({
        k: "hit",
        x: v.x - dir * 20,
        y: v.z - 80,
        heavy: 1,
        combo: 1,
        v: a,
        a: a
      });
      return true;
    }
    v.hp = 0;
    b.hold = 4;
    b.score += 50;
    b.ev.push({
      k: "smash",
      x: v.x,
      y: v.z - 30,
      kind: v.kind
    });
    if (v.gift) b.items.push({
      kind: v.gift,
      x: v.x,
      z: Math.max(8, v.z),
      y: -30,
      vy: -5,
      t: 0,
      left: ARMS[v.gift]
    });
    return true;
  }
  if (v.inv > 0 || lying(v)) return false;
  if (v.arm && v !== a && m.down) dropArm(b, v);
  if (v === b.hero && v.st === "hold") letGo(v);
  const tough = v.st === "atk" && v.mv.armour && v.mt <= v.mv.s + v.mv.a && !m.big, mine = a === b.hero;
  const dmg = m.dmg * a.def.power * (mine ? 1 : [ .9, 1.35, 1.8 ][b.level]) * (v.st === "taunt" ? 1.35 : 1) * (tough ? .6 : 1);
  v.hp = Math.max(0, v.hp - dmg);
  v.flash = 5;
  if (mine) {
    addCheek(a, dmg * .75) && b.ev.push({
      k: "full",
      f: a
    });
    b.last = v;
    b.lastT = 200;
    b.combo = b.comboT > 0 ? b.combo + 1 : 1;
    b.comboT = 70;
    b.score += 10;
  } else addCheek(v, dmg * .5) && b.ev.push({
    k: "full",
    f: v
  });
  if (v === b.hero && v.hp > 0 && v.hp < 25 && !b.faint) {
    b.faint = 1;
    quip(b, "low", 1, 1);
  } else if (v === b.hero && b.phase === "walk") quip(b, "hurt", .25); else if (mine && v.hp <= 0 && !v.boss) quip(b, "hit", .4);
  if (v.hp > 0) mine ? remark(b, a, a.def.taunts, .12) : remark(b, a, a.def.lines || PATTER, .3); else if (mine && !v.boss) remark(b, a, a.def.taunts, .4);
  b.hold = m.down ? 6 : 3;
  b.ev.push({
    k: "hit",
    x: v.x - dir * 14,
    y: v.y + v.z - (m.pose === "sweep" ? 40 : 128),
    heavy: !!m.down || dmg >= 9,
    combo: mine ? b.combo : 1,
    v: v,
    a: a
  });
  if (tough && v.hp > 0) return true;
  if (v.hp <= 0 || m.down || v.y < 0) {
    const dead = v.hp <= 0;
    set(v, dead ? "ko" : "down");
    v.lie = 0;
    v.bounced = 0;
    v.vy = dead ? -9 : -7.5;
    v.y = Math.min(v.y, -2);
    v.vx = dir * ((m.push || 5) + 1);
    v.face = -dir;
    if (dead && v !== b.hero) {
      b.score += v.def.points || 1e3;
      if (v.boss) b.hold = 40;
    }
  } else {
    set(v, "hit");
    v.stun = m.stun || 20;
    v.vx = dir * (m.push || 3);
    v.face = -dir;
    v.low = b.tick % 2;
  }
  return true;
}

function reachFor(b, f, targets) {
  const m = f.mv;
  if (!m.x) return;
  for (const v of targets) {
    if (m.hit.has(v)) continue;
    const dx = (v.x - f.x) * f.face, wide = 20 * (v.def?.build || 1);
    if (dx + wide < m.x[0] || dx - wide > m.x[1] * (f.def.reach && m.normal ? 1 + (f.def.reach - 1) * .6 : 1) || Math.abs(v.z - f.z) > (m.dz || (f.team ? 30 : 20)) || Math.abs(v.y - f.y) > 120) continue;
    m.hit.add(v);
    if (wallop(b, f, v, m, Math.abs(dx) > 8 ? Math.sign(v.x - f.x) : f.face)) f.landed = 1;
  }
}

function toss(b, f, prop, o) {
  b.shots.push({
    team: f.team,
    by: f,
    prop: prop,
    x: f.x + f.face * 58,
    y: -112,
    z: f.z,
    vx: f.face * 7.6,
    vy: 0,
    vz: 0,
    g: 0,
    r: 16,
    life: 130,
    spin: 0,
    dmg: 9,
    push: 6,
    down: 1,
    ...o
  });
}

function common(b, f) {
  f.t++;
  if (f.inv > 0) f.inv--;
  if (f.flash > 0) f.flash--;
  if (f.sayT > 0 && ! --f.sayT) {
    f.say = null;
    f.loud = 0;
  }
  for (const k in f.buf) f.buf[k]--;
  f.ghost += (f.hp - f.ghost) * .07;
  if (f.st === "hit") {
    f.vx *= .84;
    if (f.t >= f.stun) set(f, "free");
  } else if (f.st === "down") {
    if (f.y >= 0) {
      f.vx *= .82;
      if (++f.lie > (f === b.hero ? 18 : 32)) {
        f.lie = 0;
        set(f, "up");
      }
    }
  } else if (f.st === "up") {
    f.vx = 0;
    if (f.t > 16) {
      set(f, "free");
      f.inv = f === b.hero ? 45 : 8;
    }
  } else if (f.st === "ko") {
    if (f.y >= 0) {
      f.vx *= .82;
      f.lie = (f.lie || 0) + 1;
    }
  }
}

function settle(b, f) {
  const n = b.ev.length;
  move(b, f);
  for (let i = n; i < b.ev.length; i++) b.ev[i].z = f.z;
  f.z = Math.max(0, Math.min(DEPTH, f.z + (f.vz || 0)));
}

function heroAct(b, n) {
  if (b.hero.st !== "hold" && b.hero.held) letGo(b.hero);
  const f = b.hero, m = f.mv, kit = KITS[f.def.id], alive = b.foes.filter(o => o.st !== "ko");
  common(b, f);
  f.still = f.st === "free" && f.y >= 0 && Math.abs(f.vx) < .5 && Math.abs(f.vz) < .4 && !n.hit ? (f.still || 0) + 1 : 0;
  if (f.sweepT > 0) f.sweepT--;
  if (f.slices < 3 && ++f.ovenT > 190) {
    f.ovenT = 0;
    f.slices++;
  }
  if (n.hit) f.buf.jab = Math.max(f.buf.jab || 0, 2);
  const dx = n.r - n.l, dz = n.d - n.u, crowded = alive.some(o => !lying(o) && Math.abs(o.x - f.x) < 135 && Math.abs(o.z - f.z) < 46);
  const special = () => {
    if (f.buf.ck > 0 && f.cheek >= FULL) {
      f.cheek = 0;
      strikeWith(f, kit.big);
      f.inv = 90;
      b.hold = 30;
      b.ev.push({
        k: "finale",
        f: f,
        name: f.def.finale.name
      });
      return true;
    }
    if (!(f.buf.sp > 0)) return false;
    if (crowded && !f.sweepT) {
      f.sweepT = 110;
      strikeWith(f, kit.near);
      f.inv = kit.near.inv;
      b.ev.push({
        k: "special",
        f: f,
        name: f.def.s2.name
      });
      return true;
    }
    if (f.slices > 0) {
      f.slices--;
      if (dx) f.face = dx;
      strikeWith(f, kit.far);
      b.ev.push({
        k: "special",
        f: f,
        name: f.def.s1.name
      });
      return true;
    }
    f.buf.sp = 0;
    return false;
  };
  const punch = () => {
    f.buf.jab = 0;
    if (f.arm) {
      strikeWith(f, HITS[f.arm]);
      f.mv.arm = f.arm;
      b.ev.push({
        k: "swing",
        heavy: 1
      });
      return;
    }
    f.chain = f.landed && b.tick - f.lastHit < 44 ? (f.chain + 1) % 4 : 0;
    const c = f.chain;
    strikeWith(f, HITS["p" + c]);
    f.lastHit = b.tick;
    b.ev.push({
      k: "swing",
      heavy: c === 3
    });
  };
  const kick = () => {
    const end = f.landed && b.tick - f.lastHit < 44 && f.chain >= 0;
    f.buf.kick = 0;
    if (f.arm) dropArm(b, f);
    strikeWith(f, end ? HITS.p3 : HITS.kick);
    f.chain = -1;
    b.ev.push({
      k: "swing",
      heavy: 1
    });
  };
  if (f.st === "hold") {
    const v = f.held;
    f.vx = f.vz = 0;
    if (!v || v.st !== "held" || f.t > 85) {
      letGo(f);
      return;
    }
    v.x = f.x + f.face * 46;
    v.z = Math.max(0, f.z - 1);
    v.face = -f.face;
    v.vx = v.vz = 0;
    if (f.knee > 0) f.knee--;
    if (f.buf.kick > 0 || f.buf.jump > 0 || dx === -f.face && f.buf.jab > 0) {
      const d = dx || f.face;
      f.buf = {};
      f.face = d;
      set(f, "toss");
      hurl(b, f, v, d);
      return;
    }
    if (f.buf.jab > 0 && !f.knee) {
      f.buf.jab = 0;
      f.knee = 16;
      f.knees = (f.knees || 0) + 1;
      const last = f.knees >= 3;
      if (last) f.held = null;
      set(v, "free");
      wallop(b, f, v, {
        dmg: last ? 10 : 6,
        stun: 30,
        push: last ? 7 : 0,
        down: last
      }, f.face);
      if (last) {
        f.knees = 0;
        f.knee = 0;
        set(f, "free");
      } else if (v.hp > 0) set(v, "held"); else letGo(f);
      f.t = Math.min(f.t, 40);
    }
    if (f.buf.sp > 0) {
      letGo(f);
      special();
    }
    return;
  }
  if (f.st === "toss") {
    f.vx = 0;
    if (f.t > 16) set(f, "free");
    return;
  }
  if (f.st === "free") {
    const g = f.y >= 0;
    if (!g) {
      if (f.buf.kick > 0 || f.buf.jab > 0) {
        const k = f.buf.kick > 0;
        strikeWith(f, k ? HITS.air : HITS.apunch);
        b.ev.push({
          k: "swing",
          heavy: k
        });
      }
      f.vz = dz * 1.5;
    } else {
      if (dx) f.face = dx;
      f.vx = dx * 4.5 * (dz ? .85 : 1);
      f.vz = dz * 2.9;
      f.walk += Math.abs(f.vx) || Math.abs(f.vz) * 1.4;
      const grip = dx && !f.arm && alive.find(o => !o.boss && (o.st === "free" || o.st === "hit") && o.y >= 0 && o.def.brain !== "heavy" && (o.x - f.x) * f.face > 0 && Math.abs(o.x - f.x) < 50 && Math.abs(o.z - f.z) < 13), loot = f.buf.jab > 0 && !f.arm && b.items.find(o => ARMS[o.kind] && o.t > 10 && Math.abs(o.x - f.x) < 52 && Math.abs(o.z - f.z) < 26);
      f.press = grip ? (f.press || 0) + 1 : 0;
      if (special()) {} else if (loot) {
        f.buf.jab = 0;
        loot.got = 1;
        f.arm = loot.kind;
        f.left = loot.left;
        b.ev.push({
          k: "grab",
          x: f.x,
          z: f.z
        });
      } else if (f.press > 5) {
        f.press = 0;
        f.knees = f.knee = 0;
        f.buf = {};
        set(f, "hold");
        f.held = grip;
        set(grip, "held");
        grip.turn = 0;
        f.vx = f.vz = 0;
        b.ev.push({
          k: "grab",
          x: f.x,
          z: f.z
        });
      } else if (f.buf.jab > 0) punch(); else if (f.buf.kick > 0) kick(); else if (f.buf.jump > 0) {
        f.buf.jump = 0;
        f.vy = -14.6;
        f.y = -1;
        b.ev.push({
          k: "jump",
          x: f.x,
          z: f.z
        });
      } else if (f.buf.ck > 0) {
        f.buf.ck = 0;
        set(f, "taunt");
        f.vx = f.vz = 0;
        const rest = b.lull;
        speakUp(b, f, nextLine(f.def.taunts));
        if (b.tick < (b.cheeked || 0)) b.lull = rest; else b.cheeked = b.tick + 480;
        b.ev.push({
          k: "taunt",
          f: f
        });
      }
    }
  } else if (f.st === "atk") {
    const k = ++f.mt, on = k > m.s && k <= m.s + m.a;
    if (f.y >= 0) {
      f.vx *= .7;
      f.vz = 0;
    }
    if (m.normal && !m.air && k < 4) f.vx = f.face * 2.4;
    if (k === m.s + 1 && m.kind === "shot") toss(b, f, m.prop, {
      vy: -1.2,
      g: .035,
      wob: 1.4,
      vx: f.face * 8.6,
      dmg: 13
    });
    if (m.kind === "chord" && on && (k - m.s) % 20 === 1) {
      const end = k > m.s + 40;
      for (const v of alive) if (Math.abs(v.x - b.cam) < b.viewW / 2 + 40) {
        if (!end && lying(v)) continue;
        v.inv = 0;
        if (lying(v)) set(v, "free");
        wallop(b, f, v, {
          dmg: 11,
          stun: 30,
          push: 1,
          down: end,
          big: 1
        }, Math.sign(v.x - f.x) || 1);
      }
      for (const s of [ -1, 1 ]) for (const y of [ -135, -80 ]) b.shots.push({
        team: 2,
        prop: "chord",
        x: f.x + s * 60,
        y: y,
        z: f.z,
        vx: s * 13,
        vy: 0,
        vz: 0,
        g: 0,
        r: 20,
        life: 40,
        spin: 0
      });
    }
    if (on) reachFor(b, f, [ ...b.foes, ...b.junk ]);
    if (m.arm && f.landed && !m.worn) {
      m.worn = 1;
      if (--f.left <= 0) {
        b.ev.push({
          k: "smash",
          x: f.x + f.face * 90,
          y: f.z - 60,
          kind: f.arm
        });
        f.arm = null;
      }
    }
    if (m.normal && !m.air && k > m.s + m.a + 1 && f.landed && (f.buf.jab > 0 || f.buf.kick > 0 && m !== HITS.kick && m.pose !== "kick" && m.pose !== "boot" || f.buf.sp > 0 || f.buf.ck > 0 && f.cheek >= FULL)) {
      if (dx) f.face = dx;
      if (!special()) {
        f.landed = 1;
        if (f.buf.kick > 0 && m.pose !== "kick" && m.pose !== "boot") {
          f.lastHit = b.tick;
          kick();
        } else if (f.buf.jab > 0) punch();
      }
    } else if (k > m.s + m.a + m.r && f.mv === m) {
      const hit = f.landed;
      set(f, "free");
      f.landed = hit;
    }
  } else if (f.st === "taunt") {
    f.vx = f.vz = 0;
    if (f.t === 36) addCheek(f, 24) && b.ev.push({
      k: "full",
      f: f
    });
    if (f.t > 46) set(f, "free");
  } else {
    f.vz = 0;
    if (f.st === "win") f.vx = 0;
  }
}

function foeAct(b, f, i) {
  common(b, f);
  const h = b.hero, m = f.mv, dx = h.x - f.x, dist = Math.abs(dx), dz = h.z - f.z, slow = [ 1.35, 1, .78 ][b.level];
  if (f.st === "atk") {
    const k = ++f.mt, on = k > m.s && k <= m.s + m.a;
    f.vx *= .8;
    f.vz = 0;
    if (k < m.s * .6) f.face = Math.sign(dx) || f.face;
    if (m.kind === "dash" && on) {
      f.vx = f.face * m.speed;
      f.walk += 6;
      if (f.landed || (f.x - b.cam) * f.face > b.viewW / 2 - 40) f.mt = m.s + m.a;
    }
    if (k === m.s + 1 && m.kind === "shot") toss(b, f, "egg", {
      vx: f.face * 6.4,
      dmg: 7,
      down: 0,
      stun: 20,
      vz: Math.max(-.5, Math.min(.5, dz / 60))
    });
    if (k === m.s + 1 && m.kind === "lob") for (const n of b.rage ? [ -1, 0, 1 ] : [ 0 ]) {
      const T = 46;
      toss(b, f, "biscuit", {
        vy: -8.8,
        g: .42,
        r: 20,
        vx: (dx - f.face * 58) / T,
        vz: dz / T + n * .8,
        dmg: 10
      });
    }
    if (m.kind === "tin" && on && (k - m.s) % 14 === 1) b.shots.push({
      team: 0,
      by: f,
      prop: "biscuit",
      x: h.x + (k * 37 % 180 - 90),
      y: -430,
      z: Math.max(4, Math.min(DEPTH, h.z + k * 23 % 60 - 30)),
      vx: 0,
      vy: 4,
      vz: 0,
      g: .16,
      r: 24,
      life: 200,
      spin: 0,
      dmg: 9,
      down: 1,
      push: 4
    });
    if (on) reachFor(b, f, [ h ]);
    if (k > m.s + m.a + m.r) {
      set(f, "free");
      f.turn = 0;
      f.cd = (50 + Math.random() * 70) * slow * (f.boss ? .55 : 1);
    }
    return;
  }
  if (f.st !== "free") {
    f.vz = 0;
    if (f.t < 2) f.turn = 0;
    if (f.st === "held" && (h.held !== f || h.st !== "hold")) set(f, "free");
    return;
  }
  if (f.y < 0) return;
  f.face = Math.sign(dx) || f.face;
  f.cd--;
  const edge = b.viewW / 2 - 56, go = (x, z, k = 1) => {
    const ex = Math.max(b.cam - edge + (b.padL || 0), Math.min(b.cam + edge - (b.padR || 0), x)) - f.x, ez = z - f.z, s = f.def.speed * k;
    f.vx = Math.abs(ex) > 8 ? Math.sign(ex) * s : 0;
    f.vz = Math.abs(ez) > 5 ? Math.sign(ez) * s * .62 : 0;
    f.walk += f.vx * f.face || Math.abs(f.vz) * 1.4;
  };
  const side = Math.sign(f.x - h.x) || 1, busy = b.foes.filter(o => o.turn && o.st !== "ko").length, off = f.x < b.cam - b.viewW / 2 + 30 + (b.padL || 0) || f.x > b.cam + b.viewW / 2 - 30 - (b.padR || 0);
  if (b.phase !== "walk" || h.st === "ko") return go(h.x + side * 210, f.lane * DEPTH, .6);
  if (!f.turn && f.cd <= 0 && !(b.lull > 0) && !lying(h) && !off && (f.boss || busy < [ 1, 2, 3 ][b.level] + (b.gate > 2))) f.turn = 1;
  if (f.opener && !off && !b.hero.loud) {
    f.opener = 0;
    speakUp(b, f, f.boss ? "Oi. There is a queue." : nextLine(f.def.lines || PATTER));
  }
  if (!f.turn && !f.boss) remark(b, f, f.def.lines || PATTER, .004);
  if (!f.turn) return go(h.x + side * (165 + i % 3 * 48), Math.max(0, Math.min(DEPTH, h.z + Math.sin(b.tick * .012 + i * 2) * 60)), off ? 1.2 : .6);
  const hitIt = (name, x) => {
    strikeWith(f, FOE_HITS[name], {
      s: Math.round(FOE_HITS[name].s * slow),
      ...x
    });
    f.vx = f.vz = 0;
  }, brain = f.def.brain;
  if (brain === "cue" && f.arm) {
    if (dist < 158 && Math.abs(dz) < 17) {
      hitIt("cue", {
        arm: f.arm
      });
      return;
    }
    return go(h.x + side * 128, h.z, 1.1);
  }
  if (f.boss) {
    if (f.hp < f.def.hp / 2 && !b.rage) {
      b.rage = 1;
      speakUp(b, f, "Right. Whole tin.");
      hitIt("tin");
      b.queue.push([ "gaz", 1, 60 ], [ "baz", -1, 160 ]);
      return;
    }
    if (dist < 105 && Math.abs(dz) < 16) return hitIt(Math.random() < .5 ? "kick" : "jab");
    if (dist > 170 && f.cd < -25) {
      const r = Math.random();
      if (r < .45) return hitIt("lob");
      if (r < .8 && Math.abs(dz) < 22) return hitIt("barge");
      if (b.rage && r > .9) return hitIt("tin");
      f.cd = 0;
    }
    return go(h.x + side * 78, h.z, 1.1);
  }
  if (brain === "thrower") {
    if (Math.abs(dz) < 14 && dist > 120 && dist < 420) return hitIt("egg");
    if (dist < 90 && Math.abs(dz) < 14) return hitIt("jab");
    return go(h.x + side * 250, h.z);
  }
  if (brain === "fast" && Math.abs(dz) < 14 && dist > 120 && dist < 260) {
    if (f.lane < (f.def.id === "baz" ? .6 : .25)) {
      f.lane = Math.random();
      return hitIt("dash");
    }
  }
  if (brain === "heavy" && Math.abs(dz) < 14 && dist > 120 && dist < 330) return hitIt("barge");
  if (dist < 84 && Math.abs(dz) < 13) {
    f.lane = Math.random();
    return hitIt(f.lane < (brain === "heavy" ? .6 : .28) ? "kick" : "jab");
  }
  go(h.x + side * 66, h.z);
}

function spawn(b, kind, side) {
  const boss = kind === "dunk", def = boss ? {
    ...ROSTER.find(r => r.id === "dunk"),
    hp: [ 190, 230, 280 ][b.level],
    speed: 2.5,
    power: 1.05,
    points: 2e3
  } : FOES[kind];
  const f = newWalker(def, b.cam + side * (b.viewW / 2 + 70), 20 + Math.random() * (DEPTH - 40), -side, 0);
  f.boss = boss;
  b.foes.push(f);
  if (boss) {
    f.opener = 1;
    f.cd = 110;
    b.last = f;
    b.lastT = 1e9;
    b.ev.push({
      k: "boss",
      f: f
    });
  } else {
    f.opener = b.opened !== b.gate;
    if (f.opener) b.opened = b.gate; else remark(b, f, def.lines || PATTER, .7);
    if (def.arm) {
      f.arm = def.arm;
      f.left = 6;
    }
  }
}

function toShop(b) {
  const h = b.hero, n = {
    ...NOIN
  };
  h.buf = {};
  h.inv = 0;
  if (h.arm && h.arm !== "bag") dropArm(b, h);
  if (b.pt < 70 || b.fed || h.st !== "free" || h.y < 0) return n;
  if (h.arm) {
    if (h.z < 96) n.d = 1; else {
      b.fed = b.pt;
      h.face = -1;
      h.vx = h.vz = 0;
      set(h, "win");
      speakUp(b, h, h.def.chat ? nextLine(h.def.chat.win) : h.def.order || h.def.win, 260);
    }
    return n;
  }
  if (Math.abs(SHOP - h.x) > 8 && b.pt < 420) n[SHOP > h.x ? "r" : "l"] = 1;
  if (h.z > 6) n.u = 1;
  if (!n.r && !n.l && !n.u) {
    h.arm = "bag";
    h.left = 1;
    h.hp = h.def.hp;
    b.ev.push({
      k: "yum",
      x: h.x,
      y: h.z - 150,
      kind: "bag"
    });
  }
  return n;
}

function streetTick(b, n) {
  b.tick++;
  if (b.hold > 0) {
    b.hold--;
    return;
  }
  b.pt++;
  if (b.comboT > 0) b.comboT--;
  if (b.lastT > 0) b.lastT--;
  if (b.go > 0) b.go--;
  if (b.lull > 0) b.lull--;
  const h = b.hero, half = b.viewW / 2;
  if (b.tick === 25 && !b.gate) quip(b, "start", 1, 1);
  if (b.answer && b.opened === b.gate && b.locked && !b.foes.some(f => f.say || f.opener) && !h.say) {
    b.hush = 0;
    quip(b, b.answer);
    b.answer = null;
  }
  if (h.still === 420 || h.still === 1300) quip(b, "idle");
  heroAct(b, b.phase === "walk" ? n : b.phase === "clear" ? toShop(b) : NOIN);
  b.foes.forEach((f, i) => foeAct(b, f, i));
  settle(b, h);
  b.foes.forEach(f => {
    settle(b, f);
    if (f.thrown) {
      for (const o of b.foes) if (!f.thrown.has(o) && Math.abs(o.x - f.x) < 58 && Math.abs(o.z - f.z) < 26 && f.y < -4) {
        f.thrown.add(o);
        wallop(b, h, o, {
          dmg: 10,
          push: 7,
          down: 1
        }, Math.sign(f.vx) || 1);
      }
      if (f.y >= 0) {
        f.thrown = null;
        f.hp = Math.max(0, f.hp - 13 * h.def.power);
        b.last = f;
        b.lastT = 200;
        addCheek(h, 9) && b.ev.push({
          k: "full",
          f: h
        });
        if (f.hp <= 0) {
          f.st = "ko";
          f.lie = 0;
          b.score += f.def.points;
        }
      }
    }
  });
  for (let i = 0; i < b.foes.length; i++) for (let j = i + 1; j < b.foes.length; j++) {
    const p = b.foes[i], q = b.foes[j];
    if (lying(p) || lying(q)) continue;
    const dx = q.x - p.x, dz = q.z - p.z;
    if (Math.abs(dx) < 46 && Math.abs(dz) < 16) {
      const s = (dz || i - j) < 0 ? -1 : 1;
      p.z = inLane(p.z - s * .8);
      q.z = inLane(q.z + s * .8);
      p.x -= Math.sign(dx || 1) * .6;
      q.x += Math.sign(dx || 1) * .6;
    }
  }
  for (const s of b.shots) {
    s.x += s.vx;
    s.y += s.vy + (s.wob ? Math.sin(s.life * .4) * s.wob : 0);
    s.z += s.vz;
    s.vy += s.g;
    s.spin += .3;
    s.life--;
    if (s.team === 2) continue;
    for (const v of s.team ? [ ...b.foes, ...b.junk ] : [ h ]) {
      if (s.life <= 0 || Math.abs(v.x - s.x) > s.r + 24 || Math.abs(v.z - s.z) > (s.team ? 30 : 19) || s.y > v.y + 6 || s.y < v.y - (v.junk ? 90 : 205)) continue;
      if (wallop(b, s.by, v, s, Math.sign(s.vx) || -v.face)) {
        s.life = 0;
        if (s.prop === "pizza" && !v.junk && b.phase === "walk") quip(b, "pizza", .35);
        if (s.prop === "pizza") b.ev.push({
          k: "splat",
          x: s.x,
          y: s.y + s.z
        }); else b.ev.push({
          k: "crumb",
          x: s.x,
          y: s.y + s.z,
          prop: s.prop
        });
      }
    }
    if (s.y > -4 && s.life > 0) {
      s.life = 0;
      b.ev.push({
        k: s.prop === "pizza" ? "splat" : "crumb",
        x: s.x,
        y: s.z - 4,
        prop: s.prop,
        floor: 1
      });
    }
    if (Math.abs(s.x - b.cam) > half + 90) s.life = 0;
  }
  for (const j of b.junk) if (j.roll) {
    j.x += j.roll;
    j.roll *= .985;
    for (const f of b.foes) if (!j.by.has(f) && !lying(f) && Math.abs(f.x - j.x) < 62 && Math.abs(f.z - j.z) < 30) {
      j.by.add(f);
      wallop(b, h, f, {
        dmg: 14,
        push: 9,
        down: 1,
        big: 1
      }, Math.sign(j.roll));
      j.roll *= .8;
    }
    if (Math.abs(j.roll) < 5 || Math.abs(j.x - b.cam) > half - 20) {
      const on = j.roll;
      j.roll = 0;
      wallop(b, h, j, {
        dmg: 1,
        pose: ""
      }, Math.sign(on));
    }
  }
  b.shots = b.shots.filter(s => s.life > 0);
  b.junk = b.junk.filter(j => j.hp > 0);
  b.foes = b.foes.filter(f => !(f.st === "ko" && f.lie > 55 && !f.boss));
  for (const o of b.items) {
    o.t++;
    if (o.y < 0 || o.vy < 0) {
      o.y += o.vy;
      o.vy += .5;
      if (o.y >= 0) {
        o.y = 0;
        o.vy = 0;
      }
    }
    if (FOOD[o.kind] && o.t > 25 && !lying(h) && Math.abs(o.x - h.x) < 38 && Math.abs(o.z - h.z) < 26 && h.y > -40) {
      o.got = 1;
      b.score += 100;
      h.hp = Math.min(h.def.hp, h.hp + FOOD[o.kind]);
      if (h.hp > 25) b.faint = 0;
      if (b.phase === "walk") quip(b, "food", .6);
      if (o.kind === "pizza") h.slices = 3;
      b.ev.push({
        k: "yum",
        x: o.x,
        y: o.z - 60,
        kind: o.kind
      });
    }
  }
  b.items = b.items.filter(o => !o.got);
  const gate = GATES[b.gate], cap = gate ? gate.at : STREET_LEN - half;
  if (!b.locked) b.cam = Math.max(b.cam, Math.min(cap, Math.max(half, h.x + 40), STREET_LEN - half, b.cam + 5.5));
  if (gate && !b.locked && b.cam >= Math.min(cap, STREET_LEN - half) - 1) {
    b.locked = 1;
    b.queue = gate.wave.map(w => [ ...w ]);
    if (gate.quip) quip(b, gate.quip, 1, 1); else b.answer = "wave";
    b.ev.push({
      k: "gate",
      boss: gate.boss
    });
  }
  if (b.locked && b.phase === "walk") {
    for (const q of b.queue) if (--q[2] <= 0) {
      spawn(b, q[0], q[1]);
      q.done = 1;
    }
    b.queue = b.queue.filter(q => !q.done);
    if (b.queue.length && !b.foes.some(f => f.st !== "ko")) b.queue[0][2] = Math.min(b.queue[0][2], 20);
    const boss = b.foes.find(f => f.boss);
    if (boss && boss.st === "ko") {
      b.phase = "clear";
      b.pt = 0;
      b.score += h.hp * 10 | 0;
      b.queue = [];
      for (const f of b.foes) if (f !== boss && f.st !== "ko") {
        set(f, "ko");
        f.vy = -8;
        f.y = -2;
        f.vx = -f.face * 6;
      }
      b.ev.push({
        k: "end"
      });
    } else if (!b.queue.length && !b.foes.length) {
      b.locked = 0;
      b.gate++;
      b.go = 200;
      quip(b, "go", .35);
      b.ev.push({
        k: "go"
      });
    }
  }
  const lo = b.cam - half + (b.padL || 0), hi = b.cam + half - (b.padR || 0);
  h.x = Math.max(lo + 34, Math.min(hi - 34, h.x));
  for (const f of b.foes) if (f.st === "hit" || lying(f)) {
    const x = Math.max(lo + 24, Math.min(hi - 24, f.x));
    f.x += (x - f.x) * (b.padL ? .25 : 1);
  }
  if (h.st === "ko" && b.phase === "walk" && h.lie > 55) {
    if (--b.lives > 0) {
      h.hp = h.def.hp;
      b.faint = 0;
      quip(b, "back", 1, 1);
      set(h, "free");
      h.lie = 0;
      h.inv = 130;
      h.slices = 3;
      h.y = -330;
      h.vy = 1;
      for (const f of b.foes) if (!f.boss && !lying(f)) {
        set(f, "down");
        f.lie = 0;
        f.vy = -7;
        f.y = -2;
        f.vx = Math.sign(f.x - h.x) * 7;
      }
      b.ev.push({
        k: "back"
      });
    } else {
      b.phase = "lost";
      b.pt = 0;
      b.ev.push({
        k: "lost"
      });
    }
  }
  if (b.phase === "clear" && !b.done && (b.fed ? b.pt > b.fed + 190 : b.pt > (h.st === "ko" ? 200 : 700))) {
    b.done = 1;
    b.ev.push({
      k: "cleared"
    });
  }
}

function streetBot(b, skill = .6) {
  const h = b.hero, n = {
    ...NOIN
  }, live = b.foes.filter(f => !lying(f)), R = Math.random;
  if (b.phase !== "walk") return n;
  if (h.st === "hold") {
    if (R() < .12) press(h, R() < .5 ? "kick" : "jab");
    return n;
  }
  const near = live.sort((p, q) => Math.hypot(p.x - h.x, (p.z - h.z) * 2) - Math.hypot(q.x - h.x, (q.z - h.z) * 2))[0], snack = b.items.find(o => (FOOD[o.kind] || !h.arm) && Math.abs(o.x - b.cam) < b.viewW / 2 - 60);
  if (h.cheek >= FULL && live.length > 1 && R() < .05) press(h, "ck");
  const to = (x, z) => {
    if (Math.abs(x - h.x) > 10) n[x > h.x ? "r" : "l"] = 1;
    if (Math.abs(z - h.z) > 6) n[z > h.z ? "d" : "u"] = 1;
  };
  if (!near) {
    if (snack) {
      to(snack.x, snack.z);
      if (R() < .1) press(h, "jab");
    } else if (!b.locked) n.r = 1; else if (h.cheek < FULL && R() < .01) press(h, "ck");
    return n;
  }
  const dx = near.x - h.x, dz = near.z - h.z, threat = live.find(f => f.st === "atk" && f.mt < f.mv.s + f.mv.a && Math.abs(f.z - h.z) < 26 && Math.abs(f.x - h.x) < 260);
  if (threat && threat.wary === undefined) threat.wary = 0;
  if (threat && threat.mt < 3) threat.wary = R() < skill;
  if (threat?.wary && threat.mt > 4 && h.st === "free") {
    if (Math.abs(threat.x - h.x) < 120 && !h.sweepT && R() < .4) press(h, "sp");
    n[h.z > DEPTH / 2 ? "u" : "d"] = 1;
    return n;
  }
  if (Math.abs(dx) < 100 && Math.abs(dz) < 24) {
    if (Math.sign(dx) !== h.face && h.st === "free") n[dx > 0 ? "r" : "l"] = 1;
    if (R() < .1 + skill * .25) press(h, "jab");
    return n;
  }
  if (Math.abs(dz) < 20 && Math.abs(dx) > 180 && h.slices && R() < .02 + skill * .03) press(h, "sp");
  if (R() < .004) press(h, "jump");
  if (Math.abs(dx) < 135 && Math.abs(dz) < 22 && R() < .02) press(h, "kick");
  to(near.x - Math.sign(dx) * 78, near.z);
  return n;
}
