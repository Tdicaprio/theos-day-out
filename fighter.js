const hexOf = a => "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

const rgbOf = h => [ 1, 3, 5 ].map(i => parseInt(h.slice(i, i + 2), 16));

const mix = (a, b, t) => {
  const p = rgbOf(a), q = rgbOf(b);
  return hexOf(p.map((v, i) => v + (q[i] - v) * t));
};

const rampMemo = {};

const sink = (h, k) => {
  const [r, g, b] = rgbOf(h), warm = r > b;
  return hexOf([ r * k ** (warm ? .8 : 1.5), g * k ** (warm ? 1.35 : 1.25), b * k ** (warm ? 1.3 : .75) ]);
};

const ramp = h => rampMemo[h] ||= [ mix(sink(h, .2), "#0a0418", .6), sink(h, .42), sink(h, .7), h, mix(h, "#fffbe4", .58) ];

const softRamp = r => [ r[0], r[1], r[2], r[2], r[3] ];

const farRamp = r => [ r[0], r[1], r[1], r[2], r[3] ];

const LIGHT = [ .5, -.87 ];

function hard(c, x0, y0, x1, y1, r, s = [ .14, .46, .7, .88 ]) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  let a = 0;
  [ r[4], r[3], r[2], r[1], r[0] ].forEach((k, i) => {
    const b = i < 4 ? s[i] : 1;
    g.addColorStop(a, k);
    g.addColorStop(b, k);
    a = b;
  });
  return g;
}

function segPath(c, n, w0, wm, w1) {
  const k = 2 * wm - (w0 + w1) / 2;
  c.beginPath();
  c.moveTo(0, -w0);
  c.quadraticCurveTo(n * .42, -k, n, -w1);
  c.arc(n, 0, w1, -Math.PI / 2, Math.PI / 2);
  c.quadraticCurveTo(n * .3, k * .96, 0, w0);
  c.arc(0, 0, w0, Math.PI / 2, Math.PI * 1.5);
  c.closePath();
}

function inSeg(c, x0, y0, x1, y1, fn) {
  const a = Math.atan2(y1 - y0, x1 - x0), n = Math.hypot(x1 - x0, y1 - y0);
  c.save();
  c.translate(x0, y0);
  c.rotate(a);
  const s = Math.sin(a) * LIGHT[0] - Math.cos(a) * LIGHT[1] >= 0 ? 1 : -1;
  fn(n, s);
  c.restore();
}

function seg(c, x0, y0, x1, y1, w, r, line) {
  inSeg(c, x0, y0, x1, y1, (n, s) => {
    segPath(c, n, ...w);
    if (line) {
      c.lineWidth = 3.4;
      c.strokeStyle = r[0];
      c.stroke();
    } else {
      const m = Math.max(...w);
      c.fillStyle = hard(c, 0, -m * s, 0, m * s, r);
      c.fill();
    }
  });
}

function twoBone(c, p, w, r1, r2) {
  const a = [ p[0], p[1], p[2], p[3], w.slice(0, 3) ], b = [ p[2], p[3], p[4], p[5], w.slice(2) ];
  seg(c, ...a, r1, 1);
  seg(c, ...b, r2, 1);
  seg(c, ...a, r1);
  seg(c, ...b, r2);
}

function tube(c, p, prof, r, cloth, flat, o = {}) {
  const N = 26, [ax, ay, jx, jy, ex, ey] = p, main = [], RHO = .42, lerp = (u, x0, y0, x1, y1) => [ x0 + (x1 - x0) * u, y0 + (y1 - y0) * u ];
  for (let i = 0; i <= N; i++) {
    const t = i / N, k0 = .5 - RHO / 2, k1 = .5 + RHO / 2;
    let x, y;
    if (t < k0) [x, y] = lerp(t * 2, ax, ay, jx, jy); else if (t > k1) [x, y] = lerp(t * 2 - 1, jx, jy, ex, ey); else {
      const u = (t - k0) / RHO, A = lerp(k0 * 2, ax, ay, jx, jy), B = lerp(k1 * 2 - 1, jx, jy, ex, ey), kx = (A[0] + B[0]) / 2 * .3 + jx * .7, ky = (A[1] + B[1]) / 2 * .3 + jy * .7;
      x = (1 - u) ** 2 * A[0] + 2 * u * (1 - u) * kx + u * u * B[0];
      y = (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * ky + u * u * B[1];
    }
    const q = t * (prof.length - 1), n = Math.min(prof.length - 2, q | 0), z = q - n, s = z * z * (3 - 2 * z);
    main.push({
      x: x,
      y: y,
      w: prof[n] + (prof[n + 1] - prof[n]) * s,
      t: t
    });
  }
  main.forEach((m, i) => {
    const u = main[Math.max(0, i - 2)], v = main[Math.min(N, i + 2)], d = Math.hypot(v.x - u.x, v.y - u.y) || 1;
    m.dx = (v.x - u.x) / d;
    m.dy = (v.y - u.y) / d;
    m.nx = -m.dy;
    m.ny = m.dx;
  });
  if (o.hem !== undefined) {
    const hx = -Math.cos(o.hem), hy = -Math.sin(o.hem), last = main[N];
    if (last.nx * hx + last.ny * hy > .35) for (let i = N - 7; i <= N; i++) {
      const k = ((i - N + 7) / 7) ** 1.5, m = main[i], x = m.nx + (hx - m.nx) * k, y = m.ny + (hy - m.ny) * k, d = Math.hypot(x, y);
      m.nx = x / d;
      m.ny = y / d;
    }
  }
  const cap = (m, dir) => [ [ 1, .06 ], [ .86, .52 ], [ .5, .87 ] ].map(([f, w]) => ({
    ...m,
    x: m.x + m.dx * m.w * f * dir,
    y: m.y + m.dy * m.w * f * dir,
    w: m.w * w
  })), at = [ ...cap(main[0], -1), ...main, ...flat ? [] : cap(main[N], 1).reverse() ];
  const P = (m, v) => [ m.x + m.nx * m.w * v, m.y + m.ny * m.w * v ], trace = (from, lo, hi) => {
    c.beginPath();
    for (let i = from; i < at.length; i++) c.lineTo(...P(at[i], hi(at[i])));
    if (flat && from) {
      const m = at[at.length - 1];
      c.quadraticCurveTo(m.x + m.dx * m.w * .16, m.y + m.dy * m.w * .16, ...P(m, lo(m)));
    }
    for (let i = at.length - 1; i >= from; i--) c.lineTo(...P(at[i], lo(at[i])));
  };
  c.lineJoin = "round";
  c.lineCap = "round";
  trace(o.line ?? 7, () => -1, () => 1);
  c.strokeStyle = r[0];
  c.lineWidth = 2.6;
  c.stroke();
  trace(0, () => -1, () => 1);
  c.closePath();
  c.fillStyle = r[1];
  c.fill();
  if (flat) {
    const m = at[at.length - 1];
    c.beginPath();
    c.moveTo(...P(m, 1));
    c.quadraticCurveTo(m.x + m.dx * m.w * .16, m.y + m.dy * m.w * .16, ...P(m, -1));
    c.fill();
  }
  const span = (m, T) => {
    const l = m.nx * LIGHT[0] + m.ny * LIGHT[1];
    let a = 9, b = -9;
    for (let k = -20; k <= 20; k++) {
      const v = k / 20;
      if (v * l * .72 + Math.sqrt(1 - v * v) * .5 > T) {
        a = Math.min(a, v);
        b = Math.max(b, v);
      }
    }
    return a > b ? null : [ a, b ];
  };
  for (const [T, k] of [ [ .08, 2 ], [ .4, 3 ], [ cloth > .5 ? .83 : .8, 4 ] ]) {
    let run = [];
    const flush = () => {
      if (run.length > 3) {
        c.beginPath();
        run.forEach(([m, s]) => c.lineTo(...P(m, s[1])));
        run.reverse().forEach(([m, s]) => c.lineTo(...P(m, s[0])));
        c.closePath();
        c.fillStyle = r[k];
        c.fill();
        if (k < 4) {
          c.strokeStyle = r[k];
          c.lineWidth = .6;
          c.stroke();
        }
      }
      run = [];
    };
    for (const m of at) {
      const s = span(m, T);
      if (s && !(k === 4 && (m.t < .1 || m.t > .92))) run.push([ m, s ]); else flush();
    }
    flush();
  }
  const turn = (jx - ax) * (ey - jy) - (jy - ay) * (ex - jx), bend = Math.abs(turn) / (Math.hypot(jx - ax, jy - ay) * Math.hypot(ex - jx, ey - jy) || 1), side = turn > 0 ? 1 : -1;
  if (cloth > .5 && bend > .3) for (const [i, n] of bend > .75 ? [ [ N * .5, .3 ] ] : [ [ N * .45, .2 ], [ N * .55, .1 ] ]) {
    const m = main[i | 0];
    const [x0, y0] = P(m, side * .92), [x1, y1] = P(m, -side * n);
    mark(c, r[1], 1.8, x0, y0, (x0 + x1) / 2 + m.dx * 2, (y0 + y1) / 2 + m.dy * 2, x1, y1);
  }
  return {
    at: main,
    P: P,
    bend: bend,
    side: side
  };
}

const mark2 = (c, col, w, pts) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  for (const p of pts) c.lineTo(...p);
  c.stroke();
};

const mark = (c, col, w, ...p) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(p[0], p[1]);
  if (p.length === 6) c.quadraticCurveTo(p[2], p[3], p[4], p[5]); else for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
};

const shape = (c, fill, line, ...p) => {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
  c.closePath();
  if (line) {
    c.strokeStyle = line;
    c.lineWidth = 3;
    c.lineJoin = "round";
    c.stroke();
  }
  c.fillStyle = fill;
  c.fill();
};

function hand(c, x, y, ang, size, r, point) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(size, size);
  if (point) {
    c.beginPath();
    c.roundRect(6, -7, 17, 5.5, 2.5);
    c.strokeStyle = r[0];
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = r[3];
    c.fill();
  }
  c.beginPath();
  c.moveTo(-5, -6);
  c.lineTo(6, -8);
  c.quadraticCurveTo(12, -7, 12, 0);
  c.quadraticCurveTo(12, 8, 5, 8);
  c.lineTo(-5, 6);
  c.closePath();
  c.strokeStyle = r[0];
  c.lineWidth = 3;
  c.stroke();
  c.fillStyle = hard(c, 6, -9, 0, 9, r);
  c.fill();
  mark(c, r[1], 1.8, 7, -3.6, 11, -3.6);
  mark(c, r[1], 1.8, 7, .4, 11.5, .4);
  mark(c, r[1], 1.8, 6, 4, 10, 4);
  mark(c, r[1], 2, 5.5, -6, 4, 0, 6, 6);
  c.restore();
}

function boot(c, x, y, rot, r, L, far) {
  const heel = L.boots;
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  shape(c, hard(c, 6, -10, -2, 9, r), r[0], -8, -9, 0, -11, 7, -8, 12, -3, 22, -1, 28, 1, 27, 7, 6, 9, -10, 7, -12, 0, -8, -9);
  if (L.trainers) {
    const k = ramp(L.trainers).map((v, i, a) => far ? a[Math.max(0, i - 1)] : v);
    shape(c, k[3], null, -9, -7, -3, -8, -2, -2, -3, 4, -10, 4, -12, 0, -9, -7);
    shape(c, k[3], null, 18, -1, 27, 0, 27, 5, 22, 5, 17, 4, 17, 1, 18, -1);
    mark(c, k[3], 2.8, 3, -7, 7, -1, 4, 0, 9, 5);
    mark(c, r[4], 3, -11, 6.5, 8, 6.5, 26, 6.5);
    mark(c, r[1], 1.4, -11, 9, 8, 9, 27, 9);
    c.restore();
    return;
  }
  if (L.ridge) {
    const k = ramp(L.ridge)[far ? 2 : 3];
    mark(c, r[4], 2.4, -7, -4, 4, -1, 20, 0);
    mark(c, r[3], 2, -9, 0, 6, 3, 24, 3);
    c.fillStyle = r[0];
    c.fillRect(-14, 4, 43, 7);
    c.fillStyle = far ? "#8a93b0" : "#dfe6f4";
    for (let i = -13; i < 28; i += 6) c.fillRect(i, 5.4, 4, 4.4);
    c.fillStyle = k;
    c.fillRect(-13, 5.4, 9, 4.4);
    c.fillRect(8, 5.4, 5, 4.4);
    c.restore();
    return;
  }
  mark(c, r[0], 2.4, -9, 7.5, 8, 7.5, 26, 7.5);
  mark(c, r[1], 1.8, 8, -6, 7, -1, 2, 2);
  mark(c, r[4], 1.8, 13, -1, 20, 0);
  if (heel) {
    c.fillStyle = r[0];
    c.fillRect(-11, 5, 9, 6);
  }
  c.restore();
}

