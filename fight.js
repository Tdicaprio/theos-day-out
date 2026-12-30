const STAGE_W = 1400, FLOOR = 470, FULL = 100;

const MOVES = {
  jab: {
    normal: 1,
    s: 4,
    a: 3,
    r: 8,
    dmg: 4,
    stun: 15,
    push: 4,
    box: [ 14, -160, 84, 44 ],
    level: "mid",
    pose: "jab"
  },
  kick: {
    normal: 1,
    s: 8,
    a: 4,
    r: 13,
    dmg: 8,
    stun: 18,
    push: 7,
    box: [ 14, -132, 104, 56 ],
    level: "mid",
    pose: "kick"
  },
  cjab: {
    normal: 1,
    s: 4,
    a: 3,
    r: 8,
    dmg: 3,
    stun: 14,
    push: 4,
    box: [ 14, -108, 80, 40 ],
    level: "mid",
    pose: "cjab",
    low: 1
  },
  ckick: {
    normal: 1,
    s: 7,
    a: 4,
    r: 18,
    dmg: 7,
    stun: 18,
    push: 5,
    box: [ 14, -34, 106, 34 ],
    level: "low",
    pose: "ckick",
    low: 1,
    down: 1
  },
  ajab: {
    normal: 1,
    air: 1,
    s: 4,
    a: 14,
    r: 30,
    dmg: 6,
    stun: 17,
    push: 4,
    box: [ 4, -135, 78, 70 ],
    level: "high",
    pose: "ajab"
  },
  akick: {
    normal: 1,
    air: 1,
    s: 6,
    a: 14,
    r: 30,
    dmg: 8,
    stun: 19,
    push: 5,
    box: [ 0, -95, 94, 75 ],
    level: "high",
    pose: "akick"
  }
};

const SPECIALS = {
  shot: {
    s: 14,
    a: 2,
    r: 20,
    pose: "cast"
  },
  lob: {
    s: 15,
    a: 2,
    r: 20,
    pose: "lob"
  },
  spin: {
    s: 8,
    a: 27,
    r: 15,
    stun: 16,
    push: 3,
    box: [ -50, -165, 110, 110 ],
    level: "mid",
    pose: "spin",
    every: 9
  },
  sweep: {
    s: 13,
    a: 6,
    r: 21,
    stun: 20,
    push: 7,
    box: [ 16, -66, 160, 62 ],
    level: "low",
    pose: "sweep",
    down: 1
  },
  charge: {
    s: 12,
    a: 22,
    r: 18,
    stun: 20,
    push: 9,
    box: [ 0, -150, 66, 110 ],
    level: "mid",
    pose: "charge",
    down: 1
  },
  rise: {
    s: 4,
    a: 16,
    r: 40,
    stun: 20,
    push: 5,
    box: [ -10, -250, 80, 170 ],
    level: "mid",
    pose: "rise",
    down: 1
  },
  blink: {
    s: 12,
    a: 6,
    r: 8,
    pose: "blink"
  },
  barrage: {
    s: 12,
    a: 60,
    r: 18,
    pose: "cast"
  },
  rain: {
    s: 12,
    a: 66,
    r: 14,
    pose: "summon"
  },
  rush: {
    s: 8,
    a: 26,
    r: 24,
    stun: 200,
    push: 0,
    box: [ 0, -160, 70, 130 ],
    level: "mid",
    pose: "charge",
    speed: 15
  }
};

const NOIN = {
  l: 0,
  r: 0,
  u: 0,
  d: 0
};

const DECKS = {};

function nextLine(list) {
  const key = list.join("|"), d = DECKS[key] ||= {
    left: [],
    last: ""
  };
  if (!d.left.length) {
    d.left = [ ...list ].sort(() => Math.random() - .5);
    if (d.left.length > 1 && d.left[d.left.length - 1] === d.last) d.left.unshift(d.left.pop());
  }
  return d.last = d.left.pop();
}

