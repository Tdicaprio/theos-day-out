const MD = .4;

const md = h => rgbOf(h).map(snap);

const SCENE = "#000000 #000024 #ffffff #002449 #24496d #242449 #6db6ff #242424 #246d49 #b6b6db #ffb624 #496db6 #920000 #db4900 #ffdb92 #b66db6 #6d2424 #490000 #db9224 #6d92b6 #b66d49 #494949 #4992b6 #b62424 #002424 #240000 #ff2492 #492424 #499224 #b66d6d".split(" ").map(h => rgbOf(h));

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
  const furry = look.sherpa, must = [ [ 0, 0, 0 ].map((_, i) => md("#1a1226")[i]), ...[ ...furry ? [ "#6d4949", ...ramp(look.skin).slice(2, 4), ...furry, "#dbb692", "#49648c" ] : [ ...ramp(look.skin).slice(1), look.eyes ], ...(look.kit || []).slice(look.fisher ? 1 : 0), look.fisher, look.fisher && "#244924", furry && "#24246d", look.hair === "curls" && look.hairCol, look.legs, look.top, look.ridge, look.beanie, ...look.trolley || [], look.trolley && "#b6b6db", look.hat, look.bib, look.bib && "#dbdbb6", look.bib && "#92926d", look.wine, look.wine && "#ffffff", look.wine && "#b6b6b6", look.wine && "#dbdbdb", look.wine && "#6d6d6d", look.wine && "#ffdb6d", look.hair === "perm" && look.hairCol, look.hair === "perm" && ramp(look.hairCol)[2], ...look.track ? [ ramp(look.legs)[1], ramp(look.legs)[2], ramp(look.top)[1] ] : [] ].filter(Boolean).map(md) ], cols = [];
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

const oct = (r, g, b) => Math.round(r / 36.43) << 6 | Math.round(g / 36.43) << 3 | Math.round(b / 36.43), unoct = k => [ (k >> 6) * 36.43, (k >> 3 & 7) * 36.43, (k & 7) * 36.43 ];

const paintsOf = (d, most, least) => {
  const n = new Map;
  let all = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 250) {
    const k = oct(d[i], d[i + 1], d[i + 2]);
    n.set(k, (n.get(k) || 0) + 1);
    all++;
  }
  return [ ...n ].filter(e => e[1] > Math.max(least, all * .004)).sort((p, q) => q[1] - p[1]).slice(0, most).map(e => unoct(e[0]));
};