function curls(c, r, list, sway) {
  const at = list.map(([x, y, k]) => [ x * .9 + (y > 2 ? sway * y * .05 : 0), y * .92 + .3, k * .84 ]);
  const all = (dr, col) => {
    c.fillStyle = col;
    c.beginPath();
    for (const [x, y, k] of at) {
      c.moveTo(x + k + dr, y);
      c.arc(x, y, k + dr, 0, TAU);
    }
    c.fill();
  };
  all(1.1, r[0]);
  all(0, r[2]);
  for (const [x, y, k] of at) {
    mark(c, r[0], 1.1, x - k * .7, y + k * .5, x + k * .1, y + k * 1.1, x + k * .8, y + k * .3);
    mark(c, r[3], 1.5, x - k * .5, y - k * .1, x, y - k * .9, x + k * .6, y - k * .25);
    mark(c, r[4], .9, x - k * .1, y - k * .55, x + k * .4, y - k * .4);
  }
}

const PAPER = [ "#6d4924", "#b6926d", "#dbb66d", "#ffdb92", "#924924" ];

function paperBag(c, L, h, mood, time, sway) {
  const I = "#1a1226", out = mood === "out" || mood === "hurt";
  curls(c, h, [ [ -12.4, 12.4, 3.6 ], [ -7.6, 14.6, 3.6 ] ], sway);
  const all = () => {
    c.beginPath();
    [ [ -12.6, -22 ], [ -11, -25 ], [ -4.6, -23.6 ], [ 9, -26 ], [ 12.8, -23 ], [ 13.4, -13 ], [ 12.6, -8 ], [ 14, 1 ], [ 14.6, 11 ], [ 11.6, 14.6 ], [ 9, 11.2 ], [ 6, 15.4 ], [ 3, 11.8 ], [ 0, 15.8 ], [ -3, 12 ], [ -6.2, 15.6 ], [ -9.2, 11.6 ], [ -12, 14.4 ], [ -15.2, 10 ], [ -14.4, 0 ], [ -13, -7 ], [ -13.6, -14 ] ].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    c.closePath();
  };
  all();
  c.strokeStyle = I;
  c.lineWidth = 2.6;
  c.lineJoin = "round";
  c.stroke();
  c.fillStyle = PAPER[2];
  c.fill();
  c.save();
  all();
  c.clip();
  poly(c, PAPER[1], -17, -28, -5, -28, -6.4, -8, -5, 18, -17, 18);
  poly(c, PAPER[4], -17, 4, -10.4, -7, -12.6, 18, -17, 18);
  poly(c, PAPER[3], -4.6, -28, 14, -28, 13.4, -20.6, -5, -19.4);
  poly(c, PAPER[3], -5.4, -14, -3, -16, -3.6, 0, -2.6, 14, -5, 14);
  poly(c, PAPER[1], 14.6, -4, 11, 4, 5.4, 7.4, 12.4, 7, 15, 9);
  mark(c, PAPER[0], 1.1, -5, -19.2, 13.4, -20.4);
  mark(c, PAPER[0], 1.2, -14, -14, -9, -10, -13.4, -5);
  mark(c, PAPER[1], 1.4, 13, -15, 8, -13, 1, -14.4);
  mark(c, PAPER[1], 1.3, 0, 13, 2, 9.4, 1, 6);
  mark(c, PAPER[1], 1.3, 9, 13, 9.4, 10, 7.6, 8);
  c.restore();
  poly(c, I, -1.8, -10.4, 5.8, -6.2, 5.6, 1, -.6, .8);
  poly(c, I, 13.2, -10.2, 7.6, -6.2, 7.6, 1, 12.8, .6);
  if (out) {
    mark(c, "#ffffff", 1.2, .8, -3, 4.6, -3);
    mark(c, "#ffffff", 1.2, 8.6, -3, 11.6, -3);
  } else {
    poly(c, "#ffffff", .2, -7.2, 4.8, -4.6, 4.7, -.2, .6, -.4);
    poly(c, "#ffffff", 12, -7, 8.6, -4.6, 8.6, -.2, 11.8, -.5);
    c.fillStyle = L.eyes;
    c.fillRect(2.8, -4.6, 2, 4);
    c.fillRect(9.9, -4.6, 1.8, 4);
    c.fillStyle = I;
    c.fillRect(3.4, -3.8, 1.4, 2.4);
    c.fillRect(10.3, -3.8, 1.3, 2.4);
  }
  if (mood === "fierce" || mood === "smug") {
    poly(c, I, 2.6, 4, 12, 3.4, 10.8, 9, 4.6, 9.2);
    poly(c, "#ffffff", 4, 5, 10.8, 4.6, 10.4, 6.6, 4.6, 6.8);
  }
}