function newFighter(def, x, face) {
  return {
    def: def,
    x: x,
    y: 0,
    vx: 0,
    vy: 0,
    face: face,
    hp: def.hp,
    ghost: def.hp,
    cheek: 0,
    st: "free",
    t: 0,
    mv: null,
    mt: 0,
    buf: {},
    in: NOIN,
    combo: 0,
    landed: 0,
    inv: 0,
    crouch: 0,
    say: null,
    sayT: 0,
    wins: 0,
    ai: {},
    flash: 0,
    walk: 0,
    used: 0
  };
}

function newWorld(a, b) {
  const w = {
    f: [ newFighter(a, 520, 1), newFighter(b, 880, -1) ],
    shots: [],
    ev: [],
    hold: 0,
    tick: 0,
    round: 0,
    maxSep: 700,
    clock: 0,
    phase: "intro",
    pt: 0,
    winner: -1
  };
  startRound(w);
  return w;
}

function startRound(w) {
  w.f = w.f.map((o, i) => Object.assign(newFighter(o.def, i ? 850 : 550, i ? -1 : 1), {
    wins: o.wins,
    cheek: Math.min(60, o.cheek)
  }));
  w.shots = [];
  w.round++;
  w.clock = 60 * 60;
  w.phase = "intro";
  w.pt = 0;
  w.hold = 0;
  w.winner = -1;
  w.ev.push({
    k: "round"
  });
}

const press = (f, b) => {
  f.buf[b] = 8;
};

const grounded = f => f.y >= 0;

const set = (f, st) => {
  f.st = st;
  f.t = 0;
  f.mv = null;
};

function begin(f, m, extra) {
  f.st = "atk";
  f.t = 0;
  f.mt = 0;
  f.mv = {
    ...m,
    ...extra
  };
  f.landed = 0;
  f.used = 0;
  f.count = 0;
  f.buf = {};
}

const hurtBox = f => {
  const k = f.def.size, b = 27 * f.def.build, low = f.crouch && grounded(f);
  return [ f.x - b, f.y - (low ? 138 : 208) * k, b * 2, (low ? 138 : 208) * k - (grounded(f) ? 0 : 35) ];
};

const boxOf = (f, b) => [ f.face > 0 ? f.x + b[0] : f.x - b[0] - b[2], f.y + b[1], b[2], b[3] ];

const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

const safe = f => f.st === "down" || f.st === "up" || f.st === "ko" || f.inv > 0;

const addCheek = (f, n) => {
  const was = f.cheek;
  f.cheek = Math.min(FULL, f.cheek + n);
  return was < FULL && f.cheek >= FULL;
};