function solid(w, h, ox, oy, draw, line = true, lit = 1) {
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
  b.lineCap = "butt";
  draw(b);
  const d = b.getImageData(0, 0, W * Z, H * Z).data, INK = [ 0, 0, 36.43 ], cols = [ INK, ...paintsOf(d, 13, 9).filter(q => near([ INK, q ], ...INK) === 0 && q[0] * .3 + q[1] * .55 + q[2] * .15 > 30) ], lut = new Int16Array(4096).fill(-1), px = Array(W * H).fill(null), votes = new Float32Array(cols.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let full = 0;
    votes.fill(0);
    for (let j = 0; j < Z; j++) for (let i = 0; i < Z; i++) {
      const k = ((y * Z + j) * W * Z + x * Z + i) * 4;
      if (d[k + 3] < 110) continue;
      full++;
      const key = d[k] >> 4 << 8 | d[k + 1] >> 4 << 4 | d[k + 2] >> 4;
      let n = lut[key];
      if (n < 0) n = lut[key] = near(cols, d[k], d[k + 1], d[k + 2]);
      votes[n] += n ? 1 : 1.25;
    }
    if (full < 5) continue;
    let n = 0;
    for (let i = 1; i < votes.length; i++) if (votes[i] > votes[n]) n = i;
    px[y * W + x] = n;
  }
  const out = px.map(n => n === null ? null : cols[n]);
  if (lit) {
    const dl = new Int16Array(W * H), dt = new Int16Array(W * H), rw = new Int16Array(W * H), cl = new Int16Array(W * H), on = n => px[n] !== null;
    for (let y = 0; y < H; y++) for (let x = 0, s = -1; x <= W; x++) {
      const o = x < W && on(y * W + x);
      if (o && s < 0) s = x;
      if (!o && s >= 0) {
        for (let i = s; i < x; i++) {
          dl[y * W + i] = i - s;
          rw[y * W + i] = x - s;
        }
        s = -1;
      }
    }
    for (let x = 0; x < W; x++) for (let y = 0, s = -1; y <= H; y++) {
      const o = y < H && on(y * W + x);
      if (o && s < 0) s = y;
      if (!o && s >= 0) {
        for (let i = s; i < y; i++) {
          dt[i * W + x] = i - s;
          cl[i * W + x] = y - s;
        }
        s = -1;
      }
    }
    const dark = n => n < 0 || n >= W * H || px[n] === null || px[n] === 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const n = y * W + x;
      if (dark(n)) continue;
      const q = cols[px[n]], a = cl[n] / (cl[n] + rw[n]), t = a * dl[n] / rw[n] + (1 - a) * dt[n] / cl[n], e = x + y & 1 ? .045 : -.045, small = Math.min(cl[n], rw[n]) < 9;
      const rim = (dark(n - W) || dark(n - 1)) && !dark(n + 1) && !dark(n + W) && t < .6, low = small ? (dark(n + W) || dark(n + 1)) && t > .5 : t + e > .72, l = q[0] * .3 + q[1] * .55 + q[2] * .15, grey = Math.max(...q) - Math.min(...q) < 60;
      if (low) out[n] = grey ? [ q[0] * .7, q[1] * .7, q[2] * .86 ] : [ q[0] * .7, q[1] * .62, q[2] * .74 ]; else if (rim) {
        const m = l > 215 ? 1 : .42;
        out[n] = [ q[0] + (255 - q[0]) * m, q[1] + (252 - q[1]) * m, q[2] + (225 - q[2]) * m * .8 ];
      }
    }
  }
  const tally = new Map;
  out.forEach((q, n) => {
    if (q) {
      const k = oct(...q);
      out[n] = k;
      tally.set(k, (tally.get(k) || 0) + 1);
    }
  });
  const keep = [ ...tally ].sort((p, q) => q[1] - p[1]).slice(0, 14).map(e => unoct(e[0]));
  keep.unshift(INK);
  const c = v.getContext("2d"), im = c.createImageData(W, H), o = im.data, put = (n, q) => {
    o[n * 4] = q[0];
    o[n * 4 + 1] = q[1];
    o[n * 4 + 2] = q[2];
    o[n * 4 + 3] = 255;
  };
  for (let n = 0; n < W * H; n++) if (out[n] !== null) put(n, keep[near(keep, ...unoct(out[n]))]); else if (line) {
    const x = n % W;
    if (x && px[n - 1] !== null || x < W - 1 && px[n + 1] !== null || n >= W && px[n - W] !== null || n < W * H - W && px[n + W] !== null) put(n, INK);
  }
  c.putImageData(im, 0, 0);
  return v;
}

const HELD = {}, heldCols = k => HELD[k] ||= (() => {
  const v = document.createElement("canvas");
  v.width = 260;
  v.height = 200;
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  c.translate(60, 100);
  PROPS[k](c);
  return paintsOf(c.getImageData(0, 0, 260, 200).data, 9, 30);
})();

function dusk(d) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    if (!hi || lo > .985) continue;
    if (r > .985 && g > .985 && b > .885 && b < .925) {
      d[i] = 109;
      d[i + 1] = 146;
      d[i + 2] = 182;
      continue;
    }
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

const SUNSET = [ [ 0, 0, 0, 36 ], [ .08, 36, 0, 44 ], [ .2, 73, 30, 80 ], [ .38, 128, 66, 84 ], [ .58, 186, 104, 78 ], [ .8, 228, 152, 92 ], [ 1, 255, 200, 130 ] ];