function face(c, L, mood, time, sway) {
  const s = ramp(L.skin), h = L.hairR || ramp(L.hairCol), I = "#1a1226";
  if (L.bag) return paperBag(c, L, h, mood, time, sway);
  if (L.hair === "curls") curls(c, h, [ [ -8.2, -6.6, 3.6 ], [ -10.8, -2.6, 4.4 ], [ -13, 1.8, 5 ], [ -15.6, 6, 4.6 ], [ -13, 9.4, 5.2 ], [ -17, 10, 3.4 ], [ -8.4, 12, 4.8 ], [ -4.4, 12, 3.4 ], [ -12, 14.4, 3.2 ] ], sway);
  if (L.hair === "tail") {
    shape(c, h[2], h[0], -7, -7, -20, -12 + sway * .4, -22, 0 + sway, -23, 8 + sway, -19, 15 + sway * 1.4, -17, 5 + sway * .5, -7, -2);
    mark(c, h[4], 1.4, -10, -7, -18, -7 + sway * .4, -20, 2 + sway);
    mark(c, h[0], 1.2, -10, -4, -17, -1 + sway * .5, -19, 8 + sway);
  }
  if (L.hair === "bun") {
    c.beginPath();
    c.arc(-7, -13, 5.4, 0, TAU);
    c.strokeStyle = h[0];
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = h[2];
    c.fill();
    mark(c, h[4], 1.4, -10, -14, -8, -18, -4, -15);
    mark(c, h[0], 1, -9, -11, -6, -10, -4, -13);
    mark(c, "#c9252b", 1.6, -14, -17, 0, -9);
  }
  if (L.hair === "perm") curls(c, h, [ [ -9, -9, 5.6 ], [ -11.6, -3, 5.4 ], [ -10, 3.4, 4.8 ], [ -5.6, -13.4, 5.4 ], [ .4, -15, 5.2 ], [ 6, -13, 4.6 ] ], 0);
  const jaw = L.jaw || 0, neat = L.beard === "neat", skull = () => {
    if (neat) {
      c.beginPath();
      c.moveTo(-8, -2);
      c.bezierCurveTo(-9, -13, 7, -14, 8, -5);
      c.lineTo(8.2, -2.5);
      c.lineTo(10.4, 1.9);
      c.lineTo(10.2, 3);
      c.lineTo(8.6, 3.6);
      c.lineTo(8.8, 8.6);
      c.quadraticCurveTo(8.8, 11.6, 6, 12);
      c.lineTo(3, 12);
      c.lineTo(-4, 8.4);
      c.lineTo(-6, 3);
      c.closePath();
      return;
    }
    c.beginPath();
    c.moveTo(-8, -2);
    c.bezierCurveTo(-9, -13, 7, -14, 8, -5);
    c.lineTo(8.2, -2.5);
    c.lineTo(10.2 + (L.nose || 0), 1.9);
    c.lineTo(10 + (L.nose || 0), 3);
    c.lineTo(8.4, 3.6);
    c.lineTo(8.4, 6);
    c.quadraticCurveTo(8.6 + jaw, 11, 5, 11.6 + jaw * .5);
    c.quadraticCurveTo(0, 11.5 + jaw * .5, -3.5, 7.5);
    c.lineTo(-6, 4);
    c.closePath();
  };
  skull();
  c.strokeStyle = s[0];
  c.lineWidth = 2;
  c.stroke();
  c.fillStyle = s[3];
  c.fill();
  c.save();
  c.clip();
  c.fillStyle = s[2];
  c.beginPath();
  c.moveTo(-10, -12);
  c.lineTo(-1, -12);
  c.quadraticCurveTo(-3, -2, 1, 4);
  c.lineTo(5, 9);
  c.lineTo(9, 12);
  c.lineTo(-10, 13);
  c.fill();
  c.fillStyle = s[neat ? 2 : 1];
  c.beginPath();
  c.moveTo(-10, 0);
  c.lineTo(-3, 3);
  c.lineTo(0, 9);
  c.lineTo(5, 13);
  c.lineTo(-10, 13);
  c.fill();
  c.fillStyle = s[4];
  c.fillRect(3, -8.5, 4, 2);
  c.fillRect(4.5, 1.6, 2.2, 1.3);
  c.restore();
  c.fillStyle = s[0];
  c.fillRect(-5.4, -2.4, 4.4, 6);
  c.fillStyle = s[3];
  c.fillRect(-4.8, -1.8, 3, 4.4);
  c.fillStyle = s[1];
  c.fillRect(-3.8, -.6, 1.4, 2);
  if (L.beard && !neat) {
    const full = L.beard === "full", b = h;
    c.save();
    c.beginPath();
    c.moveTo(-3.6, -1);
    c.lineTo(-1.6, -1);
    c.lineTo(full ? 0 : -.2, full ? 3.4 : 3.8);
    c.lineTo(full ? 3 : 2.8, full ? 5 : 5.4);
    c.lineTo(5, full ? 3.7 : 3.6);
    c.lineTo(9, 3.9);
    c.lineTo(full ? 9 : 9.6, 7);
    c.quadraticCurveTo(9 + (full ? 1.6 : .4), full ? 16 : 14, full ? 4 : 4.6, full ? 17 : 14.7);
    c.quadraticCurveTo(-1.2, full ? 16 : 14.2, full ? -4.6 : -4.8, 7.4);
    c.closePath();
    c.fillStyle = b[2];
    c.fill();
    c.clip();
    c.fillStyle = b[1];
    c.beginPath();
    c.moveTo(-6, 0);
    c.lineTo(-2, 5);
    c.lineTo(3, 11);
    c.lineTo(4, 18);
    c.lineTo(-8, 18);
    c.fill();
    for (const [x, y] of full ? [ [ 1, 8 ], [ 4, 11 ], [ 6, 9 ], [ 3, 14 ], [ 7, 13 ] ] : [ [ .6, 8 ], [ 3.2, 10.6 ], [ 6.2, 10.2 ], [ 4.4, 12.6 ] ]) {
      c.fillStyle = b[4];
      c.fillRect(x, y, 1.2, 1.4);
    }
    c.restore();
  }
  if (neat) {
    const soft = "#6d4940", cover = (d, col) => {
      c.beginPath();
      c.moveTo(-7, -1);
      c.lineTo(-3.4 + d * .3, -1);
      c.lineTo(-2.9 + d * .4, 3 - d * .3);
      c.lineTo(-.2, 6.3 - d);
      c.lineTo(3, 5.7 - d);
      c.lineTo(6, 3.9 - d * .4);
      c.lineTo(10, 4.3 - d * .4);
      c.lineTo(10, 13);
      c.lineTo(-7, 13);
      c.closePath();
      c.fillStyle = col;
      c.fill();
    };
    c.save();
    skull();
    c.clip();
    cover(.5, soft);
    cover(-1.3, h[3]);
    mark(c, h[3], 1.4, 3.4, 5.2, 6, 4.5, 10, 4.9);
    c.fillStyle = h[2];
    c.beginPath();
    c.moveTo(-7, 0);
    c.lineTo(-3.6, 2);
    c.lineTo(-1, 8);
    c.lineTo(3.4, 11);
    c.lineTo(9, 11.2);
    c.lineTo(9, 13);
    c.lineTo(-7, 13);
    c.fill();
    c.fillStyle = soft;
    c.fillRect(4, 7.4, 5, 1.6);
    c.restore();
  }
  if (L.old) {
    mark(c, s[1], 1, 1, 3, 3, 4.4, 3, 6.4);
    mark(c, s[1], .9, 2, -6, 6, -6.4);
  }
  if (L.beard === "short") {
    mark(c, h[1], 2, 3.4, 5, 6, 3.8, 9, 4.6);
    c.fillStyle = s[1];
    c.fillRect(5, 6.4, 3.2, 1);
  }
  const shut = mood === "hurt" || mood === "out" || mood === "calm" && time % 3.6 < .1, tilt = {
    calm: .8,
    fierce: 1.7,
    smug: -.4,
    hurt: 1.2,
    out: -1
  }[mood];
  const meh = L.bored && !shut && mood !== "hurt" && mood !== "out";
  if (!meh) {
    c.fillStyle = s[1];
    c.fillRect(1, -3.4, 4.4, 2);
    c.fillRect(6.6, -3.4, 2, 2);
  }
  if (meh) {
    const up = mood === "roll", down = mood === "look" || mood === "bite", y = up ? -1.6 : -.9;
    c.fillStyle = s[2];
    c.fillRect(1, -2.9, 4.4, 2);
    c.fillRect(6.7, -2.9, 1.9, 2);
    c.fillStyle = s[1];
    c.fillRect(1.2, 1, 3.6, .8);
    c.fillStyle = "#fff";
    c.fillRect(1.2, y, 3.9, up ? 2 : 1.5);
    c.fillRect(6.8, y, 1.7, up ? 2 : 1.5);
    c.fillStyle = L.eyes;
    if (down) {
      c.fillStyle = s[2];
      c.fillRect(1.2, y, 3.9, 1);
      c.fillRect(6.8, y, 1.7, 1);
    } else {
      c.fillRect(2.9, y, 1.9, 1.4);
      c.fillRect(7.3, y, 1.2, 1.4);
    }
    c.fillStyle = I;
    c.fillRect(.9, y - .9 + (down ? 1.2 : 0), 4.5, .9);
    c.fillRect(6.7, y - .9 + (down ? 1.2 : 0), 2, .9);
  } else if (shut) {
    mark(c, I, 1.4, 1.2, -.8, 4.8, -1.4);
    mark(c, I, 1.3, 6.8, -1.2, 8.6, -.7);
  } else {
    c.fillStyle = "#fff";
    c.fillRect(1.2, -2, 3.9, 2.1);
    c.fillRect(6.8, -2, 1.7, 2.1);
    c.fillStyle = L.eyes || I;
    c.fillRect(2.9, -1.9, 2, 2.1);
    c.fillRect(7.2, -1.9, 1.3, 2.1);
    c.fillStyle = I;
    c.fillRect(1, -2.6, 4.3, 1);
    c.fillRect(6.7, -2.6, 2, 1);
    if (!L.eyes) {
      c.fillRect(3.1, -2.2, 1.7, 2.4);
      c.fillRect(7.4, -2.2, 1.2, 2.4);
    }
  }
  const br = L.hair === "bun" ? h[1] : h[L.hair === "curls" ? 0 : 1];
  if (meh) {
    mark(c, br, 1.6, .1, -4.5, 2.6, -5.5, 5.2, -5);
    mark(c, br, 1.5, 6.6, -4.2, 8.7, -4.2);
  } else {
    mark(c, br, 1.9, .4, -3.6 - tilt * .5, 5, -3.7 + tilt * .5);
    mark(c, br, 1.8, 6.6, -3.7 + tilt * .5, 8.6, -3.8 - tilt * .2);
  }
  if (L.nose) {
    c.fillStyle = s[4];
    c.fillRect(8.4, -1, 1.2, 2.6);
    mark(c, s[1], 1.1, 7, 1.4, 7.2, 3.2, 10.6, 3.2);
  } else mark(c, s[1], 1.2, 6, -.6, 5.8, 2.4, 8.4, 2.9);
  if (mood === "bite") {
    c.fillStyle = I;
    c.fillRect(4, 5, 5.4, 4);
    c.fillStyle = "#fff";
    c.fillRect(4.8, 5, 4, 1.1);
  } else if (mood === "chew") {
    c.fillStyle = L.beard === "neat" ? "#6d4940" : s[3];
    c.beginPath();
    c.ellipse(1.4, 5.8, 2.2, 1.8, 0, 0, TAU);
    c.fill();
    c.fillStyle = h[0];
    c.fillRect(4.4, 6.8, 4, 1.2);
  } else if (meh) {
    c.fillStyle = h[0];
    c.fillRect(4.2, 6.1, 4.4, .9);
    c.fillStyle = s[2];
    c.fillRect(4.6, 7, 3.4, 1);
    if (mood === "smug") mark(c, s[1], 1, 7.6, 6.8, 8.8, 5.6);
  } else if (mood === "fierce") {
    c.fillStyle = I;
    c.fillRect(3.4, 5, 5, 3.9);
    c.fillStyle = "#fff";
    c.fillRect(4, 5.2, 4, 1.3);
    c.fillStyle = "#b5303a";
    c.fillRect(4.4, 7.4, 3, 1);
  } else if (mood === "hurt" || mood === "out") {
    c.fillStyle = I;
    c.fillRect(4, 5.2, 4, 3.2);
    c.fillStyle = "#fff";
    c.fillRect(4.6, 5.3, 2.8, 1);
  } else if (mood === "smug") {
    mark(c, I, 1.4, 3, 5.4, 6, 7.4, 8.2, 4.8);
  } else if (L.beard !== "short" && !neat) mark(c, L.beard ? I : s[0], 1.3, 4, 6.2, 8, 6);
  if (L.glasses) {
    c.fillStyle = "#dff4ff";
    c.fillRect(.6, -2.6, 5, 4.2);
    c.fillRect(6.8, -2.6, 2.4, 4.2);
    c.fillStyle = I;
    c.fillRect(-4, -3.4, 13.4, 1.3);
    c.fillRect(5.5, -3, 1.3, 3);
    c.fillRect(3, -1.8, 1.7, 2.6);
    c.fillRect(7.6, -1.8, 1.2, 2.6);
  }
  if (L.hair === "curls") {
    curls(c, h, L.beard === "neat" ? [ [ -7.8, -2.6, 3 ], [ -9, 1.4, 3.4 ], [ -9.4, 5.6, 3.2 ] ] : [ [ -7.4, -2.6, 3 ], [ -7.8, 1.4, 3.4 ], [ -7, 5.6, 3.2 ] ], sway);
    if (L.fisher) curls(c, h, [ [ -8.4, -5.6, 2.8 ], [ -5.6, -4.8, 2 ] ], sway); else {
      shape(c, h[2], h[0], -9.8, -3, -11.4, -10.4, -5.6, -13, -1, -14, 4, -13.6, 9.4, -13, 9, -7.6, 7, -10, 4, -9.8, 0, -9.6, -2.4, -6.4, -4, -4, -5.2, -1.6, -8, -1, -9.8, -3);
      curls(c, h, [ [ -8.6, -6.4, 2.8 ], [ -6.4, -10.2, 2.7 ], [ -1.8, -11.7, 2.5 ], [ 3, -12, 2.4 ], [ 7.2, -11.2, 2.3 ], [ -4.6, -6.6, 2.2 ], [ 8, -8.4, 1.6 ] ], sway);
    }
  }
  if (L.hair === "tail") {
    shape(c, h[3], h[0], -8.6, 0, -12, -14, 1, -14, 10, -13, 8.6, -5, 5, -10, 0, -8.6, -4, -7, -4.6, -1);
    mark(c, h[4], 1.6, -5, -9, 0, -13, 5, -10.6);
    mark(c, h[1], 1.2, -7, -3, -6, -8, -1, -9);
    c.fillStyle = L.trim;
    c.fillRect(-9.4, -7, 3, 4);
  }
  if (L.hair === "bun") {
    shape(c, h[3], h[0], -8, 3, -13, -13, 0, -13.4, 10, -13, 8.6, -5, 4, -10, -1, -8, -4, -6, -4.6, 1);
    mark(c, h[4], 1.5, -6, -8, -1, -12.6, 4, -10.8);
    mark(c, h[1], 1.1, -7, -1, -6, -7, -2, -9);
  }
  if (L.hair === "perm") curls(c, h, [ [ -8, -4.6, 3.8 ], [ -5.4, -9.4, 3.8 ], [ -.4, -11.4, 3.6 ], [ 4.4, -11.4, 3.4 ], [ 8.4, -9.4, 2.8 ] ], 0);
  if (L.hat) {
    c.beginPath();
    c.ellipse(-1, -13.5, 15.5, 4.2, -.08, 0, TAU);
    inked(c, L.hat, 2.4);
    shape(c, L.hat, "#1a1226", -10.5, -14, -10, -25, -1, -25, 9, -25, 8.5, -14, -1, -12, -10.5, -14);
    mark(c, "#db0000", 3.4, -9.5, -16, 8, -16.6);
    dot(c, 6, -20, 4.6, "#1a1226");
    dot(c, 6, -20, 3.2, "#ffffff");
  }
  if (L.hair === "thin") {
    shape(c, h[2], h[0], -5, -1, -5.4, -6, -5.8, -8, -9.4, -8, -9.6, -2, -8.6, 3, -7, 5.6, -5.6, 3, -5, -1);
    mark(c, h[3], 1.2, -8, -5, -8.2, 1);
    for (const x of [ -4, -1, 2 ]) mark(c, h[1], .9, x - 1, -8.6, x, -10.4, x + 2.6, -10.8);
    c.fillStyle = s[4];
    c.fillRect(3, -10, 3.4, 1.6);
  }
  if (L.hair === "crop") {
    shape(c, h[2], h[0], -8.4, 0, -12, -14, 1, -14.4, 10, -14, 8.6, -6, 4, -9.4, -1, -8, -4, -6, -4.6, 0);
    mark(c, h[4], 1.4, -4, -10, 1, -13, 5, -10.4);
  }
  if (L.fisher) {
    const b = ramp(L.fisher);
    shape(c, b[3], b[0], -9, -9, -10, -17.4, -.4, -17.6, 9, -17.4, 9, -9.4, 0, -8, -9, -9);
    mark(c, "#49b66d", 1.7, 0, -15.6, 3.6, -15.4, 6, -13.4);
    mark(c, "#244924", 1.8, -7.4, -10.4, -7.6, -13.6, -5.4, -15.2);
    shape(c, b[3], b[0], -10.2, -6, -10.8, -8.4, -10, -10.8, 0, -12.8, 9.6, -11.6, 10.6, -9, 9.8, -6.8, 0, -8, -10.2, -6);
    c.fillStyle = "#244924";
    for (let i = 0; i < 6; i++) c.fillRect(-8.4 + i * 3.2, -10.7 - Math.sin(i / 5 * Math.PI) * .9, 1.1, 3.6);
    mark(c, "#244924", 1.3, -9.8, -6.6, 0, -8.4, 9.4, -7.3);
  }
  if (L.beanie) {
    const b = ramp(L.beanie);
    shape(c, b[3], b[0], -8.6, -3, -12, -16, 0, -16.5, 11, -16, 9, -5, 1, -7.4, -8.6, -3);
    shape(c, b[2], b[0], -9.4, -2, -9.6, -6.6, 0, -8.8, 9.6, -8.6, 9.8, -4.6, 1, -5.6, -9.4, -2);
    mark(c, b[4], 1.6, 0, -14, 5, -12.4);
    if (L.bobble) {
      const q = ramp(L.bobble);
      mark(c, q[2], 3.6, -8.6, -10.4, 0, -12, 9, -11);
      dot(c, 0, -19.4, 5, b[0]);
      dot(c, 0, -19.4, 3.8, q[3]);
      dot(c, 1, -20.6, 1.6, "#ffffff");
    }
  }
  if (L.lid) {
    const b = ramp(L.lid), t = ramp(L.top);
    shape(c, b[3], b[0], -10, 4, -14, -8, -9, -15, 0, -20, 9, -14, 11, -10, 10, -7, 0, -7, -1, -2, -1, 3, 7, 5, 13, 5, 13, 9, 11, 13, 4, 15, -6, 14, -10, 4);
    shape(c, t[3], b[0], -2, -14, 8, -21, 19, -16, 12, -13, -2, -14);
    shape(c, t[2], null, -11, -3, -12, -10, -8, -14, -6, -8, -7, 2, -10, 2, -11, -3);
    rect(c, 0, -7.6, 11.4, 8.4, "#1a1226");
    rect(c, 2, -6, 8.6, 5, "#ffb600");
    rect(c, 3, -5.4, 3, 1.6, "#ffffb6");
    mark(c, "#1a1226", 2.6, -10, -3.6, 0, -3.6);
    for (const y of [ 8, 11 ]) mark(c, "#1a1226", 1.4, 7, y, 11, y);
  }
  if (L.cyc) {
    const b = ramp(L.cyc);
    shape(c, b[3], b[0], -11, -5, -17, -13, -6, -20, 6, -22, 14, -10, 6, -10, -2, -11, -11, -5);
    for (const x of [ -7, -1, 5 ]) mark(c, "#1a1226", 2.4, x, -11.5, x - 1, -17);
    mark(c, "#1a1226", 1.6, -5, -6, -3, 6, 2, 10);
  }
  if (L.ball) {
    const b = ramp(L.ball);
    shape(c, b[3], b[0], -9.4, -4.6, -10.6, -11, -6, -16.4, 2, -17.2, 8.6, -14, 9.6, -7.4, 0, -7.6, -9.4, -4.6);
    shape(c, b[2], b[0], 4, -9.4, 12, -10, 19.6, -7, 19, -4.8, 11, -6.2, 4, -6.2, 4, -9.4);
    mark(c, b[4], 1.8, -5, -14, 2, -15.4);
    mark(c, b[1], 1.4, -8.6, -6.4, 0, -8.8, 8, -8.4);
  }
  if (L.helmet) {
    shape(c, "#34345c", "#0a0a18", -9.8, -6, -10, -14, -6.6, -23, 0, -27, 6.4, -24, 9.6, -15, 9.8, -7.6, 0, -8.6, -9.8, -6);
    shape(c, "#24243f", "#0a0a18", -11.6, -4.4, -11, -7.4, 0, -10, 10.4, -9.4, 16.4, -5.6, 10, -5.6, 0, -7, -11.6, -4.4);
    mark(c, "#b6b6db", 2.2, -9.6, -10.6, 0, -12.8, 9.4, -11.6);
    mark(c, "#6d6d9c", 2, -3, -22, 1, -24);
    dot(c, 3.6, -17, 3.4, "#0a0a18");
    dot(c, 3.6, -17, 2.4, "#dbdbf0");
    dot(c, 0, -27.6, 2.2, "#dbdbf0");
  }
  if (L.hard) {
    const b = ramp(L.hard);
    shape(c, b[3], b[0], -10.6, -5, -10.4, -13, -4, -19, 5, -18.6, 10.4, -12, 10.4, -6.6, 0, -7.6, -10.6, -5);
    shape(c, b[2], b[0], -11.6, -4.4, -11, -7, 0, -9.6, 11, -9, 17, -5.4, 10, -5.4, 0, -6.6, -11.6, -4.4);
    mark(c, b[4], 2.4, -1, -18, 2, -11);
    mark(c, b[1], 1.6, -7, -15, -6, -9);
  }
  if (L.hair === "rollers") {
    shape(c, h[3], h[0], -10, 2, -11.6, -8, -5, -14.4, 4, -14.4, 9.6, -8, 4, -7.4, -3, -5, -5, 3, -10, 2);
    for (const [x, y] of [ [ 8, -11 ], [ 1.6, -16 ], [ -6, -15.4 ], [ -12, -9.6 ], [ -13.4, -2 ], [ -10, 5 ] ]) {
      dot(c, x, y, 5, "#1a1226");
      dot(c, x, y, 3.7, "#ff6db6");
      dot(c, x - .4, y - .6, 1.6, "#ffdbec");
    }
  }
  if (L.cap) {
    const b = ramp(L.cap);
    shape(c, b[3], b[0], -10.5, -7, -14, -17, -2, -21, 11, -20, 12, -13, 10, -8.6, 0, -9.6, -10.5, -7);
    shape(c, b[1], b[0], 3, -9.4, 13, -11, 18, -5.4, 11, -7, 3, -9.4);
    mark(c, L.trim, 2, -9.6, -9.4, 0, -11.8, 9.6, -10.6);
    dot(c, 5.4, -14.6, 2.5, "#1a1226");
    dot(c, 5.4, -14.6, 1.6, L.trim);
  }
  if (L.mask) {
    const b = ramp(L.mask);
    shape(c, b[3], b[0], -10, -4, -12.6, -14, -3, -16, 6, -17, 10.4, -11, 10, -4.6, 5, -5.4, 0, -4.6, -10, -4);
    shape(c, b[2], b[0], -10, -5, -4, -5, .4, -4.4, 0, 1.6, 5, 2.6, 10, 1.6, 11, 8, 7, 13, 2, 16, -6, 14, -12, 8, -10, -5);
    mark(c, b[4], 1.6, -5, -13, 1, -15.4, 6, -12.6);
    for (const x of [ -7, -3, 1, 5 ]) mark(c, b[1], 1, x, -14, x + .6, -6);
    for (const y of [ 6, 9 ]) mark(c, b[1], 1, -7, y, -1, y + 1);
    c.fillStyle = mood === "fierce" || mood === "hurt" ? "#fff" : L.skin;
    c.fillRect(4.4, 5.6, 4.6, 2.2);
  }
  if (L.nightcap) {
    const b = ramp(L.nightcap);
    shape(c, b[3], b[0], -10, -6, -13, -16, -3, -19, 6, -20, 10.6, -14, 10, -7.4, 0, -8.6, -10, -6);
    shape(c, b[2], b[0], -4, -18, -16, -22, -21, -8, -23, 0, -19, 3, -15, 1, -14, -8, -9, -10, -4, -18);
    for (const x of [ -6, 0, 6 ]) mark(c, "#ffffff", 1.8, x, -17.6, x - .6, -9);
    dot(c, -19.6, 5, 4.4, b[0]);
    dot(c, -19.6, 5, 3.2, "#ffffff");
    mark(c, b[0], 5, -10, -6.6, 0, -9, 10, -8);
    mark(c, "#ffffff", 3, -9.6, -6.8, 0, -9, 9.6, -8.2);
  }
  if (L.bucket) {
    const b = ramp(L.bucket);
    shape(c, b[3], b[0], -9, -8, -10.4, -19, -1, -20, 8.6, -19, 8.4, -8, 0, -9, -9, -8);
    shape(c, b[2], null, -8, -9, -9, -17, -5, -18, -4, -9, -6, -9, -8, -9);
    shape(c, b[2], b[0], -15, -3, -12, -10, 0, -10.6, 11, -11, 16, -5, 8, -6.6, 0, -6.4, -8, -6, -15, -3);
    mark(c, b[4], 1.4, -10, -8.6, 0, -9.4, 11, -8.8);
    mark(c, "#ffb600", 2, -4, -13, 0, -15.4);
    mark(c, "#db2424", 2, 2, -13, 5.4, -15);
  }
  if (L.crown) {
    const b = ramp(L.crown);
    if (L.crownSocks) for (const [x, k, z, t] of [ [ -10, "#db2449", "#ffffff", -.35 ], [ -4, "#ffffff", "#2449b6", -.12 ], [ 2.6, "#49b649", "#ffffff", .1 ], [ 8.6, "#ffffff", "#db2424", .34 ] ]) {
      c.save();
      c.translate(x, -10);
      c.rotate(t);
      shape(c, k, b[0], -2.6, 0, -2.8, -8, -2.6, -13, 0, -15.4, 6, -15, 7, -12, 4, -9.6, 2.6, -8, 2.6, 0, 0, 1, -2.6, 0);
      c.fillStyle = z;
      c.fillRect(-2.2, -6.4, 4.4, 2);
      c.fillRect(3, -14, 2.6, 2.6);
      c.restore();
    }
    poly(c, b[0], -11.4, -5, -12.6, -15.4, -7.6, -12, -4, -17.6, 0, -13, 4, -18, 7, -12.6, 11.8, -16, 11.4, -6.4, 0, -8);
    poly(c, b[3], -10, -6.8, -10.8, -12.6, -7.2, -9.8, -3.8, -14.6, 0, -10.6, 3.8, -15, 6.8, -10.4, 10.4, -12.8, 10, -8, 0, -9.4);
    mark(c, b[4], 1.5, -9.4, -8, 0, -10, 9.4, -9);
  }
  if (L.asleep && !shut) {
    mark(c, s[2], 3.4, 1.2, -1.2, 5, -1.2);
    mark(c, s[2], 3.4, 6.8, -1.2, 8.4, -1.2);
    mark(c, I, 1.3, 1.2, .2, 3, 1, 5, .2);
    mark(c, I, 1.3, 6.8, .2, 8.4, .4);
  }
  if (L.hood === "up") {
    const b = ramp(L.top);
    shape(c, b[2], b[0], 9.6, -7, 8, -17, -3, -16.6, -14, -15, -14.6, -2, -14.6, 10, -8, 15, 1, 17, 5, 13, -3.4, 10, -3.6, 1, -3.6, -7, 3, -8.6, 7, -9.4, 9.6, -7);
    mark(c, b[4], 1.8, -9, -11, -3, -15, 4, -13.6);
    mark(c, b[0], 1.4, -4.6, 1, -5, -7.6, 2.6, -9.8);
    mark(c, b[1], 2, -11, 2, -10, 10, -4, 13);
  }
  if (L.hair === "bald") {
    c.fillStyle = s[4];
    c.fillRect(-2, -10.6, 5, 1.8);
    c.fillRect(-3.4, -9, 2, 1.4);
    c.fillStyle = s[2];
    c.fillRect(-7.4, -4, 2.4, 3);
  }
}

