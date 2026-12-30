const MD = .4;

const md = h => rgbOf(h).map(snap);

const SCENE = "#000000 #000024 #ffffff #002449 #24496d #242449 #6db6ff #242424 #246d49 #b6b6db #ffb624 #496db6 #920000 #db4900 #ffdb92 #b66db6 #6d2424 #490000 #db9224 #246d92 #b66d49 #494949 #4992b6 #b62424 #002424 #240000 #ff2492 #492424 #499224 #b66d6d".split(" ").map(h => rgbOf(h));

const BITS = {
  cols: "#000024 #ffffff #ffdb49 #db0000 #92dbff #ff6d92 #db9249 #6d2449 #924949 #ffffdb #246ddb #246d49 #92b6ff #49496d #ff6d24".split(" ").map(h => rgbOf(h)),
  lut: new Int16Array(4096).fill(-1)
};

const near = (cols, r, g, b) => {
  let best = 1e9, n = 0;
  for (let j = 0; j < cols.length; j++) {
    const q = cols[j], e = (q[0] - r) ** 2 * .9 + (q[1] - g) ** 2 * 1.4 + (q[2] - b) ** 2 * .7;
    if (e < best) {
      best = e;
      n = j;
    }
  }
  return n;
};

function fifteen(look, draws) {
  const seen = new Map, v = document.createElement("canvas");
  v.width = 184;
  v.height = 136;
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  for (const draw of draws) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, 184, 136);
    c.setTransform(MD, 0, 0, MD, 92, 122);
    draw(c);
    const d = c.getImageData(0, 0, 184, 136).data;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) {
      const k = [ snap(d[i]), snap(d[i + 1]), snap(d[i + 2]) ], id = k.join();
      const o = seen.get(id);
      if (o) o.n++; else seen.set(id, {
        k: k,
        n: 1
      });
    }
  }
  const furry = look.sherpa, must = [ [ 0, 0, 0 ].map((_, i) => md("#1a1226")[i]), ...[ ...furry ? [ "#6d4949", ...ramp(look.skin).slice(2, 4), ...furry, "#49648c" ] : [ ...ramp(look.skin).slice(1), look.eyes ], ...(look.kit || []).slice(look.fisher ? 1 : 0), look.fisher, look.fisher && "#244924", furry && "#24246d", look.hair === "curls" && look.hairCol, look.legs, look.top, look.ridge, look.beanie, ...look.track ? [ ramp(look.legs)[1], ramp(look.legs)[2], ramp(look.top)[1] ] : [] ].filter(Boolean).map(md) ], cols = [];
  const has = k => cols.some(q => q.join() === k.join());
  must.forEach(k => has(k) || cols.push(k));
  const pool = [ ...seen.values() ];
  while (cols.length < 15 && pool.length) {
    let best = null, top = -1;
    for (const o of pool) {
      const q = cols[near(cols, ...o.k)], e = (q[0] - o.k[0]) ** 2 + (q[1] - o.k[1]) ** 2 + (q[2] - o.k[2]) ** 2, s = Math.pow(o.n, .55) * Math.min(e, 9e3);
      if (s > top) {
        top = s;
        best = o;
      }
    }
    if (!best || top <= 0) break;
    cols.push(best.k);
  }
  return {
    cols: cols,
    lut: new Int16Array(4096).fill(-1)
  };
}

const BIG = document.createElement("canvas"), Z = 3;