function golden(d) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    if (!hi) continue;
    const s = (hi - lo) / hi, warm = r > b, paint = s > .7 && hi > .32, leaf = !paint && g >= r && g > b * 1.04 && s > .2, glass = warm && r > .93 && s > .1 && s < .62 && g > .6, l = Math.pow(r * .3 + g * .55 + b * .15, 1.2) * .93, own = glass ? .9 : paint ? .95 : !warm && s > .5 && hi > .5 ? .85 : Math.min(1, Math.max(0, (s - .24) / .36)) * (warm || leaf ? .82 : .6);
    let n = 1;
    while (n < SUNSET.length - 1 && SUNSET[n][0] < l) n++;
    const p = SUNSET[n - 1], q = SUNSET[n], k = Math.min(1, (l - p[0]) / (q[0] - p[0])), v = glass || paint ? 1 : .9;
    const R = leaf ? r * .5 + g * .72 : r, G = leaf ? g * 1.04 : g * (paint ? .98 : warm ? .88 : .84), B = b * (leaf ? .4 : warm ? .66 : .86);
    d[i] = Math.min(255, (p[1] + (q[1] - p[1]) * k) * (1 - own) + 255 * R * v * own);
    d[i + 1] = Math.min(255, (p[2] + (q[2] - p[2]) * k) * (1 - own) + 255 * G * v * own);
    d[i + 2] = Math.min(255, (p[3] + (q[3] - p[3]) * k) * (1 - own) + 255 * B * v * own);
  }
}

const SWAP = Object.entries({
  "#000024": "#492449",
  "#242449": "#49496d",
  "#002449": "#6d496d",
  "#24496d": "#926d92",
  "#4992b6": "#db9292",
  "#6db6ff": "#ffdb92",
  "#242424": "#492449",
  "#33304e": "#6d496d",
  "#49496d": "#6d496d",
  "#dbdbf0": "#ffdb92",
  "#f4f4ff": "#ffffdb",
  "#ffc62e": "#ffb600",
  "#5c4a50": "#6d4949",
  "#4a3a44": "#492449",
  "#000000": "#240024",
  "#0a0c22": "#240024",
  "#39437c": "#924949",
  "#a8785c": "#b66d49",
  "#dba884": "#ffb66d",
  "#fe7000": "#b66d49",
  "#fe9000": "#924949",
  "#feb000": "#ffb66d"
}).map(p => p.map(h => rgbOf(h)));

const evening = d => {
  for (let i = 0; i < d.length; i += 4) {
    const q = SWAP[near(SWAP.map(p => p[0]), d[i], d[i + 1], d[i + 2])][1];
    d[i] = q[0];
    d[i + 1] = q[1];
    d[i + 2] = q[2];
  }
};

const GOLD = "#000000 #240024 #ffffdb #492449 #6d496d #49496d #ffdb92 #ffb66d #b66d49 #924949 #db9249 #926d92 #ffb600 #6d2424 #b62424 #929224 #494924 #242449 #db9292 #6d4949 #6d92b6 #dbb624 #6d2449 #922424 #499249 #db6d49 #6d6d24 #246d49 #24246d #db2424".split(" ").map(h => rgbOf(h));

const AIR = {
  night: {
    id: "night",
    cols: SCENE,
    grade: dusk,
    rain: 1
  },
  golden: {
    id: "golden",
    cols: GOLD,
    grade: golden,
    floor: evening,
    sun: 1
  }
};

const STALLS = {
  "#6d6d24": "#246db6",
  "#494924": "#6db6db",
  "#929224": "#b69224",
  "#dbb624": "#ffdb24",
  "#6d92b6": "#4992db"
};

AIR.market = {
  ...AIR.golden,
  id: "market",
  cols: GOLD.map(q => {
    const k = Object.keys(STALLS).find(h => rgbOf(h).join() === q.slice(0, 3).join());
    return k ? rgbOf(STALLS[k]) : q;
  })
};

function morning(d) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, l = r * .3 + g * .55 + b * .15, leaf = g >= r && g > b * 1.04 && g - Math.min(r, b) > .1, k = leaf ? 1.06 : .9, cool = Math.max(0, .42 - l), soft = leaf ? 0 : .1;
    d[i] = 255 * Math.min(1, (r + (l - r) * soft) * k + (l > .5 ? .03 : 0));
    d[i + 1] = 255 * Math.min(1, (g + (l - g) * soft) * k + cool * .06);
    d[i + 2] = 255 * Math.min(1, (b + (l - b) * soft) * k * (leaf ? .85 : 1) + cool * .22);
  }
}