function torso(c, L, B, T, hip, lift) {
  const r = ramp(L.top), t = ramp(L.trim), k = .74 + B * .3, S = 20 * k, W = Math.max(13.5 * k, hip * .88), belly = L.grubby ? 15 : B > 1.2 ? 9 : 0, hem = L.bib ? 26 : L.toga ? 32 : L.coat ? L.coat === "long" ? 34 : 17 : L.kit ? 11 : 7;
  if (L.duffle) return duffle9(c, L, T, S, 40, lift);
  const outline = () => {
    c.beginPath();
    c.moveTo(-4, -T - 11);
    c.quadraticCurveTo(-S * .6, -T - 7, -S, -T + 3);
    c.quadraticCurveTo(-S * 1.12, -T * .62, -W * 1.05, -13);
    c.quadraticCurveTo(-hip - 1.5, -4, -hip - (L.coat ? 2.4 : .8), hem - 1);
    c.quadraticCurveTo(-2, hem + 2.6 - lift * .4, hip + belly * .3, hem - 1 - lift);
    c.quadraticCurveTo(Math.max(hip, W + belly * 1.5), -12 - lift * .5, W + 1 + belly, -20);
    c.quadraticCurveTo(S * 1.14, -T * .7, S * .95, -T + 2);
    c.quadraticCurveTo(S * .6, -T - 7, 6, -T - 10);
    c.closePath();
  };
  outline();
  c.strokeStyle = r[0];
  c.lineWidth = 2.6;
  c.lineJoin = "round";
  c.stroke();
  c.fillStyle = hard(c, S * .95, -T - 4, -S * .75, -6, r, [ .1, .44, .68, .88 ]);
  c.fill();
  c.save();
  outline();
  c.clip();
  if (L.coat) {
    const x0 = 3, x1 = S * .82;
    c.beginPath();
    c.moveTo(3, -T - 12);
    c.lineTo(x1 - 3, -T - 9);
    c.lineTo(x1 + 1, -T * .5);
    c.lineTo(x1 + 4, 40);
    c.lineTo(x0 + 2, 40);
    c.lineTo(x0 + 4, -T * .4);
    c.closePath();
    c.fillStyle = hard(c, x1, -T, x0 - 2, -10, t, [ .2, .6, .82, .95 ]);
    c.fill();
    mark(c, t[1], 1.6, x0 + 5, -30, x1 - 2, -26);
    mark(c, t[1], 1.6, x0 + 5, -14, x1 - 1, -18);
    if (L.tie) {
      const q = ramp(L.tie);
      shape(c, q[3], q[0], 8, -T - 8, 11, -T - 6, 13, -T - 8, 12.5, -40, 15, -17, 12.5, -13, 11, -9, 9, -13, 8.5, -17, 9, -40, 8, -T - 8);
      mark(c, q[1], 1.6, 9, -T + 2, 10, -14);
    }
    shape(c, r[4], r[0], 2, -T - 11, -7, -T + 6, -5, -T + 15, 0, -T + 26, 6, -T * .36, 5, -T + 14, 2, -T - 11);
    mark(c, r[1], 2, -5, -T + 15, 0, -T + 13);
    shape(c, r[3], r[0], x1 - 2, -T - 9, x1 + 5, -T + 8, x1 + 1, -T * .44, x1 - 1, -T + 8, x1 - 2, -T - 9);
    mark(c, r[0], 2, 6, -T * .36, 6, 0, 3, hem);
    mark(c, r[0], 1.8, -W * .9, -4, -W * .3, -2);
    mark(c, r[4], 1.4, -W * .9, -6, -W * .3, -4);
    mark(c, r[1], 2.2, 3, -20, -5, -18, -W, -25);
    mark(c, r[1], 2.2, 3, -16, -6, -12, -W, -13);
    mark(c, r[4], 1.5, 2, -24, -5, -23, -W * .8, -30);
    mark(c, r[1], 2, -S * .72, -T + 14, -S * .5, -T * .5, -S * .8, -26);
    if (L.coat === "blazer") for (let x = -S; x < 2; x += 4.4) mark(c, r[2], .9, x, -T + 12, x + 2, hem); else for (let y = -T; y < hem; y += 5) mark(c, r[2], .9, -S, y, 0, y + 2);
    if (L.tie) {
      c.fillStyle = "#26150f";
      c.fillRect(4, -1, 26, 6);
      c.fillStyle = "#ffc145";
      c.fillRect(9, -2, 8, 8);
      c.fillStyle = "#8a5426";
      c.fillRect(11, 0, 4, 4);
    }
  } else if (L.kit) {
    for (const [x, y, d] of [ [ -14, -50, 1 ], [ 2, -56, 0 ], [ 12, -26, 1 ], [ -6, -14, 0 ], [ 8, 0, 1 ], [ -18, -24, 0 ] ]) {
      c.globalAlpha = .55;
      shape(c, r[d ? 2 : 4], null, x, y, x + 5, y + 3, x + 12, y + 2, x + 8, y + 8, x + 5, y + 14, x + 3, y + 7, x, y);
      c.globalAlpha = 1;
    }
    L.kit.forEach((k, i) => {
      mark(c, mix(k, "#2a1638", .3), 3.4, -S * 1.2, -T + 23 + i * 3.2, S * .1, -T + 27 + i * 3.2);
      mark(c, k, 3.4, -S * .15, -T + 26.4 + i * 3.2, S * .5, -T + 28 + i * 3.2, S * 1.3, -T + 24 + i * 3.2);
    });
    if (!L.sherpa) shape(c, t[3], t[1], -6, -T - 12, -6, -T, 4, -T + 5, 7, -T + 7, 8, -T + 11, 12, -T + 4, 13, -T - 9, 10, -T - 3, 7, -T + 3, 0, -T - 3, -6, -T - 12);
    mark(c, r[1], 2.2, S * .5, -20, -2, -14, -W, -22);
    mark(c, r[1], 2.2, S * .6, -8, 0, -3, -W, -8);
    mark(c, r[4], 1.5, S * .5, -24, 0, -19, -W * .7, -26);
    mark(c, r[1], 2, -S * .7, -T + 14, -S * .45, -T * .5, -S * .8, -26);
    mark(c, r[0], 2, -W * 1.3, hem - 2, 0, hem, W * 1.3, hem - 3);
    if (L.sherpa) {
      const [d, w] = L.sherpa.map(ramp), a = -S * .02, b = S * .74, back = [ -S * 1.4, -T - 14, -S * .5, -T - 12, a - 2, -T - 8, a - 5, -T * .5, a - 3, hem + 6, -S, hem + 6, -S * 1.4, hem + 6, -S * 1.5, -T * .5, -S * 1.4, -T - 14 ];
      shape(c, hard(c, a, -T, -S * 1.3, -4, d, [ .12, .66, .9, .99 ]), d[0], ...back);
      mark(c, d[1], 1.8, -S * .95, -T + 17, -S * .4, -T + 19, a - 7, -T + 17);
      mark(c, d[1], 1.6, -S * .62, -T + 19, -S * .55, -30, -S * .5, hem);
      mark(c, d[4], 1.4, -S * .42, -T + 21, -S * .36, -30, -S * .32, hem - 6);
      mark(c, d[1], 2, -S * .9, -16, -S * .5, -12, a - 7, -15);
      shape(c, d[3], d[0], b, -T - 10, b + 3, -T * .5, b + 1, hem + 6, S * 1.4, hem + 6, S * 1.6, hem + 6, S * 1.6, -T * .5, S * 1.4, -T - 10, S, -T - 12, b, -T - 10);
      mark(c, d[4], 1.6, b + 6, -T + 14, b + 7, -30, b + 6, hem);
      for (const [x, y0, y1] of [ [ a - 3, -T - 6, hem - lift * .45 ], [ b + 2, -T - 4, hem - lift * .9 ] ]) {
        mark(c, w[1], 7.4, x, y0, x - 2, -T * .5, x, y1);
        mark(c, w[3], 5.2, x, y0, x - 2, -T * .5, x, y1);
        for (let y = y0 + 5; y < y1; y += 7) mark(c, w[1], 1.3, x - 2.4, y, x, y + 1.6);
      }
      mark(c, w[1], 8.4, -hip - 2, hem - 2, -2, hem + 1.4 - lift * .4, hip + 2, hem - 2 - lift);
      mark(c, w[3], 5.6, -hip - 2, hem - 2.6, -2, hem + .8 - lift * .4, hip + 2, hem - 2.6 - lift);
    }
  } else if (L.bib) {
    mark(c, r[1], 2.2, -S * .7, -T + 14, -S * .5, -T * .5, -S * .8, -26);
    mark(c, r[1], 2, -W * 1.1, -20, -W * .5, -17);
    mark(c, r[1], 2.4, -2, -T - 7, 5, -T - 1, 12, -T - 7);
    if (L.grubby) for (const [x, y, w] of [ [ -S * .55, -T + 24, 3.4 ], [ -S * .8, -T + 36, 2.8 ] ]) {
      c.fillStyle = "#924924";
      c.beginPath();
      c.ellipse(x, y, w, w * .7, .4, 0, TAU);
      c.fill();
    }
    const R = ramp(L.bib), apron = () => {
      c.beginPath();
      c.moveTo(0, -T + 13);
      c.lineTo(S * .98, -T + 12);
      c.lineTo(W + belly + 12, -26);
      c.lineTo(W + belly * 2 + 14, 40);
      c.lineTo(-W * 1.6, 40);
      c.lineTo(-W * 1.6, -13);
      c.quadraticCurveTo(-4, -20, 0, -T + 13);
      c.closePath();
    };
    mark(c, R[1], 3, 1, -T + 14, 0, -T - 10);
    mark(c, R[1], 3, S * .9, -T + 13, S * .6, -T - 10);
    c.save();
    apron();
    c.strokeStyle = r[0];
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = "#ffffff";
    c.fill();
    c.clip();
    const st = 7.4 * (.6 + B * .25);
    for (let x = -W * 1.7, i = 0; x < W + belly * 2 + 16; x += st, i++) if (i % 2) mark(c, x < -W * .4 ? R[1] : x < W * .3 ? R[2] : R[3], st, x, -T, x + belly * .4, -26, x, 44);
    c.fillStyle = "#b6b6db";
    c.fillRect(-W * 1.7, hem - 3 - lift * .5, W * 5, 1.6);
    mark(c, r[0], 2, -W * 1.3, -13, 2, -17, W + belly + 8, -15);
    if (L.grubby) for (const [x, y, w] of [ [ W * .6, -T + 26, 3 ], [ W * .9, -4, 3.6 ], [ 2, 8, 2.8 ] ]) {
      c.fillStyle = "#924924";
      c.beginPath();
      c.ellipse(x, y, w, w * .8, 0, 0, TAU);
      c.fill();
    }
    c.restore();
  } else if (L.toga) {
    const q = ramp(L.toga);
    c.fillStyle = r[3];
    c.fillRect(-S * .45, -30, S * 3, 80);
    c.fillStyle = r[2];
    c.fillRect(-S * 2, -30, S * 1.55, 80);
    for (const [a, b] of [ [ -S * .7, -W ], [ -S * .2, -W * .2 ], [ S * .3, W * .5 ] ]) {
      mark(c, r[1], 2.2, S * .8, -T + 8, a, -T * .5, b, hem);
      mark(c, r[2], 3.4, S * .8 + 4, -T + 8, a + 5, -T * .5, b + 6, hem);
    }
    poly(c, softRamp(ramp(L.skin))[3], -S * 1.4, -T - 14, S * .1, -T - 12, -S * .3, -T + 9, -S * 1.4, -T + 17);
    mark(c, r[0], 2.2, S * .12, -T - 10, -S * .3, -T + 9, -S * 1.3, -T + 18);
    mark(c, q[0], 10, S * .72, -T - 12, S * .1, -T * .52, -W * 1.2, -15);
    mark(c, q[3], 6.6, S * .72, -T - 12, S * .1, -T * .52, -W * 1.2, -15);
    mark(c, q[4], 1.8, S * .62, -T - 10, 0, -T * .54, -W * 1.2, -18);
    mark(c, q[1], 5.4, -W * 1.5, hem - 3, 0, hem, W * 1.6, hem - 5 - lift);
    mark(c, q[3], 3, -W * 1.5, hem - 3.6, 0, hem - .6, W * 1.6, hem - 5.6 - lift);
    for (const [x, y, k, z] of [ [ 4, -20, "#ffb600", "#2449b6" ], [ W * .8, -14, "#49b649", "#ffffff" ], [ -W * .5, -8, "#db2449", "#ffffff" ] ]) {
      shape(c, k, r[0], x - 3, y, x - 3, y + 8, x - 3, y + 13, x, y + 17, x + 8, y + 16, x + 9, y + 12, x + 4, y + 10, x + 3, y + 7, x + 3, y, x, y - 1, x - 3, y);
      c.fillStyle = z;
      c.fillRect(x - 2.4, y + 3, 5, 2.2);
    }
  } else if (L.waders) {
    const q = ramp(L.waders);
    mark(c, r[4], 2, S * .2, -T - 2, S * .9, -T + 4);
    c.save();
    c.beginPath();
    c.moveTo(-S * .75, -T + 20);
    c.quadraticCurveTo(S * .3, -T + 27, S * 1.12, -T + 17);
    c.lineTo(W + belly + 6, -20);
    c.lineTo(W + 9, hem + 4);
    c.lineTo(-W * 1.5, hem + 4);
    c.lineTo(-W * 1.25, -14);
    c.closePath();
    c.strokeStyle = q[0];
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = q[2];
    c.fill();
    c.clip();
    shape(c, q[3], null, 0, -T, S * 1.6, -T, W * 2, -20, W * 1.6, 30, 2, 30, 6, -20, 0, -T);
    mark(c, q[4], 3, S * .72, -T + 28, W * .9, -20, W * .8, 4);
    mark(c, q[1], 2.4, -W, -14, 2, -9, W + 6, -15);
    rect(c, S * .02, -T + 32, S * .6, 12, q[1]);
    rect(c, S * .02, -T + 32, S * .6, 3, q[4]);
    c.restore();
    for (const [a, z] of [ [ -S * .5, -S * .42 ], [ S * .78, S * .5 ] ]) {
      mark(c, q[0], 7, a, -T + 24, z, -T - 9);
      mark(c, q[4], 3.6, a, -T + 23, z, -T - 9);
      dot(c, a, -T + 25, 3.4, q[0]);
      dot(c, a, -T + 25, 2, "#ffdb49");
    }
  } else if (L.apron) {
    for (let x = -S; x < S * 1.6; x += 9) mark(c, t[x < -4 ? 1 : 3], 3.6, x, -T - 8, x + 3, -20, x, 10);
    mark(c, r[0], 2.6, -S * .2, -T + 25, S * .5, -T + 33, S * 1.05, -T + 22);
    mark(c, r[1], 2.6, 2, -T + 8, 4, -T + 20, 3, -T + 30);
    const a = ramp(L.apron);
    shape(c, hard(c, W + 8, -26, -W, 6, a), a[0], -W * 1.2, -13, 4, -19, W + belly + 4, -21, W + belly * 2 + 5, 0, W + 8, 20, 0, 20, -W * 1.3, 14, -W * 1.2, 0, -W * 1.2, -13);
    mark(c, a[1], 2, 2, -12, 6, 0, 2, 9);
    mark(c, a[1], 2, 12, -14, 15, -4, 12, 9);
  } else if (L.shorts) {
    if (L.trim !== L.top) {
      mark(c, t[1], 9, -S * 1.2, -T + 25, S * .1, -T + 29);
      mark(c, t[3], 9, -S * .3, -T + 28, S * .5, -T + 30, S * 1.3, -T + 26);
    }
    mark(c, t[1], 6, -6, -T - 9, 4, -T + 5, 13, -T - 8);
    mark(c, t[3], 3.4, -5, -T - 9, 4, -T + 4, 12, -T - 8);
    mark(c, r[1], 2.2, S * .5, -20, -2, -14, -W, -22);
    mark(c, r[4], 1.5, S * .5, -24, 0, -19, -W * .7, -26);
    mark(c, r[0], 2, -W * 1.3, hem - 2, 0, hem, W * 1.3, hem - 3);
  } else if ((L.tee || L.knit) && !L.stripes) {
    if (L.band) {
      const q = ramp(L.band);
      mark(c, q[1], 9, -S * 1.2, -T + 25, S * .1, -T + 29);
      mark(c, q[3], 9, -S * .3, -T + 28, S * .5, -T + 30, S * 1.3, -T + 26);
    }
    mark(c, r[1], 2.2, S * .5, -20, -2, -14, -W, -22);
    mark(c, r[1], 2, -S * .7, -T + 14, -S * .5, -T * .5, -S * .8, -26);
    mark(c, r[4], 1.6, S * .5, -25, 0, -20, -W * .7, -26);
    if (L.knit) {
      mark(c, r[1], 7, -W * 1.3, hem - 4, 0, hem - 1, W * 1.6 + belly, hem - 6);
      for (let x = -W * 1.2; x < W * 1.4 + belly; x += 4.6) mark(c, r[3], 1.6, x, hem - 7, x, hem);
    }
    mark(c, r[0], 2, -W * 1.3, hem - 1, 0, hem + 1, W * 1.6 + belly, hem - 3);
  } else if (L.puffer) {
    const step = L.puffer > 1 ? 13 : 10;
    for (let y = -T - 2; y < hem + 6; y += step) {
      mark(c, r[0], 2.4, -S * 1.3, y + 2, 0, y + 6, S * 1.4 + belly, y + 1);
      mark(c, r[4], 2.4, S * .1, y + 9, S * .6, y + 8.4, S * .95 + belly * .7, y + 6);
      mark(c, r[1], 2.2, -S * 1.2, y + 1 + step * .7, -S * .3, y + 4 + step * .7);
    }
    mark(c, r[0], 2.4, S * .56, -T - 8, S * .66 + belly * .7, -34, S * .5 + belly * .6, hem);
    mark(c, "#c3ccd3", 1.4, S * .62, -T - 6, S * .72 + belly * .7, -34, S * .56 + belly * .6, hem);
    mark(c, r[0], 4, -W * 1.3, hem - 1, 0, hem + 1, W * 1.6 + belly, hem - 3);
  } else {
    if (L.hood) {
      mark(c, r[0], 2.2, S * .5, -T - 8, S * .62, -30, S * .44, 8);
      mark(c, "#c3ccd3", 1.4, S * .56, -T - 4, S * .68, -30, S * .5, 8);
      mark(c, t[3], 2, -S, -T + 16, 0, -T + 24, S, -T + 16);
      mark(c, r[0], 2.2, S * .2, -20, -S * .1, -8);
    } else c.fillStyle = hard(c, S, 0, -S, 0, t, [ .2, .56, .76, .9 ]);
    if (L.hoops) {
      const q = ramp(L.hoops);
      for (let y = -T + 3; y < hem; y += 12) {
        mark(c, q[3], 5, -S * 1.4, y, S * 1.5, y + 1);
        mark(c, q[1], 5, -S * 1.4, y, -S * .45, y + .4);
      }
    } else if (L.stripes) {
      for (let x = -S * 1.2; x < S * 1.4 + belly; x += 8) mark(c, t[x < -4 ? 1 : 3], 2.4, x, -T - 8, x + 2, -20, x + 1, 12);
      shape(c, r[4], r[0], -2, -T - 11, 0, -T + 4, 8, -T + 12, 10, -T, 12, -T - 9, 5, -T - 4, -2, -T - 11);
      for (const y of [ -T + 20, -T + 34, -14 ]) dot(c, S * .5 + belly * .4, y, 1.8, r[0]);
    } else if (!L.hood) c.fillRect(-S * 1.3, -T + 19, S * 3, 8);
    mark(c, r[0], 2, S * .52, -T - 8, S * .6, -30, S * .42, 8);
    mark(c, "#c3ccd3", 1.2, S * .56, -T - 4, S * .64, -30, S * .46, 8);
    mark(c, r[1], 2.2, S * .4, -18, -4, -15, -W, -22);
    mark(c, r[1], 2.2, S * .4, -10, -4, -7, -W, -9);
    mark(c, r[4], 1.5, S * .4, -22, -3, -20, -W * .7, -26);
    mark(c, r[0], 2.4, -W * 1.2, 2, 0, 5, W * 1.2, 1);
  }
  c.restore();
  if (L.puffer) {
    shape(c, r[3], r[0], -9, -T - 16, 2, -T - 12, 12, -T - 15, 15, -T - 9, 13, -T - 3, 2, -T + 2, -11, -T - 4, -13, -T - 10, -9, -T - 16);
    mark(c, r[0], 1.8, -11, -T - 9, 2, -T - 5, 14, -T - 9);
  }
  if (L.bands) {
    c.save();
    outline();
    c.clip();
    for (const y of [ -T + 24, -15 ]) {
      mark(c, r[0], 9.4, -S * 1.5, y - 1, 0, y + 3, S * 1.6 + belly, y - 2);
      mark(c, "#dbdbf0", 6.4, -S * 1.5, y - 1, 0, y + 3, S * 1.6 + belly, y - 2);
    }
    c.restore();
  }
  if (L.vis) {
    const v = ramp("#d8e020"), P = () => {
      c.beginPath();
      c.moveTo(-S * .72, -T - 4);
      c.lineTo(S * .5, -T - 2);
      c.lineTo(S * 1.02, -T + 16);
      c.lineTo(W + belly + 2, -20);
      c.lineTo(W + 3, 4);
      c.lineTo(-W * 1.15, 4);
      c.lineTo(-W * 1.1, -14);
      c.lineTo(-S * 1.02, -T + 12);
      c.closePath();
    };
    P();
    c.lineWidth = 3;
    c.strokeStyle = r[0];
    c.stroke();
    c.fillStyle = v[3];
    c.fill();
    c.save();
    P();
    c.clip();
    c.fillStyle = v[2];
    c.fillRect(-S * 1.4, -T - 6, S * .8, T + 20);
    for (const y of [ -T + 20, -16 ]) {
      c.fillStyle = r[0];
      c.fillRect(-S * 1.4, y - 1, S * 3.4, 9);
      c.fillStyle = "#dbdbf0";
      c.fillRect(-S * 1.4, y, S * 3.4, 7);
    }
    mark(c, r[0], 2, S * .4, -T, S * .52, 4);
    c.restore();
  }
  if (L.gown) {
    shape(c, r[2], r[0], -W * 1.15, -14, W * 1.1 + belly, -14, W * 1.15 + belly, 14, W * 1.1 + belly, 42, 0, 45, -W * 1.5, 42, -W * 1.4, 12, -W * 1.15, -14);
    mark(c, r[1], 7, -W * 1.2, 0, -W * 1.2, 38);
    mark(c, r[3], 6, W * .7, -4, W * .8, 38);
    mark(c, r[0], 2, 8, -6, 7, 42);
    mark(c, r[0], 2, -10, 6, 0, 7);
    mark(c, r[0], 11, -W * 1.2, -13, 2, -10, W * 1.2 + belly, -14);
    mark(c, r[4], 6, -W * 1.2, -13, 2, -10, W * 1.2 + belly, -14);
    mark(c, r[0], 8, 8, -10, 10, 14);
    mark(c, r[4], 4, 8, -10, 10, 13);
    mark(c, r[0], 9, -2, -T - 10, 8, -T * .45, 10, -16);
    mark(c, r[4], 5, -2, -T - 10, 8, -T * .45, 10, -17);
  }
  if (L.hood === "down") {
    shape(c, r[2], r[0], -16, -T - 14, -4, -T - 18, 6, -T - 10, 4, -T - 4, -6, -T + 2, -20, -T + 2, -16, -T - 14);
    mark(c, r[4], 1.8, -13, -T - 11, -5, -T - 14, 2, -T - 9);
  }
}