function stamp(w, h, ox, oy, draw, pal, line = true) {
  const W = Math.ceil(w * MD), H = Math.ceil(h * MD), v = document.createElement("canvas");
  v.width = W;
  v.height = H;
  if (BIG.width < W * Z || BIG.height < H * Z) {
    BIG.width = Math.max(BIG.width, W * Z);
    BIG.height = Math.max(BIG.height, H * Z);
  }
  const b = BIG.getContext("2d", {
    willReadFrequently: true
  });
  b.setTransform(1, 0, 0, 1, 0, 0);
  b.clearRect(0, 0, BIG.width, BIG.height);
  b.setTransform(MD * Z, 0, 0, MD * Z, Math.round(ox * MD) * Z, Math.round(oy * MD) * Z);
  draw(b);
  const d = b.getImageData(0, 0, W * Z, H * Z).data, c = v.getContext("2d"), im = c.createImageData(W, H), o = im.data, votes = new Float32Array(pal.cols.length), on = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let full = 0;
    votes.fill(0);
    for (let j = 0; j < Z; j++) for (let i = 0; i < Z; i++) {
      const k = ((y * Z + j) * W * Z + x * Z + i) * 4;
      if (d[k + 3] < 110) continue;
      full++;
      const key = d[k] >> 4 << 8 | d[k + 1] >> 4 << 4 | d[k + 2] >> 4;
      let n = pal.lut[key];
      if (n < 0) n = pal.lut[key] = near(pal.cols, d[k], d[k + 1], d[k + 2]);
      votes[n] += n ? 1 : 1.25;
    }
    if (full < 5) continue;
    let n = 0;
    for (let i = 1; i < votes.length; i++) if (votes[i] > votes[n]) n = i;
    const p = (y * W + x) * 4, q = pal.cols[n];
    o[p] = q[0];
    o[p + 1] = q[1];
    o[p + 2] = q[2];
    o[p + 3] = 255;
    on[y * W + x] = 1;
  }
  if (line) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = y * W + x;
    if (!on[n] && (x && on[n - 1] || x < W - 1 && on[n + 1] || y && on[n - W] || y < H - 1 && on[n + W])) {
      const q = pal.cols[0];
      o[n * 4] = q[0];
      o[n * 4 + 1] = q[1];
      o[n * 4 + 2] = q[2];
      o[n * 4 + 3] = 255;
    }
  }
  c.putImageData(im, 0, 0);
  return v;
}

function dusk(d) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    if (!hi || lo > .985) continue;
    if (r > .985 && g > .985 && b > .95) {
      d[i] = d[i + 1] = 182;
      d[i + 2] = 219;
      continue;
    }
    const s = (hi - lo) / hi, warm = r > b ? 1 : 0, tube = !warm && hi > .95 && s > .5, glass = warm && r > .93 && s > .1 && s < .45 ? .8 : 0, own = tube ? 1 : Math.max(glass, Math.min(1, Math.max(0, (s - .28) / .32)) * (warm ? 1 : .5)), l = r * .3 + g * .55 + b * .15, dim = Math.pow(l, 1.7) * .56, k = Math.pow(hi, .7) * (glass ? .92 : .96), sat = glass ? 2.3 : 1.25;
    const R = hi - (hi - r) * sat, G = hi - (hi - g) * sat, B = hi - (hi - b) * sat;
    d[i] = 255 * Math.max(0, dim * .5 * (1 - own) + R * k * own);
    d[i + 1] = 255 * Math.max(0, dim * .92 * (1 - own) + G * k * own);
    d[i + 2] = 255 * Math.max(0, (dim * 1.25 + .06) * (1 - own) + B * k * own);
  }
}

