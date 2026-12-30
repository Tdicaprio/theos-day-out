const PORTRAIT_W = 172, PORTRAIT_H = 204;

const line = (c, col, w, ...runs) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineCap = c.lineJoin = "round";
  for (const p of runs) {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    let i = 2;
    for (;i + 3 < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
    if (i < p.length) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
};

const path = (c, fill, ink, w, p) => {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (ink) {
    c.strokeStyle = ink;
    c.lineWidth = w;
    c.lineJoin = "round";
    c.stroke();
  }
};

function ringlets(c, h, list) {
  c.fillStyle = h[0];
  for (const [x, y, k] of list) {
    c.beginPath();
    c.arc(x, y, k + .9, 0, TAU);
    c.fill();
  }
  c.fillStyle = h[1];
  for (const [x, y, k] of list) {
    c.beginPath();
    c.arc(x, y, k * .92, 0, TAU);
    c.fill();
  }
  list.forEach(([x, y, k], i) => {
    const a = i * 2.4;
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(a) * .9);
    c.scale(i % 2 ? 1 : -1, 1);
    line(c, h[2], 2, [ -k * .8, k * .3, -k * .7, -k * .9, k * .2, -k * .7, k * .9, -k * .3, k * .4, k * .5 ]);
    line(c, h[0], 1.1, [ -k * .3, k * .7, -k * .5, -k * .3, k * .2, -k * .2, k * .6, 0, k * .1, k * .5 ]);
    line(c, h[i % 3 ? 3 : 4], 1, [ -k * .6, -k * .2, -k * .3, -k * .9, k * .3, -k * .72 ]);
    if (i % 2) line(c, h[3], .9, [ k * .2, k * .9, k * .9, k * .7, k * .8, 0 ]);
    c.restore();
  });
}