const DAYSWAP = Object.entries({
  "#000024": "#6d6d92",
  "#242449": "#9292b6",
  "#002449": "#929292",
  "#24496d": "#b6b6b6",
  "#4992b6": "#dbdbdb",
  "#6db6ff": "#dbdbdb",
  "#242424": "#49496d",
  "#33304e": "#6d6d6d",
  "#49496d": "#6d6d92",
  "#dbdbf0": "#ffffff",
  "#ffc62e": "#ffdb00",
  "#000000": "#24246d",
  "#0a0c22": "#242449",
  "#39437c": "#6d6d6d",
  "#a8785c": "#db926d",
  "#dba884": "#ffb692",
  "#fe7000": "#dbdbb6",
  "#fe9000": "#dbb692",
  "#feb000": "#ffffdb",
  "#49b649": "#6db649",
  "#499249": "#49a449",
  "#246d49": "#499249",
  "#92db49": "#92db49",
  "#dbffdb": "#ffffff",
  "#6d4924": "#926d49",
  "#926d49": "#b6926d",
  "#492424": "#6d4924",
  "#924924": "#924949",
  "#b6dbff": "#dbdbff"
}).map(p => p.map(h => rgbOf(h)));

const daylight = d => {
  for (let i = 0; i < d.length; i += 4) {
    const q = DAYSWAP[near(DAYSWAP.map(p => p[0]), d[i], d[i + 1], d[i + 2])][1];
    d[i] = q[0];
    d[i + 1] = q[1];
    d[i + 2] = q[2];
  }
};

const DAY = "#000024 #242449 #ffffff #499249 #dbb692 #924949 #929292 #92db49 #49496d #ffdb00 #dbdbdb #6d6d92 #246d49 #6d2424 #db6d24 #244949 #b6b6b6 #6db649 #00b649 #b62424 #dbb649 #b6926d #6d4949 #926d49 #496d49 #492449 #2449b6 #dbdbb6 #ffdbdb #9292b6".split(" ").map(h => rgbOf(h));

const tinted = (f, [r, g, b]) => d => {
  f(d);
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.min(255, d[i] * r);
    d[i + 1] = Math.min(255, d[i + 1] * g);
    d[i + 2] = Math.min(255, d[i + 2] * b);
  }
};

const snapped = t => DAY.map((q, i) => i < 2 ? q : q.map((v, k) => Math.round(Math.min(7, v * t[k] / 255 * 7)) * 255 / 7 | 0));

const daytime = (id, t, more) => AIR[id] = {
  id: id,
  cols: snapped(t),
  grade: tinted(morning, t),
  floor: tinted(daylight, t),
  sun: 1,
  fresh: 1,
  ...more
};

daytime("early", [ 1.05, .97, .92 ], {
  skies: [ 0, 1 ],
  disc: [ 116, 74 ],
  shade: "rgba(70,30,110,.18)"
});

daytime("noon", [ 1, 1, 1 ], {
  skies: [ 1, 2 ],
  disc: [ 24, 12 ]
});

daytime("afters", [ 1.02, 1, .96 ], {
  skies: [ 2, 3 ],
  disc: [ 14, 34 ]
});

const LATER = {
  "#ffffff": "#ffffdb",
  "#dbdbdb": "#ffdbb6",
  "#dbdbb6": "#ffdb92",
  "#9292b6": "#b69292"
};

daytime("afternoon", [ 1.05, .98, .93 ], {
  cols: DAY.map(q => {
    const k = Object.keys(LATER).find(h => rgbOf(h).join() === q.slice(0, 3).join());
    return k ? rgbOf(LATER[k]) : q;
  }),
  skies: [ 3, 4 ],
  disc: [ 30, 76 ],
  shade: "rgba(60,30,60,.16)"
});

const air = () => AIR[WALK.air || "night"];

