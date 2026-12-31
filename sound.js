const Sound = (() => {
  let ac, out, noise, on = true, beat = 0, next = 0, timer = 0;
  try {
    on = localStorage.getItem("cheeky-sound") !== "off";
  } catch {}
  const start = () => {
    if (!on) return;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext);
        out = ac.createGain();
        out.gain.value = .5;
        out.connect(ac.destination);
        noise = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      ac.resume();
      if (!timer) {
        next = ac.currentTime + .1;
        timer = setInterval(music, 60);
      }
    } catch {}
  };
  const env = (t, v, d) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(.001, t + d);
    g.connect(out);
    return g;
  };
  const tone = (f0, f1, d, v = .3, type = "square", t = ac.currentTime) => {
    const o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
    o.connect(env(t, v, d));
    o.start(t);
    o.stop(t + d);
  };
  const hiss = (freq, d, v = .3, type = "bandpass", t = ac.currentTime) => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.frequency.value = freq;
    s.connect(f);
    f.connect(env(t, v, d));
    s.start(t);
    s.stop(t + d);
  };
  const BASS = [ 45, 0, 45, 52, 0, 50, 48, 0, 41, 0, 41, 48, 0, 45, 43, 40 ], TUNE = [ 0, 0, 69, 0, 72, 71, 0, 67, 0, 0, 65, 69, 0, 64, 0, 0, 0, 0, 69, 0, 76, 74, 0, 72, 0, 71, 0, 67, 68, 0, 71, 0 ];
  const NB = [ 38, 38, 50, 38, 41, 41, 53, 41, 36, 36, 48, 36, 43, 43, 45, 48 ], NT = [ 0, 74, 0, 77, 0, 0, 81, 0, 79, 0, 77, 0, 74, 0, 0, 72, 0, 74, 0, 77, 0, 0, 84, 0, 82, 0, 81, 0, 77, 0, 79, 0 ], NC = [ [ 62, 65, 69 ], [ 65, 69, 72 ], [ 60, 64, 67 ], [ 67, 70, 74 ] ];
  let wet = false, drops = null, street = false, tense = false, party = 0, van = 0, rails = 0, ring = 0, sunny = false, chirp = 0;
  const bell = (f, d, v, t) => {
    const o = ac.createOscillator(), m = ac.createOscillator(), g = ac.createGain();
    m.frequency.value = f * 2;
    g.gain.setValueAtTime(f * 2.2, t);
    g.gain.exponentialRampToValueAtTime(1, t + d);
    m.connect(g);
    g.connect(o.frequency);
    o.frequency.value = f;
    o.connect(env(t, v, d));
    o.start(t);
    m.start(t);
    o.stop(t + d);
    m.stop(t + d);
  };
  function night() {
    const s = beat % 16, bar = (beat >> 2) % 4, sec = (beat >> 6) % 4, step = tense ? .112 : .125;
    const b = NB[(bar * 4 + beat % 4) % 16] - (tense ? 0 : 0);
    bell(hz(b), .16, .17, next);
    if (beat % 2) tone(hz(b + 12), hz(b + 12), .06, .025, "sawtooth", next);
    if (beat % 4 === 0) {
      tone(150, 40, .13, .32, "sine", next);
    }
    if (beat % 8 === 4) {
      hiss(1900, .13, .17, "bandpass", next);
      hiss(5200, .08, .08, "highpass", next);
    }
    if (beat % 2 === 1) hiss(8200, .03, .045, "highpass", next);
    if (s === 14) hiss(7e3, .12, .05, "highpass", next);
    if (sec !== 0) {
      const n = NT[beat % 32];
      if (n) bell(hz(n), .26, .05, next);
    }
    if (sec !== 2 && (s % 4 === 2 || s % 8 === 7)) for (const n of NC[bar]) tone(hz(n), hz(n), .09, .016, "sawtooth", next);
    if (rails) {
      const c = beat % 16;
      if (c === 0 || c === 1 || c === 8 || c === 9) {
        hiss(190, .09, .3, "lowpass", next);
        tone(74, 48, .06, .1, "sine", next);
      }
      if (c % 4 === 0) hiss(120, .6, .16, "lowpass", next);
    }
    if (party > .05) {
      if (beat % 4 === 2) for (const n of NC[bar]) tone(hz(n + 12), hz(n + 12), .1, .022 * party, "triangle", next);
      if (beat % 4 === 0) hiss(300, .1, .25 * party, "lowpass", next);
    }
    if (van > .05 && next > ring) {
      ring = next + 6.5;
      [ 77, 81, 84, 81, 86, 84, 81, 0, 79, 82, 81, 79, 77 ].forEach((n, i) => {
        if (n) bell(hz(n + 12), .34, .055 * van, next + i * .2);
      });
    }
    if (sunny && next > chirp) {
      chirp = next + 4 + Math.random() * 7;
      let t = next;
      for (let i = 0; i < 4 + Math.random() * 4; i++) {
        const f = 2100 + Math.random() * 1500;
        tone(f, f * (.8 + Math.random() * .5), .07, .018, "sine", t);
        t += .09 + Math.random() * .06;
      }
    }
    beat++;
    next += step;
  }
  let bagged = false;
  const RIFF = [ 40, 0, 40, 43, 0, 40, 45, 0, 40, 0, 47, 0, 46, 45, 43, 38 ], WAIL = [ 76, 0, 0, 79, 0, 76, 0, 0, 74, 0, 76, 0, 71, 0, 0, 0, 76, 0, 79, 0, 82, 81, 79, 0, 76, 0, 74, 0, 76, 0, 88, 0 ];
  function stomp() {
    const s = beat % 16, bar = (beat >> 4) % 4, up = bar === 2 ? 5 : 0, n = RIFF[s] && RIFF[s] + up, step = .104;
    if (n) {
      for (const [k, v] of [ [ 0, .085 ], [ 7, .06 ], [ 12, .05 ] ]) tone(hz(n + k), hz(n + k) * .995, .15, v, "sawtooth", next);
      tone(hz(n - 12), hz(n - 12), .14, .16, "square", next);
    }
    if (s % 4 === 0) {
      tone(165, 38, .15, .42, "sine", next);
      hiss(240, .08, .2, "lowpass", next);
    }
    if (s % 8 === 4) for (const d of [ 0, .014, .028 ]) hiss(1700, .12, .15, "bandpass", next + d);
    if (s % 4 === 2 || s === 0) {
      tone(845, 830, .06, .035, "square", next);
      tone(562, 555, .06, .035, "square", next);
    }
    if (s % 2 === 0) hiss(8800, .03, .05, "highpass", next);
    if (bar % 2) {
      const w = WAIL[(bar === 3 ? 16 : 0) + s];
      if (w) {
        tone(hz(w) * .94, hz(w), .17, .05, "sawtooth", next);
        tone(hz(w) * .945, hz(w) * 1.005, .17, .035, "square", next);
      }
    }
    beat++;
    next += step;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const CH = {
    D: [ 50, 57, 62, 66, 69, 74 ],
    Fm: [ 54, 57, 61, 66, 69, 73 ],
    G: [ 55, 59, 62, 67, 71, 74 ],
    Gm: [ 55, 58, 62, 67, 70, 74 ],
    Bm: [ 47, 54, 59, 62, 66, 74 ],
    Em: [ 52, 59, 64, 67, 71, 74 ],
    A: [ 45, 57, 61, 64, 69, 76 ],
    Bb: [ 46, 58, 62, 65, 70, 74 ],
    C: [ 48, 60, 64, 67, 72, 76 ]
  };
  const VERSE = [ "D", "Fm", "G", "Gm", "D", "Bm", "Em", "A" ], CHORUS = [ "G", "A", "D", "Bm", "G", "Bb", "C", "D" ], PICK = [ 1, 3, 4, 5, 3, 4, 2, 5 ];
  const LEADV = [ 78, 0, 0, 76, 74, 0, 69, 0, 73, 0, 0, 74, 73, 0, 69, 0, 71, 0, 74, 0, 79, 0, 78, 74, 70, 0, 74, 0, 79, 0, 0, 77, 78, 0, 0, 76, 74, 0, 69, 0, 71, 0, 74, 0, 78, 0, 76, 74, 76, 0, 79, 0, 78, 0, 76, 0, 73, 0, 76, 0, 81, 0, 0, 0 ];
  const LEADC = [ 83, 0, 0, 81, 79, 0, 78, 79, 81, 0, 0, 79, 76, 0, 73, 0, 78, 0, 81, 0, 78, 0, 74, 0, 78, 0, 76, 0, 74, 0, 71, 0, 71, 74, 79, 0, 78, 0, 76, 0, 77, 0, 74, 0, 70, 0, 74, 0, 76, 0, 79, 0, 76, 0, 72, 0, 74, 0, 0, 0, 78, 0, 81, 0 ];
  let title = false, bus = null;
  const strings = {};
  const string = m => strings[m] ||= (() => {
    const r = 22050, len = r * 1.5 | 0, b = ac.createBuffer(1, len, r), d = b.getChannelData(0), per = r / hz(m), n = Math.floor(per - .5), fr = per - .5 - n, loop = new Float32Array(n + 1);
    let avg = 0;
    for (let i = 0; i <= n; i++) avg += loop[i] = Math.random() * 2 - 1;
    for (let i = 0; i <= n; i++) loop[i] -= avg / (n + 1);
    const keep = Math.pow(.001, per / r / 2.4);
    let old = 0;
    const line = new Float32Array(len + n + 2);
    line.set(loop);
    for (let i = 0; i < len; i++) {
      const v = line[i + 1] * (1 - fr) + line[i] * fr, w = (v + old) * .5 * keep;
      old = v;
      line[i + n + 1] = w;
      d[i] = w * Math.min(1, i / 20) * Math.min(1, (len - i) / 2e3);
    }
    return b;
  })();
  const pluck = (m, v, t, cents = 0) => {
    const s = ac.createBufferSource(), g = ac.createGain();
    s.buffer = string(m);
    s.detune && (s.detune.value = cents);
    g.gain.value = v;
    s.connect(g);
    g.connect(bus);
    s.start(t);
  };
  const lead = (m, d, v, t) => {
    const o = ac.createOscillator(), p = ac.createOscillator(), g = ac.createGain(), w = ac.createOscillator(), a = ac.createGain();
    o.type = "square";
    p.type = "triangle";
    o.frequency.value = hz(m);
    p.frequency.value = hz(m) * 1.004;
    w.frequency.value = 5.5;
    a.gain.setValueAtTime(0, t);
    a.gain.linearRampToValueAtTime(hz(m) * .008, t + .3);
    w.connect(a);
    a.connect(o.frequency);
    a.connect(p.frequency);
    g.gain.setValueAtTime(.001, t);
    g.gain.linearRampToValueAtTime(v, t + .015);
    g.gain.exponentialRampToValueAtTime(v * .55, t + d * .7);
    g.gain.linearRampToValueAtTime(1e-4, t + d);
    o.connect(g);
    p.connect(g);
    g.connect(bus);
    for (const q of [ o, p, w ]) {
      q.start(t);
      q.stop(t + d + .02);
    }
  };
  function menuTune() {
    if (!bus) {
      bus = ac.createGain();
      bus.gain.value = 1;
      bus.connect(out);
    }
    const step = .222, s = beat % 8, bar = (beat >> 3) % 8, part = (beat >> 6) % 4, big = part > 1, c = CH[(big ? CHORUS : VERSE)[bar]], t = next + (s % 2 ? .012 : 0), full = part > 0 || bar > 3, root = c[0] > 49 ? c[0] - 12 : c[0];
    const n = c[PICK[s]];
    pluck(n, .34, t, -4);
    pluck(n + (s % 4 ? 0 : 12), .2, t + .014, 6);
    if (s === 0 || big && s === 3) c.slice(1).forEach((m, i) => pluck(m, .17, t + i * .014));
    const b = [ root, 0, 0, root, 0, root + 7, root + 12, 0 ][s];
    if (b && full) {
      tone(hz(b), hz(b), .3, .2, "triangle", t);
      bell(hz(b), .16, .07, t);
    }
    if (full) {
      if (s === 0 || s === 4 || big && s === 3) tone(150, 42, .13, .3, "sine", t);
      if (s === 2 || s === 6) {
        hiss(1800, .13, .15, "bandpass", t);
        hiss(5200, .09, .07, "highpass", t);
      }
      hiss(8200, .03, s % 2 ? .045 : .025, "highpass", t);
      if (bar === 7 && s > 5) hiss(1500, .09, .13, "bandpass", t);
    }
    if (big && s % 2 === 0) hiss(9500, .07, .03, "highpass", t + .006);
    const L = big ? LEADC : LEADV, at = bar * 8 + s, m = part ? L[at] : 0;
    if (m) {
      let k = 1;
      while (k < 5 && at + k < 64 && !L[at + k]) k++;
      lead(m, k * step * .95, big ? .055 : .045, t);
    }
    beat++;
    next += step;
  }
  function music() {
    if (!on || document.hidden || ac.state !== "running") {
      if (ac) next = Math.max(next, ac.currentTime + .1);
      return;
    }
    while (next < ac.currentTime + .15) {
      if (title) {
        menuTune();
        continue;
      }
      if (street) {
        bagged ? stomp() : night();
        continue;
      }
      const b = BASS[beat % 16], n = TUNE[beat % 32];
      if (b) tone(hz(b), hz(b), .19, .13, "triangle", next);
      if (n && beat % 128 > 31) tone(hz(n), hz(n), .15, .03, "square", next);
      if (beat % 4 === 0) tone(120, 45, .1, .16, "sine", next);
      if (beat % 4 === 2) hiss(7e3, .04, .05, "highpass", next);
      if (beat % 8 === 4) hiss(1800, .09, .08, "bandpass", next);
      beat++;
      next += .125;
    }
  }
  const FX = {
    bagon: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 6; i++) hiss(3200 + i % 3 * 1400, .05, .22, "highpass", t + i * .04);
      tone(160, 34, .5, .7, "sine", t + .26);
      hiss(700, .4, .5, "lowpass", t + .26);
      for (const f of [ 82.4, 123.5, 164.8, 207.7, 329.6 ]) tone(f, f * .99, .95, .09, "sawtooth", t + .26);
      for (let i = 0; i < 6; i++) tone(500 + i * 170, 660 + i * 170, .05, .06, "square", t + .5 + i * .035);
    },
    thunder: e => {
      const t = ac.currentTime + (e.far ? .7 : 0), v = e.far ? .16 : .6;
      if (!e.far) {
        hiss(5200, .09, .5, "highpass", t);
        tone(1400, 90, .16, .16, "sawtooth", t);
      }
      for (let i = 0; i < 6; i++) hiss(260 - i * 26, .5, v * (1 - i * .13), "lowpass", t + .04 + i * .17);
      tone(70, 26, 1.1, v * .8, "sine", t + .03);
    },
    fizz: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 9; i++) hiss(4200 + i % 3 * 1500, .035, .12, "highpass", t + i * .08);
      tone(120, 240, .7, .04, "sawtooth", t);
    },
    robbed: () => {
      const t = ac.currentTime;
      hiss(1500, .1, .3, "bandpass");
      [ 784, 740, 698, 494 ].forEach((f, i) => tone(f, f * (i === 3 ? .7 : 1), i === 3 ? .34 : .09, .12, "square", t + .08 + i * .1));
    },
    clonk: () => {
      tone(1180, 1120, .09, .1, "square");
      tone(790, 740, .12, .1, "triangle");
      hiss(5200, .04, .15, "highpass");
    },
    baglow: e => {
      tone(e.n % 2 ? 990 : 1320, e.n % 2 ? 990 : 1320, .07, .13, "square");
    },
    bagoff: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 5; i++) hiss(2400 + i * 500, .07, .3, "highpass", t + i * .045);
      [ 440, 392, 330, 220 ].forEach((f, i) => tone(f, f * .9, .16, .1, "triangle", t + .2 + i * .13));
    },
    bark: () => {
      const t = ac.currentTime;
      for (const d of [ 0, .2 ]) {
        tone(300, 120, .11, .16, "sawtooth", t + d);
        tone(170, 80, .13, .16, "square", t + d);
        hiss(900, .09, .14, "bandpass", t + d);
      }
    },
    honk: () => {
      const t = ac.currentTime;
      for (const [d, f] of [ [ 0, 392 ], [ .17, 330 ], [ .36, 410 ] ]) {
        tone(f, f * .82, .12, .07, "sawtooth", t + d);
        tone(f * 1.5, f * 1.2, .1, .03, "square", t + d);
      }
    },
    rumble: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 7; i++) {
        hiss(420 + i % 2 * 260, .05, .13, "bandpass", t + i * .06);
        tone(90 + i % 2 * 30, 60, .05, .08, "square", t + i * .06);
      }
    },
    cast: () => {
      hiss(2600, .3, .16, "highpass");
      tone(700, 1900, .26, .04, "triangle");
    },
    reel: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 4; i++) tone(1500, 1300, .02, .06, "square", t + i * .033);
    },
    snap: () => {
      tone(2200, 300, .14, .14, "square");
      hiss(4e3, .1, .3, "highpass");
    },
    snag: () => {
      tone(500, 180, .2, .1, "triangle");
    },
    alarm: () => {
      for (const d of [ 0, .22, .44, .66 ]) {
        tone(880, 880, .1, .12, "square", ac.currentTime + d);
        tone(660, 660, .1, .12, "square", ac.currentTime + d + .11);
      }
    },
    screech: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 9; i++) {
        tone(2700 - i * 130 + i % 2 * 180, 2500 - i * 130, .12, .05, "sawtooth", t + i * .1);
        hiss(3400 - i * 200, .12, .12, "bandpass", t + i * .1);
      }
    },
    whistle: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 20; i++) tone(2100 - i * 75, 2030 - i * 75, .06, .09, "sine", t + i * .05);
    },
    splat8: () => {
      const t = ac.currentTime;
      hiss(700, .3, .8, "lowpass");
      tone(160, 40, .3, .7, "sine");
      tone(900, 300, .1, .25, "square");
      for (const d of [ .42, .62 ]) {
        hiss(1300, .08, .4, "bandpass", t + d);
        tone(240, 120, .08, .3, "sine", t + d);
      }
      for (let i = 0; i < 6; i++) tone(1500 + i % 3 * 260, 1500 + i % 3 * 260, .08, .06, "sine", t + .9 + i * .16);
    },
    whirr: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 4; i++) hiss(700 + i % 2 * 500, .08, .22, "bandpass", t + i * .1);
    },
    rattle9: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 6; i++) {
        tone(1500 + i * 97 % 500, 1200, .06, .07, "square", t + i * .045);
        hiss(4200, .05, .14, "highpass", t + i * .045);
      }
    },
    chant9: () => {
      const t = ac.currentTime;
      for (const d of [ 0, .22, .6, .82 ]) for (const f of [ 150, 190, 232 ]) tone(f * 1.1, f * .92, .17, .05, "sawtooth", t + d);
    },
    roar9: () => {
      const t = ac.currentTime;
      hiss(900, 1.1, .3, "bandpass", t);
      hiss(1700, .8, .16, "bandpass", t + .15);
      for (const f of [ 170, 215, 260 ]) tone(f, f * 1.3, .8, .04, "sawtooth", t);
    },
    crash7: () => {
      const t = ac.currentTime;
      tone(95, 24, .9, .8, "sine");
      hiss(420, .9, .8, "lowpass");
      for (let i = 0; i < 9; i++) {
        hiss(1200 + i * 57 % 9 * 300, .16, .4, "bandpass", t + .05 + i * .09);
        tone(900 - i * 60, 200, .1, .07, "square", t + .1 + i * .11);
      }
      for (const d of [ 1.5, 1.95, 2.5 ]) tone(1800, 1500, .12, .05, "sine", t + d);
    },
    bonk: () => {
      tone(140, 60, .22, .5, "triangle");
      tone(420, 200, .12, .2, "square");
      hiss(1400, .1, .4);
      for (const d of [ .2, .32, .44 ]) tone(1500, 1700, .09, .05, "sine", ac.currentTime + d);
    },
    munch: () => {
      for (const d of [ 0, .14, .28 ]) hiss(1200, .06, .25, "bandpass", ac.currentTime + d);
    },
    whistle: () => {
      for (const d of [ 0, .16 ]) for (let i = 0; i < 5; i++) tone(2500 + i % 2 * 260, 2600, .03, .06, "square", ac.currentTime + d + i * .026);
    },
    horn10: () => {
      const t = ac.currentTime;
      for (const [d, f] of [ [ 0, 370 ], [ .34, 294 ] ]) for (const k of [ 1, 1.26 ]) tone(f * k, f * k * .99, .3, .1, "sawtooth", t + d);
    },
    screech10: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 10; i++) hiss(180 + i % 2 * 120, .1, .4, "lowpass", t + i * .09);
    },
    baa: () => {
      const t = ac.currentTime;
      for (let i = 0; i < 9; i++) tone(330 + i % 2 * 46 - i * 6, 316 - i * 6, .055, .1, "sawtooth", t + i * .05);
    },
    bell: () => {
      for (const d of [ 0, .11, .3, .41 ]) tone(2350, 2300, .16, .09, "sine", ac.currentTime + d);
    },
    ride: () => {
      tone(240, 760, .5, .035, "sawtooth");
      tone(760, 200, .5, .03, "sawtooth", ac.currentTime + .5);
    },
    rev: () => {
      const t = ac.currentTime;
      for (const d of [ 0, .26, .52 ]) {
        tone(70, 210, .2, .16, "sawtooth", t + d);
        tone(74, 224, .2, .1, "square", t + d);
        hiss(500, .18, .16, "lowpass", t + d);
      }
    },
    zoom: () => {
      const t = ac.currentTime;
      tone(120, 330, .5, .15, "sawtooth");
      tone(330, 90, .7, .13, "sawtooth", t + .5);
      hiss(900, .9, .14, "bandpass");
    },
    cough: () => {
      const t = ac.currentTime;
      tone(95, 40, .12, .2, "sawtooth");
      hiss(400, .12, .25, "lowpass");
      tone(80, 36, .14, .16, "sawtooth", t + .16);
    },
    swing: e => hiss(e.heavy ? 700 : 1300, .09, .14),
    jump: () => tone(220, 480, .1, .06),
    land: () => hiss(200, .06, .15, "lowpass"),
    hit: e => {
      hiss(e.heavy ? 900 : 1700, e.heavy ? .16 : .09, .5);
      tone(e.heavy ? 190 : 260, 50, e.heavy ? .2 : .1, .4, "triangle");
    },
    block: () => {
      tone(620, 380, .07, .14);
      hiss(3200, .05, .16);
    },
    thud: () => tone(100, 35, .25, .5, "sine"),
    crumb: () => hiss(2400, .08, .15),
    puff: () => hiss(1e3, .2, .22),
    boom: () => {
      tone(90, 28, .45, .6, "sine");
      hiss(500, .3, .5, "lowpass");
    },
    door: () => {
      for (const d of [ 0, .12 ]) tone(1560, 1560, .16, .07, "sine", ac.currentTime + d);
    },
    special: e => {
      if (e.f?.mv?.prop !== "pizza") return tone(300, 900, .18, .11, "sawtooth");
      for (let i = 0; i < 7; i++) hiss(500 + i * 130, .05, .2, "bandpass", ac.currentTime + .16 + i * .055);
      tone(330, 620, .16, .08, "triangle", ac.currentTime + .1);
    },
    yum: e => [ 0, .07, .14, .21 ].forEach((d, i) => tone([ 523, 659, 784, 1046 ][i], [ 523, 659, 784, 1046 ][i], .1, .11, "square", ac.currentTime + d)),
    smash: () => {
      hiss(2600, .16, .4);
      hiss(600, .22, .4, "lowpass");
      tone(900, 200, .1, .1, "square");
    },
    grab: () => {
      hiss(900, .06, .25);
      tone(180, 240, .07, .12, "square");
    },
    throw: () => {
      hiss(1400, .22, .3);
      tone(300, 90, .25, .15, "sawtooth");
    },
    level: () => {
      const t = ac.currentTime + .05;
      for (const d of [ 0, .12, .24 ]) {
        tone(170, 45, .14, .42, "sine", t + d);
        hiss(1700, .1, .24, "bandpass", t + d);
      }
      for (const f of [ 146.8, 220, 293.7, 349.2 ]) {
        tone(f, f, .16, .07, "sawtooth", t + .36);
        tone(f * 1.189, f * 1.189, .9, .08, "sawtooth", t + .54);
      }
      tone(73.4, 73.4, .16, .2, "square", t + .36);
      tone(87.3, 87.3, .9, .2, "square", t + .54);
      hiss(5200, .7, .14, "highpass", t + .54);
      tone(150, 38, .3, .5, "sine", t + .54);
    },
    go: () => [ 0, .16, .32 ].forEach(d => tone(880, 880, .09, .12, "square", ac.currentTime + d)),
    gate: e => {
      if (e.boss) for (const d of [ 0, .3, .6 ]) tone(110, 104, .25, .22, "sawtooth", ac.currentTime + d);
    },
    back: () => tone(200, 800, .4, .12, "triangle"),
    lost: () => [ 392, 349, 311, 262 ].forEach((f, i) => tone(f, f * .98, .3, .13, "square", ac.currentTime + i * .22)),
    splat: () => {
      hiss(620, .2, .55, "lowpass");
      hiss(1500, .07, .25);
      tone(240, 48, .22, .32, "sine");
      tone(500, 900, .07, .07, "sine", ac.currentTime + .17);
      tone(420, 760, .06, .05, "sine", ac.currentTime + .27);
    },
    taunt: () => {
      tone(520, 700, .1, .12, "triangle");
      tone(700, 460, .18, .12, "triangle", ac.currentTime + .12);
    },
    full: () => [ 0, .08, .16 ].forEach((d, i) => tone(660 * (1 + i * .25), 660 * (1 + i * .25), .12, .1, "square", ac.currentTime + d)),
    finale: e => {
      if (e.f.def.finale.prop === "chord") {
        for (const f of [ 82.4, 123.5, 164.8, 247 ]) {
          tone(f, f * .995, 1.3, .16, "sawtooth");
          tone(f * 1.006, f, 1.1, .08, "square");
        }
        hiss(2600, .12, .3);
        return;
      }
      tone(110, 880, .6, .2, "sawtooth");
      hiss(3e3, .6, .2);
    },
    round: () => tone(392, 392, .3, .12),
    end: () => [ 523, 659, 784, 1046 ].forEach((f, i) => tone(f, f, .25, .12, "square", ac.currentTime + i * .12))
  };
  const announce = words => {
    try {
      speechSynthesis.cancel();
      if (!on || !words) return;
      const u = new SpeechSynthesisUtterance(words);
      u.lang = "en-GB";
      u.pitch = .3;
      u.rate = .85;
      speechSynthesis.speak(u);
    } catch {}
  };
  return {
    start: start,
    announce: announce,
    scene(s, t, menu = false) {
      if (street !== s && !menu || title !== menu) beat = 0;
      if (title && !menu && bus) {
        bus.gain.setTargetAtTime(0, ac.currentTime, .06);
        bus = null;
      }
      title = menu;
      street = s;
      tense = t;
    },
    party(v) {
      party = v;
    },
    bag(v) {
      if (bagged !== !!v) {
        bagged = !!v;
        beat = 0;
      }
    },
    rails(v) {
      rails = v;
    },
    rain(v) {
      if (!ac || wet === v) return;
      wet = v;
      if (v && !drops) {
        drops = ac.createGain();
        drops.gain.value = 0;
        const s = ac.createBufferSource(), f = ac.createBiquadFilter();
        s.buffer = noise;
        s.loop = true;
        f.type = "bandpass";
        f.frequency.value = 2600;
        f.Q.value = .4;
        s.connect(f);
        f.connect(drops);
        drops.connect(out);
        s.start();
      }
      if (drops) drops.gain.setTargetAtTime(v ? .035 : 0, ac.currentTime, .4);
    },
    outside(v, s) {
      van = v;
      sunny = s;
    },
    get on() {
      return on;
    },
    toggle() {
      on = !on;
      try {
        localStorage.setItem("cheeky-sound", on ? "on" : "off");
      } catch {}
      if (on) start(); else {
        ac?.suspend();
        announce("");
      }
      return on;
    },
    play(e) {
      if (on && ac && ac.state === "running" && FX[e.k]) FX[e.k](e);
    }
  };
})();