function strike(w, a, v, m, at, fromShot) {
  const away = v.x === a.x ? -v.face : Math.sign(v.x - a.x);
  const back = away > 0 ? v.in.r : v.in.l;
  const ok = grounded(v) && (v.st === "free" || v.st === "block") && back && (m.level === "low" ? v.in.d : m.level === "high" ? !v.in.d : true);
  const special = !m.normal;
  a.landed = 1;
  if (ok) {
    v.crouch = v.in.d;
    set(v, "block");
    v.stun = Math.min(16, (m.stun || 18) - 3);
    v.vx = away * (m.push || 5) * 1.1;
    if (special) v.hp = Math.max(1, v.hp - 1);
    addCheek(a, 2);
    addCheek(v, 3);
    w.hold = 4;
    if (!fromShot && (v.x < 60 || v.x > STAGE_W - 60)) a.vx = -away * 6;
    w.ev.push({
      k: "block",
      x: at[0],
      y: at[1]
    });
    return "block";
  }
  if (v.st === "atk" && v.mv.armour && v.mt <= v.mv.s + v.mv.a && !m.finale) {
    v.hp = Math.max(1, v.hp - m.dmg * .8);
    v.flash = 6;
    w.hold = 5;
    w.ev.push({
      k: "block",
      x: at[0],
      y: at[1]
    });
    return "armour";
  }
  const cheeky = v.st === "taunt";
  v.combo = v.st === "hit" ? v.combo + 1 : 1;
  const dmg = m.dmg * a.def.power * Math.max(.4, 1 - .13 * (v.combo - 1)) * (cheeky ? 1.35 : 1);
  v.hp = Math.max(0, v.hp - dmg);
  v.flash = 5;
  addCheek(a, dmg * (m.finale ? 0 : 1.1)) && w.ev.push({
    k: "full",
    f: a
  });
  addCheek(v, dmg * .6);
  const heavy = dmg >= 7;
  w.hold = heavy ? 8 : 5;
  w.ev.push({
    k: "hit",
    x: at[0],
    y: at[1],
    heavy: heavy,
    combo: v.combo,
    v: v,
    a: a
  });
  if (v.hp <= 0 || m.down || !grounded(v)) {
    set(v, v.hp <= 0 ? "ko" : "down");
    v.vy = m.down === 2 ? -12 : -7.5;
    v.vx = away * (m.push + 1.5 || 6);
    v.y = Math.min(v.y, -2);
    v.face = -away;
  } else {
    set(v, "hit");
    v.stun = m.stun || 18;
    v.vx = away * (m.push || 5);
    v.face = -away;
    v.low = m.level === "low" || v.crouch;
    if (!fromShot && (v.x < 70 || v.x > STAGE_W - 70)) a.vx = -away * (m.push || 5);
  }
  return "hit";
}

function shoot(w, f, i, m, o) {
  w.shots.push({
    own: i,
    prop: m.prop,
    x: f.x + f.face * 62,
    y: -128 * f.def.size,
    vx: f.face * m.speed,
    vy: 0,
    g: 0,
    r: 20,
    life: 200,
    spin: 0,
    m: {
      dmg: m.dmg,
      stun: 20,
      push: 6,
      level: "mid",
      down: m.kind === "lob" ? 1 : 0,
      finale: m.finale
    },
    ...o
  });
}

function useSpecial(w, f, i, slot) {
  const d = f.def[slot], base = SPECIALS[d.kind];
  if ((d.kind === "shot" || d.kind === "lob") && w.shots.some(s => s.own === i)) {
    f.buf.sp = 0;
    return false;
  }
  begin(f, base, {
    ...d,
    finale: slot === "finale"
  });
  if (d.kind === "rise") f.inv = 9;
  if (slot === "finale") {
    f.cheek = 0;
    f.inv = 24;
    w.hold = 46;
    w.ev.push({
      k: "finale",
      f: f,
      name: d.name
    });
  } else w.ev.push({
    k: "special",
    f: f,
    name: d.name
  });
  return true;
}

function choose(w, f, i) {
  const n = f.in, fwd = f.face > 0 ? n.r : n.l, g = grounded(f);
  if (g && f.buf.ck > 0) {
    if (f.cheek >= FULL) return useSpecial(w, f, i, "finale");
    f.buf.ck = 0;
    set(f, "taunt");
    f.crouch = 0;
    f.vx = 0;
    f.say = nextLine(f.def.taunts);
    f.loud = 1;
    f.sayT = 100 + f.say.length * 3.5 | 0;
    w.ev.push({
      k: "taunt",
      f: f
    });
    return true;
  }
  if (g && f.buf.sp > 0) {
    f.crouch = 0;
    return useSpecial(w, f, i, fwd ? "s2" : "s1");
  }
  for (const b of [ "kick", "jab" ]) if (f.buf[b] > 0) {
    begin(f, MOVES[(g ? n.d ? "c" : "" : "a") + b]);
    f.crouch = g && n.d;
    w.ev.push({
      k: "swing",
      heavy: b === "kick"
    });
    return true;
  }
  return false;
}