function neckline(c, L, T) {
  const r = ramp(L.top), t = ramp(L.trim);
  if (L.coat || L.gown || L.tie) {
    shape(c, t[3], t[0], -5, -T - 9, 3, -T - 4, 11, -T - 9, 12, -T + 1, 6, -T + 11, -1, -T + 3, -5, -T - 9);
    mark(c, t[1], 2, 3, -T - 3, 6, -T + 8);
    if (L.tie && L.tie !== 1) shape(c, ramp(L.tie)[3], ramp(L.tie)[0], 5, -T - 3, 10, -T - 3, 9, -T + 4, 12, -T + 18, 8, -T + 24, 5, -T + 17, 7, -T + 4, 5, -T - 3);
  } else if (L.tee || L.shorts || L.apron || L.bib || L.knit) {
    const q = L.ring ? ramp(L.ring) : r;
    shape(c, r[3], null, -9, -T - 9, 2, -T - 1, 13, -T - 9, 14, -T + 4, 4, -T + 13, -9, -T + 4, -9, -T - 9);
    mark(c, r[0], L.knit ? 9 : 7.4, -8, -T - 9, 3, -T - 1, 13, -T - 9);
    mark(c, L.ring ? q[3] : r[4], L.knit ? 5.6 : 4, -8, -T - 9, 3, -T - 1, 13, -T - 9);
    if (L.knit) mark(c, q[1], 1.4, -5, -T - 6, 3, -T, 10, -T - 6);
  } else {
    shape(c, r[3], r[0], -9, -T - 14, 2, -T - 10, 13, -T - 14, 15, -T - 6, 13, -T + 2, 4, -T + 9, -9, -T + 3, -12, -T - 6, -9, -T - 14);
    mark(c, r[1], 2, -10, -T - 6, 2, -T - 1, 13, -T - 6);
    mark(c, r[4], 1.8, -7, -T - 11, 2, -T - 7, 9, -T - 10);
    mark(c, r[0], 3, 8, -T - 9, 9, -T + 6);
    mark(c, "#c3ccd3", 1.4, 8, -T - 9, 9, -T + 6);
  }
  if (L.scarf) {
    const [a, b] = L.scarf.map(ramp), tail = (x, y, w, h, l) => {
      c.save();
      c.translate(x, y);
      c.rotate(l);
      rect(c, -w / 2 - 2, -2, w + 4, h + 4, a[0]);
      for (let i = 0, u = 0; u < h; i++, u += 7) rect(c, -w / 2, u, w, Math.min(7, h - u), (i % 2 ? b : a)[3]);
      rect(c, -w / 2, 0, 2.4, h, "rgba(10,4,24,.3)");
      for (let u = -w / 2; u < w / 2; u += 4) rect(c, u, h, 2, 5, a[3]);
      c.restore();
    };
    tail(1, -T + 2, 11, 42, .1);
    tail(9, -T + 2, 11, 34, -.16);
    mark(c, a[0], 15, -10, -T - 8, 2, -T, 14, -T - 8);
    mark(c, a[3], 10.6, -10, -T - 8, 2, -T, 14, -T - 8);
    for (const [x, y] of [ [ -6, -5 ], [ 3, 0 ], [ 11, -5 ] ]) mark(c, b[3], 4.4, x - 1, -T + y - 5, x + 1, -T + y + 4);
  }
}