function lock(c, h, x0, y0, x1, y1, w, waves, amp, tone = 2, hook = 0) {
  const n = 26, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, mid = [], edge = [ [], [] ];
  for (let i = 0; i <= n; i++) {
    const u = i / n, s = Math.sin(u * waves * Math.PI) * amp * (.35 + u * .65), e = Math.max(0, u - .74) / .26;
    mid.push([ x0 + dx * u + nx * s + hook * e * e, y0 + dy * u + ny * s - Math.abs(hook) * .5 * e * e * e ]);
  }
  mid.forEach(([x, y], i) => {
    const u = i / n, r = w * (.8 + .35 * Math.sin(u * Math.PI)) * (u > .7 ? 1 - ((u - .7) / .3) ** 1.6 * .75 : 1), a = mid[Math.max(0, i - 1)], b = mid[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, px = -(b[1] - a[1]) / l, py = (b[0] - a[0]) / l;
    edge[0].push([ x + px * r, y + py * r ]);
    edge[1].unshift([ x - px * r, y - py * r ]);
  });
  c.beginPath();
  [ ...edge[0], ...edge[1] ].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath();
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = h[0];
  c.lineWidth = 1.5;
  c.stroke();
  c.fillStyle = h[tone];
  c.fill();
  const strand = (off, col, lw, a, b) => {
    c.beginPath();
    for (let i = Math.round(a * n); i <= b * n; i++) {
      const p = edge[0][i], q = edge[1][n - i], x = p[0] + (q[0] - p[0]) * off, y = p[1] + (q[1] - p[1]) * off;
      i > Math.round(a * n) ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.stroke();
  };
  strand(.72, h[tone - 1], 1.3, 0, .95);
  strand(.34, h[tone + 1], 1.1, .16, .5);
  strand(.34, h[tone + 1], 1, .62, .88);
}

const HAIR_BACK = [ [ -18, -20, -29, 5, 2.9, 4.6, 2.5, 1, -4 ], [ -18, -14, -30, 14, 3, 5, 2.8, 2, -5 ], [ -17, -6, -27, 23, 3.1, 4.8, 2.7, 1, -5 ], [ -16, 0, -21, 29, 3, 4.6, 2.4, 2, 5 ], [ -16, 8, -18.6, 33, 2.6, 3.8, 2, 1, -4 ], [ 18, -20, 28, 2, 2.9, 4, 2.5, 1, 4 ], [ 18, -14, 31, 10, 3, 4.8, 2.6, 2, 5 ], [ 17, -8, 27, 19, 3.1, 5, 2.8, 1, 5.4 ], [ 16, -2, 24, 27, 3, 4.6, 2.6, 2, -5 ], [ 16, 6, 19, 31, 2.6, 3.8, 2, 1, 4 ] ];

const HAIR_CURLS = [ [ -28.4, 12, 3.4 ], [ -26.4, 20, 3.8 ], [ -22, 27, 3.4 ], [ -24.6, 5, 3.2 ], [ 28.6, 8, 3.6 ], [ 26.8, 16, 3.4 ], [ 23.6, 24, 3.7 ], [ 25, 1, 3 ] ];

const HAIR_FRONT = [ [ -21, -22, -24.6, 3, 2.6, 4.4, 2.2, 2, -4 ], [ -19, -22, -21.6, 13, 2.5, 5.2, 2.1, 2, 4 ], [ -17.6, -22, -19.4, 23, 2.1, 6, 1.9, 1, -3.6 ], [ 21, -22, 24.4, 8, 2.6, 4.8, 2.2, 2, 4 ], [ 18.8, -22, 21.8, 18, 2.5, 5.6, 2.1, 2, -4 ], [ 17.2, -22, 18.8, 3, 2, 4.2, 1.8, 1, 3.4 ] ];

const WISPS = [ [ -13.6, -23, -15.4, -9.4, 1.3, 2.3, 1.1, 2, 2 ], [ 9.6, -24, 13.6, -13.4, 1.2, 1.9, 1.1, 2, -2.4 ], [ 13.6, -23, 16.4, -6, 1.4, 2.6, 1, 3, 2 ] ];

function theoHead(c, L, x, y, rot, k) {
  const s = ramp(L.skin), h = ramp(L.hairCol);
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(k, k);
  const both = l => l.flatMap(([x, y, k]) => [ [ x, y, k ], [ -x, y + .8, k * .96 ] ]);
  if (L.fisher) {
    for (const e of [ -1, 1 ]) path(c, h[1], h[0], 1.8, [ 8, -24, 21, -24, 24, -14, 27, -6, 27 + e, 4, 29 + e, 12, 26, 20, 24, 29 - e, 17, 30, 14.6, 28, 15, 20, 12, 0, 8, -24 ].map((v, i) => i % 2 ? v : v * e));
    for (const l of HAIR_BACK) lock(c, h, ...l);
    ringlets(c, h, HAIR_CURLS);
  } else ringlets(c, h, both([ [ 19, -16, 4.6 ], [ 23, -10, 5.4 ], [ 25, -3, 6.4 ], [ 31, 2, 6.2 ], [ 20, 2, 7 ], [ 36, 8, 6.4 ], [ 27, 9, 7 ], [ 40, 13, 4.4 ], [ 36, 17, 6 ], [ 27, 16, 5.6 ], [ 31, 22, 5 ], [ 37, 23, 3.8 ] ]));
  path(c, s[3], s[0], 1.6, [ -17.5, -10, -19, -28, 0, -29, 19, -28, 17.5, -10, 18.2, 6, 17, 19, 16, 26, 9, 32.6, 5, 34.8, 0, 34.8, -5, 34.8, -9, 32.6, -16, 26, -17, 19, -18.2, 6, -17.5, -10 ]);
  path(c, s[2], null, 0, [ -17.5, -10, -18, -26, -8, -28, -13, -14, -12, 0, -10, 10, -6, 18, -12, 24, -15, 20, -18.4, 8, -17.5, -10 ]);
  path(c, s[1], null, 0, [ -17.6, -8, -15, 0, -13, 8, -10, 14, -9, 20, -16, 20, -18, 6, -17.6, -8 ]);
  path(c, s[4], null, 0, [ 1, -23, 8, -24, 12, -19, 6, -16, 1, -18, -1, -20, 1, -23 ]);
  line(c, s[2], 1.2, [ -7, -17, 0, -18.4, 8, -17 ]);
  const mir = l => {
    const o = [];
    for (let i = l.length - 4; i >= 0; i -= 2) o.push(-l[i], l[i + 1]);
    return [ ...l, ...o ];
  };
  const full = mir([ -17.9, 2, -17.8, 12, -17, 20, -15.8, 26, -9, 32.6, -5, 34.4, 0, 34.4 ]), top = mir([ 0, 13.6, -2.4, 11.6, -5.4, 13, -9, 14.6, -11.6, 15.2, -14.8, 14, -16, 7, -16.6, 2, -17.9, 2 ].reduce((o, v, i, l) => i % 2 ? o : [ l[i], l[i + 1], ...o ], []));
  const beard = [ ...full, ...top.slice(0, -2).reduce((o, v, i, l) => i % 2 ? o : [ l[i], l[i + 1], ...o ], []), -17.9, 2 ];
  line(c, s[2], 2.2, top);
  path(c, h[3], null, 0, beard);
  c.save();
  path(c, null, null, 0, beard);
  c.clip();
  path(c, h[2], null, 0, [ -18, 4, -15.6, 10, -14.4, 18, -13, 25, -7, 30, -4, 33, 0, 35, -9, 36, -18, 28, -19, 16, -18, 4 ]);
  for (const [x, y] of [ [ -12, 18 ], [ -9.6, 22 ], [ -11, 26 ], [ -6.4, 27 ], [ -3, 30.4 ], [ 2, 28 ], [ 5.6, 31 ], [ 8, 25.6 ], [ 10.6, 20 ], [ 12.6, 25 ], [ 14.4, 18 ] ]) line(c, "#6d4940", .9, [ x, y, x + .4, y + 1.8 ]);
  for (const [x, y] of [ [ -8, 18.6 ], [ -5, 24.4 ], [ 4, 25 ], [ 0, 31.4 ], [ 9.4, 29 ], [ 11.6, 16.8 ], [ 7.4, 20.4 ] ]) line(c, h[2], .9, [ x, y, x + .4, y + 1.8 ]);
  c.restore();
  line(c, h[1], 1, [ -9.6, 19.6, -8, 16.4, -4.6, 16.2 ], [ 9.6, 19.6, 8, 16.4, 4.6, 16.2 ]);
  path(c, s[2], null, 0, [ -6, 18.6, -4, 17, 0, 17.2, 4, 17, 6, 18.6, 4.6, 23, 1.6, 22.6, 0, 21.6, -1.6, 22.6, -4.6, 23, -6, 18.6 ]);
  path(c, "#b5605a", null, 0, [ -4.6, 18.6, 0, 18, 5.4, 17.8, 3, 21.4, 0, 21.4, -3, 21.4, -4.6, 18.6 ]);
  line(c, s[0], 1.2, [ -6.4, 19.2, -4, 18.5, 4, 18.5, 6.4, 19.4 ]);
  line(c, s[0], 1.7, [ -17.8, 12, -17.4, 19, -16, 26, -9, 32.8, -5, 34.8, 0, 34.8, 5, 34.8, 9, 32.8, 16, 26, 17.4, 19, 17.8, 12 ]);
  for (const e of [ -1, 1 ]) {
    const x = e * 8.6;
    path(c, s[1], null, 0, [ x - 6, -4, x, -9.6, x + 6, -4, x, 0, x - 6, -4 ]);
    path(c, "#ffffff", null, 0, [ x - 4.4, -3.6, x - 3, -4.7, x + 3, -4.7, x + 4.4, -3.6, x, -1.4, x - 4.4, -3.6 ]);
    c.fillStyle = L.eyes;
    c.beginPath();
    c.arc(x + .3, -3.5, 1.9, 0, TAU);
    c.fill();
    c.fillStyle = "#1a1226";
    c.fillRect(x - .4, -4, 1.5, 1.6);
    path(c, s[2], null, 0, [ x - 5, -4.2, x - 3, -7.6, x + 3, -7.6, x + 5, -4.2, x, -4.6, x - 5, -4.2 ]);
    line(c, s[1], .9, [ x - 4, -7, x, -8, x + 4, -7 ]);
    line(c, "#1a1226", 1.7, [ x - 5.2, -3.6, x - 2, -4.8, x + 2, -4.8, x + 5.2, -3.6 ]);
    line(c, s[1], 1, [ x - 4, -.6, x, .8, x + 4, -.6 ]);
    const up = e > 0 ? 3 : 0;
    line(c, h[0], 2.7, [ x - e * 5.4, -10.4 - up * .7, x + e, -11.4 - up, x + e * 7, -9.4 - up * .8 ]);
  }
  path(c, s[2], null, 0, [ -2.4, -6, -1, 0, -4.4, 6, -2, 9, 0, 9, -1, 2, -2.4, -6 ]);
  path(c, s[4], null, 0, [ .2, -5, 2.2, 0, 2.4, 6, 1, 7, 0, 6, 0, 0, .2, -5 ]);
  line(c, s[1], 1.4, [ -4.8, 6.2, -4.4, 9, -1.6, 8.6 ], [ 4.8, 6.2, 4.4, 9, 1.6, 8.6 ]);
  line(c, s[0], 1.3, [ -3, 8.6, 0, 10, 3, 8.6 ]);
  if (!L.fisher) ringlets(c, h, both([ [ 19.4, -11, 4.2 ], [ 20.6, -3, 4.6 ], [ 21.6, 5, 4.4 ], [ 24, 11, 4.4 ] ]));
  if (L.fisher) {
    const b = ramp(L.fisher);
    for (const l of [ ...HAIR_FRONT, ...WISPS ]) lock(c, h, ...l);
    path(c, b[3], b[0], 1.8, [ -22, -25, -23, -44, 0, -45, 23, -44, 22, -25, 0, -22, -22, -25 ]);
    path(c, b[2], null, 0, [ -21, -26, -22, -43, -4, -44, -14, -38, -13, -26, -17, -25, -21, -26 ]);
    path(c, b[4], null, 0, [ 4, -42, 12, -41.6, 16, -36, 10, -39, 4, -42 ]);
    for (const x of [ -9, -1, 7, 14 ]) line(c, b[2], 1.2, [ x, -28, x * .9, -36, x * .55, -41.6 ]);
    path(c, b[3], b[0], 1.8, [ -24, -20, -25.6, -25, -23.6, -30.4, 0, -34.4, 23.6, -30.4, 25.6, -25, 24, -20, 0, -23.4, -24, -20 ]);
    path(c, b[2], null, 0, [ -23, -21, -24.4, -25, -22.6, -29.6, -17, -31, -13, -31.4, -14, -26, -13, -22.6, -18, -22, -23, -21 ]);
    for (let i = -7; i <= 7; i++) {
      const x = i * 3.1, y = i * i * .055;
      line(c, b[1], 1.1, [ x, -31.4 + y, x * 1.03, -24 + y * .9 ]);
      line(c, b[4], .8, [ x + 1.3, -31 + y, x * 1.03 + 1.3, -26 + y ]);
    }
    line(c, b[1], 1.4, [ -23.4, -20.8, 0, -24, 23.4, -20.8 ]);
    c.restore();
    return;
  }
  path(c, h[1], h[0], 1.8, [ -23, -10, -25, -24, -18, -30, -11, -34.6, 0, -33.6, 11, -34.6, 18, -30, 25, -24, 23, -10, 19, -8, 17, -13, 16.6, -20, 10, -23.6, 4, -26, 1, -28, -4, -26, -10, -23.6, -16.6, -20, -17, -13, -19, -8, -23, -10 ]);
  c.save();
  c.beginPath();
  c.rect(-60, -34.2, 120, 90);
  c.clip();
  ringlets(c, h, [ [ 0, -30.4, 3.8 ], ...both([ [ 7, -30.8, 4.2 ], [ 14, -29.4, 4.4 ], [ 20, -25, 4.6 ], [ 22.6, -18.4, 4.8 ], [ 11, -26, 3.4 ], [ 16, -22, 3.8 ], [ 18.6, -15, 3.8 ] ]) ]);
  for (const e of [ -1, 1 ]) {
    const w = (k, n, ...p) => line(c, h[k], n, p.map((v, i) => i % 2 ? v : v * e));
    w(3, 1.1, 2, -32, 8, -33, 11, -29, 14, -25, 18, -26);
    w(4, .9, 9, -32.4, 15, -32.6, 18, -28);
    w(2, 1.6, 3, -28.4, 8, -29, 12, -25, 15, -20, 19, -19);
  }
  line(c, h[2], 1, [ 13, -22, 9.6, -20.6, 11.6, -17.6 ], [ -14, -21, -11, -20, -12.4, -17 ]);
  c.restore();
  c.restore();
}

function fleece(c, w, list) {
  for (const [x, y, k] of list) {
    c.fillStyle = w[0];
    c.beginPath();
    c.arc(x, y, k + 1.6, 0, TAU);
    c.fill();
  }
  for (const [x, y, k] of list) {
    c.fillStyle = w[3];
    c.beginPath();
    c.arc(x, y, k + .2, 0, TAU);
    c.fill();
  }
  list.forEach(([x, y, k], i) => {
    line(c, w[2], 1.5, [ x - k * .5, y + k * .1, x, y + k * .8, x + k * .6, y + k * .2 ]);
    if (i % 2) line(c, w[4], 1.3, [ x - k * .4, y - k * .4, x, y - k * .8, x + k * .4, y - k * .4 ]);
  });
}

const along = (n, k, ...p) => Array.from({
  length: n
}, (_, i) => {
  const u = i / (n - 1) * (p.length / 2 - 1), a = Math.min(p.length / 2 - 2, u | 0), v = u - a;
  return [ p[a * 2] + (p[a * 2 + 2] - p[a * 2]) * v, p[a * 2 + 1] + (p[a * 2 + 3] - p[a * 2 + 1]) * v, k + i % 2 * .7 ];
});

const cuff = (c, w, x0, y0, x, y, k = 12) => {
  const a = Math.atan2(y - y0, x - x0) + Math.PI / 2, u = Math.cos(a) * k, v = Math.sin(a) * k;
  fleece(c, w, along(5, 5, x - u, y - v, x + u, y + v));
};

function portraitTheo(c, L) {
  const s = ramp(L.skin), r = ramp(L.top), t = ramp(L.trim), X = 80;
  path(c, s[2], s[0], 2, [ X - 15, 74, X - 15, 92, X - 19, 102, X, 124, X + 19, 102, X + 15, 92, X + 15, 74 ]);
  path(c, s[1], null, 0, [ X - 14, 74, X - 14, 92, X - 17, 101, X - 6, 110, X + 2, 112, X - 6, 98, X + 12, 84 ]);
  const body = () => {
    c.beginPath();
    c.moveTo(X - 15, 97);
    c.quadraticCurveTo(X - 40, 102, X - 53, 114);
    c.quadraticCurveTo(X - 49, 150, X - 42, 210);
    c.lineTo(X + 42, 210);
    c.quadraticCurveTo(X + 49, 150, X + 53, 114);
    c.quadraticCurveTo(X + 40, 102, X + 15, 97);
    c.quadraticCurveTo(X, 118, X - 15, 97);
    c.closePath();
  };
  body();
  c.strokeStyle = r[0];
  c.lineWidth = 3;
  c.stroke();
  c.fillStyle = hard(c, X + 46, 100, X - 44, 150, r, [ .12, .5, .74, .9 ]);
  c.fill();
  c.save();
  body();
  c.clip();
  c.globalAlpha = .5;
  for (const [x, y, d] of [ [ 42, 116, 1 ], [ 92, 112, 0 ], [ 104, 160, 1 ], [ 48, 166, 0 ], [ 76, 176, 1 ] ]) path(c, r[d ? 2 : 4], null, 0, [ x, y, x + 9, y + 5, x + 24, y + 3, x + 17, y + 14, x + 11, y + 26, x + 7, y + 12, x, y ]);
  c.globalAlpha = 1;
  L.kit.forEach((k, i) => line(c, k, 6, [ X - 60, 134 + i * 5.6, X, 143 + i * 5.6, X + 60, 134 + i * 5.6 ]));
  line(c, r[1], 3, [ X - 46, 120, X - 38, 136, X - 40, 160 ], [ X + 46, 120, X + 40, 136, X + 42, 160 ]);
  c.restore();
  path(c, t[3], t[1], 1.6, [ X - 16, 95, X - 22, 100, X - 19, 107, X - 12, 114, X - 2, 121, X - 2, 116, X, 114, X - 12, 106, X - 16, 95 ]);
  path(c, t[4], t[1], 1.6, [ X + 16, 95, X + 22, 100, X + 19, 107, X + 12, 114, X + 2, 121, X + 2, 116, X, 114, X + 12, 106, X + 16, 95 ]);
  if (L.sherpa) {
    const [d, w] = L.sherpa.map(ramp);
    for (const e of [ -1, 1 ]) {
      const q = (...p) => p.map((v, n) => n % 2 ? v : X + e * v), P = q(18, 98, 40, 101, 55, 114, 52, 150, 45, 212, 30, 212, 21, 212, 27, 150, 18, 98);
      path(c, hard(c, X + e * 36 + 14, 100, X + e * 36 - 16, 170, d, [ .12, .52, .76, .92 ]), d[0], 2.6, P);
      line(c, d[1], 1.6, q(27, 128, 40, 132, 53, 128), q(35, 131, 34, 170, 33, 210));
      line(c, d[4], 1.2, q(37, 132, 36, 170, 35, 210));
      fleece(c, w, along(13, 4.4, ...q(21, 124, 25, 160, 22, 212)));
    }
  }
  if (L.sherpa) for (const e of [ -1, 1 ]) fleece(c, ramp(L.sherpa[1]), [ ...along(6, 6.4, X + e * 17, 92, X + e * 30, 104, X + e * 23, 122), ...along(5, 6, X + e * 20, 96, X + e * 25, 108, X + e * 19, 120) ]);
  theoHead(c, L, X, 49, 0, 1.04);
  const [d, w] = L.sherpa.map(ramp), SLEEVE = [ 15, 17, 17, 17, 16, 14.6, 13.4 ];
  const knuckles = (x, y, a, n) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    for (let i = 0; i < n; i++) {
      c.beginPath();
      c.roundRect(-5, -12 + i * 6, 14, 6.6, 3);
      c.fillStyle = s[i === n - 1 ? 2 : 3];
      c.fill();
      c.strokeStyle = s[0];
      c.lineWidth = 1.4;
      c.stroke();
    }
    c.restore();
  };
  tube(c, [ 36, 121, 22, 190, 112, 172 ], SLEEVE, d, .8, true);
  knuckles(133, 156, 2.9, 3);
  tube(c, [ 124, 121, 139, 192, 58, 168 ], SLEEVE, d, .8, true);
  path(c, s[3], s[0], 1.8, [ 56, 156, 44, 147, 32, 149, 22, 152, 24, 164, 28, 176, 46, 177, 54, 176, 56, 156 ]);
  knuckles(30, 165, 3.3, 4);
  cuff(c, w, 139, 192, 57, 168);
}

const PORTRAITS = {
  theo: portraitTheo
};