function scene(paint, h = 640, raw) {
  const Q = 2, w = Math.ceil(STAGE_W * MD), H = Math.ceil(h * MD), v = document.createElement("canvas");
  v.width = w * Q;
  v.height = H * Q;
  const c = v.getContext("2d", {
    willReadFrequently: true
  });
  c.scale(MD * Q, MD * Q);
  scene.busy = 1;
  try {
    paint(c);
  } finally {
    scene.busy = 0;
  }
  const im = c.getImageData(0, 0, w * Q, H * Q), d = im.data;
  const A = air(), grade = paint.sky ? null : paint.lit ? A.floor : A.grade, cols = paint.sky || A.cols;
  if (raw) {
    grade && grade(d);
    return d;
  }
  const lut = (scene.lut ||= {})[A.id + (paint.sky ? "sky" + paint.sky.id : paint.lit ? "lit" : "")] ||= new Int16Array(65536).fill(-1), five = v => (v & 31) * 255 / 31;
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
        grade && grade(t);
        k = lut[key] = near(cols, t[0] + e, t[1] + e, t[2] + e);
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
    const p = (y * w + x) * 4, q = cols[best];
    o[p] = q[0];
    o[p + 1] = q[1];
    o[p + 2] = q[2];
    o[p + 3] = 255;
  }
  oc.putImageData(om, 0, 0);
  return out;
}