function collar(c, L, T, part) {
  const w = ramp(L.sherpa[1]), shade = "#dbb692", bumps = (fill, pts, inside) => {
    const run = (col, k) => {
      c.fillStyle = col;
      c.beginPath();
      for (const [x, y, r] of pts) {
        c.moveTo(x + r + k, y - T);
        c.arc(x, y - T, r + k, 0, TAU);
      }
      inside.forEach(([x, y], i) => i ? c.lineTo(x, y - T) : c.moveTo(x, y - T));
      c.closePath();
      c.fill();
      if (k) {
        c.strokeStyle = col;
        c.lineWidth = k * 2;
        c.stroke();
      }
    };
    run(w[0], 1.3);
    run(fill, 0);
  }, knit = l => {
    for (const [x, y] of l) mark(c, shade, 1.7, x - 2, y - T, x, y - T + 2, x + 2, y - T);
  };
  if (part === "back") shape(c, shade, w[0], -13, -T - 13, -2, -T - 17, 9, -T - 12, 14, -T - 4, 12, -T + 6, 0, -T + 8, -12, -T + 6, -17, -T - 4, -13, -T - 13); else if (part === "far") {
    bumps(w[3], [ [ 14, -5, 3.6 ], [ 18.6, -3, 4 ], [ 20, 3.4, 4 ], [ 19, 9.6, 3.8 ], [ 17.4, 15.4, 3.4 ] ], [ [ 12, -5 ], [ 18, -5 ], [ 21, 4 ], [ 18, 17 ], [ 15, 15 ], [ 13, 6 ] ]);
    knit([ [ 17, 0 ], [ 18, 7 ], [ 17, 13 ] ]);
  } else {
    bumps(w[3], [ [ -14, -9, 4.6 ], [ -17.4, -3, 4.6 ], [ -18, 3.6, 4.6 ], [ -15, 9.6, 4.6 ], [ -9.6, 14, 4.4 ], [ -4, 18, 4.2 ], [ 0, 20.4, 3.4 ], [ -9, -9, 3.8 ] ], [ [ -14, -12 ], [ -8, -12 ], [ -5, -3 ], [ -2, 6 ], [ 3, 14 ], [ 2, 21 ], [ -8, 16 ], [ -17, 8 ], [ -19, -4 ] ]);
    mark(c, shade, 2.6, -20, -T + 6, -14, -T + 13.6, -2, -T + 22);
    knit([ [ -14, -6 ], [ -10, 0 ], [ -15.4, 3 ], [ -6, 7 ], [ -10.4, 9 ], [ -2, 14 ] ]);
  }
}