function act(w, f, g, i) {
  const n = f.in, dir = n.r - n.l;
  f.t++;
  for (const b in f.buf) f.buf[b]--;
  if (f.inv > 0) f.inv--;
  if (f.flash > 0) f.flash--;
  if (f.sayT > 0 && ! --f.sayT) {
    f.say = null;
    f.loud = 0;
  }
  f.ghost += (f.hp - f.ghost) * (f.st === "hit" ? .01 : .07);
  if (f.st !== "hit" && f.st !== "down") f.combo = 0;
  if (f.st === "free") {
    if (grounded(f)) {
      if (Math.abs(g.x - f.x) > 6) f.face = Math.sign(g.x - f.x);
      if (!choose(w, f, i)) {
        f.crouch = n.d;
        if (n.u) {
          f.vy = -15.4;
          f.vx = dir * f.def.speed * 1.25;
          f.y = -1;
          f.crouch = 0;
          w.ev.push({
            k: "jump",
            x: f.x
          });
        } else f.vx = n.d ? 0 : dir * f.def.speed * (dir === f.face ? 1 : .78);
        f.walk += f.vx * f.face;
      }
    } else choose(w, f, i);
  } else if (f.st === "atk") {
    const m = f.mv, k = ++f.mt, on = k > m.s && k <= m.s + m.a, ground = grounded(f);
    if (ground && m.kind !== "charge" && m.kind !== "spin" && m.kind !== "rush") f.vx *= .8;
    if (k === m.s + 1) {
      if (m.kind === "shot") shoot(w, f, i, m, m.arc);
      if (m.kind === "lob") shoot(w, f, i, m, {
        vy: -9.5,
        g: .42,
        r: 24
      });
      if (m.kind === "rise") {
        f.vy = -14;
        f.vx = f.face * 2.6;
        f.y = -1;
      }
      if (m.kind === "blink") {
        const side = Math.sign(g.x - f.x) || f.face;
        w.ev.push({
          k: "puff",
          x: f.x,
          y: -100
        });
        f.x = Math.max(50, Math.min(STAGE_W - 50, g.x + side * 78));
        if (Math.abs(f.x - g.x) < 50) f.x = g.x - side * 78;
        f.face = Math.sign(g.x - f.x) || f.face;
        f.inv = 5;
        w.ev.push({
          k: "puff",
          x: f.x,
          y: -100
        });
      }
    }
    if (m.kind === "blink" && k > m.s - 6 && k <= m.s) f.inv = 2;
    if (on) {
      const q = k - m.s;
      if (m.kind === "charge" || m.kind === "rush") f.vx = f.landed && m.kind === "charge" ? f.vx * .7 : f.face * m.speed;
      if (m.kind === "spin") f.vx = f.face * 4.6;
      if (m.kind === "barrage" && q % 12 === 1) shoot(w, f, i, {
        ...m,
        speed: 11
      }, {
        y: -(q % 24 === 1 ? 135 : 95)
      });
      if (m.kind === "rain" && q % 9 === 1) shoot(w, f, i, m, {
        x: g.x + [ 0, -70, 60, -30, 90, 10, -90, 0 ][q / 9 | 0],
        y: -520,
        vx: 0,
        vy: 9,
        g: .25,
        r: 26
      });
      if (m.box) {
        if (m.every && q % m.every === 1) f.used = 0;
        const bx = boxOf(f, m.normal ? [ m.box[0], m.box[1], m.box[2] * (f.def.reach || 1), m.box[3] ] : m.box), hb = hurtBox(g);
        if (!f.used && !safe(g) && hits(bx, hb)) {
          f.used = 1;
          f.count++;
          const at = [ (Math.max(bx[0], hb[0]) + Math.min(bx[0] + bx[2], hb[0] + hb[2])) / 2, Math.max(bx[1], hb[1]) + Math.min(bx[3], hb[3]) / 2 ];
          if (m.kind === "rush") {
            const res = strike(w, f, g, {
              ...m,
              dmg: 3
            }, at);
            if (res === "hit" && g.hp > 0) {
              if (g.st !== "hit") {
                set(g, "hit");
                g.y = 0;
                g.vy = 0;
              }
              g.vx = 0;
              f.st = "rush";
              f.t = 0;
              f.vx = 0;
              f.count = 0;
              return;
            }
            f.mt = m.s + m.a;
          } else strike(w, f, g, m.every && f.count >= 3 ? {
            ...m,
            down: 1
          } : m, at);
        }
      }
    } else if (m.kind && ground && k > m.s) f.vx *= .75;
    if (m.normal && ground && f.landed && k > m.s && k < m.s + m.a + 10) {
      if (f.buf.sp > 0 || f.buf.ck > 0 && f.cheek >= FULL) choose(w, f, i); else if (m.pose.endsWith("jab") && f.buf.kick > 0) {
        f.buf.jab = 0;
        choose(w, f, i);
      }
    }
    if (f.st === "atk" && f.mv === m && f.mt > m.s + m.a + m.r) {
      set(f, "free");
    }
  } else if (f.st === "rush") {
    if (f.t % 7 === 0) {
      f.count++;
      g.stun = 60;
      g.t = 0;
      g.flash = 4;
      if (f.count < 8) {
        g.hp = Math.max(1, g.hp - 2.6 * f.def.power);
        w.hold = 3;
        w.ev.push({
          k: "hit",
          x: g.x,
          y: -90 - f.count * 47 % 90,
          combo: f.count + 1,
          v: g,
          a: f
        });
        g.combo = f.count + 1;
      } else {
        g.combo = 1;
        strike(w, f, g, {
          ...SPECIALS.rush,
          dmg: 11,
          push: 8,
          down: 2,
          finale: 1
        }, [ g.x, g.y - 110 ]);
        set(f, "free");
      }
    }
  } else if (f.st === "hit" || f.st === "block") {
    f.vx *= .86;
    if (f.t >= f.stun) set(f, "free");
  } else if (f.st === "taunt") {
    f.vx = 0;
    if (f.t === 38) addCheek(f, 22) && w.ev.push({
      k: "full",
      f: f
    });
    if (f.t > 48) set(f, "free");
  } else if (f.st === "down") {
    if (grounded(f)) {
      f.vx *= .85;
      f.lie = (f.lie || 0) + 1;
      if (f.lie > 24) {
        f.lie = 0;
        set(f, "up");
        f.crouch = 0;
      }
    }
  } else if (f.st === "up") {
    f.vx = 0;
    if (f.t > 16) {
      set(f, "free");
      f.inv = 6;
    }
  } else if (f.st === "ko") {
    if (grounded(f)) f.vx *= .85;
  } else if (f.st === "win") f.vx = 0;
}

