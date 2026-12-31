const ROSTER = [ {
  id: "theo",
  stars: [ 3, 3, 1 ],
  name: "Theo",
  tag: "Heartland rocker",
  style: "Long reach, light hits",
  hp: 92,
  speed: 4.9,
  power: .98,
  size: 1.04,
  build: .76,
  reach: 1.16,
  look: {
    skin: "#ecb997",
    hairCol: "#4e3226",
    hair: "curls",
    beard: "neat",
    eyes: "#5b98cc",
    nose: .3,
    bored: 1,
    top: "#2b6fd6",
    trim: "#f4f4ee",
    legs: "#924924",
    shoes: "#f4f4ee",
    flare: true,
    kit: [ "#1f9a50", "#f4f4ee", "#d9322c" ],
    trainers: "#d9322c",
    tattoo: 0,
    sherpa: [ "#6d92b6", "#fff6e0" ],
    fisher: "#2c7a52"
  },
  s1: {
    kind: "shot",
    name: "Extra pepperoni",
    prop: "pizza",
    pose: "fling",
    dmg: 8,
    speed: 6.4,
    s: 17,
    r: 32,
    arc: {
      y: -90,
      vy: -1.2,
      g: .04,
      wob: 1.4,
      r: 14
    }
  },
  s2: {
    kind: "sweep",
    name: "Mic-stand sweep",
    prop: "mic",
    dmg: 9
  },
  finale: {
    kind: "barrage",
    name: "Power chord",
    prop: "chord",
    pose: "strum",
    dmg: 7
  },
  taunts: [ "Lad.", "Not ideal this.", "I only want chips.", "Can we not?", "I have not had me dinner yet.", "Every single time.", "Is this necessary, lad?", "I am starving here.", "Long way round, this.", "Just let us past.", "You enjoying this?" ],
  win: "Can I get my chips now?",
  order: "Finally. Chips.",
  chat: {
    start: [ "Three pubs, one chippy. Wish me luck.", "Dinnertime. Chippy. Simple.", "Lovely day for it. Not this. Chips.", "Your thumbs, lad. This is on you.", "Chips. In and out. Watch." ],
    wave: [ "Oh good. More of yous.", "Did yous all get the same trackie?", "Is there a sign-up sheet?", "Can we do this after me dinner?", "I was nearly there and all.", "Go on then. Form a queue.", "Puffer jackets. In July." ],
    wezzy: [ "Ah back to Wezzy, here we go again." ],
    mainey: [ "Liquid dinner, is it?", "Happy birthday. Let us past." ],
    fantail: [ "Not in here. Please not in here." ],
    boss: [ "I only want chips, H.", "A chippy that shuts for dinner. Genius, H." ],
    haggle: [ "Is there a deal on?", "Just the chips, H.", "I've got the right money and all." ],
    pies: [ "Not the good fucking pies.", "I'd have paid for that." ],
    lady: [ "Sorry, love.", "She started it.", "Sorry. Sorry. Ow." ],
    hit: [ "That looked sore.", "Soz, la.", "Have a lie down, lad.", "That was the buttons, not me.", "Next." ],
    pizza: [ "That was me good slice.", "I'd have eaten that." ],
    hurt: [ "Mind the coat.", "Who's on the controls here?", "You did see him, yeah?", "Ow. For fuck's sake." ],
    low: [ "Bit peckish, bit dying.", "Find us some food, will you?" ],
    food: [ "Bin chips. Class.", "Don't tell me mum.", "I've had worse." ],
    back: [ "You had one job, lad.", "We'll say that never happened." ],
    go: [ "Can I go now?", "Right. Where was I?" ],
    idle: [ "Take your time. It's only me dinner going cold.", "You gone for a shite?", "I'll just stand here then.", "Boiling in this coat." ],
    win: [ "Finally. Chips.", "Chips for dinner. Sorted." ]
  }
}, {
  id: "dunk",
  stars: [ 2, 1, 3 ],
  name: "Big Dunk",
  tag: "Biscuit-based brawler",
  style: "Heavy hitter",
  hp: 102,
  speed: 3,
  power: .98,
  size: 1.07,
  build: 1.38,
  look: {
    skin: "#f0b48c",
    hairCol: "#b5512b",
    hair: "bald",
    top: "#ef3e36",
    trim: "#fff4dc",
    legs: "#34495a",
    shoes: "#4a2c22",
    beard: "full",
    jaw: 1,
    apron: "#e9dcc0"
  },
  s1: {
    kind: "lob",
    name: "Biscuit lob",
    prop: "biscuit",
    dmg: 10,
    speed: 6
  },
  s2: {
    kind: "charge",
    name: "Belly barge",
    dmg: 10,
    speed: 7.5,
    armour: true
  },
  finale: {
    kind: "rain",
    name: "Emptying the tin",
    prop: "biscuit",
    dmg: 8
  },
  taunts: [ "I have not had my tea.", "That tickled.", "Kettle is on. Hurry up." ],
  win: "Right. Who wants a brew?"
}, {
  id: "nettle",
  stars: [ 1, 3, 2 ],
  name: "Nettle",
  tag: "Late for everything",
  style: "Fast and sharp",
  hp: 92,
  speed: 5.1,
  power: .94,
  size: .95,
  build: .86,
  look: {
    skin: "#e8ab84",
    hairCol: "#d6336c",
    hair: "tail",
    top: "#157f6e",
    trim: "#ffe08a",
    legs: "#26323f",
    shoes: "#ef3e36",
    glasses: true
  },
  s1: {
    kind: "rise",
    name: "Brolly up",
    prop: "brolly",
    dmg: 12
  },
  s2: {
    kind: "charge",
    name: "Scooter dash",
    prop: "scooter",
    dmg: 10,
    speed: 12
  },
  finale: {
    kind: "rush",
    name: "Rush hour",
    dmg: 34
  },
  taunts: [ "Can we speed this up?", "I have a bus to catch.", "Oh, were you trying?" ],
  win: "Two minutes late. Your fault."
}, {
  id: "nan",
  stars: [ 2, 2, 2 ],
  name: "Nan Marrow",
  tag: "Allotment enforcer",
  style: "Tricky",
  hp: 96,
  speed: 3.8,
  power: 1,
  size: .97,
  build: 1.02,
  look: {
    skin: "#f3c9a5",
    hairCol: "#c9d2da",
    hair: "bun",
    top: "#c2557f",
    trim: "#fff4dc",
    legs: "#4d6a8a",
    shoes: "#2f7d5b",
    coat: "long",
    glasses: true,
    old: true
  },
  s1: {
    kind: "shot",
    name: "Homemade jam",
    prop: "jar",
    dmg: 11,
    speed: 4.6
  },
  s2: {
    kind: "blink",
    name: "Just popping out",
    dmg: 0
  },
  finale: {
    kind: "rain",
    name: "Bumper crop",
    prop: "marrow",
    dmg: 8
  },
  taunts: [ "You look peaky, love.", "I have knitted tougher.", "Wipe your feet." ],
  win: "Now finish your greens."
} ];