function swoosh(c, cx0, cy0, r0, a0, a1, w) {
  c.beginPath();
  c.arc(cx0, cy0, r0, a0, a1);
  c.arc(cx0 - w * .35, cy0 + w * .2, r0 - w, a1, a0, true);
  c.closePath();
  c.fillStyle = "#fff";
  c.fill();
  c.beginPath();
  c.arc(cx0, cy0, r0 - w * .55, a0 + (a1 - a0) * .3, a1);
  c.arc(cx0, cy0, r0 - w * 1.1, a1, a0 + (a1 - a0) * .3, true);
  c.closePath();
  c.fillStyle = "#c3ccd3";
  c.fill();
}

function shopper(c, [cloth, check], x, hx, hy, tip = 0) {
  c.save();
  c.translate(x, 0);
  c.rotate(tip);
  const ux = hx - x, a = Math.cos(-tip), b = Math.sin(-tip), px = ux * a - hy * b, py = ux * b + hy * a;
  for (const [k, w] of [ [ "#1a1226", 9 ], [ "#b6b6db", 4 ] ]) {
    mark(c, k, w, px, py, px * .3, -96);
    mark(c, k, w, px * .3, -96, 0, -88);
  }
  mark(c, "#1a1226", 11, px - 5, py, px + 5, py);
  rect(c, -31, -92, 62, 80, "#1a1226");
  rect(c, -27, -88, 54, 72, cloth);
  rect(c, -27, -88, 9, 72, shade(cloth, -.35));
  for (const v of [ -10, 10 ]) rect(c, v - 3, -74, 6, 58, check);
  for (const v of [ -58, -36 ]) rect(c, -27, v - 3, 54, 6, check);
  rect(c, -31, -97, 62, 23, "#1a1226");
  rect(c, -28, -94, 56, 16, shade(cloth, .18));
  rect(c, -5, -84, 10, 11, "#ffc145");
  for (const v of [ -17, 17 ]) {
    dot(c, v, -9, 10, "#1a1226");
    dot(c, v, -9, 4, "#b6b6db");
  }
  c.restore();
}