function frameFor(f, time) {
  if (f.def.look.goat) return goatFrame(f, time);
  const m = f.mv, idle = f.arm ? POSE.carry : f.def.look.bag ? POSE.idle_bag : POSE["idle_" + f.def.id] || POSE.idle, mix2 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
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
      if (f.def.look.wine) {
        pose[0] += [ 0, 6, 0, -6 ][n];
        pose[2] += [ 0, .1, 0, -.1 ][n];
        pose[11] += [ 0, .1, 0, -.12 ][n];
      }
      const b = [ 0, 1.6, 3, 1.6 ][n];
      pose[1] += b;
      pose[8] += b * 1.6;
      pose[10] -= b;
    }
  } else if (f.st === "atk" && m.pose === "flurry" && f.mt > m.s && f.mt <= m.s + m.a) {
    const n = (f.mt - m.s - 1) % 9 > 5 ? 2 : (f.mt - m.s - 1) / 9 & 1;
    id = "flurry" + n;
    pose = n > 1 ? POSE.flurry0 : n ? POSE.flurry1 : POSE.flurry;
    mt = m.s + 1;
  } else if (f.st === "atk" && m.pose === "mill" && f.mt > m.s && f.mt <= m.s + m.a) {
    const n = (f.mt >> 1) % 8, a = n / 8 * TAU, w = Math.sin(f.mt / 7) > 0 ? 1 : -1;
    id = "mill" + n + w;
    pose = POSE.mill.slice();
    pose[7] = Math.cos(a) * 62;
    pose[8] = Math.sin(a) * 62;
    pose[9] = -Math.cos(a) * 62;
    pose[10] = -Math.sin(a) * 62;
    pose[3] = 6 + w * 26;
    pose[4] = 0;
    pose[5] = 2 - w * 28;
    pose[6] = w > 0 ? -8 : 0;
    mt = m.s + 1;
    mood = "fierce";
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
    id = f.y < 0 ? "fall" : f.def.brain === "lady" || (f.def.look.wine || f.def.look.sits) && f.st === "ko" ? "sit" : "lie";
    pose = POSE[id];
  } else if (f.st === "up") {
    id = f.t < 9 ? "rise0" : "rise1";
    pose = f.t < 9 ? POSE.up : mix2(idle, POSE.up, .4);
  } else if (f.st === "taunt" || f.st === "win") {
    const n = Math.floor(time * 9) % 4, b = [ 0, 7, 0, -7 ][n];
    pose = (f.arm === "sock" ? POSE.bag_show : [ "bag", "messages" ].includes(f.arm) ? POSE.carry : f.st === "taunt" && POSE[f.def.look.bag ? "bag_show" : f.def.id] || POSE.win).slice();
    pose[8] += b;
    pose[0] += f.def.id === "theo" && f.st === "taunt" ? b : 0;
    pose[1] += Math.abs(b) * .5;
    id += n;
  } else if (f.st === "ride") {
    const n = (f.walk / 24 | 0) & 1;
    id = "ride" + n + (f.lean ? "x" : "");
    pose = POSE[f.lean ? "ride1" : "ride"];
    return {
      id: id + (f.face > 0 ? "R" : "L"),
      pose: pose,
      mt: mt,
      mood: "fierce",
      turn: n * Math.PI / 6
    };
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
  const d = f.def, set = SETS[d.set || d.id] ||= {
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
  if (!set.pal && d.look.bag) {
    if (!SETS[d.id]?.pal) frameArt({
      ...f,
      def: f.bare || ROSTER.find(r => r.id === d.id),
      arm: null,
      mv: null,
      st: "free"
    }, time);
    set.pal = {
      cols: [ ...SETS[d.id].pal.cols, ...PAPER.slice(1, 4).map(md) ],
      lut: new Int16Array(4096).fill(-1)
    };
  }
  if (!set.pal) set.pal = fifteen(d.look, [ [ "idle", "free" ], [ "kick", "free" ], [ "taunt", "win" ] ].map(([p, st]) => c => {
    c.translate(0, -FLOOR);
    drawFighter(c, ghost((POSE[p] || POSE.win).slice(), st), 1);
  }));
  const held = (f.st === "ride" || d.look.fisher || d.id === "h" || d.id === "queenie" || d.id === "cadge" || d.throws || d.arm || d.fare || f.arm === "sock" || d.id === "terry") && (f.st === "ride" || f.st === "atk" && (f.mv?.prop || f.mv?.arm) || f.arm);
  const own = f.st !== "ride" && ![ "h", "cadge", "nick" ].includes(d.id) && (f.arm || f.mv?.arm || f.mv?.prop), kit = f.st === "ride" ? "riding" : PROPS[own] ? own : "held";
  if (held && PROPS[own]) set[kit] ||= {
    cols: [ ...set.pal.cols, ...heldCols(own) ],
    lut: new Int16Array(4096).fill(-1)
  };
  if (held) set[kit] ||= {
    cols: [ ...set.pal.cols, ...(d.id === "cadge" ? [ "#2449db", "#db0000", "#db9249", "#b6b6db", "#ffdb49", "#49496d" ] : f.st === "ride" ? [ d.bike || d.moto, "#ffffdb", "#ffffff", "#b6b6db", "#49496d", "#ffdb49" ] : d.id === "h" ? [ "#b6496d", "#dd9a4e", "#b0502c", "#ffdb92", "#b6b6db", "#6d2424" ] : [ "#7a1020", "#ff6a5a", "#ffb600", "#b6b6db", "#49496d", "#242424" ]).map(md) ],
    lut: new Int16Array(4096).fill(-1)
  };
  return set.art[k.id + air().id] ||= sunlit(stamp(460, 340, 230, 305, c => {
    c.translate(0, -FLOOR);
    drawFighter(c, ghost(k.pose, f.st === "held" ? "hit" : f.st, {
      mv: f.mv && {
        ...f.mv
      },
      mt: k.mt,
      mood: k.mood,
      y: f.y < 0 && f.st !== "atk" ? -.001 : 0,
      arm: f.arm,
      turn: k.turn
    }), 1);
  }, held ? set[kit] : set.pal));
}

function sunlit(v) {
  if (!air().sun) return v;
  const w = v.width, h = v.height, c = v.getContext("2d", {
    willReadFrequently: true
  }), im = c.getImageData(0, 0, w, h), d = im.data, s = d.slice(), dark = i => s[i] + s[i + 1] + s[i + 2] < 130, lit = new Uint8Array(w * h);
  for (let y = 1; y < h; y++) for (let x = 2; x < w; x++) {
    const i = (y * w + x) * 4;
    if (!s[i + 3] || dark(i) || !dark(i - 4) || s[i - 8 + 3] && s[i - w * 4 - 4 + 3]) continue;
    lit[y * w + x] = 1;
  }
  const run = (n, k) => {
    let t = 0;
    for (;t < 5; t++) {
      const m = [ 0, -1, 1 ].map(o => n + k * w + o).find(o => lit[o]);
      if (m == null) break;
      n = m;
    }
    return t;
  };
  for (let n = w * 5; n < w * (h - 5); n++) {
    if (!lit[n] || run(n, -1) + run(n, 1) < 4) continue;
    const i = n * 4, q = [ 255, 219, 146 ];
    for (let k = 0; k < 3; k++) d[i + k] = Math.round((s[i + k] + (q[k] - s[i + k]) * .5) / 36.43) * 36.43;
  }
  c.putImageData(im, 0, 0);
  return v;
}