function move(w, f) {
  f.x += f.vx;
  if (f.y < 0 || f.vy < 0) {
    f.y += f.vy;
    f.vy += .78;
    if (f.y >= 0) {
      f.y = 0;
      if ((f.st === "down" || f.st === "ko") && f.vy > 6 && !f.bounced) {
        f.vy = -4;
        f.y = -1;
        f.bounced = 1;
        w.ev.push({
          k: "thud",
          x: f.x
        });
      } else {
        f.vy = 0;
        f.bounced = 0;
        if (f.st === "atk" && f.mv.air) set(f, "free"); else if (f.st === "atk" && f.mv.kind === "rise") {
          f.mt = Math.max(f.mt, f.mv.s + f.mv.a + f.mv.r - 16);
        }
        w.ev.push({
          k: "land",
          x: f.x
        });
      }
    }
  }
}

function shotsStep(w) {
  for (const s of w.shots) {
    s.x += s.vx;
    s.y += s.vy + (s.wob ? Math.sin(s.life * .4) * s.wob : 0);
    s.vy += s.g;
    s.spin += .3;
    s.life--;
    const v = w.f[1 - s.own], a = w.f[s.own], b = [ s.x - s.r, s.y - s.r, s.r * 2, s.r * 2 ];
    if (!safe(v) && hits(b, hurtBox(v))) {
      const from = {
        ...a,
        x: s.vx ? s.x - s.vx * 4 : a.x
      };
      const r = strike(w, Object.assign(Object.create(a), {
        x: from.x
      }), v, s.m, [ s.x, s.y ], true);
      a.landed = 1;
      if (r) {
        s.life = 0;
        if (s.prop === "pizza") w.ev.push({
          k: "splat",
          x: s.x,
          y: s.y
        });
      }
    }
    for (const o of w.shots) if (o.own !== s.own && o.life > 0 && s.life > 0 && Math.hypot(o.x - s.x, o.y - s.y) < o.r + s.r) {
      s.life = o.life = 0;
      w.ev.push({
        k: "block",
        x: s.x,
        y: s.y
      });
    }
    if (s.y > -6 && s.life > 0) {
      s.life = 0;
      w.ev.push({
        k: s.prop === "pizza" ? "splat" : "crumb",
        x: s.x,
        y: -6,
        prop: s.prop,
        floor: 1
      });
    }
    if (s.x < -60 || s.x > STAGE_W + 60) s.life = 0;
  }
  w.shots = w.shots.filter(s => s.life > 0);
}