function drawFighter(c, f, time) {
  if (f.def.look.goat) return drawGoat(c, f);
  const L = f.def.look, P = f.pose || POSE.idle, B = f.def.build, k = f.def.size * 1.1, m = f.mv, reach = f.def.reach || 1, atk = f.st === "atk", live = atk && f.mt > m.s && f.mt <= m.s + m.a;
  c.save();
  c.translate(f.x, FLOOR + f.y);
  let flip = f.face;
  if (live && m.kind === "spin") flip *= Math.cos((f.mt - m.s) * .7) || .1;
  if (Math.abs(flip) < .25) flip = .25 * Math.sign(flip || 1);
  c.scale(flip * k, k);
  if (P[12]) {
    c.translate(0, P[12] * 3);
    c.rotate(P[12]);
    c.translate(P[12] * -12, 0);
  }
  const leg = 47, span = leg * 2 - 1.5;
  let [hx, hy, lean] = P;
  for (const [x, y, o] of [ [ P[3], P[4], 5 ], [ P[5], P[6], -5 ] ]) if (y > -7) hy = Math.max(hy, y - 9 - Math.sqrt(Math.max(400, span * span - (x - hx - o) ** 2)));
  const T = 63, sx = hx + Math.sin(lean) * T, sy = hy - Math.cos(lean) * T, kw = .74 + B * .3, S = 20 * kw, ka = .6 + B * .5, kl = .74 + B * .28;
  const arm = 38 * reach, skin = ramp(L.skin), top = ramp(L.top), legs = ramp(L.legs), shoes = ramp(L.shoes);
  const hipW = (L.flare ? 12 : 12.8) * kl, off0 = 4.2 * kl, hipHalf = hipW + off0;
  const seat = () => {
    c.beginPath();
    c.ellipse(hx, hy - 1, hipHalf, hipW * 1.02, 0, 0, TAU);
    c.strokeStyle = legs[0];
    c.lineWidth = 2.6;
    c.stroke();
    c.fillStyle = legs[2];
    c.fill();
  };
  const drawLeg = (x, y, off, far) => {
    const r = far ? farRamp(legs) : legs, b = far ? farRamp(shoes) : shoes, solve = yy => {
      const q = joint(hx + off, hy, x, yy - 9, leg, -1);
      q[1] = Math.min(q[1], -11);
      return q;
    };
    let j = solve(y), tilt = Math.atan2(j[3] - j[1], j[2] - j[0]) - Math.PI / 2, rot = 0;
    if (y < -12) rot = Math.max(-1.5, Math.min(.75, tilt * .95)); else if (tilt > .62) {
      rot = Math.min(.85, (tilt - .5) * .9);
      j = solve(y - Math.sin(rot) * 21);
    }
    boot(c, j[2], j[3], rot, b, L, far);
    const end = .98, shin = Math.atan2(j[3] - j[1], j[2] - j[0]) - Math.PI / 2;
    const t = tube(c, [ hx + off, hy, j[0], j[1], j[0] + (j[2] - j[0]) * end, j[1] + (j[3] - j[1]) * end ], L.flare ? [ hipW, 12.6 * kl, 11.6 * kl, 9.8 * kl, 9.2 * kl, 10.8 * kl, 14.4 * kl ] : L.track ? [ hipW, 13.4 * kl, 12.6 * kl, 11.4 * kl, 11 * kl, 10.2 * kl, 8 * kl ] : [ hipW, 13 * kl, 12 * kl, 10.8 * kl, 10.4 * kl, 9.8 * kl, 8.8 * kl ], r, 1, true, {
      hem: (rot + (Math.abs(shin - rot) < .5 ? rot : shin)) / 2
    });
    if (L.shorts) {
      const sk = far ? softRamp(skin) : skin, so = far ? farRamp(ramp(L.shorts)) : ramp(L.shorts), at = t => [ j[0] + (j[2] - j[0]) * t, j[1] + (j[3] - j[1]) * t ], up = t => [ hx + off + (j[0] - hx - off) * t, hy + (j[1] - hy) * t ];
      tube(c, [ hx + off, hy, j[0], j[1], ...at(.98) ], [ hipW, 12.6, 11.4, 9.4, 9.6, 8.8, 7 ].map((v, i) => i ? v * kl : v), sk, .1);
      tube(c, [ ...at(.24), ...at(.6), ...at(1) ], [ 10.4, 11, 9.6, 8.6 ].map(v => v * kl), so, .3, true);
      tube(c, [ hx + off, hy, ...up(.4), ...up(.78) ], [ hipW, 13.6 * kl, 14.6 * kl, 15.6 * kl ], r, .5, true);
      return;
    }
    if (L.track) mark2(c, r[far ? 3 : 4], 1.8, t.at.slice(3).map(m => t.P(m, .12)));
  };
  if (atk && m.arm) m.prop = m.arm;
  const hands = {};
  const drawArm = (x, y, off, far, name) => {
    const ax = sx + off, ay = sy + 8, j = joint(ax, ay, ax + x, ay + y, arm, 1), sk = far ? softRamp(skin) : skin, tp = far ? farRamp(top) : top, p = [ ax, ay, ...j ], ang = Math.atan2(j[3] - j[1], j[2] - j[0]);
    hand(c, j[2] + Math.cos(ang) * 6, j[3] + Math.sin(ang) * 6, ang, .86 + B * .18, sk, !far && f.st === "taunt" && f.def.id === "theo");
    const cuff = (w, wide) => {
      const x = j[2] - Math.cos(ang), y = j[3] - Math.sin(ang), u = -Math.sin(ang) * wide, v = Math.cos(ang) * wide;
      mark(c, w[0], 9.4, x + u, y + v, x - u, y - v);
      mark(c, w[far ? 2 : 3], 6.8, x + u, y + v, x - u, y - v);
      mark(c, w[far ? 1 : 2], 1.4, x + u * .5 - 1, y + v * .5, x + u * .1 + 1.4, y + v * .1);
    };
    if (L.sherpa) {
      const d = ramp(L.sherpa[0]);
      tube(c, p, [ 11.4, 11.6, 10.8, 9.6, 9.2, 8.6, 7.8 ].map(v => v * ka), far ? farRamp(d) : d, 1, true);
      cuff(ramp(L.sherpa[1]), 5.6 * ka);
    } else if (L.apron || L.kit || L.bib || L.tee) {
      tube(c, p, [ 9.8, 10.4, 9.8, 7.8, 8.2, 7, 5.4 ].map(v => v * ka), sk, .12);
      const ex = ax + (j[0] - ax) * .62, ey = ay + (j[1] - ay) * .62;
      tube(c, [ ax, ay, (ax + ex) / 2, (ay + ey) / 2, ex, ey ], [ 10.8, 11.6, 11.4, 11.2 ].map(v => v * ka), tp, .3, true);
      if (L.kit) inSeg(c, ax, ay, ex, ey, n => L.kit.forEach((k, i) => mark(c, far ? mix(k, "#2a1638", .25) : k, 1.9, n - 5 + i * 1.9, -10.6 * ka, n - 5 + i * 1.9, 10.6 * ka)));
    } else {
      const t = tube(c, p, (L.puffer ? [ 12.6, 13.4, 12.6, 11.6, 11.4, 10.6, 7.8 ] : [ 10.4, 10.2, 9.4, 8.4, 8, 7.4, 6.6 ]).map(v => v * ka), tp, L.puffer ? .3 : 1, true);
      if (L.puffer) for (let i = 5; i < 25; i += 4) {
        const m = t.at[i], tight = t.bend > .5 && Math.abs(i - 13) < 6, [x0, y0] = t.P(m, tight && t.side < 0 ? -.1 : -1), [x1, y1] = t.P(m, tight && t.side > 0 ? .1 : 1);
        if (t.bend > .5 ? i !== 5 && i !== 21 : false) continue;
        mark(c, tp[0], 2, x0, y0, m.x + m.dx * 3.4, m.y + m.dy * 3.4, x1, y1);
      }
      if (L.hoops) for (const i of [ 5, 10, 15, 20 ]) {
        const m = t.at[i], [x0, y0] = t.P(m, -.9), [x1, y1] = t.P(m, .9);
        mark(c, (far ? farRamp(ramp(L.hoops)) : ramp(L.hoops))[3], 4.4, x0, y0, x1, y1);
      }
      if (L.tie) {
        const nx = -Math.sin(ang), ny = Math.cos(ang), w = 5.4 * ka;
        mark(c, (far ? farRamp(ramp(L.trim)) : ramp(L.trim))[3], 2.6, j[2] + nx * w, j[3] + ny * w, j[2] - nx * w, j[3] - ny * w);
      }
    }
    hands[name] = [ j[2], j[3] ];
    hands[name + "x"] = [ j[2] + Math.cos(ang) * 7, j[3] + Math.sin(ang) * 7 ];
  };
  if (atk && m.prop === "scooter" && f.mt > 4) {
    c.save();
    c.translate(14, 0);
    PROPS.scooter(c);
    c.restore();
  }
  if (live && m.pose === "kick") swoosh(c, hx - 6, hy - 6, 104 * reach, -.5, .75, 15);
  if (live && m.pose === "boot") swoosh(c, hx - 4, hy + 2, 104 * reach, -.1, .8, 13);
  if (live && m.pose === "ckick") swoosh(c, hx, hy + 6, 104 * reach, .1, .62, 12);
  if (live && m.pose === "akick") swoosh(c, hx, hy, 96 * reach, .1, 1.3, 14);
  const cart = L.trolley && !P[12] && f.y >= 0, push = atk && m.pose === "ram";
  if (cart && !push) {
    const w = f.st === "free" && Math.abs(P[3] - P[5]) > 50 ? .1 : 0;
    shopper(c, L.trolley, -74, sx + S * .56 - 40, sy + 58, .16 + w);
  }
  drawArm(P[9], P[10], S * .56, true, "b");
  drawLeg(P[5], P[6], -off0, true);
  if (f.st === "ride") PROPS[f.def.moto ? "scram" : "ebike"](c, f.def.moto || f.def.bike, f.turn || 0);
  seat();
  const px4 = P[3] > 60 ? P[3] * reach : P[3], knee = joint(hx + off0, hy, px4, P[4] - 9, leg, -1), rise = Math.max(0, Math.min(1, 1 - Math.atan2(knee[1] - hy, Math.max(1, knee[0] - hx - off0)) / 1.1));
  drawLeg(px4, P[4], off0, false);
  c.save();
  if (L.bib || L.wine || L.sits) {
    c.beginPath();
    c.rect(-400, -600, 800, 603);
    c.clip();
  }
  c.translate(hx, hy);
  c.rotate(lean);
  if (L.pack) {
    const p = ramp(L.pack);
    shape(c, p[3], p[0], -8, -T - 8, -16, -T - 26, -34, -T - 22, -52, -T - 16, -50, -T * .5, -48, -6, -30, -5, -12, -5, -8, -T - 8);
    mark(c, p[1], 3, -46, -T * .55, -20, -T * .55);
    mark(c, p[4], 3, -40, -T - 14, -22, -T - 17);
    if (!L.post) {
      mark(c, p[0], 9, -46, -T - 26, -18, -T - 28);
      mark(c, L.trim, 5, -46, -T - 26, -18, -T - 28);
    }
  }
  torso(c, L, B, T, hipHalf, rise * (L.coat === "long" ? 34 : L.bib ? 28 : 19));
  if (L.sash) {
    mark(c, "#1a1226", 14, -13, -T + 3, 0, -T * .5, 13, -13);
    mark(c, L.sash, 10, -13, -T + 3, 0, -T * .5, 13, -13);
  }
  if (L.sherpa) collar(c, L, T, "back");
  c.restore();
  const nx = sx + Math.sin(lean) * 16 + 4, ny = sy - 17;
  seg(c, sx + 2, sy + 1, nx - 1, ny, [ 8 * ka, 7.4 * ka, 7 * ka ], softRamp(skin), 1);
  seg(c, sx + 2, sy + 1, nx - 1, ny, [ 8 * ka, 7.4 * ka, 7 * ka ], softRamp(skin));
  if (L.neat && !L.duffle && !L.toga) {
    c.save();
    c.translate(hx, hy);
    c.rotate(lean);
    neckline(c, L, T);
    c.restore();
  }
  if (L.wine) {
    c.save();
    c.translate(nx - 3, ny + 13);
    c.rotate(-.3);
    shape(c, "#49496d", null, -9, 0, 0, 2, 11, 0, 12, 10, 5, 20, 0, 12, -9, 0);
    rect(c, -11, -4.5, 23, 10, "#1a1226");
    rect(c, -9, -3, 19, 6.5, "#ffffff");
    rect(c, 4, -3, 6, 6.5, "#dbdbf0");
    c.restore();
  }
  const wrap = part => {
    c.save();
    c.translate(hx, hy);
    c.rotate(lean);
    collar(c, L, T, part);
    c.restore();
  }, armF = () => drawArm(P[7] > 50 ? P[7] * reach : P[7], P[8], -S * .56, false, "f");
  if (L.sherpa) {
    wrap("far");
    armF();
    wrap("near");
  }
  const mood = f.mood ? f.mood : f.st === "ko" ? "out" : f.st === "hit" || f.st === "down" ? "hurt" : f.st === "taunt" || f.st === "win" ? "smug" : atk || f.st === "rush" ? "fierce" : "calm";
  c.save();
  c.translate(nx + Math.sin(lean) * 8, ny - 9);
  c.rotate(lean * .4 + P[11]);
  c.scale(1.4 * (L.head || 1), 1.4 * (L.head || 1));
  face(c, L, mood, time + f.x, Math.sin(time * 5) * 1.2 - f.vx * f.face * .35);
  c.restore();
  if (atk && m.prop === "chord") {
    mark(c, "#1a1226", 7, sx - 12, sy + 2, sx + 6, sy + 26, hx + 6, hy - 14);
    mark(c, "#f4f4ee", 3, sx - 12, sy + 2, sx + 6, sy + 26, hx + 6, hy - 14);
    c.save();
    c.translate(hx + 14, hy - 16);
    c.rotate(-.34);
    c.scale(.9, .9);
    PROPS.guitar(c);
    for (let i = 0; i < 4; i++) {
      rect(c, 66 + i * 6, -8, 6, 13, skin[0]);
      rect(c, 67 + i * 6, -7, 4, 10, skin[i ? 2 : 3]);
    }
    c.restore();
  }
  if (cart && push) shopper(c, L.trolley, 92, sx + P[7] - 2, sy + P[8] + 6, f.mt > m.s ? .1 : -.06);
  if (L.sherpa) {
    c.save();
    c.beginPath();
    c.rect(-400, -400, 800, 800);
    c.arc(sx - S * .56 + 3, sy + 2, 23, 0, TAU, true);
    c.clip("evenodd");
  }
  armF();
  if (L.sherpa) c.restore();
  if (live && m.pose === "jab") {
    c.fillStyle = "#fff";
    const [x, y] = hands.f;
    c.beginPath();
    c.moveTo(x - 6, y - 13);
    c.quadraticCurveTo(x + 22, y - 12, x + 24, y);
    c.quadraticCurveTo(x + 14, y - 8, x - 34, y - 9);
    c.fill();
  }
  if (atk && m.swing) {
    const q = f.mt - m.s;
    c.save();
    c.translate(...hands.f);
    c.rotate(q <= 0 ? -1.1 : Math.min(m.lift ?? 1.9, -1 + q * .62));
    PROPS[m.arm === "brolly" ? "brolly2" : m.arm](c);
    c.restore();
    if (live && q > 1) swoosh(c, hands.f[0] - 20, hands.f[1] - 10, 128, -.7, .7, 17);
  } else if (f.arm === "pint" || f.arm === "mug") {
    const [x, y] = hands.f, k = ramp(L.skin);
    c.save();
    c.translate(x + 7, y - 9);
    PROPS[f.arm](c);
    for (let i = 0; i < 3; i++) {
      rect(c, -9, -4 + i * 5, 12, 5.4, k[0]);
      rect(c, -8, -3 + i * 5, 10, 3.6, k[3]);
    }
    c.restore();
  } else if (f.arm && !atk && f.st !== "down" && f.st !== "ko") {
    c.save();
    c.translate(...f.arm === "slice" || f.arm === "snack" ? hands.fx : hands.f);
    if (f.arm !== "slice" && f.arm !== "snack") c.rotate(-.5);
    PROPS[f.arm === "brolly" ? "brolly2" : f.arm](c, f);
    c.restore();
  }
  if (L.wine && f.y >= 0 && f.st !== "down") {
    c.save();
    c.translate(hands.b[0], hands.b[1]);
    c.rotate(atk && m.pose === "sip" && f.mt > m.s ? -1.1 : .12);
    PROPS.goblet(c);
    c.restore();
  }
  if (atk && m.prop === "mic") {
    const q = f.mt - m.s;
    c.save();
    c.translate(...hands.f);
    c.rotate(q <= 0 ? 1.1 : Math.max(-1.12, 1.1 - q * .75));
    PROPS.mic(c);
    c.restore();
    if (live && q > 2) swoosh(c, hands.f[0], hands.f[1], 122, .5, 1.5, 15);
  }
  if (atk && m.prop === "brolly" && !m.swing && f.mt > 2 && f.mt < m.s + m.a + 14) {
    c.save();
    c.translate(...hands.f);
    c.rotate(.12);
    PROPS.brolly(c);
    c.restore();
  }
  if (atk && (m.kind === "shot" || m.kind === "lob" || m.kind === "menu" || m.kind === "barrage") && m.prop !== "chord" && f.mt <= m.s) {
    c.save();
    c.translate(hands.b[0], hands.b[1] - 14);
    if (m.prop === "kebab") {
      c.translate(16, 4);
      c.rotate(1.2);
    }
    PROPS[m.prop](c);
    c.restore();
  }
  c.restore();
}