function scene(paint, h = 640, raw) {
  const Q = 2, w = Math.ceil(STAGE_W * MD), H = Math.ceil(h * MD), v = document.createElement("canvas");
  v.width = w * Q;
  v.height = H * Q;
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  c.scale(MD * Q, MD * Q);
  paint(c);
  const im = c.getImageData(0, 0, w * Q, H * Q), d = im.data;
  if (raw) {
    paint.lit || dusk(d);
    return d;
  }
  const lut = (scene.lut ||= {})[paint.lit ? "lit" : "dusk"] ||= new Int16Array(65536).fill(-1), five = v => (v & 31) * 255 / 31;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = H;
  const oc = out.getContext("2d", {
    willReadFrequently: true
  }), om = oc.createImageData(w, H), o = om.data, pick = [ 0, 0, 0, 0 ];
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    const odd = (x + y & 1) << 15;
    let n = 0;
    for (let q = 0; q < 4; q++) {
      const i = ((y * Q + (q >> 1)) * w * Q + x * Q + (q & 1)) * 4;
      if (d[i + 3] < 120) continue;
      const key = odd | d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3;
      let k = lut[key];
      if (k < 0) {
        const t = [ five(key >> 10), five(key >> 5), five(key), 255 ], e = odd ? 4 : -4;
        paint.lit || dusk(t);
        k = lut[key] = near(SCENE, t[0] + e, t[1] + e, t[2] + e);
      }
      pick[n++] = k;
    }
    if (n < 2) continue;
    let best = pick[0], top = 0;
    for (let i = 0; i < n; i++) {
      let t = 0;
      for (let j = 0; j < n; j++) t += pick[j] === pick[i];
      if (t > top) {
        top = t;
        best = pick[i];
      }
    }
    const p = (y * w + x) * 4, q = SCENE[best];
    o[p] = q[0];
    o[p + 1] = q[1];
    o[p + 2] = q[2];
    o[p + 3] = 255;
  }
  oc.putImageData(om, 0, 0);
  return out;
}

function frameFor(f, time) {
  const m = f.mv, idle = f.arm ? POSE.carry : POSE["idle_" + f.def.id] || POSE.idle, mix2 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  let id = f.st, pose, mt = f.mt, mood;
  if (f.st === "free" && f.y >= 0) {
    if (Math.abs(f.vx) > .5 || Math.abs(f.vz) > .4) {
      const n = Math.floor(f.walk / 21) % 6, p = n / 6 * TAU;
      id = "walk" + (n + 6) % 6;
      pose = idle.slice();
      pose[7] -= Math.sin(p) * 8;
      pose[9] += Math.sin(p) * 8;
      pose[3] = 4 + Math.sin(p) * 29;
      pose[4] = Math.min(0, -Math.cos(p) * 15);
      pose[5] = 4 - Math.sin(p) * 29;
      pose[6] = Math.min(0, Math.cos(p) * 15);
      pose[2] = .1;
    } else if (f.still > 200 && !f.arm && f.def.look.bored && (f.still - 200) % 380 < 230) {
      const q = (f.still - 200) % 380, a = q < 110;
      id = a ? "sigh" : "wrist";
      mood = a ? "roll" : "look";
      pose = POSE[id];
      if (q < 10 || q > 100 && q < 118 || q > 220) {
        id += "m";
        pose = mix2(idle, pose, .5);
      } else if (a && q > 55) {
        id += "2";
        pose = pose.slice();
        pose[1] += 3;
        pose[8] += 4;
        pose[10] += 4;
      }
    } else {
      const n = Math.floor(time * 4.5 + (f.lane || 0) * 4) % 4;
      id = "idle" + n;
      pose = idle.slice();
      const b = [ 0, 1.6, 3, 1.6 ][n];
      pose[1] += b;
      pose[8] += b * 1.6;
      pose[10] -= b;
    }
  } else if (f.st === "atk") {
    const k = f.mt - m.s, a0 = POSE[m.pose + "0"] || idle;
    id = m.pose + (m.arm || m.prop || "");
    if (k <= 0) {
      const early = f.mt <= Math.min(3, m.s * .3);
      id += early ? "w0" : "w1";
      pose = early ? mix2(idle, a0, .55) : a0;
      mt = Math.max(1, Math.round(m.s * (early ? .2 : .8)));
      if (!early && m.s > 15 && (f.mt >> 2) % 2) {
        id += "b";
        pose = pose.slice();
        pose[0] -= 4;
      }
    } else if (k <= m.a) {
      if (m.pose === "strum") {
        const n = (k >> 2) % 6, a = n / 6 * TAU;
        id += "s" + n;
        pose = POSE.strum.slice();
        pose[7] = 18 + Math.sin(a) * 34;
        pose[8] = 4 - Math.cos(a) * 52;
        mt = m.s + 10;
      } else {
        const n = m.prop === "mic" || m.swing ? Math.min(3, k - 1 >> 1) : 0;
        id += "a" + n;
        pose = POSE[m.pose];
        mt = m.s + 1 + n * 2;
        if (m.prop !== "mic" && !m.swing) mt = m.s + 1;
      }
    } else {
      const soon = k - m.a <= Math.max(3, m.r * .4);
      id += soon ? "r0" : "r1";
      pose = soon ? POSE[m.pose] : mix2(idle, POSE[m.pose], .4);
      mt = m.s + m.a + 1;
    }
  } else if (f.y < 0 && f.st === "free") {
    id = f.vy < 0 ? "up1" : "up2";
    pose = f.vy < 0 ? POSE.jump : POSE.ajab0;
  } else if (f.st === "hit") {
    id = f.low ? "hitl" : "hith";
    if (f.t > f.stun * .6) {
      id += "2";
      pose = mix2(idle, POSE[f.low ? "hitlow" : "hit"], .5);
    } else pose = POSE[f.low ? "hitlow" : "hit"];
  } else if (f.st === "down" || f.st === "ko") {
    id = f.y < 0 ? "fall" : "lie";
    pose = POSE[id];
  } else if (f.st === "up") {
    id = f.t < 9 ? "rise0" : "rise1";
    pose = f.t < 9 ? POSE.up : mix2(idle, POSE.up, .4);
  } else if (f.st === "taunt" || f.st === "win") {
    const n = Math.floor(time * 9) % 4, b = [ 0, 7, 0, -7 ][n];
    pose = (f.arm === "bag" ? POSE.carry : f.st === "taunt" && POSE[f.def.id] || POSE.win).slice();
    pose[8] += b;
    pose[0] += f.def.id === "theo" && f.st === "taunt" ? b : 0;
    pose[1] += Math.abs(b) * .5;
    id += n;
  } else pose = POSE[f.st] || idle;
  return {
    id: id + (f.arm || "") + (f.face > 0 ? "R" : "L"),
    pose: pose,
    mt: mt,
    mood: mood
  };
}