function tick(w, ins) {
  w.tick++;
  const [a, b] = w.f;
  if (w.hold > 0) {
    w.hold--;
    return;
  }
  w.pt++;
  const live = w.phase === "fight";
  a.in = live ? ins[0] : NOIN;
  b.in = live ? ins[1] : NOIN;
  if (!live) {
    a.buf = {};
    b.buf = {};
  }
  if (w.phase === "intro" && w.pt > 105) {
    w.phase = "fight";
    w.pt = 0;
  }
  act(w, a, b, 0);
  act(w, b, a, 1);
  move(w, a);
  move(w, b);
  shotsStep(w);
  const gap = 27 * (a.def.build + b.def.build), dx = b.x - a.x;
  if (Math.abs(dx) < gap && Math.abs(a.y - b.y) < 130 && ![ a, b ].some(f => [ "down", "ko", "up" ].includes(f.st))) {
    const p = (gap - Math.abs(dx)) / 2 * (dx < 0 ? -1 : 1);
    a.x -= p;
    b.x += p;
  }
  for (const f of w.f) f.x = Math.max(45, Math.min(STAGE_W - 45, f.x));
  const sep = Math.abs(b.x - a.x);
  if (sep > w.maxSep) {
    const over = (sep - w.maxSep) / 2 * Math.sign(b.x - a.x);
    a.x += over;
    b.x -= over;
  }
  if (live) {
    w.clock--;
    if (a.hp <= 0 || b.hp <= 0 || w.clock <= 0) {
      const pa = a.hp / a.def.hp, pb = b.hp / b.def.hp;
      w.winner = Math.abs(pa - pb) < .001 ? -1 : pa > pb ? 0 : 1;
      w.phase = "end";
      w.pt = 0;
      w.byTime = a.hp > 0 && b.hp > 0;
      if (w.winner >= 0) w.f[w.winner].wins++;
      w.ev.push({
        k: "end"
      });
    }
  } else if (w.phase === "end") {
    if (w.pt === 60 && w.winner >= 0) {
      const v = w.f[w.winner];
      if (grounded(v)) {
        set(v, "win");
        v.say = v.def.win;
        v.sayT = 160;
      }
    }
    if (w.pt > 190) {
      if (w.f.some(f => f.wins >= 2)) {
        w.phase = "over";
        w.ev.push({
          k: "over"
        });
      } else startRound(w);
    }
  }
}

