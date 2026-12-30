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
  let street = false, tense = false, party = 0;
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
    if (party > .05) {
      if (beat % 4 === 2) for (const n of NC[bar]) tone(hz(n + 12), hz(n + 12), .1, .022 * party, "triangle", next);
      if (beat % 4 === 0) hiss(300, .1, .25 * party, "lowpass", next);
    }
    beat++;
    next += step;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function music() {
    if (!on || document.hidden || ac.state !== "running") {
      if (ac) next = Math.max(next, ac.currentTime + .1);
      return;
    }
    while (next < ac.currentTime + .15) {
      if (street) {
        night();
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
    scene(s, t) {
      if (street !== s) beat = 0;
      street = s;
      tense = t;
    },
    party(v) {
      party = v;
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