const SETS = {};

function frameArt(f, time) {
  const d = f.def, set = SETS[d.id] ||= {
    pal: null,
    art: {}
  }, k = frameFor(f, time);
  const ghost = (pose, st, o) => ({
    def: d,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    walk: 0,
    face: f.face,
    st: st,
    mv: null,
    mt: 0,
    t: 1,
    pose: pose,
    ...o
  });
  if (!set.pal) set.pal = fifteen(d.look, [ [ "idle", "free" ], [ "kick", "free" ], [ "taunt", "win" ] ].map(([p, st]) => c => {
    c.translate(0, -FLOOR);
    drawFighter(c, ghost((POSE[p] || POSE.win).slice(), st), 1);
  }));
  const held = d.look.fisher && (f.st === "atk" && f.mv?.prop || f.arm);
  if (held) set.held ||= {
    cols: [ ...set.pal.cols, ...[ "#7a1020", "#ff6a5a", "#ffb600", "#b6b6db", "#49496d", "#242424" ].map(md) ],
    lut: new Int16Array(4096).fill(-1)
  };
  return set.art[k.id] ||= stamp(460, 340, 230, 305, c => {
    c.translate(0, -FLOOR);
    drawFighter(c, ghost(k.pose, f.st === "held" ? "hit" : f.st, {
      mv: f.mv && {
        ...f.mv
      },
      mt: k.mt,
      mood: k.mood,
      y: f.y < 0 && f.st !== "atk" ? -.001 : 0,
      arm: f.arm
    }), 1);
  }, held ? set.held : set.pal);
}
