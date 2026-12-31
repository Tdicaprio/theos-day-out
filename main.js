{
  const $ = id => document.getElementById(id), app = $("app"), view = $("view"), cx = view.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let touch = matchMedia("(pointer:coarse)").matches;
  const S = {
    mode: "street",
    screen: "menu",
    walk: 0,
    two: false,
    a: 0,
    b: 1,
    stage: 0,
    level: 0,
    paused: false
  };
  let world, street, demo = true, W = 0, H = 0, dpr = 1, scale = 1, viewW = 900, cam = 700, shake = 0, parts = [], time = 0, layers = {}, banner = null;
  const titled = () => [ "menu", "pick", "tour" ].includes(S.screen) || S.screen === "help" && demo;
  function layout() {
    const w = app.clientWidth, h = app.clientHeight, tall = w / h < 1.12;
    app.className = (S.mode === "street" ? "street " : "") + (tall ? "tall" : "wide") + (S.screen === "fight" && (!touch || S.two) ? " keyed" + (S.two ? " two" : "") : "") + (titled() ? " title" : "") + (street?.card && !demo ? " card" : "");
    W = $("arena").clientWidth;
    H = $("arena").clientHeight;
    dpr = Math.min(S.mode === "street" || titled() ? 3 : 2, devicePixelRatio || 1);
    fitCards();
    clear = null;
    if (!W || !H) return;
    view.width = W * dpr;
    view.height = H * dpr;
    if (S.mode === "street" || titled()) {
      const least = tall && S.mode === "street" && !titled() ? 212 : 232;
      P = Math.max(1, Math.floor(view.height / (tall && !titled() ? 256 : 216)));
      if (view.width / P < least) P = Math.max(1, Math.floor(view.width / least));
      if (view.width / P > 480) P = Math.ceil(view.width / 480);
      if (!titled()) {
        const fit = Math.max(.4, Math.min(.8, Math.floor((view.height / P / MD - 204) / 436 * 50) / 50));
        if (fit !== boatFit) {
          boatFit = fit;
          if (S.walk === 2 && scenery) for (const i of [ 6, 7 ]) if (scenery.seg[i]) {
            scenery.seg[i] = null;
            warm.unshift(() => stretch(i));
          }
        }
      }
      if (street && S.mode === "street") {
        street.viewW = Math.ceil(view.width / P) / MD;
        {
          const on = !tall && touch && S.screen === "fight" && !S.two, u = dpr / P / MD;
          street.padL = on ? 118 * u : 0;
          street.padR = on ? 146 * u : 0;
        }
        if (!street.pt) street.cam = street.gate ? GATES[street.gate - 1].at : 0;
        street.cam = Math.max(street.viewW / 2, Math.min(STREET_LEN - street.viewW / 2, street.cam));
      }
      return;
    }
    scale = H / 540;
    if (W / scale < 570) scale = W / 570;
    if (W / scale > 1240) scale = W / 1240;
    viewW = W / scale;
    if (world) world.maxSep = Math.min(740, viewW - 240);
  }
  new ResizeObserver(layout).observe(app);
  function newMatch() {
    world = newWorld(ROSTER[S.a], ROSTER[S.b]);
    parts = [];
    banner = null;
    layout();
  }
  function show(name) {
    S.screen = name;
    for (const p of [ "menu", "pick", "tour", "help", "done" ]) $(p).hidden = p !== name;
    const f = name === "fight";
    $("turn").hidden = !(touch && app.clientHeight > app.clientWidth);
    $("pause").hidden = !f;
    $("pad").hidden = !(f && touch && !S.two);
    $("keys").classList.toggle("show", f && (!touch || S.two));
    Sound.scene(S.mode === "street", false, titled());
    S.paused = name === "help" && !demo;
    releaseAll();
    layout();
    if (!f) {
      const p = $(name);
      point(p.querySelector(".keep") || p.querySelector(".go"));
      p.scrollTop = 0;
    }
  }
  const rows = () => [ ...$(S.screen)?.querySelectorAll("button") || [] ].filter(b => b.offsetWidth);
  function point(b) {
    document.querySelectorAll(".cur").forEach(o => o.classList.remove("cur"));
    if (b) {
      b.classList.add("cur");
      b.focus({
        preventScroll: true
      });
    }
  }
  addEventListener("pointermove", e => {
    const b = e.target.closest?.(".panel button");
    if (b && e.pointerType === "mouse" && !b.classList.contains("cur")) point(b);
  });
  addEventListener("focusin", e => {
    const b = e.target.closest?.(".panel button");
    if (b && !b.classList.contains("cur")) point(b);
  });
  function newWalk(gate, keep) {
    S.mode = "street";
    street = newStreet(ROSTER[0], S.level, 600, gate, keep);
    if (demo) street.items = [];
    parts = [];
    banner = null;
    layout();
  }
  function toMenu() {
    nextSnack();
    demo = true;
    newWalk(0);
    show("menu");
  }
  function toStreet(gate = 0, keep) {
    demo = false;
    newWalk(gate, keep);
    if (!gate) {
      street.card = 1;
      Sound.start();
      Sound.announce(`Level ${WALKS.indexOf(WALK) + 1}. ${WALK.name}.`);
    }
    $("keys").innerHTML = keyGuide();
    show("fight");
    document.activeElement?.blur();
  }
  function toTour() {
    S.two = false;
    demo = true;
    setTour(S.walk);
    setLevel(S.level);
    show("tour");
  }
  const TOURS = [ [ "Get to Woks Cooking", "You have come to Kirkby for an explore. It is dinnertime, you are starving, and half the town is outside the pub, between you and your chips." ], [ "Find the Towny", "Chips done, now see the sights. Up James Holt Avenue, over the bumps on Holt Way, and keep your head down going past St Chad's." ], [ "Visit Billy Whizz", "Everyone says go and see him. Past the Kirkby Suite, the bus station and the shops, just behind the elephant in the boat." ], [ "Get some messages", "That is shopping, if you are not from round here. Last hour at Kirkby Market, one bag for life left, and every old lady wants it." ], [ "Lose the footy lads", "Your short cut went over their pitch. Now you are lost, the sun is going down, and there is a goat." ] ];
  TOURS.push(...WALKS.slice(TOURS.length).map(w => w.tour));
  function goWalk(n) {
    if (WALKS.indexOf(WALK) !== n) {
      setWalk(n);
      MAP = MAPS[n];
      scenery = null;
      for (const k in SETS) SETS[k].art = {};
      warmUp();
    }
    S.walk = n;
  }
  function setTour(n) {
    goWalk((n + WALKS.length) % WALKS.length);
    newWalk(0);
    $("tourLevel").querySelector("em").textContent = `${S.walk + 1} of ${WALKS.length}`;
    $("tourT").textContent = TOURS[S.walk][0];
    $("tourP").textContent = `Level ${S.walk + 1}: ${WALK.name}. ${TOURS[S.walk][1]}`;
  }
  function toFight() {
    S.mode = "versus";
    demo = false;
    newMatch();
    $("keys").innerHTML = keyGuide();
    show("fight");
    document.activeElement?.blur();
  }
  const caps = (keys, what) => `<span>${keys.split(" ").map(k => `<kbd>${k}</kbd>`).join("")}${what}</span>`;
  const keyGuide = () => S.two ? caps("W A S D", "Move") + caps("F", "Punch") + caps("G", "Kick") + caps("H", "Special") + caps("T", "Cheek") + "<i></i>" + caps("← ↑ ↓ →", "Move") + caps("J", "Punch") + caps("K", "Kick") + caps("L", "Special") + caps("I", "Cheek") : caps("W A S D", "Move") + caps("J", "Punch") + caps("K", "Kick") + (S.mode === "street" ? caps("L", "Throw") : "") + caps("U", "Special") + caps("I", "Cheek") + caps("Space", "Jump") + caps("Enter", "Pause");
  function help(title) {
    const d = demo ? null : ROSTER[S.a];
    $("helpT").textContent = title;
    $("ok").textContent = demo ? "Got it" : "Back to the fight";
    $("quit").hidden = demo;
    const rows = S.mode === "street" ? [ [ "Move", touch ? "Put your left thumb down anywhere on the left. Up and down walk you across the pavement." : "W A S D, or the arrow keys. W and S walk you across the pavement." ], [ "Punch", `${touch ? "Tap or hold" : "J, tap or hold"}. Quick and short. Four in a row ends in a big kick. Also picks up anything worth swinging.` ], [ "Kick", `${touch ? "" : "K. "}Slower but longer, and shoves them back. Kick after a punch lands to floor them.` ], [ "Jump", `${touch ? "Flick the stick up, or tap it. " : "Space. "}Then kick for a flying kick, or punch on the way down.` ], [ "Special", `${touch ? "" : "U. "}Throws a slice of pizza. If you are crowded, it swings the mic stand instead.` ], [ "Cheek", `${touch ? "" : "I. "}Wind them up to fill the bar. Full bar: press again for a power chord.` ], ...touch ? [] : [ [ "Throw", "L. Grabs whoever is next to you and launches them. Hold A or D to pick which way they go. Bosses, big lads and old ladies only get a shove." ] ], [ "Grab", `Walk into someone to hold on to them. Punch to knee them, ${touch ? "kick" : "L or kick"} to throw them at their mates.` ], [ "Food", "Smash bins and crates, or kick a wheelie bin to send it into them. Every level has its own food: a snack helps a bit, something hot helps a lot, and a proper meal fixes everything." ], [ "Socks", "You have three, and they are your lives. Get knocked out and somebody robs one. Lose the lot and the level starts again. There is a spare hidden on every level, so smash everything." ], [ "Paper bag", "There is one somewhere on every level, never in the same place twice. Walk over it. Stand well back." ], [ "Honest", "Everyone in this is made up. Except Theo. Sadly." ] ] : [ ...touch && !S.two ? [ [ "Move", "Slide your thumb on the left pad. Up jumps, down crouches." ] ] : S.two && !demo ? [ [ "Player 1", "WASD, with F punch, G kick, H special, T cheek" ], [ "Player 2", "Arrows, with J punch, K kick, L special, I cheek" ] ] : [ [ "Move", "A and D, or the arrow keys. Space or W jumps, S crouches." ], [ "Attack", "J punch, K kick, U special, I cheek" ] ], [ "Block", "Hold away from your rival. Crouch to stop low kicks, stand to stop jump attacks." ], [ "Special", d ? `${d.s1.name}. Hold towards your rival for ${d.s2.name}.` : "Each fighter has two. Press it alone for one, or hold towards your rival for the other." ], [ "Cheek", `Taunt to fill your Cheek bar. You are wide open while you do it. When the bar is full, press it again for ${d ? d.finale.name : "your big finish"}.` ], [ "Combo", "Punch, then kick, then special. Press the next as each one lands." ] ];
    $("moves").innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
    show("help");
  }
  const LEVELS = [ "Gentle", "Lively", "Ruthless" ], HUES = {
    theo: "#2449db",
    dunk: "#db2424",
    nettle: "#008a6d",
    nan: "#b6246d"
  };
  const setLevel = n => {
    S.level = n;
    for (const id of [ "tourLv", "level" ]) $(id).querySelector("em").textContent = LEVELS[n];
  };
  const setPlace = n => {
    S.stage = n;
    $("place").querySelector("em").textContent = STAGES[n].name;
  };
  function card(r, box) {
    box.fighter = r;
    box.innerHTML = `<span class="night"></span><span class="art"><canvas></canvas></span><span class="slab" style="--c:${HUES[r.id] || "#6d49b6"}"></span><span class="txt big"><b>${r.name}</b>${[ "Range", "Speed", "Power" ].map((s, i) => `${s}<i data-n="${r.stars[i]}" role="img" aria-label="${r.stars[i]} out of 3"></i>`).join("")}</span>`;
  }
  function fitCards() {
    for (const box of document.querySelectorAll(".fc")) {
      const art = box.querySelector("canvas"), high = Math.round((art?.parentNode.offsetHeight || 0) * dpr);
      if (!high) continue;
      const k = Math.max(1, Math.round(high / 112)), v = cardArt(box.fighter, Math.floor(high / k));
      art.width = v.width;
      art.height = v.height;
      art.getContext("2d").drawImage(v, 0, 0);
      art.style.width = v.width * k / dpr + "px";
      art.style.height = v.height * k / dpr + "px";
      art.style.left = Math.round((box.offsetWidth * dpr - v.width * k) / 2) / dpr + "px";
    }
  }
  let turn = 0;
  function buildPick() {
    $("cast").innerHTML = ROSTER.map(() => '<button class="fc"></button>').join("");
    [ ...$("cast").children ].forEach((b, i) => {
      card(ROSTER[i], b);
      b.onclick = () => {
        Sound.start();
        if (turn === 1) {
          S.b = i;
          turn = 2;
        } else {
          S.a = i;
          turn = 1;
        }
        pickChanged();
        point(turn === 2 ? $("fight") : $("cast").children[S.b]);
      };
    });
    $("card").className = "fc";
    card(ROSTER[0], $("card"));
  }
  function pickChanged() {
    [ ...$("cast").children ].forEach((b, i) => {
      b.querySelectorAll(".tag").forEach(t => t.remove());
      b.classList.toggle("keep", i === S.a);
      if (turn > 0 && i === S.a) b.insertAdjacentHTML("beforeend", `<span class="tag a">${S.two ? "P1" : "You"}</span>`);
      if (turn > 1 && i === S.b) b.insertAdjacentHTML("beforeend", `<span class="tag b">${S.two ? "P2" : "Them"}</span>`);
    });
    $("pickT").textContent = turn === 2 ? "Ready?" : S.two ? `Player ${turn + 1}, pick` : turn ? "Who are you fighting?" : "Pick your fighter";
    $("pickI").textContent = turn === 2 ? `${ROSTER[S.a].name} v ${ROSTER[S.b].name}` : "";
    $("fight").style.opacity = turn === 2 ? "" : .55;
    $("level").hidden = S.two;
    setLevel(S.level);
    setPlace(S.stage);
  }
  function toPick(two) {
    S.mode = "versus";
    S.two = two;
    demo = true;
    turn = 0;
    world ||= newWorld(ROSTER[S.a], ROSTER[S.b]);
    pickChanged();
    show("pick");
  }
  $("two").hidden = touch;
  for (const k of [ "pointerup", "click", "keydown" ]) addEventListener(k, e => {
    if (titled() && !e.target.closest?.("#sound")) Sound.start();
  }, true);
  const tap = (id, fn) => $(id).onclick = e => {
    Sound.start();
    fn(e);
  };
  const way = e => {
    const r = e.currentTarget.querySelector("em").getBoundingClientRect();
    return e.detail && e.clientX > r.left - 36 && e.clientX < r.left + r.width / 2 ? -1 : 1;
  };
  tap("walk", toTour);
  tap("tourLevel", e => setTour(S.walk + way(e)));
  tap("tourBack", toMenu);
  tap("tourGo", () => toStreet());
  for (const id of [ "tourLv", "level" ]) tap(id, e => setLevel((S.level + way(e) + 3) % 3));
  tap("place", e => setPlace((S.stage + way(e) + STAGES.length) % STAGES.length));
  tap("one", () => toPick(false));
  tap("two", () => toPick(true));
  tap("how", () => help("How to play"));
  tap("back", toMenu);
  tap("swear", () => {
    SWEAR = !SWEAR;
    try {
      localStorage.setItem("cheeky-swear", SWEAR ? "on" : "off");
    } catch {}
    $("swear").lastChild.textContent = SWEAR ? "On" : "Off";
  });
  $("swear").lastChild.textContent = SWEAR ? "On" : "Off";
  tap("sound", () => {
    $("sound").lastChild.textContent = Sound.toggle() ? "On" : "Off";
  });
  tap("fight", () => {
    if (turn < 2) return point($("cast").children[turn ? S.b : S.a]);
    toFight();
  });
  tap("again", () => S.mode === "versus" ? toFight() : street.phase === "lost" ? toStreet() : WALKS[S.walk + 1] ? (goWalk(S.walk + 1), 
  toStreet()) : toTour());
  tap("change", () => S.mode === "street" ? toMenu() : toPick(S.two));
  tap("quit", toMenu);
  tap("ok", () => demo ? show("menu") : show("fight"));
  tap("pause", () => help("Paused"));
  $("sound").lastChild.textContent = Sound.on ? "On" : "Off";
  const held = {}, pad = {
    l: 0,
    r: 0,
    u: 0,
    d: 0
  };
  const P1 = {
    KeyW: "u",
    KeyA: "l",
    KeyS: "d",
    KeyD: "r",
    KeyF: "jab",
    KeyG: "kick",
    KeyH: "sp",
    KeyT: "ck"
  };
  const P2 = {
    ArrowLeft: "l",
    ArrowRight: "r",
    ArrowUp: "u",
    ArrowDown: "d",
    KeyJ: "jab",
    KeyK: "kick",
    KeyL: "sp",
    KeyI: "ck"
  };
  const SOLO = {
    ArrowLeft: "l",
    ArrowRight: "r",
    ArrowUp: "u",
    ArrowDown: "d",
    KeyW: "u",
    KeyA: "l",
    KeyS: "d",
    KeyD: "r",
    KeyJ: "jab",
    KeyK: "kick",
    KeyL: "thr",
    KeyU: "sp",
    KeyI: "ck",
    Space: "jump",
    KeyZ: "jab",
    KeyX: "kick",
    KeyC: "thr",
    KeyV: "sp",
    KeyB: "ck"
  };
  const MENU = {
    KeyW: "ArrowUp",
    KeyA: "ArrowLeft",
    KeyS: "ArrowDown",
    KeyD: "ArrowRight",
    KeyJ: "Enter"
  };
  const punchKeys = () => !S.two && (held.KeyJ || held.KeyZ);
  function releaseAll() {
    holdHit = false;
    for (const k in held) held[k] = 0;
    settleStick();
    thumbs.clear();
    lit();
  }
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const on = S.screen === "fight", code = on ? e.code : MENU[e.code] || e.code, arrow = code.startsWith("Arrow");
    if (arrow || on && e.code === "Space") e.preventDefault();
    if (e.code === "Escape" && !e.repeat) {
      if (on) help("Paused"); else if (S.screen === "help") $("ok").click(); else if (S.screen === "pick" || S.screen === "tour") toMenu();
      return;
    }
    if (!on) {
      const list = rows(), at = list.indexOf(document.querySelector(".cur")), b = list[at];
      if (!list.length) return;
      if (arrow) {
        const side = code === "ArrowRight" ? 1 : code === "ArrowLeft" ? -1 : 0, step = side || (code === "ArrowDown" ? 1 : -1), fc = list.filter(o => o.classList.contains("fc")), k = fc.indexOf(b);
        if (side && S.screen === "tour" && b?.id !== "tourLv") {
          if (!e.repeat) setTour(S.walk + side);
        } else if (side && b?.querySelector("em")) {
          const n = b.id === "place" ? STAGES.length : 3;
          if (b.id === "place") setPlace((S.stage + side + n) % n); else if (b.id === "sound" || b.id === "swear") b.click(); else setLevel((S.level + side + n) % n);
        } else if (k >= 0) point(side ? fc[(k + side + fc.length) % fc.length] : step > 0 ? $("fight") : $("back")); else if (fc.length && !side && (step < 0 && b.id === "fight" || step > 0 && at === list.length - 1)) point(fc[turn === 1 ? S.b : S.a]); else if (!side) point(list[at < 0 ? 0 : (at + step + list.length) % list.length]); else if (side && $("help").contains(b)) $("help").scrollTop += side * 60;
      } else if ((code === "Enter" || code === "Space") && b) {
        e.preventDefault();
        if (!e.repeat) b.click();
      }
      return;
    }
    if (e.code === "Enter" || e.code === "NumpadEnter") {
      e.preventDefault();
      if (!e.repeat) help("Paused");
      return;
    }
    const a = S.two ? P1[e.code] : SOLO[e.code], b = S.two && P2[e.code];
    if (!a && !b) return;
    e.preventDefault();
    if (touch) {
      touch = false;
      show("fight");
    }
    Sound.start();
    if (e.repeat) return;
    held[e.code] = 1;
    const act = a || b;
    if ((act === "jump" || act === "thr") && S.mode === "versus") return;
    if (act.length > 1) press(S.mode === "street" ? street.hero : world.f[b ? 1 : 0], act);
  });
  addEventListener("keyup", e => {
    held[e.code] = 0;
  });
  addEventListener("blur", releaseAll);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && S.screen === "fight") help("Paused");
  });
  const solo = () => {
    const o = read(SOLO);
    if (S.mode === "versus" && held.Space) o.u = 1;
    return o;
  };
  const read = map => {
    const o = {
      l: 0,
      r: 0,
      u: 0,
      d: 0
    };
    for (const k in map) if (held[k] && map[k].length === 1) o[map[k]] = 1;
    return o;
  };
  const both = (a, b) => ({
    l: a.l | b.l,
    r: a.r | b.r,
    u: a.u | b.u,
    d: a.d | b.d
  });
  let stickId = null, holdHit = false, home = [ 0, 0 ], down = null, trail = [];
  const stick = $("stick"), base = $("base"), REACH = 44, me = () => S.mode === "street" ? street.hero : world.f[0];
  const jumpNow = () => {
    if (S.mode === "street") press(street.hero, "jump");
  };
  function steer(e) {
    let x = e.clientX - home[0], y = e.clientY - home[1];
    const d = Math.hypot(x, y), a = Math.atan2(y, x), far = d > REACH * .28;
    if (d > REACH) {
      const k = 1 - REACH / d;
      home[0] += x * k;
      home[1] += y * k;
      x -= x * k;
      y -= y * k;
    }
    pad.r = far && Math.cos(a) > .42 ? 1 : 0;
    pad.l = far && Math.cos(a) < -.42 ? 1 : 0;
    pad.u = far && Math.sin(a) < -.55 ? 1 : 0;
    pad.d = far && Math.sin(a) > .5 ? 1 : 0;
    const t = e.timeStamp;
    trail.push([ t, e.clientX, e.clientY ]);
    while (trail.length > 2 && t - trail[0][0] > 60) trail.shift();
    const [t0, x0, y0] = trail[0], up = y0 - e.clientY;
    if (!down.up && t - t0 < 75 && up > 24 && up > Math.abs(e.clientX - x0) * .8) {
      down.up = 1;
      jumpNow();
    }
    if (e.clientY - down.top > 14) {
      down.up = 0;
      down.top = e.clientY;
    }
    down.top = Math.min(down.top, e.clientY);
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9) down.moved = 1;
    const r = stick.getBoundingClientRect(), b = base.offsetWidth / 2;
    base.style.transform = `translate(${home[0] - r.left - base.offsetLeft - b}px,${home[1] - r.top - base.offsetTop - b}px)`;
    $("nub").style.transform = `translate(${x * .72}px,${y * .72}px)`;
  }
  const settleStick = () => {
    stickId = null;
    pad.l = pad.r = pad.u = pad.d = 0;
    $("nub").style.transform = base.style.transform = "";
  };
  stick.onpointerdown = e => {
    e.preventDefault();
    if (stickId !== null) return;
    Sound.start();
    stickId = e.pointerId;
    try {
      stick.setPointerCapture(stickId);
    } catch {}
    const r = base.getBoundingClientRect(), cx0 = r.left + r.width / 2, cy0 = r.top + r.height / 2;
    home = Math.hypot(e.clientX - cx0, e.clientY - cy0) < r.width * .55 ? [ cx0, cy0 ] : [ e.clientX, e.clientY ];
    trail = [];
    down = {
      x: e.clientX,
      y: e.clientY,
      top: e.clientY,
      t: e.timeStamp,
      up: 0,
      moved: 0
    };
    steer(e);
  };
  stick.onpointermove = e => {
    if (e.pointerId === stickId) steer(e);
  };
  stick.onpointerup = e => {
    if (e.pointerId !== stickId) return;
    if (!down.moved && !down.up && e.timeStamp - down.t < 190) jumpNow();
    settleStick();
  };
  stick.onpointercancel = stick.onlostpointercapture = e => {
    if (e.pointerId === stickId) settleStick();
  };
  const btns = $("btns"), thumbs = new Map;
  const under = e => {
    let best = null, gap = 17;
    for (const b of btns.children) {
      const r = b.getBoundingClientRect();
      if (!r.width) continue;
      const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) - r.width / 2;
      if (d < gap) {
        gap = d;
        best = b;
      }
    }
    return best;
  };
  const lit = () => {
    const on = new Set(thumbs.values());
    for (const b of btns.children) b.classList.toggle("on", on.has(b));
    holdHit = [ ...on ].some(b => b?.dataset.b === "jab");
  };
  const thumb = (e, first) => {
    const b = under(e), was = thumbs.get(e.pointerId);
    if (b === was && !first || !b && !first) return;
    thumbs.set(e.pointerId, b);
    lit();
    if (b) press(me(), b.dataset.b);
  };
  btns.onpointerdown = e => {
    e.preventDefault();
    Sound.start();
    try {
      btns.setPointerCapture(e.pointerId);
    } catch {}
    thumb(e, true);
  };
  btns.onpointermove = e => {
    if (thumbs.has(e.pointerId)) thumb(e);
  };
  btns.onpointerup = btns.onpointercancel = btns.onlostpointercapture = e => {
    if (thumbs.delete(e.pointerId)) lit();
  };
  for (const id of [ "pad", "arena" ]) $(id).addEventListener("touchstart", e => {
    if (!e.target.closest("button")) e.preventDefault();
  }, {
    passive: false
  });
  addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && !touch) {
      touch = true;
      if (S.screen === "fight") show("fight");
    }
  }, true);
  document.addEventListener("contextmenu", e => {
    if (S.screen === "fight") e.preventDefault();
  });
  for (const k of [ "pointerdown", "keydown" ]) addEventListener(k, () => {
    if (street?.card > 20 && !demo && S.screen === "fight") {
      street.card = Math.max(street.card, CARD - 10);
      Sound.announce("");
    }
  }, true);
  const burst = (x, y, n, cols, sp, r) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = sp * (.3 + Math.random());
      parts.push({
        x: x,
        y: y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 1.5,
        r: r * (.5 + Math.random()),
        col: cols[i % cols.length],
        life: 1,
        d: .03 + Math.random() * .03
      });
    }
  };
  const WORDS = [ "Oof", "Wallop", "Bosh", "Biff", "Clonk", "Thwack" ];
  function events() {
    const cur = S.mode === "street" ? street : world;
    for (const e of cur.ev) {
      const gy = FLOOR + (e.z || 0);
      if (!demo) Sound.play(e);
      const y = e.y + FLOOR;
      if (e.k === "hit") {
        parts.push({
          star: 1,
          x: e.x,
          y: y,
          r: e.heavy ? 52 : 32,
          life: 1,
          d: .09,
          col: "#fff"
        });
        burst(e.x, y, e.heavy ? 12 : 6, [ "#ffc145", "#fff4dc", "#ef3e36" ], e.heavy ? 9 : 6, 6);
        if (e.heavy) {
          shake = 11;
          if (Math.random() < .55) parts.push({
            word: WORDS[Math.random() * WORDS.length | 0],
            x: e.x,
            y: y - 40,
            life: 1,
            d: .022,
            vy: -1.2,
            vx: 0,
            r: 34,
            col: "#ffc145"
          });
        } else shake = Math.max(shake, 4);
        if (e.combo > 1) {
          e.a.show = e.combo;
          e.a.showT = 70;
        }
      }
      if (e.k === "block") burst(e.x, y, 7, [ "#8fe0d2", "#fff" ], 5, 5);
      if (e.k === "puff") burst(e.x, y, 18, [ "#fff4dc", "#cfe8e2" ], 6, 15);
      if (e.k === "splat") {
        parts.push({
          goo: e.floor ? "puddle" : "splat",
          x: e.x,
          y: e.floor ? y + 6 : y,
          vx: 0,
          vy: e.floor ? 0 : .5,
          life: e.floor ? 1.6 : 1,
          d: e.floor ? .014 : .035
        });
        burst(e.x, y, 12, [ "#ffc145", "#ffe9a8", "#ef3e36" ], 6, 5);
      }
      if (e.k === "crumb") burst(e.x, y, 8, SHRED[e.prop] ? SHRED[e.prop] : e.prop === "book" ? [ "#2449db", "#ffffff" ] : e.prop === "stool" ? [ "#db9249", "#db0000" ] : e.prop === "mower" ? [ "#db0000", "#b6b6db", "#6db649" ] : e.prop === "form" ? [ "#ffffff", "#b6b6db" ] : e.prop === "yarn" ? [ "#db49b6", "#ffb6db" ] : e.prop === "cabbage" ? [ "#6db649", "#dbffb6" ] : e.prop === "peas" ? [ "#6db649", "#b6b6db", "#246d49" ] : e.prop === "card" ? [ "#db0000", "#ff6d92" ] : e.prop === "footy" ? [ "#ffffff", "#24243f" ] : [ "stud", "binbag", "tyre" ].includes(e.prop) ? [ "#24243f", "#92b6ff" ] : e.prop === "sponge" ? [ "#ffdb49", "#ffffff" ] : e.prop === "rocket" ? [ "#ff4992", "#ffdb49", "#6db6ff", "#ffffff" ] : e.prop === "feed" ? [ "#ffdb49", "#92b6ff" ] : e.prop === "spanner" ? [ "#92b6ff", "#ffffff" ] : e.prop === "milk" ? [ "#ffffff", "#b6dbff" ] : e.prop === "parcel" ? [ "#db9249", "#ffdb92" ] : e.prop === "number" ? [ "#ff6d92", "#ffffff" ] : e.prop === "spud" ? [ "#db9249", "#ffdb92" ] : e.prop === "egg" ? [ "#fff4dc", "#ffc145" ] : e.prop === "biscuit" ? [ "#dd9a4e", "#8a5426" ] : e.prop === "pie" ? [ "#dd9a4e", "#ffe9a8", "#c3ccd3" ] : e.prop === "sausage" ? [ "#b0502c", "#ff8a5a" ] : e.prop === "kebab" ? [ "#b0582e", "#7cb83a", "#fff4dc" ] : e.prop === "jar" ? [ "#c9304e", "#fff4dc" ] : [ "#4f8f3a", "#a5d070" ], 4, 5);
      if (e.k === "boom") {
        shake = 13;
        burst(e.x, gy - 10, 22, [ "#b0582e", "#e89a5a", "#7cb83a", "#fff4dc" ], 10, 7);
        for (const s of [ -1, 1 ]) for (const n of [ 1, 2 ]) parts.push({
          x: e.x + s * 26 * n,
          y: gy + 2,
          vx: s * 3 * n,
          vy: -.6,
          r: 14,
          life: .8,
          d: .035,
          col: "#f7dcbb"
        });
      }
      if (e.k === "land" || e.k === "thud" || e.k === "jump") {
        for (const s of [ -1, 1 ]) parts.push({
          x: e.x + s * 16,
          y: gy + 4,
          vx: s * 2.4,
          vy: -.6,
          r: e.k === "thud" ? 13 : 8,
          life: .7,
          d: .035,
          col: "#f7dcbb"
        });
        if (e.k === "thud") shake = 9;
      }
      if (e.k === "full") parts.push({
        word: "Full of cheek",
        x: e.f.x,
        y: FLOOR + (e.f.z || 0) - 250,
        life: 1.3,
        d: .018,
        vx: 0,
        vy: -.6,
        r: 30,
        col: "#fff4dc"
      });
      if (e.k === "finale") {
        banner = {
          f: e.f,
          name: e.name,
          t: 50
        };
      }
      if (e.k === "bagon") {
        banner = {
          f: e.f,
          name: e.name,
          t: 74,
          tall: 1
        };
        shake = 22;
        for (const r of [ 90, 60, 32 ]) parts.push({
          star: 1,
          x: e.x,
          y: y,
          r: r,
          life: 1.2,
          d: .05,
          col: "#fff"
        });
        burst(e.x, y, 26, [ "#ffdb49", "#ffffff", "#db9249", "#db0000" ], 13, 8);
        if (!demo) Sound.announce(e.name + "!");
      }
      if (e.k === "robbed") {
        parts.push({
          star: 1,
          x: e.x,
          y: y,
          r: 32,
          life: 1,
          d: .1,
          col: "#fff"
        }, {
          word: "Sock robbed",
          x: e.x,
          y: y - 190,
          life: 1.3,
          d: .018,
          vx: 0,
          vy: -.5,
          r: 30,
          col: "#ff6d92"
        });
      }
      if (e.k === "clonk") {
        parts.push({
          star: 1,
          x: e.x,
          y: y,
          r: 32,
          life: 1,
          d: .13,
          col: "#fff"
        });
        burst(e.x, y, 5, [ "#ffdb49", "#ffffff" ], 6, 4);
      }
      if (e.k === "baglow") parts.push({
        word: String(e.n),
        x: cur.hero.x,
        y: FLOOR + cur.hero.z + cur.hero.y - 270,
        life: 1,
        d: .022,
        vx: 0,
        vy: -.5,
        r: 30,
        col: "#ffdb49"
      });
      if (e.k === "bagoff") burst(e.x, y, 24, [ "#db9249", "#ffffdb", "#924949" ], 7, 8);
      if (e.k === "round" && !demo) $("say").textContent = "Round " + world.round;
      if (e.k === "over") matchOver();
      if (e.k === "smash") {
        burst(e.x, y, 16, SHRED[e.kind] ? SHRED[e.kind] : e.kind === "crate" ? [ "#c9303e", "#7fd070", "#ff8a7a" ] : e.kind === "brolly" ? [ "#2f74c9", "#fff4dc" ] : e.kind === "sign" ? [ "#ffc145", "#1a1226" ] : e.kind === "cue" ? [ "#e8b060", "#7a1020" ] : e.kind === "churn" ? [ "#2f74c9", "#ffffff", "#92dbff" ] : e.kind === "tray" ? [ "#246d49", "#e8b060" ] : e.kind === "log" ? [ "#924924", "#dba46a", "#6db649" ] : [ "rake", "mop" ].includes(e.kind) ? [ "#ffb600", "#b6b6db" ] : e.kind === "loaf" ? [ "#ffb600", "#fff4dc" ] : e.kind === "fish" ? [ "#b6b6db", "#49496d" ] : e.kind === "clipboard" ? [ "#ffb600", "#ffffff" ] : e.kind === "carpet" ? [ "#b62449", "#ffb600" ] : e.kind === "kitbag" ? [ "#246ddb", "#ffffff" ] : e.kind === "pallet" ? [ "#db9249", "#924949" ] : e.kind === "hay" ? [ "#ffdb49", "#db9249" ] : e.kind === "drum" ? [ "#ff6d24", "#ffdb49", "#b64924" ] : e.kind === "telly" ? [ "#6db6ff", "#924949", "#ffffff" ] : e.kind === "sofa" ? [ "#6ddbb6", "#2f8a6d", "#ffffdb" ] : e.kind === "torch" ? [ "#db2449", "#ffffb6" ] : e.kind === "pole" ? [ "#92b6ff", "#ffb600" ] : [ "trough", "exhaust" ].includes(e.kind) ? [ "#92b6ff", "#49496d", "#ffdb49" ] : e.kind === "flag" ? [ "#ffdb49", "#db0000" ] : e.kind === "steel" ? [ "#b6b6db", "#49496d" ] : e.kind === "ebike" ? [ "#ffdb49", "#b6b6db", "#24243f" ] : e.kind === "scram" ? [ "#49db24", "#b6b6db", "#24243f" ] : e.kind === "aboard" ? [ "#24243f", "#db9249", "#ffffff" ] : e.kind === "basket" ? [ "#ff6db6", "#3c8ce8", "#ffb649" ] : e.kind === "stall" ? [ "#db4900", "#7cb83a", "#ffdb49" ] : e.kind === "ball" ? [ "#ffffff", "#24243f" ] : e.kind === "cone" ? [ "#ff6d24", "#ffffff" ] : [ WHEELIE[e.kind], shade(WHEELIE[e.kind], .4), "#c3ccd3" ], 8, 7);
        shake = 5;
      }
      if (e.k === "yum") {
        burst(e.x, y, 10, [ "#7dff8a", "#fff" ], 4, 5);
        parts.push({
          word: {
            sockset: "All your socks back",
            egg10: "Pickled egg",
            finger10: "Fish finger butty",
            trifle10: "Whole trifle",
            crumpet: "Buttered crumpets",
            eggbanjo: "Fried egg butty",
            pancakes: "Stack of pancakes",
            whack: "Mug of pea whack",
            nelly: "Wet nelly",
            lasagne: "Whole lasagne",
            chips: "Chips",
            butty: "Sausage butty",
            pizza: "Whole pizza",
            tea: "Cup of tea",
            roll: "Sausage roll",
            fry: "All-day breakfast",
            donut: "Hot doughnuts",
            jacket: "Jacket spud",
            scouse: "Bowl of scouse",
            bag: "Dinner is sorted",
            pie: "Floor pie",
            trim: "Short back and sides",
            strawbs: "Bowl of strawberries",
            toastie: "Cheese toastie",
            roast: "Roast dinner",
            messages: "Messages sorted",
            sarnie: "Somebody's sarnie",
            mealdeal: "Meal deal",
            noodles: "Pot of noodles",
            crisps: "Bag of crisps",
            pasty: "Hot pasty",
            saltpep: "Salt and pepper chicken",
            oranges: "Half time oranges",
            burger: "Cheeseburger",
            curry: "Curry, half and half",
            sock: "Got a sock back",
            spare: "Spare sock"
          }[e.kind],
          x: e.x,
          y: y - 60,
          life: 1.2,
          d: .018,
          vx: 0,
          vy: -.8,
          r: 30,
          col: "#7dff8a"
        });
      }
      if (e.k === "bonk") {
        shake = 16;
        parts.push({
          star: 1,
          x: e.x,
          y: y,
          r: 60,
          life: 1,
          d: .06,
          col: "#fff"
        }, {
          word: e.n > 1 ? "DOUBLE BONK" : "BONK",
          x: e.x + (e.off || 0),
          y: y - (e.off ? 20 : 70),
          life: 1.3,
          d: .018,
          vx: 0,
          vy: -.8,
          r: 34,
          col: "#ffdb49"
        });
        burst(e.x, y, 16, [ "#ffdb49", "#ffffff", "#db9249" ], 8, 7);
      }
      if (e.k === "munch") {
        burst(e.x, y, 10, [ "#ffdb49", "#db0000" ], 4, 5);
        parts.push({
          word: "Munch",
          x: e.x,
          y: y - 40,
          life: 1,
          d: .02,
          vx: 0,
          vy: -.8,
          r: 30,
          col: "#ffdb49"
        });
      }
      if (e.k === "dip") {
        parts.push({
          word: "Minus 20p",
          x: e.x,
          y: y,
          life: 1.3,
          d: .018,
          vx: 0,
          vy: -.9,
          r: 30,
          col: "#ffdb49"
        });
        burst(e.x, y + 60, 6, [ "#ffdb49", "#ffffff" ], 4, 4);
      }
      if (e.k === "tug") {
        parts.push({
          star: 1,
          x: e.x,
          y: gy - 130,
          r: 32,
          life: 1,
          d: .12,
          col: "#fff"
        });
        shake = 5;
      }
      if (e.k === "sip") {
        burst(e.x, y, 8, [ "#b62449", "#ff6d92" ], 4, 5);
        parts.push({
          word: "Glug",
          x: e.x,
          y: y - 40,
          life: 1,
          d: .022,
          vx: 0,
          vy: -.8,
          r: 30,
          col: "#ff6d92"
        });
      }
      if (e.k === "cough") {
        burst(e.x, y, 9, [ "#b6b6db", "#8a8aa4", "#49496d" ], 4, 8);
      }
      if (e.k === "screech10") {
        shake = 20;
      }
      if (e.k === "zoom") shake = 5;
      if (e.k === "screech") shake = 14;
      if (e.k === "jumpnow") parts.push({
        word: "JUMP",
        x: e.x,
        y: y,
        life: 1.6,
        d: .022,
        vx: 0,
        vy: -.3,
        r: 34,
        col: "#ffdb49"
      });
      if (e.k === "thunder" && !e.far) {
        shake = 16;
        burst(e.x, FLOOR + e.z - 6, 16, [ "#ffffff", "#6db6ff", "#ffdb49" ], 9, 5);
      }
      if (e.k === "shout8" || e.k === "bark") {
        if (!demo) parts.push({
          word: e.word,
          x: e.x,
          y: e.k === "bark" ? 30 : 104,
          life: 1.5,
          d: .016,
          vx: 0,
          vy: -.25,
          r: 30,
          col: e.k === "bark" ? "#ffdb49" : "#ffffff"
        });
      }
      if (e.k === "snag" || e.k === "snap") {
        burst(e.x, gy - 120, 10, [ "#ffffff", "#92dbff" ], 6, 4);
        if (e.k === "snap") {
          shake = 12;
          parts.push({
            word: "SNAP",
            x: e.x,
            y: gy - 190,
            life: 1.2,
            d: .02,
            vx: 0,
            vy: -.6,
            r: 34,
            col: "#ffdb49"
          });
        }
      }
      if (e.k === "splat8") {
        shake = 40;
        burst(e.x, FLOOR + e.y, 16, [ "#92b6ff", "#ffffff", "#92a4c8", "#ffdb49" ], 10, 6);
        parts.push({
          word: "SLAP",
          x: e.x + 130,
          y: FLOOR + e.y - 60,
          life: 1.6,
          d: .022,
          vx: 0,
          vy: -.3,
          r: 34,
          col: "#ffdb49"
        });
      }
      if (e.k === "rattle9") {
        shake = 10;
        parts.push({
          star: 1,
          x: e.x,
          y: gy - 150,
          r: 32,
          life: 1,
          d: .1,
          col: "#fff"
        });
      }
      if (e.k === "roar9" && !demo) for (const s of [ -1, 1 ]) parts.push({
        word: "NO NO!",
        x: e.x + s * 190,
        y: 110,
        life: 1.8,
        d: .016,
        vx: 0,
        vy: -.25,
        r: 34,
        col: "#ffdb49"
      });
      if (e.k === "crash7") {
        shake = 46;
        for (let i = -4; i < 5; i++) burst(cur.cam + i * 110, FLOOR - 90 - i * 37 % 90, 9, [ "#92dbff", "#ffffff", "#ffdb49", "#ff6d24" ], 12, 7);
      }
      if (e.k === "squelch") burst(e.x, gy, 5, [ "#6d4924", "#924924" ], 3, 4);
      if (e.k === "boss" && !demo) Sound.scene(true, true);
      if ((e.k === "cleared" || e.k === "lost") && demo) {
        toMenu();
        return;
      }
      if (e.k === "cleared" || e.k === "lost") walkOver(e.k === "cleared");
    }
    cur.ev = [];
  }
  function walkOver(won) {
    const slot = "cheeky-best" + (S.walk ? S.walk + 1 : ""), trim = WALK.end === "trim";
    let best = 0;
    try {
      best = +localStorage.getItem(slot) || 0;
      if (street.score > best) localStorage.setItem(slot, street.score);
    } catch {}
    $("doneT").textContent = won ? WALK.end === "home" ? "The end" : "Mission done" : "No socks left";
    $("again").textContent = won ? WALKS[S.walk + 1] ? `On to level ${S.walk + 2}` : "Walk it again" : "Start the level again";
    $("change").textContent = "Menu";
    $("doneP").textContent = (won ? WALK.end === "out" ? "You lost the football lads and Clive let you out. You still have no idea where you are. " : WALK.end === "messages" ? "You got your messages, and the last bag for life on the market. Now for the train home. How hard can it be? " : trim ? "You met Billy Whizz and got a trim. Nobody will ever know, because of the hat. " : WALK === WALKS[5] ? "You got through Northwood with your phone, your flares and your life, and jumped on the first train you saw. Did you check where it was going? " : WALK === WALKS[6] ? "You fought off two ticket inspectors and a driver who forgot he was driving. Nobody is hurt, but Headbolt Lane has a train in it. The way back is on foot, through Tower Hill. Oh dear. " : WALK === WALKS[7] ? "You beat the riot, the bins, the geese and a man with a haddock. Then somebody shouted duck, and you looked for a duck. It was a brick. Good night. " : WALK === WALKS[8] ? "You got out of Southdene with a sore head, and you got a yes out of Davey No No. Next stop, Kirkby station. " : WALK.end === "home" ? "You are on the train to Maghull with a full set of socks. Ten levels, one goat, one brick, five rematches and a king. All you wanted was a look round. Thanks for coming. " : WALK.end === "walk" ? "You found the Towny. You also said you would be at church on Sunday. You will not. " : "You got to Woks Cooking and your dinner is in the bag. " : "They have had the lot, and you are stood there in your bare feet. Three fresh socks and start again. ") + `Score ${street.score}. ` + (street.score > best ? "That is your best yet." : `Best ${best}.`);
    show("done");
  }
  function matchOver() {
    if (demo) {
      newMatch();
      world.phase = "fight";
      return;
    }
    const w = world.f[0].wins >= 2 ? 0 : 1, d = world.f[w].def;
    $("again").textContent = "Rematch";
    $("change").textContent = "Change fighters";
    $("doneT").textContent = S.two ? `${d.name} wins` : w ? "Beaten this time" : "You win";
    $("doneP").textContent = `${d.name}: “${d.win}”  ${world.f[0].wins} rounds to ${world.f[1].wins}.`;
    show("done");
  }
  const lo = document.createElement("canvas"), px = lo.getContext("2d");
  let P = 3, q = .45, loW = 1, loH = 1, stash = {};
  const FONT = '"Press Start 2P", monospace', R = Math.round;
  function stageLayers() {
    const s = STAGES[S.stage], key = s.id + q.toFixed(3);
    if (Object.keys(layers).length > 4 && !layers[key]) layers = {};
    return layers[key] ||= {
      far: layer(q, s.far),
      mid: layer(q, s.mid),
      ground: layer(q, s.ground),
      crowd: [ 0, 1 ].map(n => layer(q, c => crowd(c, s, n))),
      front: layer(q, s.front)
    };
  }
  const cached = (key, w, h, paint) => stash[key + q.toFixed(3)] ||= sprite(null, w, h, w / 2, h / 2, q, paint);
  function star(c, r) {
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const t = i / 16 * TAU + .2, k = (i % 2 ? .42 : 1) * r;
      c.lineTo(Math.cos(t) * k, Math.sin(t) * k);
    }
    c.closePath();
    c.fillStyle = "#fff";
    c.fill();
    c.lineWidth = 6;
    c.strokeStyle = "#ffc145";
    c.stroke();
  }
  function text(s, x, y, size, col, col2, align = 0) {
    s = String(s);
    px.font = `${size}px ${FONT}`;
    px.textAlign = "left";
    px.textBaseline = "top";
    x = R(x - s.length * size * align);
    y = R(y);
    const o = size / 8;
    if (S.mode === "street") {
      col = tame(col);
      if (col2) col2 = tame(col2);
    }
    px.fillStyle = S.mode === "street" ? "#000024" : INK;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 3; j++) px.fillText(s, x + i * o, y + j * o);
    px.fillStyle = col;
    px.fillText(s, x, y);
    if (col2) {
      px.save();
      px.beginPath();
      px.rect(0, y + size / 2, loW, size);
      px.clip();
      px.fillStyle = col2;
      px.fillText(s, x, y);
      px.restore();
    }
  }
  function bigName(s, y) {
    const i = s.lastIndexOf(" "), k = Math.max(0, banner.t - 66) * 14;
    [ [ s.slice(0, i), -k ], [ s.slice(i + 1), k ] ].forEach(([r, dx], n) => {
      const z = Math.max(8, Math.min((n ? 4 : 3) * Math.max(8, Math.min(12, Math.floor(loH / 192) * 8)), Math.floor((loW - 10) / (r.length * 8)) * 8));
      text(r, loW / 2 + dx, loH < 230 ? n ? loH - z - 6 : 34 : n ? y + 4 : y - z, z, n ? "#ffdb49" : "#fff", n ? "#ff2400" : "#ffdb92", .5);
    });
  }
  function shout(s, y, col = "#ffe08a", col2 = "#ff8a2b", big = 32) {
    const z = Math.max(8, Math.min(big, Math.floor((loW - 10) / (s.length * 8)) * 8));
    text(s, loW / 2, y - z / 2, z, col, col2, .5);
  }
  const mid = f => f.x - ([ "down", "ko" ].includes(f.st) ? f.face * 170 : 0);
  let sheets = {}, inked = false;
  function drawTitle() {
    const w = Math.ceil(view.width / P), h = Math.ceil(view.height / P), tall = app.classList.contains("tall"), menu = S.screen === "menu", id = [ w, h, P, menu ].join();
    if (Object.keys(sheets).length > 6 && !sheets[id]) sheets = {};
    const o = sheets[id] ||= (() => {
      const k = tall ? Math.max(2, Math.min(4, Math.floor(w * .94 / LOGO_W))) : Math.max(1, Math.min(4, Math.floor(Math.min(w * .46 / LOGO_W, h * .4 / LOGO_H))));
      return {
        bg: titleScene(w, h, tall, menu),
        slabs: titleSlabs(w, h, tall, menu),
        logo: menu && titleLogo(k),
        rows: tall ? R(Math.min(h * .52, h * .56 + 3 - LOGO_H * k + 8 * k)) : R(h * .86),
        hero: {}
      };
    })();
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.imageSmoothingEnabled = false;
    const big = k => o["big" + k] ||= (() => {
      const v = document.createElement("canvas"), c = v.getContext("2d");
      v.width = w * P;
      v.height = h * P;
      c.imageSmoothingEnabled = false;
      c.drawImage(o[k], 0, 0, v.width, v.height);
      return v;
    })();
    cx.drawImage(big("bg"), 0, 0);
    let busy = !inked;
    const base = R(h * (tall ? .56 : .84)), over = tall ? .8 : 1, now = calm ? 0 : performance.now() / 1e3;
    TOWN.forEach((r, i) => {
      if (!r.pic && (busy || !townRow(r))) {
        busy = true;
        return;
      }
      const v = r.pic, feet = base - R(base * r.up * over), go = (now * r.go + r.from) % v.width, at = Math.floor(go), b = (o.band ||= [])[i] ||= {
        at: -1,
        c: Object.assign(document.createElement("canvas"), {
          width: (w + 1) * P,
          height: v.height * P
        })
      };
      if (b.at !== at) {
        b.at = at;
        const c = b.c.getContext("2d");
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, b.c.width, b.c.height);
        for (let x = -at; x <= w; x += v.width) {
          const a = Math.max(0, -x), n = Math.min(v.width - a, w + 1 - Math.max(0, x));
          if (n > 0) c.drawImage(v, a, 0, n, v.height, Math.max(0, x) * P, 0, n * P, v.height * P);
        }
      }
      cx.fillStyle = [ "#24246d", "#242449", "#000024" ][i];
      cx.fillRect(0, (feet - 1) * P, w * P, (base - feet + 2) * P);
      cx.imageSmoothingEnabled = true;
      cx.drawImage(b.c, -(go - at) * P, (feet - v.height) * P);
      cx.imageSmoothingEnabled = false;
    });
    if (!menu) {
      cx.fillStyle = "rgba(0,0,36,.5)";
      cx.fillRect(0, 0, w * P, h * P);
    }
    cx.drawImage(big("slabs"), 0, 0);
    if (!menu) return;
    const f = eating(calm ? 0 : time), hero = o.hero[snack + f.slice(1)] ||= heroTheo(o.rows, f, snack), hw = hero.width, hh = hero.height, lw = o.logo.width * P, lh = o.logo.height * P, hx = R(w * (tall ? .5 : .2) - hw * .42), hy = tall ? R(h * .56) - hh + 12 : h - hh - 2;
    cx.fillStyle = "#000024";
    for (let j = -3; j <= 3; j++) {
      const n = R(hw * .36 * Math.sqrt(1 - (j / 3.6) ** 2));
      for (let i = -n; i <= n; i++) if (i + j & 1) cx.fillRect((hx + R(hw * .42) + i) * P, (hy + hh - 6 + j) * P, P, P);
    }
    cx.drawImage(o.logo, tall ? R((view.width - lw) / 2) : view.width - lw - 3 * P, 5 * P, lw, lh);
    cx.drawImage(hero, hx * P, hy * P, hw * P, hh * P);
  }
  function draw() {
    if (titled()) {
      drawTitle();
      if (warm.length && inked && TOWN.every(r => r.pic)) warm.pop()();
      return;
    }
    if (S.mode === "street") return drawStreet();
    const dens = scale * dpr;
    P = Math.max(1, R(dens / .5));
    q = dens / P;
    const w = Math.ceil(W * dpr / P), h = Math.ceil(H * dpr / P);
    if (lo.width !== w || lo.height !== h) {
      lo.width = w;
      lo.height = h;
    }
    loW = w;
    loH = h;
    px.imageSmoothingEnabled = false;
    const st = STAGES[S.stage], L = stageLayers(), [a, b] = world.f, menu = S.screen === "menu", t = calm ? 0 : time;
    const lift = menu && app.classList.contains("wide") ? Math.max(0, $("menu").offsetHeight + 30 - 70 * scale) * dpr / P : 0;
    const goal = Math.max(viewW / 2, Math.min(STAGE_W - viewW / 2, (mid(a) + mid(b)) / 2));
    cam += (goal - cam) * .14;
    cam = Math.max(viewW / 2, Math.min(STAGE_W - viewW / 2, cam));
    const jolt = calm ? 0 : shake, left = cam - viewW / 2 + (Math.random() - .5) * jolt, y0 = R(loH - 540 * q - lift + (Math.random() - .5) * jolt * q);
    shake *= .84;
    const X = (x, k = 1) => R(x * q) - R(left * k * q), Y = y => y0 + R(y * q);
    const put = (v, x, y, k) => px.drawImage(v, X(x, k) - (v.width >> 1), Y(y) - (v.height >> 1));
    const block = (x, y, r, col) => {
      const s = Math.max(1, R(r * 2 * q));
      px.fillStyle = col;
      px.fillRect(X(x) - (s >> 1), Y(y) - (s >> 1), s, s);
    };
    px.fillStyle = st.top;
    px.fillRect(0, 0, loW, loH);
    if (lift) {
      px.fillStyle = st.foot;
      px.fillRect(0, R(loH * .7), loW, loH);
    }
    px.drawImage(L.far, X(0, .35), y0);
    if (st.bulbs) {
      const n = calm ? 0 : (time * 5 | 0) % 40;
      put(cached("wheel" + n, 330, 400, c => {
        c.translate(0, -30);
        wheel(c, 0, 0, 128, n / 40 * TAU / 3, "#8f3f4a", [ "#ffc145", "#ef3e36", "#fff4dc", "#1c7c8c" ]);
      }), 1010, 235, .35);
    }
    px.drawImage(L.mid, X(0, .75), y0);
    px.drawImage(L.crowd[(t * 2.6 | 0) % 2], X(0, .75), y0);
    if (st.bulbs) for (let i = 0; i < 5; i++) for (let k = 1; k < 10; k++) {
      const u = k / 10, x = X(BULBS[i] + (BULBS[i + 1] - BULBS[i]) * u, .75), y = Y(182 + 148 * u * (1 - u));
      px.fillStyle = [ "#ffe9a8", "#ff6f5e", "#8fe0d2" ][(k + i + (t * 3 | 0)) % 3];
      px.fillRect(x - 2, y - 1, 4, 3);
      px.fillRect(x - 1, y - 2, 2, 5);
    }
    px.drawImage(L.ground, X(0), y0);
    for (const f of world.f) {
      const r = R(Math.max(22, 58 * (.6 + f.def.build * .4) + f.y * .1) * q), x = X(f.x - ([ "down", "ko", "up" ].includes(f.st) && f.y > -20 ? f.face * 85 : 0)), y = Y(FLOOR + 4);
      px.fillStyle = "rgba(20,16,30,.42)";
      px.fillRect(x - r + 4, y - 2, r * 2 - 8, 1);
      px.fillRect(x - r, y - 1, r * 2, 3);
      px.fillRect(x - r + 4, y + 2, r * 2 - 8, 1);
    }
    if (banner) {
      px.fillStyle = "rgba(11,20,48,.72)";
      px.fillRect(0, 0, loW, loH);
    }
    const order = b.st === "atk" || a.st === "hit" || a.st === "ko" ? [ a, b ] : [ b, a ];
    for (const f of order) {
      const quick = f.st !== "free" || f.y < 0, tag = f.st + f.face + (f.mv?.pose || "") + q;
      f.pal ||= palette(f.def.look);
      if (!f.art || f.tag !== tag || Math.abs(time - f.drawn) > (quick ? .045 : .085)) {
        f.tag = tag;
        f.drawn = time;
        const {x: x, y: y} = f;
        f.x = f.y = 0;
        f.art = sprite(f.art, 560, 420, 280, 340, q, c => {
          c.translate(0, -FLOOR);
          drawFighter(c, f, time);
        }, f.pal);
        f.x = x;
        f.y = y;
      }
      if (f.st === "up" && (f.t & 3) > 1 || f.st === "atk" && f.mv.kind === "blink" && f.mt <= f.mv.s && f.mt % 4 > 1) continue;
      px.drawImage(f.art, X(f.x) - R(280 * q), Y(FLOOR + f.y) - R(340 * q));
    }
    for (const s of world.shots) {
      const n = s.prop === "chord" ? s.vx < 0 ? 1 : 0 : (s.spin * (s.vx < 0 ? -1 : 1) / TAU * 8 | 0) & 7;
      put(cached(s.prop + n, 130, 130, c => {
        if (s.prop === "chord") c.scale(n ? -1 : 1, 1); else c.rotate(n / 8 * TAU);
        PROPS[s.prop](c);
      }), s.x, FLOOR + s.y);
    }
    px.drawImage(L.front, X(0, 1.3), y0);
    for (const p of parts) {
      if (p.star) put(cached("star" + p.r + (p.life > .5), 180, 180, c => star(c, p.r * (p.life > .5 ? .8 : 1.3))), p.x, p.y); else if (p.goo) {
        if (p.life > .3 || (time * 20 | 0) % 2) put(cached(p.goo, 130, 130, PROPS[p.goo]), p.x, p.y);
      } else if (p.word) {
        if (p.life > .25 || (time * 20 | 0) % 2) text(p.word, Math.max(p.word.length * 4 + 2, Math.min(loW - p.word.length * 4 - 2, X(p.x))), Y(p.y), 8, p.col, null, .5);
      } else block(p.x, p.y, p.r * p.life * .8, p.col);
    }
    if (!demo) hud();
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.imageSmoothingEnabled = false;
    cx.drawImage(lo, 0, 0, loW * P, loH * P);
    if (!demo && !banner) speech(world.f, X, Y, [ [ 0, 0, loW, 36 ] ]);
  }
  let scenery = null, art = {}, warm = [];
  const buildScenery = () => scenery ||= {
    ...air().low ? {
      sky: scene(STREET.sky(1)),
      far: scene(duskSky(0)),
      roofs: scene(works),
      disc: stamp(150, 150, 75, 75, c => {
        dot(c, 0, 0, 60, "#ff926d");
        dot(c, 0, 0, 50, "#ffdb6d");
      }, {
        cols: [ "#ff926d", "#ffdb6d" ].map(h => rgbOf(h)),
        lut: new Int16Array(4096).fill(-1)
      }, false)
    } : air().dusk ? {
      sky: scene(duskSky(WALK.train ? 1 : 0)),
      far: scene(duskSky(1)),
      roofs: scene(works),
      moon: 1,
      disc: stamp(150, 150, 75, 75, c => {
        dot(c, 0, 0, 34, "#ffffdb");
        dot(c, -9, -8, 8, "#dbdbb6");
        dot(c, 11, 9, 6, "#dbdbb6");
      }, {
        cols: [ "#ffffdb", "#dbdbb6" ].map(h => rgbOf(h)),
        lut: new Int16Array(4096).fill(-1)
      }, false)
    } : air().fresh ? {
      sky: scene(STREET.dawn(air().skies[0])),
      far: scene(STREET.dawn(air().skies[1])),
      roofs: scene(STREET.mist),
      clouds: [ 0, 1, 2 ].map(cloudArt),
      disc: stamp(150, 150, 75, 75, c => {
        dot(c, 0, 0, 56, "#ffffb6");
        dot(c, 0, 0, 46, "#ffffff");
      }, {
        cols: [ "#ffffdb", "#ffffb6", "#ffffff" ].map(h => rgbOf(h)),
        lut: new Int16Array(4096).fill(-1)
      }, false)
    } : air().sun ? {
      sky: scene(STREET.sky(0)),
      far: scene(STREET.sky(1)),
      roofs: scene(STREET.roofs),
      disc: stamp(150, 150, 75, 75, c => {
        dot(c, 0, 0, 62, "#ffdb6d");
        dot(c, 0, 0, 52, "#ffffdb");
      }, {
        cols: [ "#ffb649", "#ffdb6d", "#ffffdb" ].map(h => rgbOf(h)),
        lut: new Int16Array(4096).fill(-1)
      }, false)
    } : {
      far: scene(air().storm ? stormSky : STREET.far)
    },
    seg: []
  };
  const cloudArt = n => stamp(560, 150, 280, 110, c => {
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 44, r = 26 + speck(i + n * 9, 3.7) * 34 * (1 - Math.abs(i - 4) / 6);
      dot(c, x, -r * .5, r, "#ffffff");
    }
    rect(c, -230, -6, 460, 60, "#ffffff");
    for (let i = 0; i < 8; i++) rect(c, -200 + i * 52 + n * 9, -10 + i % 3 * 6, 40, 6, "#b6dbff");
    rect(c, -230, 8, 460, 200, "#db0000");
  }, {
    cols: [ "#b6dbff", "#ffffff", "#db0000" ].map(h => rgbOf(h)),
    lut: new Int16Array(4096).fill(-1)
  }, false);
  const stretch = i => buildScenery().seg[i] ||= (() => {
    const v = scene(STREET.ground(i)), m = scene(STREET.seg(i)), all = document.createElement("canvas");
    all.width = v.width;
    all.height = v.height;
    const a = all.getContext("2d");
    a.drawImage(m, 0, 0);
    if (!WALK.bumps) a.drawImage(v, 0, 0); else for (let x = 0; x < v.width; x++) {
      const up = R(rise((x + .5) / MD + i * STAGE_W) * MD);
      for (let d = up; d > 0; d -= 20) a.drawImage(v, x, v.height - 20, 1, 20, x, v.height - d, 1, 20);
      a.drawImage(v, x, 0, 1, v.height, x, -up, 1, v.height);
    }
    return all;
  })();
  const stuff = (key, w, h, paint, ox = w / 2, oy = h * .75) => art[key] ||= solid(w, h, ox, oy, paint, key !== "lamp", !/^(star|splat|puddle|chord|drum)/.test(key));
  function bollard(c, k) {
    const [a, hi, lo] = k === "rust" ? [ "#924949", "#db9249", "#6d2449" ] : [ "#49496d", "#92b6ff", "#000024" ];
    rect(c, -13, -136, 26, 138, "#0a0c22");
    if (k === "ball") {
      dot(c, 0, -140, 16, "#0a0c22");
      dot(c, 0, -141, 12, "#24243f");
      dot(c, -4, -146, 4, "#8a8caa");
      rect(c, -13, -120, 26, 122, "#0a0c22");
      rect(c, -9, -118, 18, 118, "#24243f");
      rect(c, -9, -118, 4, 118, "#8a8caa");
      for (const y of [ -120, -96, -14 ]) rect(c, -15, y, 30, 8, "#0a0c22");
      return;
    }
    rect(c, -9, -126, 18, 126, a);
    rect(c, -9, -126, 5, 126, hi);
    rect(c, 4, -126, 5, 126, lo);
    rect(c, -12, -138, 24, 12, a);
    rect(c, -12, -138, 24, 4, hi);
    rect(c, -12, -108, 24, 7, k === "rust" ? lo : "#db0000");
    rect(c, -14, -8, 28, 10, lo);
  }
  function beacon(c) {
    for (let i = 0; i < 7; i++) {
      rect(c, -9, -40 - i * 40, 18, 42, "#0a0c22");
      rect(c, -6, -38 - i * 40, 12, 40, i % 2 ? "#24243f" : "#f4f4ff");
    }
    dot(c, 0, -300, 24, "#0a0c22");
    dot(c, 0, -300, 20, "#ffb800");
    dot(c, -6, -306, 8, "#fff4a8");
  }
  function lampPost(c) {
    rect(c, -7, -20, 14, 22, "#0a0c22");
    rect(c, -4, -430, 8, 420, "#39437c");
    rect(c, -4, -430, 3, 420, "#9fb0cf");
    mark(c, "#39437c", 7, 0, -428, 6, -452, 44, -452);
    mark(c, "#9fb0cf", 2, 0, -430, 6, -455, 42, -455);
    rect(c, 34, -454, 40, 10, "#0a0c22");
    rect(c, 38, -446, 32, 5, "#ffe9a8");
  }
  function drawStreet() {
    const b = street, G = buildScenery(), h = b.hero, menu = S.screen === "menu", t = calm ? 0 : time, w = Math.ceil(view.width / P), H2 = Math.ceil(view.height / P);
    q = MD;
    if (lo.width !== w || lo.height !== H2) {
      lo.width = w;
      lo.height = H2;
    }
    loW = w;
    loH = H2;
    px.imageSmoothingEnabled = false;
    const lift = menu && app.classList.contains("wide") ? Math.max(0, ($("menu").offsetHeight + 16) * dpr / P - 14) : 0, jolt = calm ? 0 : shake;
    shake *= .84;
    const left = R(b.cam * q - w / 2 + (Math.random() - .5) * jolt * q), up8 = WALK.dogs && H2 < 640 * q ? Math.min(640 * q - H2, 62 * q) * Math.max(0, Math.min(1, (1500 - Math.abs(b.cam - 6240)) / 700)) : 0, gap = R(H2 - 640 * q - lift + up8), band = gap >= 34 && !demo ? Math.max(50, gap) : 0, y0 = (band || gap) + R((Math.random() - .5) * jolt * q), X = x => R(x * q) - left, Y = y => y0 + R(y * q), G0 = (x, y) => Y(y) - R(rise(x) * q);
    px.fillStyle = G.top ||= "rgb(" + G.far.getContext("2d").getImageData(2, 0, 1, 1).data.slice(0, 3).join() + ")";
    px.fillRect(0, 0, w, H2);
    const on = Math.min(1, b.cam / STREET_LEN), fx = -R((G.far.width - w) * on);
    if (G.sky) {
      px.drawImage(G.sky, fx, y0);
      px.globalAlpha = Math.max(0, on * 1.25 - .15) > 1 ? 1 : Math.max(0, on * 1.25 - .15);
      px.drawImage(G.far, fx, y0);
      px.globalAlpha = 1;
      px.drawImage(G.disc, fx + 262 + R(on * 70), y0 + (G.clouds ? R(air().disc[0] + on * (air().disc[1] - air().disc[0])) : G.moon ? 78 - R(on * 66) : 34 + R(on * 86)));
      if (G.clouds) for (let i = 0; i < 5; i++) {
        const v = G.clouds[i % 3], x = ((i * 173 + t * (5 + i % 3 * 3) - left * .12) % (w + v.width * 2) + w + v.width * 2) % (w + v.width * 2) - v.width;
        px.drawImage(v, 0, 0, v.width, 45, R(x), y0 + 26 + i * 37 % 82, v.width, 45);
      }
      WALK.train && !menu ? nightRide(px, G, b, t, w, y0) : px.drawImage(G.roofs, fx, y0);
      if (!calm && !WALK.train) for (let i = 0; i < 5; i++) {
        const x = (i * 97 + t * (17 + i * 3)) % (w + 60) - 30 | 0, y = y0 + 22 + i * 9 + R(Math.sin(t * .9 + i * 2) * 7), up = (t * (G.clouds ? 3 : 7) + i | 0) % 3;
        px.fillStyle = G.clouds ? "#ffffff" : "#240024";
        px.fillRect(x, y, 2, 1);
        px.fillRect(x - 2, y - (up ? 1 : 0), 2, 1);
        px.fillRect(x + 2, y - (up ? 1 : 0), 2, 1);
      }
    } else {
      px.drawImage(G.far, fx, y0);
      if (air().storm && !calm) sheetLight(px, b, w, y0);
    }
    for (let i = 0; i < Math.ceil(STREET_LEN / STAGE_W); i++) {
      const x = R(i * STAGE_W * q) - left;
      if (x < w && x + STAGE_W * q > 0) px.drawImage(stretch(i), x, y0);
    }
    if (lift) {
      px.fillStyle = "#0b1036";
      px.fillRect(0, y0 + 255, w, H2);
    }
    if (MAP.pole) {
      const x = X(MAP.pole), y = Y(206);
      if (x > -9 && x < w) for (let i = 0; i < 42; i++) {
        px.fillStyle = [ "#db2449", "#fff", "#2449db" ][((i + (t * 9 | 0)) / 3 | 0) % 3];
        px.fillRect(x, y + i, 7, 1);
      }
    }
    const put = (v, x, y, fy = .5) => px.drawImage(v, X(x) - (v.width >> 1), G0(x, y) - R(v.height * fy)), block = (x, y, r, col) => {
      const s = Math.max(1, R(r * 2 * q));
      px.fillStyle = tame(col);
      px.fillRect(X(x) - (s >> 1), G0(x, y) - (s >> 1), s, s);
    };
    const shadow = (x, z, r) => {
      if (air().sun) {
        const n = R(r * q), v = art[air().id + "shade" + n] ||= (() => {
          const H = 17, v = document.createElement("canvas");
          v.width = n * 2 + 46;
          v.height = H + 3;
          const g = v.getContext("2d");
          g.fillStyle = air().fresh ? "#242449" : "#240024";
          for (let j = -2; j < H; j++) {
            const s = j < 3 ? R(n * Math.sqrt(1 - (j / 3.4) ** 2)) : R(n * (.62 - j * .012)), o = n + Math.max(0, j) * 2.3 | 0;
            for (let i = -s; i <= s; i++) if (o + i + j & 1 || j < 2 && j > -2) g.fillRect(o + i, j + 2, 1, 1);
          }
          return v;
        })();
        px.drawImage(v, X(x) - n, G0(x, FLOOR + z + 3) - 2);
        return;
      }
      const cx0 = X(x), cy = Y(FLOOR + z + 3), n = R(r * q);
      px.fillStyle = "#000024";
      for (let j = -2; j <= 2; j++) {
        const s = R(n * Math.sqrt(1 - (j / 2.6) ** 2));
        for (let i = -s; i <= s; i++) if (cx0 + i + cy + j & 1) px.fillRect(cx0 + i, cy + j, 1, 1);
      }
    };
    if (WALK.pen && b.gate === GATES.length - 1 && b.locked) for (const s of [ -1, 1 ]) {
      const x = b.cam + s * (b.viewW / 2 - 26) + (s < 0 ? b.padL || 0 : -(b.padR || 0));
      px.drawImage(stuff("penEnd", 120, 290, penEnd, 82, 140), X(x) - 33, Y(FLOOR) - 56);
    }
    if (!calm && air().rain) for (let i = 0; i < 16; i++) {
      const k = t * 3.2 + i * .37, n = Math.floor(k), a = k - n, x = (n * 7919 + i * 613) % 1e3 / 1e3 * w | 0, y = Y(456 + (n * 104729 + i * 331) % 145);
      px.fillStyle = "#92b6ff";
      if (a < .25) px.fillRect(x, y - 1, 1, 1); else if (a < .5) {
        px.fillRect(x - 1, y, 3, 1);
      } else if (a < .75) {
        px.fillRect(x - 3, y, 2, 1);
        px.fillRect(x + 2, y, 2, 1);
      }
    }
    if (banner) {
      px.fillStyle = "#000024";
      for (let y = 0; y < H2; y += 2) px.fillRect(0, y, w, 1);
    }
    if (WALK.riot) {
      b.low8 = H2 < 560 * q;
      riotBack(px, b, X, Y, G0, t, stuff);
      if (!demo) looseDraw(px, b, X, Y, G0, t, stuff, w);
    }
    if (WALK.cage) cageBack(px, b, X, Y, t, stuff);
    if (WALK.bridge) bridgeBack(px, b, X, Y, t, stuff, calm);
    if (air().storm && !demo) fizzing(px, b, X, Y, time);
    const all = S.screen === "tour" ? [] : [ h, ...b.foes, ...b.pc ? [ b.pc ] : [] ], cast = [ ...all, ...b.junk, ...b.items, ...b.shots, ...(b.free8 || []).filter(o => !(o.wait > 0)) ].filter(o => !o.inside && Math.abs(o.x - b.cam) < b.viewW / 2 + 160).sort((p, r) => p.z - r.z || (p === h ? 1 : r === h ? -1 : 0));
    for (const o of cast) shadow(o.x - (o.def && lying(o) && o.y > -20 && o.st !== "up" ? o.face * 85 : 0), o.z, o.def ? (30 + o.def.build * 16) * (1 + o.y / 700) : o.prop ? 14 : 26);
    for (const o of cast) {
      if (o.by && o.wait === 0) {
        const [v, up] = looseArt(o, t, stuff);
        px.drawImage(v, X(o.x) - (v.width >> 1), G0(o.x, FLOOR + o.z - up) - R(v.height * (o.kind === "goose" ? .8 : .75)));
        continue;
      }
      if (o.def) {
        if (o.inv > 8 && o.st !== "atk" && (time * 20 | 0) % 2 || o.st === "ko" && o.lie > 28 && (o.lie >> 2) % 2 && !o.boss && o !== h) continue;
        const v = frameArt(o, time), jit = o.st === "hit" && o.t < 5 ? o.t & 1 ? 1 : -1 : o.st === "held" ? (time * 14 | 0) % 2 : 0;
        if (o.out > 14) {
          px.save();
          px.beginPath();
          px.rect(X(SHOP) - 18, 0, 37, 999);
          px.clip();
        }
        px.drawImage(v, X(o.x) - 92 + jit, G0(o.x, FLOOR + o.z + o.y) - 122);
        if (o.out > 14) px.restore();
      } else if (o.prop) {
        const n = o.prop === "chord" || o.flat ? o.vx < 0 ? 1 : 0 : (o.spin * (o.vx < 0 ? -1 : 1) / TAU * 8 | 0) & 7;
        put(stuff(o.prop + n, 130, 130, c => {
          if (o.prop === "chord" || o.flat) c.scale(n ? -1 : 1, 1); else c.rotate(n / 8 * TAU);
          PROPS[o.prop](c);
        }, 65, 65), o.x, FLOOR + o.z + o.y);
      } else {
        const bob = o.junk || o.y < 0 ? 0 : (time * 3 | 0) % 2 * 2.5;
        const kd = o.kind === "drum" ? "drum" + (calm ? 0 : (time * 8 + o.x | 0) % 3) : o.roll ? o.kind + Math.sign(o.roll) : o.kind;
        put(stuff(kd, o.roll || kd === "ebike" || kd === "scram" ? 260 : kd === "carpet" ? 190 : 150, 190, FOOD[o.kind] ? c => {
          c.scale(1.25, 1.25);
          STUFF[kd](c);
        } : STUFF[kd]), o.x, FLOOR + o.z + (o.y || 0) - bob, .75);
        if (o.kind === "paper" && !calm) for (let i = 0; i < 3; i++) {
          const k = (time * 1.6 + i / 3) % 1, x = X(o.x) + [ -13, 11, 2 ][i], y = G0(o.x, FLOOR + o.z) - [ 24, 14, 34 ][i], s = k < .15 || k > .45 ? k < .6 ? 1 : 0 : 3;
          px.fillStyle = i % 2 ? "#ffffff" : "#ffdb49";
          if (s) {
            px.fillRect(x - s, y, s * 2 + 1, 1);
            px.fillRect(x, y - s, 1, s * 2 + 1);
          }
        }
        if (ARMS[o.kind] && o.t > 10 && Math.abs(o.x - h.x) < 60 && Math.abs(o.z - h.z) < 30 && !h.arm && !demo) text("Punch", X(o.x), G0(o.x, FLOOR + o.z - 100), 8, "#fff", "#92dbff", .5);
      }
    }
    for (const f of b.foes) if (f.wait > 0 && f.wait <= 48 && f.st === "ride" && (f.wait >> 2) % 2) {
      const s = f.side, x = s > 0 ? w - 23 : 8, y = Y(FLOOR + f.z - 80);
      px.fillStyle = "#000024";
      px.fillRect(x - 1, y - 1, 17, 21);
      px.fillStyle = "#ffdb49";
      px.fillRect(x, y, 15, 19);
      px.fillStyle = "#db0000";
      px.fillRect(x + 1, y + 1, 13, 17);
      px.fillStyle = "#ffffff";
      px.fillRect(x + 6, y + 4, 3, 7);
      px.fillRect(x + 6, y + 13, 3, 3);
      px.fillStyle = "#ffdb49";
      for (let k = 0; k < 6; k++) px.fillRect(s > 0 ? x + 16 + k : x - 2 - k, y + 4 + k, 1, 11 - k * 2);
    }
    for (const x of MAP.lamps) if (Math.abs(x - b.cam) < b.viewW / 2 + 90) put(stuff("lamp", 280, 860, c => {
      c.scale(1.4, 1.4);
      lampPost(c);
    }), x, 610, .75);
    for (const [x, k] of MAP.posts) if (Math.abs(x - b.cam) < b.viewW / 2 + 40) put(k === "grab" ? stuff("grab", 60, 680, grabPole) : k === "beacon" ? stuff("beacon", 90, 440, beacon) : stuff("post" + k, 60, 220, c => bollard(c, k)), x, 612, .75);
    for (const p of parts) {
      if (p.star) put(stuff("star" + p.r + (p.life > .5), 180, 180, c => star(c, p.r * (p.life > .5 ? .8 : 1.3)), 90, 90), p.x, p.y); else if (p.goo) {
        if (p.life > .3 || (time * 20 | 0) % 2) put(stuff(p.goo, 130, 130, PROPS[p.goo], 65, 65), p.x, p.y);
      } else if (p.word) {
        if (!all.some(f => f.loud) && (p.life > .25 || (time * 20 | 0) % 2)) text(p.word, Math.max(p.word.length * 4 + 2, Math.min(w - p.word.length * 4 - 2, X(p.x))), Math.max(52, G0(p.x, p.y)), 8, p.col, null, .5);
      } else block(p.x, p.y, p.r * p.life * .8, p.col);
    }
    if (!demo && WALK === WALKS[5]) headlight(px, b, X, Y, q);
    if (!demo && !(b.zap > 2 && !calm)) lightsOut(px, time, b, w, H2, X, Y, y0);
    if (air().storm && !demo) boltDown(px, b, X, Y);
    if (WALK.riot && !demo) {
      fishing(px, b, X, Y, t);
      if (b.brick) brickDraw(px, b, X, Y, t, stuff);
      if (b.fish8) plaiceDraw(px, b, X, Y, t, stuff, w, H2, band || 0);
    }
    Sound.rain(!demo && !!air().rain && b.phase !== "lost");
    if (WALK.train && !demo) leaning(px, lo, b, w, H2, band || 0, t, calm);
    if (!calm && b.wreck > 1 && b.tick - b.flash7 < 9) {
      px.fillStyle = b.tick - b.flash7 < 5 ? "#ffffff" : "#ffdb49";
      px.fillRect(0, band || 0, w, H2);
    }
    Sound.bag(!demo && h.bagT > 0 && b.phase === "walk");
    Sound.rails(demo || !WALK.train || b.wreck > 1 ? 0 : 1);
    Sound.outside(demo || !air().sun || !MAP.ices ? 0 : Math.max(0, 1 - Math.abs(b.cam - MAP.ices) / 1e3), !demo && !!air().sun);
    if (MAP.tunes) {
      const [tx, ty] = MAP.tunes, d = Math.abs(b.cam - tx);
      Sound.party(demo ? 0 : Math.max(0, 1 - d / 1100));
      if (d < b.viewW / 2 + 80) for (let i = 0; i < 3; i++) {
        const a = (t * .5 + i / 3) % 1, x = X(tx + 20 + a * 60 + Math.sin(a * 9 + i) * 14), y = Y(ty - a * 130);
        px.fillStyle = tame([ "#ffdb49", "#ff6db6", "#6db6ff" ][i]);
        px.fillRect(x, y, 3, 2);
        px.fillRect(x + 2, y - 6, 1, 7);
        px.fillRect(x + 3, y - 6, 2, 1);
      }
    }
    if (!calm && air().fresh) for (let i = 0; i < 9; i++) {
      const a = t * (26 + i * 5) + i * 131, x = ((a - left * .9) % (w + 40) + w + 40) % (w + 40) - 20, y = y0 + 90 + i * 53 % 120 + Math.sin(t * 2 + i * 1.7) * 9;
      px.fillStyle = [ "#499249", "#b6b624", "#ffffff" ][i % 3];
      px.fillRect(R(x), R(y), (t * 5 + i | 0) % 2 ? 2 : 1, 1);
      px.fillRect(R(x) + 1, R(y) + 1, 1, 1);
    }
    if (!calm && air().rain) for (let i = 0; i < w / 5; i++) {
      const fast = i % 3 === 0, v = fast ? 330 : 240, L = fast ? 7 : 4, span = H2 + 20, y = (i * 97 + t * v) % span - 10, x = ((i * 61 - (i * 97 + t * v) / span * 40 - left * (fast ? 1 : .6)) % (w + 40) + w + 40) % (w + 40) - 20 - y * .28;
      px.fillStyle = fast ? "#92b6ff" : "#49496d";
      for (let k = 0; k < L; k++) px.fillRect(R(x + 40 - k * .3), R(y + k), 1, 1);
    }
    if (WALK.cage && !demo) dizzy9(px, b, X, Y, t);
    if (WALK.bridge && !demo) finale10(px, b, w, H2, X, Y, t, band, stuff);
    if ((b.fish8 || b.brick) && !demo) plaiceDark(px, b, X, Y, w, H2, band || 0);
    if (band) {
      px.fillStyle = "#000024";
      px.fillRect(0, 0, w, band);
      px.fillStyle = "#ffdb00";
      px.fillRect(0, band - 2, w, 2);
    }
    if (!demo) {
      if (b.card) levelCard(b.card, band); else walkHud(b, band);
    }
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.imageSmoothingEnabled = false;
    cx.drawImage(lo, 0, 0, w * P, H2 * P);
    if (!demo && !b.card && !banner?.tall) {
      const bw = Math.min(96, (w >> 1) - 34) + 36;
      speech(all, X, Y, [ band ? [ 0, 0, w, band ] : [ 0, 0, bw, 48 ], ...b.last && b.lastT > 0 ? [ [ w - bw, 0, bw, 30 ] ] : [], ...b.placeT > 0 && (H2 > w * 1.2 || !all.some(f => f.loud)) ? [ [ w / 2 - 100, 54, 200, 34 ] ] : [] ], band);
    }
    if (warm.length) warm.pop()();
  }
  const setId = d => d.set || d.id;
  const mug = (look, id, mood, side) => SETS[id]?.pal && (art["mug" + id + mood + side] ||= crunch15(sprite(null, 22, 22, side ? 9 : 13, 11, 1, c => {
    if (side) c.scale(-1, 1);
    if (look.goat) return goatMug(c);
    if (look.fisher) c.translate(0, 2);
    c.scale(look.bag ? .6 : .76, look.bag ? .6 : .76);
    face(c, look, mood, 1, 0);
  }, palette(look)), SETS[id].pal));
  const crunch15 = (v, pal) => {
    const c = v.getContext("2d"), im = c.getImageData(0, 0, v.width, v.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3]) {
      const k = pal.cols[near(pal.cols, d[i], d[i + 1], d[i + 2])];
      d[i] = k[0];
      d[i + 1] = k[1];
      d[i + 2] = k[2];
    }
    c.putImageData(im, 0, 0);
    return v;
  };
  const tame = col => art["c" + col] ||= "rgb(" + BITS.cols[near(BITS.cols, ...col[0] === "#" ? rgbOf(col.length < 5 ? "#" + [ ...col.slice(1) ].map(a => a + a).join("") : col) : col.match(/\d+/g).map(Number))].join() + ")";
  const SOCK = [ ".######...", ".#rrrr#...", ".#wwww#...", ".#rrrr#...", ".#wwww#...", ".#wwww#...", ".#wwww###.", ".#wwwwwrr#", ".#swwwwrr#", ".#sswwwr#.", "..######.." ], SOCK_C = {
    "#": "#000024",
    w: "#ffffff",
    r: "#db0000",
    s: "#92b6ff"
  };
  function socks(b, x, y, fill) {
    const n = b.lives - (b.hero.st === "ko" && b.robbed ? 1 : 0), blink = b.sockT > 0 && (b.sockT >> 3) % 2;
    for (let i = 0; i < MAX_SOCKS; i++) {
      const on = i < n, hot = blink && (i === n || i === n - 1);
      SOCK.forEach((r, j) => [ ...r ].forEach((k, m) => {
        if (k !== ".") fill(x + i * 12 + m, y + j, 1, 1, hot && k !== "#" ? "#ffdb49" : on || k === "#" ? SOCK_C[k] : "#49496d");
      }));
    }
  }
  function walkHud(b, band = 0) {
    if (S.screen === "fight") $("btns").classList.toggle("names", b.pt < 520);
    const h = b.hero, w = loW, fill = (x, y, a, c, col) => {
      px.fillStyle = tame(col);
      px.fillRect(x, y, a, c);
    }, bw = Math.min(96, (w >> 1) - 34);
    const bar = (x, y, n, v, g, hi, mid, low, hh) => {
      fill(x - 2, y - 2, n + 4, hh + 4, "#000024");
      fill(x - 1, y - 1, n + 2, hh + 2, "#fff");
      fill(x, y, n, hh, "#490024");
      if (g > v) fill(x, y, R(n * g), hh, "#fff");
      if (v > 0) {
        const k = Math.max(1, R(n * v));
        fill(x, y, k, hh, mid);
        fill(x, y, k, 2, hi);
        fill(x, y + hh - 2, k, 2, low);
      }
    };
    const mood = f => f.st === "ko" ? "out" : f.st === "hit" || f.st === "down" ? "hurt" : "fierce", badge = (f, x, side) => {
      fill(x - 1, 4, 24, 24, "#000024");
      fill(x, 5, 22, 22, side ? "#922449" : "#246d92");
      const v = mug(f.def.look, setId(f.def), mood(f), side);
      if (v) px.drawImage(v, x, 5);
    };
    const bag = h.bagT > 0;
    badge(h, 5, 0);
    text(bag ? bw < 74 ? "CBB" : clean("Bastard") : h.def.name, 31, 4, 8, "#fff", "#92dbff");
    socks(b, 57, 36, fill);
    const low = h.hp < 25;
    if (bag) {
      const lo30 = h.bagT < 300 && (time * 8 | 0) % 2;
      bar(33, 16, bw - 2, h.bagT / BAG_T, 0, lo30 ? "#fff" : "#ffffb6", lo30 ? "#fff" : "#ffb600", lo30 ? "#fff" : "#b66d00", 7);
      text(Math.ceil(h.bagT / 60), 32 + bw / 2, 16, 8, "#fff", "#fff", .5);
    } else bar(33, 16, bw - 2, h.hp / h.def.hp, h.ghost / h.def.hp, low ? "#ffb692" : "#ffb6db", low ? "#ff2400" : "#ff6d92", low ? "#920000" : "#b62449", 7);
    const full = h.cheek >= FULL, hot = full && (time * 8 | 0) % 2;
    fill(32, 27, 52, 5, "#000024");
    fill(33, 28, R(50 * h.cheek / FULL), 3, hot ? "#fff" : "#ffb600");
    for (let i = 0; i < 3; i++) {
      const x = 88 + i * 9, on = h.slices > i;
      for (let k = 0; k < 6; k++) fill(x + k, 26 + (k >> 1), 1, 7 - (k >> 1) * 2, "#000024");
      if (on) {
        for (let k = 1; k < 6; k++) fill(x + k - 1, 27 + (k >> 1), 1, Math.max(1, 5 - (k >> 1) * 2), k < 2 ? "#db9249" : "#ffdb49");
        fill(x + 2, 29, 1, 1, "#db0000");
      }
    }
    if (h.arm) for (let i = 0; i < h.left; i++) fill(118 + i * 3, 27, 2, 4, "#92dbff");
    const s = String(b.score).padStart(6, "0"), v = b.last && b.lastT > 0 && !(b.last.boss && b.last.st === "ko" && b.last.lie > 60) ? b.last : null;
    if (v) {
      badge(v, w - 27, 1);
      let nm = v.def.name;
      if (nm.length * 8 > (touch ? Math.min(bw + 4, w - 66 - bw) : w - 66 - bw)) nm = /, | the | off | in |Carl/.test(nm) ? nm.split(/[ ,]/)[0] : nm.split(" ").pop();
      text(nm, w - 31, 4, 8, "#fff", "#ffb692", 1);
      const n = bw - 2, x = w - 33 - n;
      bar(x, 16, n, v.hp / v.def.hp, 0, "#ffff92", "#ffb600", "#b64900", 7);
    }
    text(s, 5, 38, 8, "#fff", "#92dbff");
    if (h.showT > 0) {
      h.showT--;
      if (h.show > 2) text(h.show + " hits", 5, 50, 8, "#ffdb49", "#ff6d24");
    }
    const cy = loH * .36;
    if (b.go > 0 && b.phase === "walk" && (time * 3 | 0) % 2) {
      const x = w - 26, y = R(loH * .45);
      text("Go", x - 22, y, 16, "#ffdb49", "#ff6d24", .5);
      px.fillStyle = "#ffdb49";
      for (let i = 0; i < 8; i++) px.fillRect(x + 4 + i, y + i, 2, 16 - i * 2);
    }
    {
      const n = MAP.places.findLastIndex(p => h.x >= p[0]);
      if (b.at === undefined || n > b.at) {
        b.placeT = b.at === undefined && !b.gate ? 0 : 160;
        b.at = n;
      }
      if (b.placeT > 0 && !banner && !(touch && band < 120 && (h.say || b.foes.some(f => f.say))) && (loH > w * 1.2 || !h.loud && !b.foes.some(f => f.loud))) {
        b.placeT--;
        shout(MAP.places[n][1], 66, "#fff", "#92dbff", 16);
        text(MAP.places[n][2], w / 2, 78, 8, "#ffdb49", "#ff6d24", .5);
      }
    }
    {
      const G = b.phase === "walk" && b.foes.find(f => f.def.look.goat);
      if (G && G.hp === G.def.hp && !b.foes.some(f => f.loud) && !h.loud) {
        const y = loH * (loH > w * 1.1 ? .9 : .84);
        text("Do not hit the goat", w / 2, y, 8, "#fff", "#92dbff", .5);
        text("Dodge. Let him hit the fence", w / 2, y + 12, 8, "#ffdb49", "#ff6d24", .5);
      }
    }
    if (b.nab && h.st === "held") {
      const cy2 = loH * (loH > w * 1.1 ? .9 : .8);
      shout(touch ? "Tap to break free" : "Mash to break free", cy2, (time * 6 | 0) % 2 ? "#fff" : "#ffdb49", "#ff6d24", w > 300 ? 16 : 8);
      const need = [ 5, 8, 11 ][b.level];
      for (let i = 0; i < need; i++) fill((w >> 1) - need * 4 + i * 8, R(cy2) + 12, 6, 6, i < (h.tug || 0) ? "#ffdb49" : "#24246d");
    }
    if (b.phase === "clear" && b.pt < 70) shout("Knocked spark out", cy);
    if (banner) banner.tall ? bigName(banner.name, loH > w ? loH * .3 : 62) : shout(banner.name, loH * .3);
    const B = $("btns");
    B.querySelector("[data-b=ck]").classList.toggle("full", full);
    B.querySelector("[data-b=sp]").classList.toggle("dim", !h.slices && h.sweepT > 0);
  }
  function warmUp() {
    const kinds = new Set(GATES.flatMap(g => g.wave.map(q => q[0]))), used = [ ...Object.values(FOES).filter(d => kinds.has(d.id)), ...kinds.has("dunk") ? [ ROSTER.find(r => r.id === "dunk") ] : [] ];
    warm = [];
    const bagged = {
      ...ROSTER[0],
      set: ROSTER[0].id + "bag",
      look: {
        ...ROSTER[0].look,
        bag: 1,
        bored: 0
      }
    }, add = (d, o) => warm.push(() => frameArt(Object.assign(newWalker(d, 0, 0, o.face, 1), o), o.at || 0)), hits = {
      ...HITS,
      ...KITS.theo
    };
    for (const face of [ 1, -1 ]) {
      for (const d of [ ROSTER[0], ...used ]) {
        for (let i = 0; i < 6; i++) add(d, {
          face: face,
          vx: 3,
          walk: i * 21 + 2
        });
        add(d, {
          face: face,
          st: "hit",
          stun: 20,
          t: 1,
          low: 0
        });
        add(d, {
          face: face,
          st: "hit",
          stun: 20,
          t: 1,
          low: 1
        });
        add(d, {
          face: face,
          st: "down",
          y: -9
        });
        add(d, {
          face: face,
          st: "down"
        });
        add(d, {
          face: face,
          st: "up",
          t: 2
        });
      }
      for (const k of [ "p0", "p2", "p3", "kick", "far", "near", "big" ]) for (const n of [ 1, hits[k].s, hits[k].s + 1, hits[k].s + hits[k].a + 1, hits[k].s + hits[k].a + hits[k].r ]) add(ROSTER[0], {
        face: face,
        st: "atk",
        mv: {
          ...hits[k]
        },
        mt: n
      });
      for (const [d, ks] of [ [ FOES.h, [ "hay", "pie", "sausage", "kebab", "tin" ] ], [ FOES.mo, [ "flurry" ] ], [ FOES.jean, [ "flurry" ] ], [ FOES.cadge, [ "book", "stool", "mower", "pester", "dip", "tin" ] ], [ FOES.jax, [ "ride" ] ], [ FOES.cody, [ "ride" ] ], [ FOES.edna, [ "ram", "flurry" ] ], [ FOES.winnie, [ "ram", "flurry" ] ], [ FOES.dot, [ "ram", "flurry" ] ], [ FOES.clive, [ "butt", "nudge", "leap" ] ], [ FOES.trish, [ "reel", "rush", "jab" ] ], [ FOES.pete, [ "fine", "rush", "kick" ] ], [ FOES.terry, [ "express", "brew", "lever", "kick", "jab" ] ], [ FOES.neil, [ "haddock", "cast", "maggots", "tin" ] ], [ FOES.davey, [ "mill", "belly", "tin" ] ], [ FOES.gail, [ "keys9" ] ], [ FOES.frank, [ "parcel9" ] ], [ FOES.lorna, [ "mat9" ] ], [ FOES.len, [ "gnome" ] ], [ FOES.tim, [ "hubcap" ] ], [ FOES.noel, [ "bauble" ] ], ...FOES.tony ? [ [ FOES.tony, [ "ride", "kick", "jab", "lid", "spanner" ] ] ] : [], ...[ "robbo", "deano", "smithy" ].map(k => [ FOES[k], [ "tackle" ] ]), [ FOES.queenie, [ "reign", "handbag", "cabbage", "peas", "tin" ] ], [ FOES.nick, [ "wag", "hoof", "lurch", "nab", "sip" ] ], [ ROSTER.find(r => r.id === "dunk"), [ "jab", "kick", "lob", "barge", "tin" ] ] ]) if (used.includes(d)) for (const k of ks) if (k === "ride") for (const n of [ 0, 24, 1, 25 ]) add(d, {
        face: face,
        st: "ride",
        walk: n,
        lean: n & 1
      }); else for (const n of [ 1, FOE_HITS[k].s, FOE_HITS[k].s + 1, FOE_HITS[k].s + 10 ]) add(d, {
        face: face,
        st: "atk",
        mv: {
          ...FOE_HITS[k]
        },
        mt: n
      });
      for (const d of used) if (!d.boss && d.brain !== "lady") for (const k of [ "jab", "kick" ]) for (const n of [ 1, FOE_HITS[k].s, FOE_HITS[k].s + 1 ]) add(d, {
        face: face,
        st: "atk",
        mv: {
          ...FOE_HITS[k]
        },
        mt: n
      });
    }
    const early = [];
    for (const face of [ 1, -1 ]) {
      const put = o => early.push(() => frameArt(Object.assign(newWalker(bagged, 0, 0, face, 1), o, {
        face: face
      }), o.at || 0));
      for (let i = 0; i < 6; i++) put({
        vx: 3,
        walk: i * 21 + 2
      });
      for (let i = 0; i < 4; i++) {
        put({
          at: i / 4.5 + .01
        });
        put({
          st: "taunt",
          at: i / 9 + .01
        });
      }
      for (const k of [ "p0", "p2", "p3", "kick", "far", "near", "big" ]) for (const n of [ 1, hits[k].s, hits[k].s + 1, hits[k].s + hits[k].a + 1, hits[k].s + hits[k].a + hits[k].r ]) put({
        st: "atk",
        mv: {
          ...hits[k]
        },
        mt: n
      });
    }
    warm.unshift(...early);
    for (let i = Math.ceil(STREET_LEN / STAGE_W) - 1; i > 0; i--) warm.push(() => stretch(i));
  }
  let clear = null;
  const hits = (x, y, w, h, r) => x < r[0] + r[2] && x + w > r[0] && y < r[1] + r[3] && y + h > r[1];
  function caption(f, X, bars, band) {
    const VW = view.width, VH = view.height, up = W < 1.12 * H, bw = Math.min(96, (loW >> 1) - 34) + 36, mid = (loW - bw * 2 - 8) * P, top = !up && mid > 148 * 1.2 * dpr, u0 = Math.max(1, R(Math.max(11.5, Math.min(15, up ? W / 26 : H / 27)) * dpr / 8)), slot = top ? mid : VW - 10 * u0;
    let u = top ? Math.min(u0, Math.max(1, Math.floor(mid / 148 * 2) / 2)) : u0, rows;
    for (;;u -= .5) {
      const most = Math.max(10, Math.min(28, Math.floor((slot / u - 40) / 8)));
      rows = [ "" ];
      for (const s of f.say.split(" ")) {
        const r = rows[rows.length - 1];
        if (r && r.length + s.length >= most) rows.push(s); else rows[rows.length - 1] = r ? r + " " + s : s;
      }
      if (!top || rows.length < 4 || u - .5 < 1.25 * dpr) break;
    }
    const W1 = Math.max(...rows.map(r => r.length)) * 8 + 36, H1 = Math.max(26, rows.length * 11 + 7), w = W1 * u, h = H1 * u, hx = Math.max(0, Math.min(VW, X(f.x) * P)), titled = street.placeT > 0;
    if (f.said?.s !== f.say || f.said.vw !== VW) {
      const free = y => ![ ...clear, ...bars ].some(r => hits(0, y, VW, h, r)), low = (band - 5) * P - h, at = band ? low >= (titled ? 92 : 50) * P && free(low) ? low : (band + 4) * P : top ? 4 * u : 50 * P, under = top ? [] : clear.filter(r => r[1] < VH * .3 && hits(0, at, VW, h, r)).map(r => r[1] + r[3] + 2 * u), y = Math.max(at, ...under);
      f.said = {
        s: f.say,
        vw: VW,
        y: y
      };
    }
    const bx = R(Math.max(5 * u, Math.min(VW - w - 5 * u, top ? (VW - w) / 2 : hx - w / 2))), by = R(f.said.y), box = (x, y, a, b, col) => {
      cx.fillStyle = col;
      cx.fillRect(bx + x * u, by + y * u, a * u, b * u);
    }, tx = Math.max(5, Math.min(W1 - 11, R((hx - bx) / u) - 3)), paper = f.loud ? "#ffffb6" : "#fff";
    box(-1, -2, W1 + 2, H1 + 4, "#000024");
    box(-2, -1, W1 + 4, H1 + 2, "#000024");
    box(tx - 1, H1, 8, 4, "#000024");
    box(tx + 1, H1 + 4, 4, 2, "#000024");
    box(0, 0, W1, H1, paper);
    box(tx, H1, 6, 2, paper);
    box(tx + 2, H1 + 2, 2, 2, paper);
    const v = mug(f.def.look, setId(f.def), "fierce", f === street.hero ? 0 : 1), my = H1 - 22 >> 1;
    box(3, my, 22, 22, f === street.hero ? "#246d92" : "#922449");
    if (v) cx.drawImage(v, bx + 3 * u, by + my * u, 22 * u, 22 * u);
    cx.font = `${8 * u}px ${FONT}`;
    cx.textAlign = "left";
    cx.textBaseline = "top";
    cx.fillStyle = "#000024";
    const ty = H1 - rows.length * 11 + 3 >> 1;
    rows.forEach((r, i) => cx.fillText(r, bx + 30 * u, by + (ty + i * 11) * u));
  }
  function speech(cast, X, Y, bars, band) {
    const talk = cast.filter(f => f.say);
    if (!talk.length) return;
    if (!clear) {
      const o = view.getBoundingClientRect();
      clear = [ ...document.querySelectorAll("#pause,#base,#btns b") ].map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [ (r.left - o.left - 5) * dpr, (r.top - o.top - 5) * dpr, (r.width + 10) * dpr, (r.height + 10) * dpr ]);
    }
    const VW = view.width, VH = view.height, hud = bars.map(r => r.map(v => v * P)), no = [ ...clear, ...hud ];
    if (S.mode === "street" && touch) return caption(talk.find(f => f.loud) || talk[0], X, band ? [] : hud, band);
    for (const f of talk) {
      const up = W < 1.12 * H, u = Math.max(P, R(Math.min(26, up ? W / 20.5 : H / 19) * dpr / 8)) + (f.loud && up && H > 440 ? 1 : 0), hx = Math.max(0, Math.min(VW, X(f.x) * P)), hy = (Y(FLOOR + (f.z || 0) + f.y - 236 * f.def.size) - (S.mode === "street" ? R(rise(f.x) * MD) : 0)) * P, head = [ hx - 13 * P, hy, 26 * P, 26 * P ];
      let best = null, low = 1e9;
      for (const most of f.said?.s === f.say && f.said.ok ? [ f.said.most ] : up ? [ Math.min(16, Math.floor((VW / u - 20) / 8)) ] : [ 20, 14 ]) {
        const rows = [ "" ];
        for (const s of f.say.split(" ")) {
          const r = rows[rows.length - 1];
          if (r && r.length + s.length >= most) rows.push(s); else rows[rows.length - 1] = r ? r + " " + s : s;
        }
        const w = (Math.max(...rows.map(r => r.length)) * 8 + 12) * u, h = (rows.length * 11 + 9) * u, x0 = hx - w / 2, y0 = hy - h - 7 * u;
        for (let i = -8; i <= 8; i++) for (let j = -2; j <= 8; j++) {
          const x = Math.max(3 * u, Math.min(VW - w - 3 * u, x0 + i * w / 9)), y = Math.max(3 * u, Math.min(VH - h - 8 * u, y0 + j * h / 5)), c = Math.abs(x - x0) + 1.5 * Math.abs(y - y0) + (hits(x, y, w, h, head) ? Math.max(160 * dpr, up ? 0 : VH * .65) : 0) + (hud.some(r => hits(x, y, w, h, r)) ? 1e4 : 0) + (clear.some(r => hits(x, y, w, h, r)) ? 1e5 : 0);
          if (c < low) {
            low = c;
            best = [ x, y, w, h, rows, most ];
          }
        }
      }
      const [, , w, h, rows, most] = best;
      if (f.said?.s !== f.say) f.said = {
        s: f.say,
        x: best[0],
        y: best[1],
        w: w,
        h: h,
        most: most
      };
      const q0 = f.said;
      q0.w = w;
      q0.h = h;
      q0.most = most;
      q0.ok = low < 1e4;
      q0.x += (best[0] - q0.x) * .2;
      q0.y += (best[1] - q0.y) * .2;
      if (no.some(r => hits(q0.x, q0.y, w, h, r))) [q0.x, q0.y] = best;
      const bx = R(q0.x), by = R(q0.y), box = (x, y, a, b, col) => {
        cx.fillStyle = col;
        cx.fillRect(bx + x * u, by + y * u, a * u, b * u);
      }, W1 = w / u, H1 = h / u, paper = f.loud ? "#ffffb6" : "#fff", tx = Math.max(5, Math.min(W1 - 11, R((hx - bx) / u) - 3)), tail = by + h <= hy + 4 * u, side = tail || hx > bx - 2 * u && hx < bx + w + 2 * u ? 0 : hx < bx ? -1 : 1, ty = Math.max(4, Math.min(H1 - 10, R((hy - by) / u + 8)));
      box(-1, -2, W1 + 2, H1 + 4, "#000024");
      box(-2, -1, W1 + 4, H1 + 2, "#000024");
      if (tail) {
        box(tx - 1, H1, 8, 5, "#000024");
        box(tx + 1, H1 + 5, 4, 2, "#000024");
      }
      if (side) {
        const e = side < 0 ? -5 : W1;
        box(e, ty - 1, 5, 8, "#000024");
        box(side < 0 ? -7 : W1 + 5, ty + 1, 2, 4, "#000024");
      }
      box(0, 0, W1, H1, paper);
      if (f.loud) {
        box(1, 1, W1 - 2, 1, "#ffb600");
        box(1, H1 - 2, W1 - 2, 1, "#ffb600");
        box(1, 1, 1, H1 - 2, "#ffb600");
        box(W1 - 2, 1, 1, H1 - 2, "#ffb600");
      }
      if (side) {
        box(side < 0 ? -3 : W1, ty, 3, 6, paper);
        box(side < 0 ? -5 : W1 + 3, ty + 2, 2, 2, paper);
      }
      if (tail) {
        box(tx, H1, 6, 3, paper);
        box(tx + 2, H1 + 3, 2, 2, paper);
      }
      cx.font = `${8 * u}px ${FONT}`;
      cx.textAlign = "left";
      cx.textBaseline = "top";
      cx.fillStyle = "#000024";
      rows.forEach((r, i) => cx.fillText(r, bx + 6 * u, by + (6 + i * 11) * u));
    }
  }
  const CARD = 165;
  function levelCard(t, top) {
    const w = loW, big = Math.min(48, Math.floor((w - 16) / 56) * 8, Math.max(24, Math.floor(loH * .19 / 8) * 8)), sub = Math.min(24, Math.floor((w - 16) / (WALK.name.length * 8)) * 8), job = WALK.job || "Get to " + WALK.to, small = w > job.length * 16 + 40 ? 16 : 8, tall = big + sub + small + 48, y = R(top + (loH - top - tall) * .4);
    const ease = (a, n) => calm ? 1 : Math.max(0, Math.min(1, (t - a) / n)), go = calm ? 0 : Math.max(0, t - CARD + 10) / 10 * (w + 60), line = (y1, h, col, off) => {
      px.fillStyle = tame(col);
      for (let j = 0; j < h; j++) {
        const s = R((y1 + j - y) * -.3);
        px.fillRect(R(-w - 60 + (w + 60) * ease(off, 9) + go) + s - 20, y1 + j, w + 80, 1);
      }
    };
    if (t < CARD - 8) {
      px.fillStyle = "#000024";
      for (let j = 0; j < loH; j++) if (j % 3) px.fillRect(0, j, w, 1);
    }
    line(y - 5, tall + 10, "#000024", 0);
    line(y, tall, "#b60024", 1);
    line(y + big + 22, tall - big - 22, "#242492", 3);
    line(y + big + 20, 3, "#ffdb00", 3);
    line(y, 3, "#ffdb00", 5);
    line(y + tall - 3, 3, "#ffdb00", 5);
    const thump = t > 16 && t < 24 && !calm ? t & 1 ? 2 : -2 : 0;
    if (t > 7) text("LEVEL " + (WALKS.indexOf(WALK) + 1), w / 2 + (1 - ease(7, 9)) * w + go, y + 12 + thump, big, "#fff", "#ffdb49", .5);
    if (t > 34) text(WALK.name.toUpperCase(), w / 2 - (1 - ease(34, 8)) * w + go, y + big + 30, sub, "#ffdb49", "#ff6d24", .5);
    if (t > 58) text(job, w / 2 + go, y + big + sub + 38, small, "#fff", "#92dbff", .5);
  }
  function hud() {
    const half = 19, bw = Math.min(200, (loW >> 1) - half - 30), bh = 9, y = 7, mid = loW >> 1, fill = (x, yy, w, h, col) => {
      px.fillStyle = col;
      px.fillRect(x, yy, w, h);
    };
    world.f.forEach((f, i) => {
      const at = (o, w) => i ? mid + half + o : mid - half - o - w, edge = i ? mid + half + bw : mid - half - bw, hot = f.cheek >= FULL && (time * 8 | 0) % 2;
      fill(at(-2, bw + 4), y - 2, bw + 4, bh + 4, INK);
      fill(at(-1, bw + 2), y - 1, bw + 2, bh + 2, "#fff4dc");
      fill(at(0, bw), y, bw, bh, "#3d1f38");
      const hp = f.hp > 0 ? Math.max(1, R(bw * f.hp / f.def.hp)) : 0, gh = R(bw * f.ghost / f.def.hp), low = f.hp / f.def.hp < .25;
      if (gh > hp) fill(at(bw - gh, gh), y, gh, bh, "#fff");
      if (hp) {
        const x = at(bw - hp, hp);
        fill(x, y, hp, bh, low ? "#ef3e36" : "#ff6d92");
        fill(x, y + 1, hp, 2, low ? "#ff9a8a" : "#ffd0dc");
        fill(x, y + 6, hp, 3, low ? "#a82434" : "#c9396b");
        if (hp < bw) for (const yy of [ 1, 4, 7 ]) fill(i ? x : x + hp - 1, y + yy, 1, 1, gh > hp ? "#fff" : "#3d1f38");
      }
      const cw = R(bw * .6), k = R(cw * f.cheek / FULL), y2 = y + bh + 4;
      fill(at(bw - cw - 1, cw + 2), y2 - 1, cw + 2, 6, INK);
      if (k) {
        const x = at(bw - k, k);
        fill(x, y2, k, 4, hot ? "#fff" : "#ffc145");
        fill(x, y2 + 2, k, 2, hot ? "#ffe9a8" : "#e2702b");
      }
      const mood = f.hp <= 0 ? "ko" : f.st === "hit" || f.st === "down" ? "hit" : "free", fx = i ? edge + 4 : edge - 26;
      fill(fx - 1, y - 3, 24, 24, INK);
      fill(fx, y - 2, 22, 22, i ? "#8e1f2c" : "#1c5a78");
      fill(fx, y + 9, 22, 11, i ? "#5a1424" : "#123c56");
      px.drawImage(stash["mug" + f.def.id + mood + i] ||= sprite(null, 22, 22, i ? 9 : 13, 11, 1, c => {
        if (i) c.scale(-1, 1);
        if (f.def.look.fisher) c.translate(0, 2);
        c.scale(.76, .76);
        face(c, f.def.look, mood === "ko" ? "out" : mood === "hit" ? "hurt" : "fierce", 1, 0);
      }, f.pal), fx, y - 2);
      text(f.def.name, edge, y2 + 12, 8, "#fff4dc", "#ffc145", i);
      for (let n = 0; n < 2; n++) {
        const x = at(4 + n * 11, 7), won = f.wins > n;
        fill(x - 1, y2 - 1, 9, 6, INK);
        fill(x + 1, y2 + 5, 5, 4, INK);
        fill(x + 2, y2 + 9, 3, 2, INK);
        fill(x, y2, 7, 4, won ? "#fff4dc" : "#5b6779");
        fill(x + 2, y2 + 4, 3, 3, won ? "#dd9a4e" : "#3d4757");
        fill(x + 3, y2 + 7, 1, 2, won ? "#dd9a4e" : "#3d4757");
      }
      if (f.showT > 0) {
        f.showT--;
        text(f.show + " hits", i ? loW - 6 : 6, 50, 8, "#ffe08a", "#ff8a2b", i);
      }
    });
    $("btns").querySelector("[data-b=ck]").classList.toggle("full", world.f[0].cheek >= FULL);
    const n = String(Math.ceil(world.clock / 60)).padStart(2, "0"), red = world.clock < 600, cy = loH * .4;
    text(n, mid, y - 2, 16, red ? "#ff8a7a" : "#fff", red ? "#ef3e36" : "#8fe0d2", .5);
    if (world.phase === "intro") {
      if (world.pt < 62) shout([ "Round one", "Round two", "Round three" ][world.round - 1] || "Decider", cy, "#fff", "#8fe0d2"); else shout("Go on, then", cy);
    }
    if (world.phase === "end" && world.pt < 60) shout(world.winner < 0 ? "Awkward draw" : world.byTime ? "Time, please" : "That's you told", cy);
    if (banner) shout(banner.name, loH * .33);
  }
  let last = 0, owed = 0;
  function step() {
    time += 1 / 60;
    if (titled()) return;
    if (S.mode === "street") {
      const b = street;
      if (demo && S.screen !== "menu") {
        return;
      }
      app.classList.toggle("card", !!b.card && !demo);
      if (b.card && !demo) {
        if (b.card === 1) Sound.play({
          k: "level"
        });
        if (++b.card > CARD) {
          b.card = 0;
          b.hero.buf = {};
        }
        return;
      }
      const slow = b.phase === "clear" && b.pt < 40 && b.tick % 3, n = demo ? streetBot(b, .5) : both(solo(), pad);
      if (!demo && (punchKeys() || holdHit)) n.hit = 1;
      if (slow) b.tick++; else {
        b.terse = touch;
        streetTick(b, n);
      }
      events();
      if (S.mode !== "street") return;
      if (banner && --banner.t <= 0) banner = null;
      stepParts();
      return;
    }
    if (world.phase === "pose") {
      for (const f of world.f) {
        f.x = 700 + (f === world.f[0] ? -1 : 1) * 118;
        animate(f, time);
      }
      return;
    }
    const two = S.two && !demo;
    const a = demo ? think(world, 0, 1) : two ? read(P1) : both(solo(), pad), b = two ? read(P2) : think(world, 1, demo ? 1 : S.level);
    const slow = world.phase === "end" && world.pt < 34 && world.tick % 3;
    if (slow) world.tick++; else tick(world, [ a, b ]);
    events();
    if (banner && --banner.t <= 0) banner = null;
    for (const f of world.f) if (!(world.hold > 0 && world.hold < 12)) animate(f, time);
    stepParts();
  }
  function stepParts() {
    for (const p of parts) {
      p.life -= p.d;
      if (!p.star) {
        p.x += p.vx;
        p.y += p.vy;
        if (!p.word && !p.goo) p.vy += .3;
      }
    }
    parts = parts.filter(p => p.life > 0).slice(-140);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    owed = Math.min(100, owed + now - last);
    last = now;
    if (S.paused || !W) {
      owed = 0;
      if (W) draw();
      return;
    }
    let n = 0;
    while (owed >= 16.6 && n++ < 5) {
      step();
      owed -= 16.667;
    }
    draw();
  }
  window.cheeky = {
    S: S,
    get world() {
      return world;
    },
    get street() {
      return street;
    },
    toFight: toFight,
    toStreet: toStreet,
    show: show,
    held: held
  };
  window.claude?.hot?.snapshot?.(() => ({
    walk: S.walk,
    a: S.a,
    b: S.b,
    stage: S.stage,
    level: S.level,
    two: S.two
  }));
  const boot = d => {
    if (WALKS[d?.walk]) goWalk(d.walk);
    for (const k of [ "a", "b" ]) if (ROSTER[d?.[k]]) S[k] = d[k];
    if (STAGES[d?.stage]) S.stage = d.stage;
    if (d?.level >= 0 && d.level < 3) S.level = d.level;
    for (const [k, v] of Object.entries({
      sky: [ "#b6dbff", "#4992ff", "#2449b6" ],
      green: [ "#b6ff92", "#24b649", "#006d49" ],
      gold: [ "#ffffb6", "#ffb600", "#b66d00" ],
      red: [ "#ffb6b6", "#ff2424", "#920024" ],
      pause: [ "#6d6db6", "#24246d", "#000049" ]
    })) app.style.setProperty("--p-" + k, roundPic(28, v));
    const W2 = {
      "#": "#000024",
      w: "#ffffff",
      y: "#ffdb49",
      r: "#db0024",
      s: "#b6b6db"
    };
    for (const [k, v] of Object.entries({
      fist: [ "...#########..", "..#wwwwwwwww#.", ".#ww#ww#ww#ww#", ".#ww#ww#ww#ww#", ".#ww#ww#ww#ww#", "##ww#ww#ww#ws#", "#wwwwwwww#wws#", "#wwwwwwwww###.", "#wwwwwwwwwws#.", ".#wwwwwwwwss#.", "..#sssssssss#.", "..##########.." ],
      boot: [ ".#######......", ".#wwwws#......", ".#wwwws#......", ".#wwwws#......", ".#rrrrr#......", ".#wwwws##.....", ".#wwwwwww###..", ".#wwwwwwwwww#.", ".#wwwwwwwwwws#", ".#############", ".#ss#ss#ss#ss#", ".##.##.##.##.." ],
      cheek: [ "..##########..", ".#wwwwwwwwww#.", "#wwwwwwwwwwww#", "#wwr#wwwwr#ww#", "#wwwwwwwwwwww#", "#wwr#rrrrr#ww#", "#wwwwwrrwwwws#", ".#wwwwwwwwws#.", "..###ww#####..", "....#w#.......", "....##........" ],
      bolt: [ ".....######", "....#yyyy#.", "...#yyyy#..", "..#yyyy###.", ".#yyyyyyy#.", ".####yyy#..", "....#yy#...", "...#yy#....", "...#y#.....", "...##......" ]
    })) app.style.setProperty("--i-" + k, drawnPic(v, W2));
    app.style.setProperty("--p-nub", roundPic(26, [ "#ffffff", "#b6b6db", "#6d6d92" ]));
    app.style.setProperty("--p-stick", roundPic(56, [ "#242449", "#000024", "#242449" ]));
    app.style.setProperty("--star", drawnPic([ ...STAR.map(r => r + "..") ], {
      "#": "#ffdb00"
    }));
    app.style.setProperty("--slice", drawnPic(SLICE, {
      "#": "#000024",
      c: "#db9249",
      y: "#ffdb49",
      r: "#db0024"
    }));
    buildPick();
    toMenu();
    warmUp();
    requestAnimationFrame(t => {
      last = t;
      frame(t);
    });
    const ink = () => {
      if (inked) return;
      inked = true;
    };
    setTimeout(ink, 3e3);
    Promise.all([ document.fonts?.load("30px Shrikhand"), document.fonts?.load('8px "Press Start 2P"'), document.fonts?.load('20px "Jersey 15"') ]).then(() => {
      layers = {};
      stash = {};
      sheets = {};
      scenery = null;
      for (const r of TOWN) r.pic = r.done = null;
    }).catch(() => {}).finally(ink);
  };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