function think(w, i, level) {
  const f = w.f[i], g = w.f[1 - i], A = f.ai, dist = Math.abs(g.x - f.x), to = Math.sign(g.x - f.x) || 1, R = Math.random;
  if (w.phase !== "fight") return NOIN;
  const go = (d, more) => ({
    l: d < 0 ? 1 : 0,
    r: d > 0 ? 1 : 0,
    u: 0,
    d: 0,
    ...more
  });
  const shot = w.shots.find(s => s.own !== i && Math.abs(s.x - f.x) < 170 && (s.vx === 0 || Math.sign(f.x - s.x) === Math.sign(s.vx)));
  const threat = shot || (g.st === "atk" && dist < 175 && g.mt <= g.mv.s + g.mv.a ? g.mv : null);
  if (threat && threat !== A.seen) {
    A.seen = threat;
    if (shot) A.read = w.tick - (A.last || -999) < 200 ? Math.min(6, (A.read || 0) + 1) : 0, 
    A.last = w.tick;
    A.guard = R() < [ .22, .5, .78 ][level] + (shot ? A.read * [ .07, .12, .1 ][level] : 0);
    A.hop = shot && shot.vx && R() < .35 + (A.read || 0) * .1;
  }
  if (threat && A.guard) {
    if (A.hop && Math.abs(shot?.x - f.x) < f.def.speed * 11 + 82) return go(to, {
      u: 1
    });
    return go(-to, {
      d: threat.level === "low" || threat.level !== "high" && R() < .3 ? 1 : 0
    });
  }
  if (f.landed && f.st === "atk" && f.mv.normal && !A.chain) {
    A.chain = 1;
    if (R() < [ .15, .45, .8 ][level]) {
      press(f, f.cheek >= FULL ? "ck" : R() < .5 ? "kick" : "sp");
    }
  }
  if (f.st !== "atk") A.chain = 0;
  if (--A.t > 0) return A.plan;
  A.t = [ 26, 17, 10 ][level] + R() * [ 26, 16, 10 ][level];
  A.plan = NOIN;
  const r = R(), foeOpen = g.st === "taunt" || g.st === "atk" && g.mt > g.mv.s + g.mv.a, k1 = f.def.s1.kind, ranged = k1 === "shot" || k1 === "lob", sweeper = f.def.s2.kind === "sweep", s2ok = !sweeper || dist < 200;
  if (f.cheek >= FULL && dist < 420 && (foeOpen || R() < .3) && g.st !== "down") {
    press(f, "ck");
    return A.plan;
  }
  if (g.st === "down" && dist > 150 && r < .5 && f.cheek < FULL) {
    press(f, "ck");
    return A.plan;
  }
  if (dist > 265) {
    if (r < .3 && ranged) press(f, "sp"); else if (r < .4 && f.cheek < FULL) press(f, "ck"); else if (r < .55) {
      A.plan = go(to);
      if (s2ok) press(f, "sp");
    } else A.plan = go(to);
  } else if (dist > 135) {
    if (r < .5) A.plan = go(to); else if (r < .64) {
      A.plan = go(to, {
        u: 1
      });
      A.t = 14;
      A.air = 1;
    } else if (r < .76) {
      A.plan = go(to);
      if (s2ok) press(f, "sp");
    } else if (r < .86 && (ranged || k1 === "sweep" && dist < 200)) press(f, "sp"); else A.plan = go(-to);
  } else {
    if (!grounded(g) && k1 === "rise" && r < .6) press(f, "sp"); else if (r < .3) press(f, "jab"); else if (r < .52) press(f, "kick"); else if (r < .7) {
      A.plan = go(0, {
        d: 1
      });
      press(f, R() < .6 ? "kick" : "jab");
      A.t = 9;
    } else if (r < .78) {
      if (sweeper) A.plan = go(to);
      press(f, "sp");
    } else if (r < .93) A.plan = go(-to); else {
      A.plan = go(to, {
        u: 1
      });
      A.t = 12;
    }
  }
  if (!grounded(f) && dist < 130 && f.vy > 0) press(f, R() < .7 ? "kick" : "jab");
  return A.plan;
}
