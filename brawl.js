const DEPTH = 118;

const PATTER = [ "Heavy this.", "Get on this lad.", "Scatty kid you, la.", "Do one, knobhead.", "State of them flares.", "What you saying, lad?", "Go 'ed then.", "Wool!", "Sausage.", "Not even bothered, la.", "Where you going, lad?", "You what, la?" ];

const LIVELY = [ "It is me birthday, la.", "Is this a queue?", "Who is getting them in?", "Tune, this.", "I have work at two.", "Hold me pint.", "One more then home." ];

const REGULAR = [ "You lost, lad?", "That was my stool.", "We were watching that.", "I had winner stays on.", "You are stood in my sun.", "My round. Your problem." ];

const CHIPPY = [ "Get out me shop!", "Cheeky sod.", "We have just mopped.", "Can you not read? Shut for dinner.", "I will tell your mum.", "Mind me apron." ];

const LEAGUE = [ "Man on!", "Get stuck in!", "That was a dive.", "On me head!", "Half time oranges, lad?", "He is not marking anyone!", "I had trials, you know.", "Second ball! SECOND BALL!", "We are only eleven down!", "Who is he with?", "I am only here for the pub after.", "Me hamstring!", "Pass it! To anyone!" ];

const CHASE = [ "There he is!", "You ruined our penalty!", "You ran off with me shin pad!", "Do not let him get to the road!", "Come back! There is two minutes left!", "Who runs in flares?", "I have run further than I did all match!", "He went this way!", "We would have won that!", "Cut him off at the skips!" ];

const REFS = [ "Is that studs?", "I am booking the lot of you.", "Name?", "I saw that!", "I did not see that.", "Play on!" ];

const KITMAN = [ "Them are size nines!", "Who has had me good boots?", "I have just washed that.", "Sixty pairs, I clean." ];

const STAFF = [ "Have you got a lanyard?", "You are not on the list.", "No autographs.", "This is a restricted hedge.", "Sign in at reception, please." ];

const COACHING = [ "Press! PRESS!", "Between the lines, lad!", "Shape! Keep your shape!", "Give me twenty!", "Lovely first touch, that." ];

const ESTATE = [ "We shut at five.", "Trade only, mate.", "You need a hard hat for this.", "It will be ready Thursday.", "I will have to order that in.", "Mind the forklift!" ];

const TIPPERS = [ "Is that garden waste?", "Have you got a permit?", "Wrong skip!", "That goes in small electricals.", "No vans!", "You cannot leave that here." ];

const FARMERS = [ "Shut the gate!", "Do not feed him!", "Wash your hands after!", "He is friendly. Mostly.", "Mind the hens!", "Who let you in?" ];

const HEADINGHOME = [ "Not been to bed yet, lad.", "Is it Saturday?", "Stop shouting, will you.", "Me head is banging.", "Who put the sun on?", "I have lost a shoe.", "What a night, that.", "Whose jacket is this?", "I could murder a tea." ];

const JOGGERS = [ "On your right!", "You are in me lane!", "Eight more K!", "Pausing me watch.", "I am in the zone!", "New personal best!", "Hydrate, lad!", "This is me rest day." ];

const MILK = [ "Two pints, was it?", "Semi-skimmed!", "I have been up since three.", "Gold top!", "Empties on the step!" ];

const POST = [ "Sorry I missed you!", "Sign for this!", "Too big for the letterbox.", "Left it with a neighbour!", "Handle with care, that says." ];

const COUNCIL = [ "Off me grass!", "I have just raked that.", "That is a flower bed.", "It is on the noticeboard.", "I only do Saturdays.", "Mind the daisies!" ];

const DOGMAN = [ "Have you seen a dog?", "BISCUIT! Here, girl!", "She never bites. I do.", "She was here a minute ago.", "You have scared her off." ];

const SATURDAYLADS = [ "It is for a wedding.", "This is me new shirt.", "Does this come in a medium?", "Where is the changing room?", "Mind me bags, lad.", "These are going back.", "Me mam is picking us up.", "I am a slim fit, me.", "Smart shoes, them." ];

const BINGO = [ "Two fat ladies!", "I only need one number!", "Clickety click!", "You made me miss a line!", "House!", "That is me lucky seat." ];

const BUSES = [ "Exact fare only.", "Not in service, lad.", "Move down the bus.", "I am on me break.", "There is another one behind." ];

const CLEANER = [ "Wet floor!", "I have just done that bit.", "Feet!", "Wipe them shoes.", "Do you live in a barn?", "Lift your legs up." ];

const TRADERS = [ "Two for a pound!", "You break it, you buy it.", "Mind me stall!", "Fresh this morning, them.", "Do you want a bag, love?", "Get your spuds!" ];

const SHOPPERS = [ "That was the last one!", "I was here first!", "Do you mind?", "Excuse ME.", "Mind me shopping!", "Half price, that!" ];

const EBIKES = [ "Out the way, la!", "Beep beep!", "Fifteen mile an hour, this!", "It does the hills for you!", "I am not even pedalling!", "Bike lane!", "Mind the paint!" ];

const DOLE = [ "You have missed your appointment.", "That is the wrong form.", "Take a ticket.", "Sign here. And here.", "Have you got two forms of ID?", "Come back Tuesday.", "Black ink only!", "Next!" ];

const FISHY = [ "Fresh off the boat!", "Do you want the head on?", "That is not me aftershave.", "Lovely bit of haddock!", "It was swimming this morning." ];

const WOOLLY = [ "That is double knit!", "I have dropped a stitch!", "Knit one, hurl one!", "Do you need needles with that?", "It is hand wash only!" ];

const CARPETS = [ "Free underlay!", "I will throw in the fitting.", "Feel the pile on that!", "Any room, any stairs!", "It is a remnant, lad. Like you." ];

const CAFF = [ "Table for one?", "Kitchen is closed, love.", "You have not cleared your tray.", "Red sauce or brown?", "I am wiping that down." ];

const BARROWS = [ "Mind your backs!", "Coming through!", "We are packing up, lad.", "That is heavy, that.", "Last orders on the bananas!", "Shift, will you?", "I have a van on double yellows." ];

const TROLLEYS = [ "Mind your ankles!", "I have got me pass, you know.", "Are you in this queue?", "I was here before the market was.", "You want feeding up.", "Do your coat up, lad.", "I have buried three trolleys.", "You are not from round here.", "Out me road, sunshine." ];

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
  des: {
    id: "des",
    name: "Des",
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
  h: {
    id: "h",
    name: "H",
    boss: 1,
    hp: 200,
    speed: 2.3,
    power: 1.05,
    size: 1.17,
    build: 1.8,
    brain: "boss",
    points: 2e3,
    lines: [ "You want salt with that?", "Shut means shut.", "Mushy peas are off.", "The fryers are not even on.", "No. Refunds." ],
    opens: "We're shut for dinner!",
    look: {
      skin: "#d8986c",
      hairCol: "#5c4a48",
      hair: "thin",
      beard: "short",
      jaw: 1.4,
      old: true,
      top: "#dcdcb4",
      trim: "#ffffff",
      legs: "#42486c",
      shoes: "#5a4a50",
      bib: "#d8242e",
      grubby: 1
    }
  },
  mo: {
    id: "mo",
    name: "Maureen",
    hp: 34,
    speed: 3.3,
    power: .8,
    size: .82,
    build: 1.05,
    brain: "lady",
    points: 250,
    lines: CHIPPY,
    look: {
      skin: "#f0b890",
      hairCol: "#d4d4e8",
      hair: "perm",
      glasses: true,
      old: true,
      head: 1.24,
      top: "#dcdcb4",
      trim: "#ffffff",
      legs: "#5a4a78",
      shoes: "#f4f4ee",
      bib: "#d8242e"
    }
  },
  jean: {
    id: "jean",
    name: "Jean",
    hp: 30,
    speed: 3.7,
    power: .8,
    size: .79,
    build: .95,
    brain: "lady",
    points: 250,
    lines: CHIPPY,
    look: {
      skin: "#d89470",
      hairCol: "#b092dc",
      hair: "perm",
      old: true,
      head: 1.24,
      top: "#dcdcb4",
      trim: "#ffffff",
      legs: "#34405a",
      shoes: "#f4f4ee",
      bib: "#d8242e"
    }
  },
  macca: {
    id: "macca",
    name: "Macca",
    hp: 28,
    speed: 2.9,
    power: 1,
    size: .98,
    build: .95,
    brain: "fast",
    points: 120,
    lines: HEADINGHOME,
    look: {
      skin: "#e0a880",
      hairCol: "#e8c04a",
      hair: "crop",
      top: "#a03048",
      trim: "#f4f4ee",
      legs: "#5a5a80",
      shoes: "#e8e8f4",
      hood: "down",
      track: 1
    }
  },
  tez: {
    id: "tez",
    name: "Tez",
    hp: 32,
    speed: 3.5,
    power: 1.05,
    size: 1.01,
    build: .9,
    brain: "fast",
    slides: .5,
    points: 160,
    lines: HEADINGHOME,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "none",
      top: "#6d8a3c",
      trim: "#ffdb49",
      legs: "#4a4038",
      shoes: "#ff8a2a",
      hood: "up",
      track: 1
    }
  },
  lou: {
    id: "lou",
    name: "Lou",
    hp: 30,
    speed: 4,
    power: .9,
    size: .95,
    build: .86,
    brain: "fast",
    slides: .6,
    points: 150,
    lines: JOGGERS,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "tail",
      top: "#ff6d4a",
      trim: "#ffffff",
      legs: "#24243f",
      shoes: "#48d8c0"
    }
  },
  gary: {
    id: "gary",
    name: "Gary",
    hp: 34,
    speed: 3.7,
    power: 1,
    size: 1.03,
    build: .92,
    brain: "fast",
    slides: .4,
    points: 150,
    lines: JOGGERS,
    look: {
      skin: "#e0a880",
      hairCol: "#c4bab0",
      hair: "bald",
      old: true,
      glasses: true,
      top: "#48d8c0",
      trim: "#24246d",
      legs: "#24308c",
      shoes: "#ffdb49"
    }
  },
  milo: {
    id: "milo",
    name: "Milo the milk",
    hp: 34,
    speed: 2.9,
    power: 1,
    size: 1,
    build: 1.1,
    brain: "thrower",
    throws: "milk",
    points: 220,
    lines: MILK,
    look: {
      skin: "#e0a880",
      hairCol: "#b5512b",
      hair: "crop",
      beard: "short",
      top: "#ffffff",
      trim: "#24508c",
      legs: "#24508c",
      shoes: "#24243a",
      bib: "#2f74c9"
    }
  },
  paula: {
    id: "paula",
    name: "Paula the post",
    hp: 30,
    speed: 3.2,
    power: 1,
    size: .95,
    build: .92,
    brain: "thrower",
    throws: "parcel",
    points: 220,
    lines: POST,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "bun",
      top: "#db4924",
      trim: "#ffdb49",
      legs: "#34405a",
      shoes: "#24243a"
    }
  },
  alan: {
    id: "alan",
    name: "Alan, council",
    hp: 72,
    speed: 2.4,
    power: 1.15,
    size: 1.02,
    build: 1.15,
    brain: "cue",
    arm: "rake",
    points: 400,
    lines: COUNCIL,
    look: {
      skin: "#e0a880",
      hairCol: "#d4d4e8",
      hair: "none",
      beanie: "#246d49",
      beard: "short",
      old: true,
      top: "#ff8a2a",
      trim: "#ffffb6",
      legs: "#246d49",
      shoes: "#5a3a2c"
    }
  },
  phil: {
    id: "phil",
    name: "Phil, lost his dog",
    hp: 86,
    speed: 2.1,
    power: 1.25,
    size: 1.1,
    build: 1.5,
    brain: "heavy",
    points: 380,
    lines: DOGMAN,
    look: {
      skin: "#f0b890",
      hairCol: "#5a3020",
      hair: "thin",
      beard: "full",
      jaw: 1,
      top: "#4a6a4a",
      trim: "#dba46a",
      legs: "#6d4924",
      shoes: "#24243a",
      puffer: 2
    }
  },
  tel: {
    id: "tel",
    name: "Tel",
    hp: 40,
    speed: 2.9,
    power: 1,
    size: 1,
    build: 1.15,
    brain: "thrower",
    throws: "spud",
    points: 250,
    lines: TRADERS,
    look: {
      skin: "#e0a880",
      hairCol: "#c4bab0",
      hair: "crop",
      beard: "short",
      old: true,
      top: "#dcdcb4",
      trim: "#ffffff",
      legs: "#34405a",
      shoes: "#5a3a2c",
      bib: "#1f8a4c"
    }
  },
  nick: {
    id: "nick",
    name: "Father Nick",
    boss: 1,
    hp: 200,
    speed: 2.7,
    power: 1.2,
    size: 1.05,
    build: 1.12,
    brain: "boss",
    points: 2500,
    lines: [ "New face! Lovely!", "Bless you. *hic*", "Mind me wine!", "I christened half this road!", "Who is driving this field?", "Stand still, both of you!" ],
    opens: "A visitor! In you come!",
    look: {
      skin: "#f0a890",
      hairCol: "#d4d4d0",
      hair: "crop",
      old: true,
      top: "#34344e",
      trim: "#49496d",
      legs: "#2c2c44",
      shoes: "#24243a",
      coat: "long",
      wine: "#b62449"
    }
  },
  bev: {
    id: "bev",
    name: "Bev",
    hp: 36,
    speed: 3.4,
    power: .9,
    size: .9,
    build: 1,
    brain: "lady",
    points: 250,
    lines: SHOPPERS,
    look: {
      skin: "#e0a880",
      hairCol: "#c0402c",
      hair: "tail",
      glasses: true,
      top: "#8a3ab0",
      trim: "#ffdb49",
      legs: "#34405a",
      shoes: "#e8e8f4"
    }
  },
  colin: {
    id: "colin",
    name: "Colin, security",
    hp: 88,
    speed: 2,
    power: 1.25,
    size: 1.08,
    build: 1.5,
    brain: "heavy",
    points: 400,
    lines: [ "No running.", "I have a radio, you know.", "Put the trolley down.", "You are barred. From outside.", "Can I see a receipt?" ],
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      top: "#d8e020",
      trim: "#c8d4dc",
      legs: "#24243f",
      shoes: "#24243a"
    }
  },
  dom: {
    id: "dom",
    name: "Dom",
    hp: 32,
    speed: 3.5,
    power: 1,
    size: 1.02,
    build: .98,
    brain: "fast",
    slides: .4,
    points: 170,
    lines: SATURDAYLADS,
    look: {
      skin: "#e0a880",
      hairCol: "#241a20",
      hair: "crop",
      top: "#f4f4ee",
      trim: "#db4992",
      legs: "#24243f",
      shoes: "#924924"
    }
  },
  ry: {
    id: "ry",
    name: "Ry",
    hp: 30,
    speed: 3.8,
    power: 1,
    size: .98,
    build: .9,
    brain: "fast",
    slides: .25,
    points: 170,
    lines: SATURDAYLADS,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      top: "#db4992",
      trim: "#ffdb49",
      legs: "#34405a",
      shoes: "#f4f4ee"
    }
  },
  rita: {
    id: "rita",
    name: "Rita",
    hp: 36,
    speed: 2.9,
    power: .9,
    size: .86,
    build: 1.05,
    brain: "thrower",
    throws: "number",
    points: 250,
    lines: BINGO,
    look: {
      skin: "#f0b890",
      hairCol: "#ff8ab6",
      hair: "perm",
      glasses: true,
      old: true,
      head: 1.15,
      top: "#24a08c",
      trim: "#ffdb49",
      legs: "#49246d",
      shoes: "#e8e8f4"
    }
  },
  mal: {
    id: "mal",
    name: "Mal off the 217",
    hp: 90,
    speed: 2,
    power: 1.3,
    size: 1.08,
    build: 1.5,
    brain: "heavy",
    points: 420,
    lines: BUSES,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "thin",
      beard: "full",
      jaw: 1,
      top: "#6d92db",
      trim: "#db0000",
      legs: "#24246d",
      shoes: "#24243a"
    }
  },
  san: {
    id: "san",
    name: "Sandra",
    hp: 70,
    speed: 2.6,
    power: 1.15,
    size: .95,
    build: 1.15,
    brain: "cue",
    arm: "mop",
    points: 400,
    lines: CLEANER,
    look: {
      skin: "#e0a880",
      hairCol: "#e8c04a",
      hair: "bun",
      old: true,
      top: "#6db6ff",
      trim: "#ffffff",
      legs: "#5a4a78",
      shoes: "#ffffff",
      bib: "#ffdb49"
    }
  },
  cadge: {
    id: "cadge",
    name: "Ged Jacko",
    boss: 1,
    hp: 270,
    speed: 5.4,
    power: 1.3,
    size: 1,
    build: .84,
    brain: "boss",
    points: 3e3,
    lines: [ "Got 20p, lad?", "Just 20p.", "Lend us 20p?", "I will pay you back.", "20p. For the bus.", "You must have 20p.", "Even the elephant gave me 20p." ],
    opens: "All right, lad. Got 20p?",
    look: {
      skin: "#e8b48c",
      hairCol: "#7a4a2c",
      hair: "none",
      beard: "short",
      beanie: "#ff8a2a",
      top: "#b8962c",
      trim: "#2f8ac8",
      legs: "#7a3a5c",
      shoes: "#48c878",
      coat: "long",
      sits: 1
    }
  },
  jax: {
    id: "jax",
    name: "Jax",
    hp: 26,
    speed: 3.7,
    power: 1,
    size: 1,
    build: .92,
    brain: "fast",
    slides: .3,
    points: 220,
    lines: EBIKES,
    bike: "#ff6d24",
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "none",
      beard: "short",
      top: "#343a52",
      trim: "#ff6d24",
      legs: "#42486c",
      shoes: "#e8e8f4",
      ridge: "#ff6d24",
      hood: "up",
      track: 1
    }
  },
  cody: {
    id: "cody",
    name: "Cody",
    hp: 28,
    speed: 3.5,
    power: 1,
    size: 1.02,
    build: .95,
    brain: "fast",
    slides: .3,
    points: 220,
    lines: EBIKES,
    bike: "#48d8c0",
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      top: "#246d6d",
      trim: "#ffffff",
      legs: "#24243f",
      shoes: "#48d8c0",
      hood: "down",
      track: 1
    }
  },
  janice: {
    id: "janice",
    name: "Dole Janice",
    hp: 34,
    speed: 3,
    power: 1,
    size: .95,
    build: 1,
    brain: "thrower",
    throws: "form",
    points: 250,
    lines: DOLE,
    look: {
      skin: "#f0b890",
      hairCol: "#6d2449",
      hair: "bun",
      glasses: true,
      old: true,
      top: "#6d8ab0",
      trim: "#ffffff",
      legs: "#24243f",
      shoes: "#24243a",
      tie: "#db4992"
    }
  },
  keith: {
    id: "keith",
    name: "Dole Keith",
    hp: 60,
    speed: 2.7,
    power: 1,
    size: 1.03,
    build: .98,
    brain: "cue",
    arm: "clipboard",
    points: 380,
    lines: DOLE,
    look: {
      skin: "#e0a880",
      hairCol: "#8a7a70",
      hair: "thin",
      glasses: true,
      old: true,
      top: "#dbdbb6",
      trim: "#8a5426",
      legs: "#6d5a3c",
      shoes: "#5a3a2c",
      tie: "#246d49"
    }
  },
  barry: {
    id: "barry",
    name: "Barry the fish",
    hp: 64,
    speed: 2.6,
    power: 1.05,
    size: 1.04,
    build: 1.25,
    brain: "cue",
    arm: "fish",
    points: 400,
    lines: FISHY,
    look: {
      skin: "#f0a890",
      hairCol: "#c4bab0",
      hair: "none",
      beanie: "#fff4dc",
      beard: "full",
      old: true,
      top: "#fff4dc",
      trim: "#2f74c9",
      legs: "#34405a",
      shoes: "#ffffff",
      bib: "#2f74c9"
    }
  },
  wendy: {
    id: "wendy",
    name: "Wendy Wool",
    hp: 34,
    speed: 3.1,
    power: 1,
    size: .93,
    build: 1,
    brain: "thrower",
    throws: "yarn",
    points: 250,
    lines: WOOLLY,
    look: {
      skin: "#8a5640",
      hairCol: "#b8aca0",
      hair: "bun",
      glasses: true,
      old: true,
      top: "#48b0a0",
      trim: "#ffdb49",
      legs: "#5a4a78",
      shoes: "#924924",
      bib: "#ffdb49"
    }
  },
  carl: {
    id: "carl",
    name: "Carl Carpets",
    hp: 84,
    speed: 2.1,
    power: 1.2,
    size: 1.09,
    build: 1.4,
    brain: "cue",
    arm: "carpet",
    points: 450,
    lines: CARPETS,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "thin",
      beard: "full",
      jaw: 1,
      top: "#5a7a3c",
      trim: "#ffdb49",
      legs: "#6d4924",
      shoes: "#5a3a2c"
    }
  },
  pauline: {
    id: "pauline",
    name: "Caff Pauline",
    hp: 86,
    speed: 2.1,
    power: 1.2,
    size: 1,
    build: 1.5,
    brain: "heavy",
    points: 400,
    lines: CAFF,
    look: {
      skin: "#f0b890",
      hairCol: "#e8c04a",
      hair: "bun",
      old: true,
      top: "#ff92b6",
      trim: "#ffffff",
      legs: "#34405a",
      shoes: "#ffffff",
      bib: "#ffffff"
    }
  },
  nat: {
    id: "nat",
    name: "Nat",
    hp: 30,
    speed: 3.6,
    power: 1,
    size: .97,
    build: .92,
    brain: "fast",
    slides: .4,
    points: 170,
    lines: BARROWS,
    look: {
      skin: "#e0a880",
      hairCol: "#c0402c",
      hair: "tail",
      top: "#3c8ce8",
      trim: "#ffffff",
      legs: "#4a4038",
      shoes: "#db9249"
    }
  },
  joe: {
    id: "joe",
    name: "Joe",
    hp: 32,
    speed: 3.4,
    power: 1.05,
    size: 1.02,
    build: 1,
    brain: "fast",
    slides: .35,
    points: 170,
    lines: BARROWS,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      top: "#e8b020",
      trim: "#24243f",
      legs: "#34405a",
      shoes: "#924924"
    }
  },
  edna: {
    id: "edna",
    name: "Edna",
    hp: 34,
    speed: 3,
    power: .85,
    size: .8,
    build: 1,
    brain: "lady",
    points: 300,
    lines: TROLLEYS,
    look: {
      skin: "#f0b890",
      hairCol: "#d4d4e8",
      hair: "perm",
      glasses: true,
      old: true,
      head: 1.24,
      top: "#8a5aa8",
      trim: "#ffffff",
      legs: "#5a4a5c",
      shoes: "#924924",
      trolley: [ "#c9303e", "#ffdb49" ]
    }
  },
  winnie: {
    id: "winnie",
    name: "Winnie",
    hp: 30,
    speed: 3.4,
    power: .85,
    size: .77,
    build: .92,
    brain: "lady",
    points: 300,
    lines: TROLLEYS,
    look: {
      skin: "#8a5640",
      hairCol: "#b8aca0",
      hair: "perm",
      old: true,
      head: 1.24,
      top: "#ffb649",
      trim: "#ffffff",
      legs: "#34405a",
      shoes: "#6d2449",
      trolley: [ "#2449b6", "#ffffff" ]
    }
  },
  dot: {
    id: "dot",
    name: "Dot",
    hp: 38,
    speed: 2.7,
    power: .9,
    size: .82,
    build: 1.15,
    brain: "lady",
    points: 300,
    lines: TROLLEYS,
    look: {
      skin: "#e0a880",
      hairCol: "#ffb6db",
      hair: "perm",
      glasses: true,
      old: true,
      head: 1.24,
      top: "#4aa88c",
      trim: "#ffffff",
      legs: "#6d4949",
      shoes: "#24243a",
      trolley: [ "#246d49", "#ff6d6d" ]
    }
  },
  queenie: {
    id: "queenie",
    name: "Queenie",
    boss: 1,
    hp: 280,
    speed: 3.2,
    power: 1.15,
    size: .76,
    build: 1.05,
    brain: "boss",
    points: 3500,
    lines: [ "That bag is mine!", "Eighty-one, and still first!", "I have had this trolley since 1974.", "Never pay full price!", "Elbows, girls!", "I saw it first, sunshine." ],
    opens: "That is MY bag for life, sunshine.",
    beaten: "Go on, love. You have more life left in you.",
    look: {
      skin: "#f0b890",
      hairCol: "#d4d4e8",
      hair: "perm",
      glasses: true,
      old: true,
      head: 1.28,
      top: "#b0246d",
      trim: "#ffdb49",
      legs: "#5a4a5c",
      shoes: "#24243a",
      coat: "long",
      sits: 1,
      hat: "#ffdb49",
      trolley: [ "#db0000", "#ffffff" ]
    }
  },
  robbo: {
    id: "robbo",
    name: "Robbo",
    hp: 30,
    speed: 3.9,
    power: .95,
    size: 1,
    build: .95,
    brain: "fast",
    tackle: 1,
    slides: .75,
    points: 180,
    lines: LEAGUE,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "crop",
      top: "#ffb600",
      trim: "#24246d",
      legs: "#2449b6",
      shoes: "#ffffff",
      shorts: "#ffb600",
      tee: 1
    }
  },
  deano: {
    id: "deano",
    name: "Deano",
    hp: 34,
    speed: 3.6,
    power: 1,
    size: 1.02,
    build: 1,
    brain: "fast",
    tackle: 1,
    slides: .65,
    points: 180,
    lines: LEAGUE,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      top: "#6db6ff",
      trim: "#ffffff",
      legs: "#e8e8f4",
      shoes: "#ff6db6",
      shorts: "#6db6ff",
      tee: 1
    }
  },
  smithy: {
    id: "smithy",
    name: "Smithy",
    hp: 32,
    speed: 3.7,
    power: 1,
    size: .97,
    build: .92,
    brain: "fast",
    tackle: 1,
    slides: .85,
    points: 180,
    lines: LEAGUE,
    look: {
      skin: "#e0a880",
      hairCol: "#c0402c",
      hair: "crop",
      top: "#ff6d24",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#48d8c0",
      shorts: "#ffffff",
      tee: 1
    }
  },
  woody: {
    id: "woody",
    name: "Woody",
    hp: 32,
    speed: 3.1,
    power: 1,
    size: 1.01,
    build: .94,
    brain: "thrower",
    throws: "footy",
    points: 240,
    lines: LEAGUE,
    look: {
      skin: "#f0b890",
      hairCol: "#e8c04a",
      hair: "tail",
      top: "#b649db",
      trim: "#ffffff",
      legs: "#e8e8f4",
      shoes: "#ffb600",
      shorts: "#b649db",
      tee: 1
    }
  },
  mick: {
    id: "mick",
    name: "Mick, left back",
    hp: 88,
    speed: 2.1,
    power: 1.2,
    size: 1.05,
    build: 1.55,
    brain: "heavy",
    points: 380,
    lines: LEAGUE,
    look: {
      skin: "#f0a890",
      hairCol: "#8a7a70",
      hair: "bald",
      beard: "full",
      jaw: 1,
      old: true,
      top: "#24a06d",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      shorts: "#ffffff",
      tee: 1
    }
  },
  trev: {
    id: "trev",
    name: "Trev in goal",
    hp: 84,
    speed: 2.1,
    power: 1.25,
    size: 1.12,
    build: 1.4,
    brain: "heavy",
    points: 380,
    lines: [ "Keeper's!", "Away!", "Nothing gets past me.", "Who is on him?", "I have a clean sheet here." ],
    look: {
      skin: "#e0a880",
      hairCol: "#b5512b",
      hair: "none",
      beard: "full",
      jaw: 1,
      beanie: "#24246d",
      top: "#ff4992",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      shorts: "#ff4992"
    }
  },
  reff: {
    id: "reff",
    name: "The ref",
    hp: 36,
    speed: 3,
    power: 1,
    size: .99,
    build: .95,
    brain: "thrower",
    throws: "card",
    points: 260,
    lines: REFS,
    look: {
      skin: "#e0a880",
      hairCol: "#c4bab0",
      hair: "thin",
      glasses: true,
      old: true,
      top: "#34344e",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      shorts: "#34344e",
      tee: 1
    }
  },
  lenny: {
    id: "lenny",
    name: "Lenny the lino",
    hp: 56,
    speed: 2.9,
    power: 1,
    size: 1.02,
    build: .9,
    brain: "cue",
    arm: "flag",
    points: 360,
    lines: [ "Offside!", "I am only his brother in law.", "That was miles out.", "I got handed this flag.", "Throw in! To me!" ],
    look: {
      skin: "#8a5640",
      hairCol: "#b8aca0",
      hair: "crop",
      beard: "short",
      old: true,
      top: "#db3a4a",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffffff",
      shorts: "#34344e",
      tee: 1
    }
  },
  ken: {
    id: "ken",
    name: "Kit man Ken",
    hp: 36,
    speed: 2.8,
    power: 1,
    size: .98,
    build: 1.1,
    brain: "thrower",
    throws: "stud",
    points: 260,
    lines: KITMAN,
    look: {
      skin: "#e0a880",
      hairCol: "#d4d4e8",
      hair: "bald",
      glasses: true,
      old: true,
      top: "#c4c4d8",
      trim: "#db2424",
      legs: "#34344e",
      shoes: "#ffffff",
      bib: "#db2424"
    }
  },
  shirl: {
    id: "shirl",
    name: "Shirl, front desk",
    hp: 90,
    speed: 2.2,
    power: 1.2,
    size: 1,
    build: 1.4,
    brain: "heavy",
    points: 400,
    lines: STAFF,
    look: {
      skin: "#f0b890",
      hairCol: "#e8c04a",
      hair: "bun",
      glasses: true,
      old: true,
      top: "#db2424",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#24243a",
      tie: "#ffb600"
    }
  },
  dave: {
    id: "dave",
    name: "Coach Dave",
    hp: 34,
    speed: 3.9,
    power: 1.05,
    size: 1.01,
    build: 1,
    brain: "fast",
    slides: .5,
    points: 200,
    lines: COACHING,
    look: {
      skin: "#e0a880",
      hairCol: "#5a3020",
      hair: "none",
      beanie: "#34344e",
      beard: "short",
      top: "#db2424",
      trim: "#ffffff",
      legs: "#34344e",
      shoes: "#ffb600",
      track: 1
    }
  },
  tina: {
    id: "tina",
    name: "Tina Tyres",
    hp: 42,
    speed: 2.9,
    power: 1,
    size: .97,
    build: 1.1,
    brain: "thrower",
    throws: "tyre",
    points: 280,
    lines: ESTATE,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "bun",
      top: "#2f74c9",
      trim: "#ffdb49",
      legs: "#2458a0",
      shoes: "#924924"
    }
  },
  wes: {
    id: "wes",
    name: "Car wash Wes",
    hp: 34,
    speed: 3.2,
    power: 1,
    size: 1,
    build: .92,
    brain: "thrower",
    throws: "sponge",
    points: 260,
    lines: [ "Wax or no wax?", "Inside as well?", "You have missed a bit.", "Six quid. Two for the flares.", "Windows up, please!" ],
    look: {
      skin: "#e0a880",
      hairCol: "#241a20",
      hair: "crop",
      beard: "short",
      top: "#ffdb24",
      trim: "#db2424",
      legs: "#24806a",
      shoes: "#ffdb24"
    }
  },
  gord: {
    id: "gord",
    name: "Gord, forklift",
    hp: 92,
    speed: 2,
    power: 1.25,
    size: 1.08,
    build: 1.55,
    brain: "heavy",
    points: 420,
    lines: ESTATE,
    look: {
      skin: "#f0a890",
      hairCol: "#8a7a70",
      hair: "thin",
      beard: "full",
      jaw: 1,
      old: true,
      top: "#ff8a2a",
      trim: "#ffffb6",
      legs: "#34405a",
      shoes: "#924924"
    }
  },
  norm: {
    id: "norm",
    name: "Norm, the tip",
    hp: 70,
    speed: 2.4,
    power: 1.1,
    size: 1.02,
    build: 1.2,
    brain: "cue",
    arm: "exhaust",
    points: 420,
    lines: TIPPERS,
    look: {
      skin: "#e0a880",
      hairCol: "#c4bab0",
      hair: "none",
      beanie: "#ff6d24",
      beard: "full",
      old: true,
      top: "#d8e020",
      trim: "#b6b6db",
      legs: "#5a4a5c",
      shoes: "#924924"
    }
  },
  lyn: {
    id: "lyn",
    name: "Lyn, the tip",
    hp: 40,
    speed: 3,
    power: 1,
    size: .95,
    build: 1.05,
    brain: "thrower",
    throws: "binbag",
    points: 280,
    lines: TIPPERS,
    look: {
      skin: "#f0b890",
      hairCol: "#c0402c",
      hair: "tail",
      top: "#d8e020",
      trim: "#b6b6db",
      legs: "#34405a",
      shoes: "#24243a"
    }
  },
  fran: {
    id: "fran",
    name: "Farmer Fran",
    hp: 44,
    speed: 3,
    power: 1,
    size: .97,
    build: 1.1,
    brain: "thrower",
    throws: "feed",
    points: 300,
    lines: FARMERS,
    look: {
      skin: "#e0a880",
      hairCol: "#e8c04a",
      hair: "tail",
      top: "#db4949",
      trim: "#ffdb92",
      legs: "#2458a0",
      shoes: "#24806a",
      bib: "#2f74c9"
    }
  },
  josh: {
    id: "josh",
    name: "Josh, helping",
    hp: 34,
    speed: 3.7,
    power: 1,
    size: 1.02,
    build: .9,
    brain: "fast",
    slides: .4,
    points: 220,
    lines: FARMERS,
    look: {
      skin: "#8a5640",
      hairCol: "#241a20",
      hair: "crop",
      top: "#48a058",
      trim: "#ffdb49",
      legs: "#6d4924",
      shoes: "#24806a"
    }
  },
  clive: {
    id: "clive",
    name: "Clive",
    boss: 1,
    hp: 120,
    speed: 3.6,
    power: 1.15,
    size: 1,
    build: 1.3,
    brain: "boss",
    points: 5e3,
    lines: [ "Meh.", "Meh!", "Mehhh.", "MEH.", "Meh meh." ],
    opens: "Meh.",
    beaten: "Meh...",
    look: {
      skin: "#b6602c",
      hairCol: "#7a3420",
      hair: "none",
      top: "#b6602c",
      trim: "#f4f4ee",
      legs: "#7a3420",
      shoes: "#24243a",
      goat: 1,
      sits: 1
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
  air: "noon",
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
    wave: [ [ "des", 1, 0 ], [ "ste", 1, 90 ], [ "des", -1, 480 ], [ "ste", 1, 640 ] ]
  }, {
    at: 12560,
    wave: [ [ "baz", 1, 0 ], [ "baz", -1, 50 ], [ "gaz", 1, 200 ], [ "shaz", 1, 320 ], [ "gaz", -1, 460 ] ]
  }, {
    at: 13960,
    boss: 1,
    wave: [ [ "h", 0, 30 ], [ "mo", 0, 420 ], [ "jean", 0, 470 ] ]
  } ],
  clutter: [ [ "maroon", 420, 14, "chips" ], [ "grey", 560, 100, "" ], [ "crate", 1040, 104, "brolly" ], [ "blue", 1500, 12, "butty" ], [ "maroon", 2080, 14, "chips" ], [ "grey", 2180, 14, "" ], [ "blue", 2900, 100, "" ], [ "crate", 3560, 104, "sign" ], [ "crate", 4240, 16, "butty" ], [ "crate", 4330, 20, "" ], [ "maroon", 4980, 104, "chips" ], [ "grey", 5600, 104, "" ], [ "crate", 5960, 106, "brolly" ], [ "grey", 6420, 14, "chips" ], [ "blue", 6520, 14, "" ], [ "maroon", 7080, 104, "pizza" ], [ "crate", 7700, 104, "sign" ], [ "grey", 8060, 14, "" ], [ "crate", 8640, 100, "chips" ], [ "maroon", 9080, 12, "butty" ], [ "crate", 10240, 104, "cue" ], [ "maroon", 10560, 12, "chips" ], [ "crate", 11180, 16, "pizza" ], [ "grey", 11300, 104, "" ], [ "blue", 11960, 104, "" ], [ "crate", 12300, 12, "sign" ], [ "maroon", 12900, 12, "butty" ], [ "maroon", 13520, 12, "chips" ], [ "grey", 13900, 104, "" ] ]
}, {
  name: "Holt Way",
  to: "the Towny",
  job: "Find the Towny",
  air: "afters",
  len: 14340,
  shop: 13700,
  end: "walk",
  church: 12474,
  gates: [ {
    at: 760,
    wave: [ [ "macca", 1, 0 ], [ "tez", 1, 60 ], [ "macca", -1, 260 ], [ "milo", 1, 380 ] ]
  }, {
    at: 3e3,
    wave: [ [ "tez", 1, 0 ], [ "paula", 1, 60 ], [ "macca", -1, 160 ], [ "milo", -1, 330 ], [ "macca", 1, 450 ], [ "tez", -1, 560 ] ]
  }, {
    at: 4800,
    wave: [ [ "phil", 1, 0 ], [ "paula", 1, 90 ], [ "macca", -1, 200 ], [ "tez", 1, 400 ], [ "milo", -1, 480 ] ]
  }, {
    at: 7100,
    wave: [ [ "lou", 1, 0 ], [ "gary", 1, 40 ], [ "paula", -1, 200 ], [ "phil", 1, 380 ], [ "lou", -1, 500 ], [ "milo", 1, 560 ], [ "tez", -1, 640 ] ]
  }, {
    at: 9420,
    quip: "joggers",
    wave: [ [ "lou", 1, 0 ], [ "gary", -1, 0 ], [ "lou", 1, 220 ], [ "gary", -1, 260 ], [ "alan", 1, 460 ], [ "macca", -1, 520 ] ]
  }, {
    at: 11180,
    quip: "rake",
    wave: [ [ "alan", 1, 0 ], [ "tez", -1, 60 ], [ "phil", 1, 240 ], [ "gary", -1, 420 ], [ "lou", 1, 520 ], [ "alan", -1, 640 ] ]
  }, {
    at: 12600,
    boss: 1,
    wave: [ [ "nick", 1, 30 ] ]
  } ],
  bumps: [ [ 8860, 260, 78 ], [ 9470, 330, 118 ], [ 10230, 340, 64 ], [ 10800, 270, 104 ], [ 11690, 180, 66 ] ],
  clutter: [ [ "maroon", 520, 14, "tea" ], [ "crate", 900, 104, "loaf" ], [ "blue", 1420, 104, "" ], [ "grey", 2520, 14, "roll" ], [ "maroon", 3180, 104, "" ], [ "churn", 3620, 100, "rake" ], [ "blue", 4360, 12, "tea" ], [ "churn", 5080, 16, "roll" ], [ "churn", 5170, 20, "" ], [ "maroon", 5560, 104, "tea" ], [ "grey", 6420, 14, "fry" ], [ "crate", 6840, 104, "loaf" ], [ "maroon", 7500, 104, "roll" ], [ "blue", 7980, 14, "" ], [ "log", 9200, 100, "tea" ], [ "log", 1e4, 20, "rake" ], [ "log", 10480, 100, "fry" ], [ "log", 11540, 20, "tea" ], [ "maroon", 12080, 104, "roll" ], [ "grey", 12330, 100, "" ], [ "blue", 12960, 104, "tea" ] ],
  taunts: [ "Afternoon, lad. Supposedly.", "I am full of chips here.", "Is it always like this?", "Too bright for this, lad.", "I should have got the bus.", "Go home. Have a nap.", "It is the weekend, you know.", "Do you do requests?", "I am on a stroll here.", "Lovely. Exercise.", "I only came for a look round." ],
  chat: {
    start: [ "Chips done. Now for the sights.", "Somebody said there's a Towny. Let's see it.", "Up the avenue, over a field. I think.", "I'm exploring. This is what explorers do." ],
    wave: [ "It is broad daylight, lads.", "Is this the welcome committee?", "Who fights on a full stomach?", "I came out for some air.", "Can this wait till Monday?", "Good afternoon to you too." ],
    joggers: [ "I don't run, lad. Look at me kecks.", "Couch to 5K has gone wrong." ],
    rake: [ "I never touched your grass.", "Is that a rake? Course it is." ],
    boss: [ "Just passing, Father.", "It's barely two o'clock, Father." ],
    haggle: [ "Is that the good stuff?", "I'm not even from here, Father.", "You're spilling it, Father.", "Do you do guided tours?" ],
    nab: [ "I've got a thing, Father!", "Get off, it's fleece!" ],
    loose: [ "Sunday! I said Sunday!", "Nice try, Father." ],
    hit: [ "Back to bed, you.", "Sleep it off, lad.", "That woke you up.", "Shh. People are sleeping.", "Stay down. It's comfy." ],
    pizza: [ "That was me afters, that.", "Cold pizza. Best kind." ],
    hurt: [ "I've got a stitch. It's the chips.", "Watch the flares!", "Are your thumbs asleep?", "Ah, fuck's sake. Me good leg." ],
    low: [ "I need a sit down.", "Is there a bench near here?" ],
    food: [ "Still warm. Don't ask.", "Second dinner. Go on, then.", "Someone's missing this." ],
    back: [ "Five more minutes. Fine. I'm up.", "Snoozed that one, didn't we?" ],
    go: [ "Onwards, then.", "This way. I think." ],
    idle: [ "Take your time. It's only a town.", "Have you gone to make a brew?", "Listen to them birds. Smug.", "Fresh air. Shite, isn't it?" ],
    sorry: [ "I'll come Sunday, Father." ],
    win: [ "The Towny. So this is it, then.", "Found it. Quite proud of that." ]
  }
}, {
  name: "The Towny",
  to: "Billy Whizz",
  job: "Visit Billy Whizz",
  air: "afternoon",
  len: 11298,
  shop: 10582,
  end: "trim",
  gates: [ {
    at: 1180,
    quip: "bingo",
    wave: [ [ "rita", 1, 0 ], [ "dom", -1, 60 ], [ "ry", 1, 160 ], [ "rita", 1, 360 ] ]
  }, {
    at: 2100,
    quip: "mop",
    wave: [ [ "san", 1, 0 ], [ "ry", 1, 60 ], [ "dom", -1, 180 ], [ "rita", 1, 340 ], [ "ry", -1, 460 ] ]
  }, {
    at: 3520,
    quip: "ebike",
    wave: [ [ "jax", 1, 0 ], [ "mal", 1, 60 ], [ "cody", -1, 200 ], [ "ry", 1, 320 ], [ "bev", 1, 460 ] ]
  }, {
    at: 5200,
    quip: "dole",
    wave: [ [ "janice", 1, 0 ], [ "keith", 1, 60 ], [ "ry", -1, 200 ], [ "janice", -1, 340 ], [ "jax", 1, 420 ], [ "dom", 1, 560 ] ]
  }, {
    at: 6500,
    quip: "sale",
    wave: [ [ "bev", 1, 0 ], [ "bev", -1, 90 ], [ "colin", 1, 240 ], [ "bev", 1, 420 ], [ "bev", -1, 520 ] ]
  }, {
    at: 7500,
    wave: [ [ "colin", 1, 0 ], [ "cody", -1, 60 ], [ "ry", 1, 160 ], [ "jax", 1, 260 ], [ "colin", 1, 440 ], [ "keith", -1, 580 ] ]
  }, {
    at: 8300,
    wave: [ [ "janice", 1, 0 ], [ "cody", -1, 60 ], [ "san", 1, 200 ], [ "bev", 1, 320 ], [ "colin", 1, 480 ], [ "jax", -1, 600 ] ]
  }, {
    at: 9290,
    boss: 1,
    wave: [ [ "cadge", 1, 30 ] ]
  } ],
  clutter: [ [ "maroon", 560, 14, "donut" ], [ "tray", 860, 100, "mop" ], [ "grey", 1500, 14, "jacket" ], [ "blue", 1700, 98, "" ], [ "maroon", 1960, 104, "donut" ], [ "tray", 2360, 104, "mop" ], [ "blue", 2620, 12, "" ], [ "maroon", 3080, 104, "jacket" ], [ "grey", 3300, 14, "" ], [ "tray", 3900, 104, "donut" ], [ "maroon", 4400, 104, "scouse" ], [ "steel", 4760, 100, "clipboard" ], [ "maroon", 5480, 14, "donut" ], [ "steel", 5760, 104, "" ], [ "maroon", 6080, 14, "jacket" ], [ "tray", 6180, 104, "clipboard" ], [ "steel", 6840, 100, "" ], [ "grey", 7100, 104, "donut" ], [ "steel", 7300, 30, "scouse" ], [ "tray", 7860, 100, "mop" ], [ "blue", 8060, 104, "donut" ], [ "steel", 8620, 100, "jacket" ], [ "maroon", 8900, 104, "" ], [ "tray", 9020, 104, "scouse" ], [ "tray", 9720, 104, "donut" ] ],
  taunts: [ "I am missing me slot here.", "Me hair is getting ruined.", "Is there a quicker way round?", "Saturday shoppers. Vicious.", "Mind the pigeons.", "You want some suncream, lad.", "Is this the queue?", "I only popped in.", "This is why I shop online.", "Smile. There is a camera.", "You need a hobby." ],
  chat: {
    start: [ "Everyone says see Billy Whizz. So I'm seeing him.", "Still sunny. Still walking.", "An explore and a trim. Big day out.", "The Towny on a Saturday. Brave.", "Everyone is out today. Great." ],
    wave: [ "I'm getting me hair cut, lads.", "Do yous live here?", "I have an appointment.", "Not in front of the shoppers, lads.", "I've been here three hours, lads.", "Can we do this in the shade?" ],
    dole: [ "I've got a job. This is it.", "I only came past your window." ],
    ebike: [ "Get off and walk, lad!", "Is that thing plugged in?" ],
    sale: [ "It's only a sale, love.", "Oh no. Bargain day." ],
    bingo: [ "I don't even play bingo.", "Unlucky for some, this." ],
    mop: [ "I'll walk round it, love.", "Clean-up on aisle me." ],
    boss: [ "Not today, mate.", "I've only got a card, lad." ],
    haggle: [ "Who carries change?", "You had 20p before!", "Ask the elephant.", "You'd get 20p for that cap." ],
    found: [ "Oh my god, where do you keep finding this stuff?", "Is there a shed in them trackies?", "You could open a shop with all that!", "Put it back where you found it!", "Sell some of it! There's your 20p!" ],
    book: [ "Is that overdue?", "You could just read it, lad." ],
    stool: [ "Was someone sat on that?", "Some pub wants that back." ],
    mower: [ "A LAWNMOWER, lad?", "Where's your fucking garden, lad?" ],
    lady: [ "You have it, love.", "I don't even want one.", "Pardon me. Ow." ],
    hit: [ "No refunds, lad.", "Thank you, come again.", "Unexpected lad in the bagging area.", "Straight to the bargain bin.", "Mind how you go." ],
    pizza: [ "Buy one, get one.", "Delivery for you." ],
    hurt: [ "Not the head. It's booked in.", "Arse. I felt that in me socks.", "Were you texting?", "You're meant to dodge, mate." ],
    low: [ "Leave us the hat, at least.", "I've gone all wobbly." ],
    food: [ "Bin food. Risky. Lovely.", "Bit sunburnt. Still having it.", "When in Kirkby." ],
    back: [ "Right, new plan. Don't do that.", "Pretend nobody saw." ],
    go: [ "Come on, he shuts soon.", "Keep up, thumbs." ],
    idle: [ "Take your time. He shuts at six.", "Are you window shopping, or what?", "I'll just get a tan then.", "Me hair is still growing, you know." ],
    sorry: [ "Here. 20p. Don't spend it all." ],
    win: [ "Met Billy Whizz. Got a trim. Hat's back on.", "Lovely trim. You'll never see it." ]
  }
}, {
  name: "Kirkby Market",
  to: "the last stall",
  job: "Get some messages",
  air: "market",
  len: 10700,
  shop: 9890,
  end: "messages",
  gates: [ {
    at: 900,
    quip: "spuds",
    wave: [ [ "tel", 1, 0 ], [ "nat", 1, 50 ], [ "joe", -1, 160 ], [ "tel", 1, 340 ] ]
  }, {
    at: 2150,
    quip: "trolley",
    wave: [ [ "edna", 1, 0 ], [ "nat", -1, 60 ], [ "winnie", 1, 200 ], [ "tel", 1, 340 ], [ "joe", -1, 460 ] ]
  }, {
    at: 3450,
    quip: "fishy",
    wave: [ [ "barry", 1, 0 ], [ "joe", -1, 60 ], [ "dot", 1, 220 ], [ "nat", 1, 380 ], [ "edna", -1, 500 ] ]
  }, {
    at: 4750,
    quip: "yarn",
    wave: [ [ "wendy", 1, 0 ], [ "winnie", -1, 60 ], [ "carl", 1, 200 ], [ "joe", 1, 380 ], [ "wendy", -1, 500 ] ]
  }, {
    at: 6050,
    wave: [ [ "carl", 1, 0 ], [ "dot", -1, 80 ], [ "nat", 1, 180 ], [ "tel", 1, 320 ], [ "winnie", -1, 460 ], [ "joe", 1, 560 ] ]
  }, {
    at: 7350,
    quip: "caff",
    wave: [ [ "pauline", 1, 0 ], [ "wendy", 1, 100 ], [ "edna", -1, 200 ], [ "barry", 1, 420 ], [ "nat", -1, 540 ] ]
  }, {
    at: 8520,
    quip: "rush",
    wave: [ [ "edna", 1, 0 ], [ "winnie", -1, 40 ], [ "dot", 1, 160 ], [ "pauline", -1, 320 ], [ "edna", -1, 520 ], [ "winnie", 1, 600 ] ]
  }, {
    at: 9420,
    boss: 1,
    wave: [ [ "queenie", 1, 30 ] ]
  } ],
  clutter: [ [ "aboard", 520, 100, "strawbs" ], [ "stall", 700, 104, "" ], [ "stall", 1240, 14, "strawbs" ], [ "basket", 1420, 104, "fish" ], [ "aboard", 1700, 14, "" ], [ "stall", 1900, 104, "toastie" ], [ "basket", 2380, 104, "" ], [ "aboard", 2640, 100, "strawbs" ], [ "stall", 2880, 14, "carpet" ], [ "aboard", 3120, 104, "toastie" ], [ "basket", 3720, 100, "fish" ], [ "stall", 3900, 14, "strawbs" ], [ "aboard", 4240, 104, "roast" ], [ "basket", 4460, 14, "" ], [ "stall", 5040, 104, "strawbs" ], [ "basket", 5280, 14, "carpet" ], [ "aboard", 5560, 104, "toastie" ], [ "stall", 5800, 14, "" ], [ "basket", 6340, 104, "fish" ], [ "stall", 6600, 14, "strawbs" ], [ "aboard", 6880, 104, "toastie" ], [ "basket", 7080, 14, "" ], [ "aboard", 7640, 100, "roast" ], [ "stall", 7900, 104, "strawbs" ], [ "basket", 8140, 14, "carpet" ], [ "stall", 8780, 104, "toastie" ], [ "basket", 8980, 14, "strawbs" ], [ "aboard", 9140, 104, "roast" ], [ "stall", 9760, 104, "strawbs" ] ],
  taunts: [ "Is there a loyalty card for this?", "I only want a few messages.", "I will give you a fiver for the lot.", "Do you do contactless?", "Is that the going rate?", "You could knock a quid off, lad.", "Nice light for it.", "I have a list, you know. You are not on it.", "Reduced to clear, you.", "Any chance of a bag?", "It is only a bit of shopping, lad." ],
  chat: {
    start: [ "Trim done. Now I need some messages.", "Messages. That's shopping, to you.", "Bit of bread, bit of veg, train home. Lovely.", "The market. In and out. Ten minutes.", "Golden hour. Me hat looks unreal." ],
    wave: [ "I'm just browsing, thanks.", "Is it always this pushy?", "Do I look like I want a carpet?", "I'm allowed to look, lads.", "Five minutes till closing. Brilliant." ],
    spuds: [ "I do not want any spuds, mate.", "One spud, lad. Not in the face." ],
    trolley: [ "Afternoon, love. SHITE. Me ankles.", "Is that trolley insured?" ],
    fishy: [ "Put the haddock down.", "I can smell this fight." ],
    yarn: [ "Wool? That's not on me list, love.", "I don't even knit!" ],
    caff: [ "I had a toastie here once. Never again.", "I did clear me tray!" ],
    rush: [ "Half price. We're all going to die.", "Oh no. They've got a coach." ],
    boss: [ "I've got loads to carry, love!", "There's only one bag left, isn't there." ],
    haggle: [ "Can we not go halves?", "You must have a drawer full of them!", "Is that a full cabbage?", "It's ten pence, love!", "Eighty-one? You're quicker than me." ],
    lady: [ "Excuse us, love.", "I was brought up better than this.", "You started it, love.", "Mind how you sit down." ],
    hit: [ "Sold.", "Going, going, gone.", "Everything must go, lad.", "That's you packed away.", "Shut early, you." ],
    pizza: [ "Two slices for a pound.", "Free sample." ],
    hurt: [ "Fuck's sake! Me shins!", "I'll have a bruise like a tartan.", "That thumb of yours is on its break.", "Did you see that one coming? I didn't." ],
    low: [ "I need one of them trolleys to lean on.", "Leave me by the bananas." ],
    food: [ "Ooh. Proper market scran.", "One pound a bowl, that.", "I'd pay full price for that." ],
    back: [ "Clean-up done. Back to the shopping.", "Dust the flares. Go again." ],
    go: [ "Next aisle. Mind your ankles.", "Follow the fairy lights." ],
    idle: [ "They're shutting, you know.", "Shall I hold your bags, or what?", "Smell that? Fish and carpets.", "I could have knitted a jumper by now." ],
    sorry: [ "Up you get, love. Take me arm." ],
    win: [ "Messages done. Now, which way's the station?", "All in one bag. A bag for life, that." ]
  }
}, {
  name: "The estate",
  to: "the way out",
  job: "Lose the footy lads",
  air: "sundown",
  len: 14e3,
  shop: 13760,
  end: "out",
  pen: 1,
  gates: [ {
    at: 780,
    quip: "pitch",
    wave: [ [ "robbo", 1, 0 ], [ "deano", 1, 40 ], [ "smithy", -1, 160 ], [ "woody", 1, 300 ], [ "robbo", -1, 420 ] ]
  }, {
    at: 1960,
    quip: "offside",
    wave: [ [ "reff", 1, 0 ], [ "robbo", -1, 40 ], [ "trev", 1, 120 ], [ "woody", -1, 220 ], [ "smithy", 1, 320 ], [ "lenny", -1, 460 ], [ "deano", 1, 560 ] ]
  }, {
    at: 3080,
    quip: "league",
    wave: [ [ "mick", 1, 0 ], [ "woody", 1, 60 ], [ "deano", -1, 120 ], [ "reff", 1, 260 ], [ "smithy", -1, 380 ], [ "robbo", 1, 460 ], [ "lenny", 1, 580 ] ]
  }, {
    at: 4560,
    quip: "reds",
    wave: [ [ "shirl", 1, 0 ], [ "ken", 1, 70 ], [ "dave", -1, 160 ], [ "robbo", -1, 320 ], [ "dave", 1, 380 ], [ "smithy", -1, 520 ] ]
  }, {
    at: 6340,
    quip: "works",
    wave: [ [ "deano", -1, 0 ], [ "tina", 1, 40 ], [ "gord", 1, 140 ], [ "woody", -1, 260 ], [ "wes", 1, 460 ] ]
  }, {
    at: 7900,
    quip: "chase",
    wave: [ [ "robbo", -1, 0 ], [ "smithy", -1, 50 ], [ "wes", 1, 120 ], [ "gord", 1, 280 ], [ "reff", -1, 480 ] ]
  }, {
    at: 10250,
    quip: "tip",
    wave: [ [ "norm", 1, 0 ], [ "lyn", 1, 60 ], [ "deano", -1, 200 ], [ "mick", -1, 440 ] ]
  }, {
    at: 11900,
    quip: "farm",
    wave: [ [ "fran", 1, 0 ], [ "josh", 1, 40 ], [ "robbo", -1, 200 ], [ "smithy", -1, 260 ], [ "fran", 1, 420 ], [ "deano", -1, 520 ] ]
  }, {
    at: 13180,
    boss: 1,
    wave: [ [ "clive", 1, 30 ] ]
  } ],
  mud: [ [ 1230, 74, 150, 22 ], [ 2330, 46, 180, 26 ], [ 2840, 92, 130, 18 ] ],
  clutter: [ [ "ball", 420, 60, "" ], [ "kitbag", 560, 14, "oranges" ], [ "cone", 900, 104, "" ], [ "ball", 1140, 40, "" ], [ "kitbag", 1340, 14, "flag" ], [ "cone", 1660, 104, "oranges" ], [ "ball", 1840, 76, "" ], [ "kitbag", 2200, 100, "burger" ], [ "ball", 2460, 30, "" ], [ "kitbag", 2680, 14, "flag" ], [ "ball", 2940, 60, "" ], [ "cone", 3260, 100, "oranges" ], [ "cone", 3900, 104, "" ], [ "kitbag", 4200, 14, "burger" ], [ "cone", 4760, 100, "oranges" ], [ "kitbag", 5200, 104, "flag" ], [ "ball", 5420, 40, "" ], [ "pallet", 6e3, 14, "oranges" ], [ "maroon", 6180, 104, "" ], [ "pallet", 6620, 104, "exhaust" ], [ "pallet", 7060, 14, "burger" ], [ "blue", 7340, 104, "oranges" ], [ "pallet", 8120, 104, "curry" ], [ "grey", 8300, 14, "" ], [ "cone", 8700, 104, "exhaust" ], [ "maroon", 9160, 14, "oranges" ], [ "blue", 9420, 104, "burger" ], [ "pallet", 9900, 14, "exhaust" ], [ "grey", 10480, 104, "oranges" ], [ "pallet", 10700, 14, "" ], [ "hay", 11160, 104, "burger" ], [ "hay", 11600, 14, "oranges" ], [ "hay", 12160, 104, "curry" ], [ "trough", 12420, 14, "" ], [ "hay", 12860, 22, "oranges" ], [ "trough", 13140, 96, "" ], [ "hay", 13470, 30, "burger" ] ],
  taunts: [ "I do not even live round here now.", "Never liked football.", "I got picked last for a reason.", "Is this in the rules?", "Are yous winning? Didn't think so.", "Somebody blow the whistle.", "I am wearing flares. I can not play.", "Subs! Get me off!", "What is the score with you?", "That is a throw in, that.", "Do I look like a midfielder?" ],
  chat: {
    start: [ "Station's this way. I'm almost sure.", "Over the playing fields. What could go wrong?", "Short cut. Said every lost person ever." ],
    wave: [ "I'm not even playing, lads.", "Can yous not see I'm in flares?", "Carry on. Pretend I'm a bird.", "Is it always this friendly on a Saturday?", "I'm walking here. Slowly." ],
    pitch: [ "Sorry, lads. Just cutting through.", "Is there a match on? Couldn't tell." ],
    offside: [ "Offside? I'm not even on a team!", "Red card? For walking?" ],
    league: [ "Both teams? What did I do?", "Finally. Yous are passing to each other." ],
    reds: [ "Liverpool train here. I just walk past.", "I'm available on a free, by the way." ],
    works: [ "Industrial estate. Definitely not the station.", "I don't need a tyre. I need a map." ],
    chase: [ "Them again? Give it a rest, lads!", "I am lost AND being chased. Ideal.", "It was only a penalty!" ],
    tip: [ "The tip. Ah, for fuck's sake.", "Nobody will follow me in here. Oh." ],
    farm: [ "A farm? How far have I walked?", "Evening. Is there a way out?" ],
    mud: [ "Ah, shite. Me good trainers.", "That's me flares done for." ],
    boss: [ "Is that... Is that Clive?", "I only want the way out, Clive." ],
    haggle: [ "Good lad, Clive." ],
    nohit: [ "I can't hit a goat, lad.", "No. He's got a little bell on.", "He was here first, to be fair.", "He's not even bothered. Respect." ],
    bonk: [ "Olé.", "That's a post, Clive.", "You'll feel that tomorrow.", "Have you tried looking up?", "Straight into it. Every time." ],
    munch: [ "That was me last slice, Clive.", "He likes it. Course he does.", "It says do not feed him. Too late." ],
    song: [ "He's got taste, to be fair.", "Finally. An audience." ],
    baa: [ "Same, lad. Same.", "He says what I'm thinking.", "Couldn't have put it better." ],
    hit: [ "Off you pop.", "Substitution.", "Early bath, lad.", "Injury time for you.", "That's going to need the sponge." ],
    pizza: [ "Assist.", "Back of the net." ],
    hurt: [ "Ref! Did you SEE that?", "Studs up, that.", "Man down. It's me.", "You could try the other thumb." ],
    low: [ "I need a stretcher and a brew.", "Has anyone got the magic sponge?" ],
    food: [ "Half time already?", "That's proper touchline scran.", "Bit of grass on it. Adds fibre." ],
    back: [ "Second half. Come on.", "Walk it off. In flares." ],
    go: [ "Lost them. Lost meself and all.", "Left? Let's say left.", "Have we been past here already?" ],
    idle: [ "It's getting dark, you know.", "Are we waiting for extra time?", "You haven't got a map, have you?", "Them floodlights do wonders for me cheekbones." ],
    sorry: [ "Good game, Clive. No hard feelings." ],
    win: [ "Out. No idea where I am. But out.", "Lost the lads. Made a friend. Still no station." ]
  }
} ];

let WALK, STREET_LEN, SHOP, GATES, CLUTTER;

const setWalk = n => {
  WALK = WALKS[n];
  ({len: STREET_LEN, shop: SHOP, gates: GATES, clutter: CLUTTER} = WALK);
};

setWalk(0);

const rise = x => {
  let h = 0;
  for (const [m, w, t] of WALK.bumps || []) {
    const d = Math.abs(x - m) / w;
    if (d < 1) h = Math.max(h, t * (.5 + .5 * Math.cos(d * Math.PI)));
  }
  return h;
}, slope = x => WALK.bumps ? (rise(x + 5) - rise(x - 5)) / 10 : 0;

const WHEELS = [ "maroon", "grey", "blue", "ball" ];

const FOOD = {
  chips: 25,
  butty: 50,
  pizza: 100,
  pie: 15,
  tea: 25,
  roll: 50,
  fry: 100,
  donut: 25,
  jacket: 50,
  scouse: 100,
  strawbs: 25,
  toastie: 50,
  roast: 100,
  oranges: 25,
  burger: 50,
  curry: 100
}, ARMS = {
  flag: 7,
  exhaust: 6,
  brolly: 8,
  sign: 6,
  cue: 7,
  rake: 7,
  loaf: 6,
  fish: 8,
  mop: 7,
  clipboard: 8,
  carpet: 5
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
  rake: {
    s: 7,
    a: 5,
    r: 15,
    dmg: 16,
    push: 10,
    x: [ -10, 184 ],
    dz: 30,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  loaf: {
    s: 4,
    a: 5,
    r: 10,
    dmg: 11,
    push: 8,
    x: [ -10, 150 ],
    dz: 30,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  mop: {
    s: 6,
    a: 5,
    r: 14,
    dmg: 14,
    push: 10,
    x: [ -10, 184 ],
    dz: 32,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  clipboard: {
    s: 4,
    a: 5,
    r: 9,
    dmg: 11,
    push: 8,
    x: [ -10, 138 ],
    dz: 30,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  carpet: {
    s: 10,
    a: 5,
    r: 19,
    dmg: 20,
    push: 12,
    x: [ -10, 188 ],
    dz: 38,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  fish: {
    s: 4,
    a: 5,
    r: 11,
    dmg: 12,
    push: 9,
    x: [ -10, 146 ],
    dz: 32,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  flag: {
    s: 5,
    a: 5,
    r: 12,
    dmg: 12,
    push: 9,
    x: [ -10, 172 ],
    dz: 32,
    pose: "sweep",
    down: 1,
    swing: 1
  },
  exhaust: {
    s: 8,
    a: 5,
    r: 16,
    dmg: 18,
    push: 11,
    x: [ -10, 178 ],
    dz: 32,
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
  spud: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "spud"
  },
  milk: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "milk"
  },
  parcel: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "parcel"
  },
  number: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "number"
  },
  form: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "form"
  },
  yarn: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "yarn"
  },
  footy: {
    s: 26,
    a: 3,
    r: 30,
    pose: "boot",
    kind: "shot",
    prop: "footy",
    toss: {
      y: -58,
      vy: -1.4,
      g: .05,
      r: 18,
      dmg: 8,
      push: 6
    }
  },
  tackle: {
    s: 20,
    a: 26,
    r: 34,
    dmg: 9,
    push: 6,
    x: [ -10, 84 ],
    pose: "slide",
    down: 1,
    kind: "dash",
    speed: 8.4,
    low: 1
  },
  card: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "card"
  },
  stud: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "stud"
  },
  sponge: {
    s: 22,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "sponge"
  },
  binbag: {
    s: 28,
    a: 2,
    r: 34,
    pose: "fling",
    kind: "shot",
    prop: "binbag",
    toss: {
      vy: -3,
      g: .12,
      r: 20,
      dmg: 9
    }
  },
  feed: {
    s: 24,
    a: 2,
    r: 32,
    pose: "fling",
    kind: "shot",
    prop: "feed"
  },
  tyre: {
    s: 30,
    a: 2,
    r: 36,
    pose: "fling",
    kind: "shot",
    prop: "tyre",
    toss: {
      y: -30,
      r: 24,
      dmg: 9,
      push: 7,
      life: 170
    }
  },
  butt: {
    s: 46,
    a: 130,
    r: 20,
    dmg: 12,
    push: 12,
    x: [ -20, 108 ],
    dz: 19,
    pose: "butt",
    down: 1,
    kind: "dash",
    speed: 10.4,
    armour: 1
  },
  leap: {
    s: 30,
    a: 90,
    r: 26,
    dmg: 11,
    push: 8,
    x: [ -74, 74 ],
    dz: 26,
    pose: "leap",
    down: 1,
    kind: "leap",
    armour: 1
  },
  nudge: {
    s: 18,
    a: 6,
    r: 30,
    dmg: 7,
    push: 13,
    x: [ -20, 116 ],
    dz: 20,
    pose: "nudge",
    armour: 1
  },
  ram: {
    s: 30,
    a: 42,
    r: 34,
    dmg: 8,
    push: 9,
    x: [ -20, 96 ],
    dz: 18,
    pose: "ram",
    down: 1,
    kind: "dash",
    speed: 7.6
  },
  reign: {
    s: 32,
    a: 130,
    r: 26,
    dmg: 12,
    push: 11,
    x: [ -20, 96 ],
    dz: 20,
    pose: "ram",
    down: 1,
    kind: "dash",
    speed: 9.4,
    armour: 1
  },
  handbag: {
    s: 22,
    a: 5,
    r: 26,
    dmg: 10,
    push: 9,
    x: [ -10, 122 ],
    dz: 22,
    pose: "sweep",
    down: 1,
    swing: 1,
    arm: "handbag"
  },
  cabbage: {
    s: 24,
    a: 2,
    r: 24,
    pose: "lob",
    kind: "menu",
    prop: "cabbage"
  },
  peas: {
    s: 24,
    a: 28,
    r: 20,
    pose: "fling",
    kind: "menu",
    prop: "peas"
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
  flurry: {
    s: 20,
    a: 27,
    r: 26,
    dmg: 3.4,
    stun: 15,
    push: 1.5,
    x: [ -6, 80 ],
    pose: "flurry",
    again: 9
  },
  hay: {
    s: 36,
    a: 5,
    r: 34,
    dmg: 15,
    push: 11,
    x: [ -10, 128 ],
    dz: 24,
    pose: "hay",
    down: 1,
    armour: 1
  },
  pie: {
    s: 30,
    a: 2,
    r: 30,
    pose: "lob",
    kind: "menu",
    prop: "pie"
  },
  sausage: {
    s: 26,
    a: 34,
    r: 26,
    pose: "fling",
    kind: "menu",
    prop: "sausage"
  },
  kebab: {
    s: 52,
    a: 2,
    r: 44,
    pose: "heave",
    kind: "menu",
    prop: "kebab",
    armour: 1
  },
  wag: {
    s: 18,
    a: 18,
    r: 26,
    dmg: 4.5,
    stun: 16,
    push: 2,
    x: [ -6, 88 ],
    dz: 22,
    pose: "flurry",
    again: 9
  },
  hoof: {
    s: 24,
    a: 5,
    r: 34,
    dmg: 13,
    push: 10,
    x: [ -10, 118 ],
    dz: 24,
    pose: "kick",
    down: 1,
    armour: 1
  },
  lurch: {
    s: 26,
    a: 30,
    r: 38,
    dmg: 10,
    push: 7,
    x: [ -20, 56 ],
    dz: 24,
    pose: "charge",
    down: 1,
    kind: "dash",
    speed: 7,
    armour: 1
  },
  nab: {
    s: 30,
    a: 6,
    r: 40,
    x: [ 0, 84 ],
    dz: 20,
    pose: "hold",
    kind: "nab",
    armour: 1
  },
  book: {
    s: 14,
    a: 26,
    r: 16,
    pose: "fling",
    kind: "menu",
    prop: "book"
  },
  stool: {
    s: 22,
    a: 2,
    r: 22,
    pose: "lob",
    kind: "menu",
    prop: "stool"
  },
  mower: {
    s: 40,
    a: 2,
    r: 34,
    pose: "heave",
    kind: "menu",
    prop: "mower",
    armour: 1
  },
  pester: {
    s: 12,
    a: 18,
    r: 20,
    dmg: 3.6,
    stun: 15,
    push: 1.5,
    x: [ -6, 80 ],
    pose: "flurry",
    again: 9
  },
  dip: {
    s: 14,
    a: 5,
    r: 10,
    x: [ -6, 84 ],
    dz: 20,
    pose: "hold",
    kind: "dip"
  },
  sip: {
    s: 46,
    a: 26,
    r: 22,
    pose: "sip",
    kind: "sip"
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
    lives: MAX_SOCKS,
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
  hideBag(b, from);
  hideSock(b);
  if (WALK.wakes && !gate) {
    const h = b.hero;
    h.x = 300;
    h.z = 4;
    set(h, "down");
    h.lie = -150;
  }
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

let TERSE = 0;

let SWEAR = true;

try {
  SWEAR = localStorage.getItem("cheeky-swear") !== "off";
} catch {}

const CLEAN = {
  "Proper ket wig that.": "Proper bad wig that.",
  "Ow. For fuck's sake.": "Ow. Rude.",
  "You gone for a shite?": "You gone the toilet?",
  "Not the good fucking pies.": "Not the good pies.",
  "Do one, knobhead.": "Do one, la.",
  "Ah, fuck's sake. Me good leg.": "Ah, flip's sake. Me good leg.",
  "Fresh air. Shite, isn't it?": "Fresh air. Hate it.",
  "Arse. I felt that in me socks.": "I felt that in me socks.",
  "Where's your fucking garden, lad?": "You haven't even got a garden!",
  "Fuck's sake! Me shins!": "Not the shins!",
  "Afternoon, love. SHITE. Me ankles.": "Afternoon, love. OW. Me ankles.",
  "The tip. Ah, for fuck's sake.": "The tip. We have gone wrong somewhere.",
  "Ah, shite. Me good trainers.": "Not in these trainers. NO.",
  "No. No. Fuck off. Fine.": "No. No. No. Fine.",
  "Ah, fuck's sake. That was MY TRAIN.": "That was my train. That was MY TRAIN.",
  "Who's driving the train, dick 'ed?": "Who's driving the train, soft lad?",
  "Ah, fuck's sake.": "Oh, for crying out loud.",
  "Fuck's sake. Me foot's freezing.": "Brilliant. Me foot's freezing.",
  "Give us me sock back, you shite!": "Give us me sock back, you melt!",
  "Right in the knackers.": "Right in the first class."
};

const like = (w, s) => w === w.toUpperCase() ? s.toUpperCase() : w[0] === w[0].toUpperCase() ? s[0].toUpperCase() + s.slice(1) : s;

const clean = s => SWEAR || !s ? s : CLEAN[s] || s.replace(/bollocks/gi, w => like(w, "knickers")).replace(/bastard/gi, w => like(w, "bandit"));

const say = (f, s, loud = 0, t = 0) => {
  s = clean(s);
  f.say = s;
  f.loud = loud;
  f.sayT = TERSE ? Math.max(Math.min(t, 110), 80 + s.length * 2.2 | 0) : Math.max(t, 100 + s.length * 3.5 | 0);
};

const speakUp = (b, f, s, t) => {
  for (const o of [ b.hero, ...b.foes ]) {
    o.say = null;
    o.loud = 0;
  }
  say(f, s, 1, t);
  b.lull = 70;
  b.hush = b.tick + f.sayT + (TERSE ? 600 : 90);
};

const remark = (b, f, list, odds) => {
  if (TERSE) odds *= f === b.hero ? .15 : .08;
  if (b.tick < (b.hush || 0) || Math.random() > odds || b.phase !== "walk" || b.hero.say || b.foes.some(o => o.say)) return;
  say(f, nextLine(list));
  b.hush = b.tick + f.sayT + (TERSE ? 660 : 110);
};

const quip = (b, key, odds = 1, loud = 0) => {
  if (b.hero.bagT > 0) return false;
  const list = WALK.chat?.[key] || b.hero.def.chat?.[key];
  if (TERSE && odds < 1) odds *= loud ? .5 : .35;
  if (!list || Math.random() > odds) return false;
  if (loud) {
    speakUp(b, b.hero, nextLine(list));
    return true;
  }
  if (b.tick < (b.hush || 0) || b.hero.say || b.foes.some(o => o.say)) return false;
  say(b.hero, nextLine(list));
  b.hush = b.tick + b.hero.sayT + (TERSE ? 600 : 150);
  return true;
};

const SOCKS = [ {
  rob: [ "Nice sock, la. Mine now.", "Got his sock! LEG IT!" ],
  gone: [ "He's had me sock. HE'S HAD ME SOCK.", "Who robs ONE sock?" ],
  found: [ "A sock! Is it mine? It is now." ]
}, {
  rob: [ "Me nan will love this.", "One sock! Result!" ],
  gone: [ "Them were me good socks, them.", "Fuck's sake. Me foot's freezing." ],
  found: [ "Does it match? Who cares." ]
}, {
  rob: [ "Sock! Get in!", "Proper cotton, that!" ],
  gone: [ "Give us me sock back, you shite!", "Is NOTHING sacred round here?" ],
  found: [ "Found a sock. Best day out ever." ]
}, {
  rob: [ "Three socks for a pound!", "That will do our Frank." ],
  gone: [ "Now I need to buy socks and all.", "That was a pair ten seconds ago." ],
  found: [ "Free sock. Beat that, market." ]
}, {
  rob: [ "Sock down! SOCK DOWN!", "That is the kit sorted." ],
  gone: [ "One sock. On wet grass. Lovely.", "Ref! He's robbed me SOCK!" ],
  found: [ "A football sock. Bit crunchy." ]
}, {
  rob: [ "Got the sock! Go, go, go!", "Smells of chips, this." ],
  gone: [ "Me phone's RIGHT THERE. And you want a SOCK?", "Take the sock. Leave the flares." ],
  found: [ "It's a sock. Please be a sock." ]
}, {
  rob: [ "Lost property, that.", "Socks are extra, mate." ],
  gone: [ "Me bare foot. On a TRAIN floor.", "I want that on the incident report." ],
  found: [ "Somebody left a sock on a train. Same." ]
} ];

const sockTalk = () => SOCKS[WALKS.indexOf(WALK)] || SOCKS[0], MAX_SOCKS = 3;

function hideSock(b) {
  const far = b.junk.filter(j => j.x > GATES[Math.min(1, GATES.length - 1)].at && j.x < GATES[GATES.length - 1].at), j = far[Math.random() * far.length | 0];
  if (j) j.sock = 1;
}

function pinch(b, f, h) {
  if (f.st === "atk" || f.st === "hold") set(f, "free");
  if (f.st !== "free" && !f.robT || f.y < 0) return false;
  f.inv = 2;
  if (!f.robT) {
    const side = Math.sign(f.x - h.x) || 1, dx = h.x + side * (f.def.look.goat ? 120 : 34) - f.x, dz = h.z + 1 - f.z;
    f.run = (f.run || 0) + 1;
    if (f.run < 80 && (Math.abs(dx) > 9 || Math.abs(dz) > 6)) {
      f.vx = Math.max(-7.5, Math.min(7.5, dx));
      f.vz = Math.max(-3.4, Math.min(3.4, dz));
      if (f.vx) f.face = Math.sign(f.vx);
      f.walk += Math.abs(f.vx) || 4;
      return true;
    }
    f.robT = 1;
    f.vx = f.vz = 0;
    f.face = -side;
    if (!f.def.look.goat) set(f, "up");
    return true;
  }
  const t = ++f.robT;
  f.vx = f.vz = 0;
  if (t < 16) {
    f.t = 1;
    return true;
  }
  if (t === 16) {
    b.robbed = 1;
    b.sockT = 90;
    b.ev.push({
      k: "robbed",
      x: h.x,
      y: h.z - 30
    });
    if (f.def.look.goat) {
      set(f, "free");
      f.munch = 70;
      b.ev.push({
        k: "munch",
        x: f.x + f.face * 100,
        y: f.z - 110
      });
    } else {
      f.kept = [ f.arm, f.left ];
      f.arm = "sock";
      set(f, "taunt");
      speakUp(b, f, nextLine(sockTalk().rob), 80);
    }
  }
  if (t > 92) {
    if (f.kept) {
      [f.arm, f.left] = f.kept;
      f.kept = null;
    }
    set(f, "free");
    f.munch = 0;
    f.robT = f.run = 0;
    b.thief = null;
    b.robDone = 1;
  }
  return true;
}

const BAG_T = 1800, BAGTALK = [ {
  on: [ "STAND BACK! I have ARRIVED!", "Carrier Bag BASTARD! You're welcome!" ],
  hit: [ "Bollocks to your trackie!", "HAH! Next victim!", "You look BETTER lying down!", "One for the scrapbook!" ],
  tough: [ "Was that a punch or a breeze?", "Do it AGAIN! I enjoyed it!" ],
  taunts: [ "Look at this bag. LOOK AT IT!", "I've had haircuts harder than you!" ],
  off: [ "Why can I taste paper?", "What happened there? Anyway. Chips." ]
}, {
  on: [ "Kneel, Kirkby! The BAG is on!", "Somebody hold my dignity!" ],
  hit: [ "Down, boy! DOWN!", "Bollocks to the scenic route!", "And that was my BAD arm!", "Tell your mates! In DETAIL!" ],
  tough: [ "Tickles! Put your back into it!", "You missed! Or I didn't notice!" ],
  taunts: [ "Form an orderly PILE!", "I am the best thing on this avenue!" ],
  off: [ "Did I miss something?", "Who put a bag on me head?" ]
}, {
  on: [ "Lock up your biscuits! I'm HERE!", "Out the way! BASTARD coming through!" ],
  hit: [ "Your appointment is CANCELLED!", "Bollocks to your paperwork!", "Filed! Under FLOOR!", "Another satisfied customer!" ],
  tough: [ "Is that your FULL strength? Bless!", "Security? I feel VERY secure!" ],
  taunts: [ "Bigger than the elephant, me!", "Somebody build ME a statue!" ],
  off: [ "Have I been shouting?", "Me throat's killing. Weird." ]
}, {
  on: [ "Everything must GO! Starting with YOU!", "Two for one on BATTERINGS!" ],
  hit: [ "Bollocks to your bargains!", "SOLD! To the FLOOR!", "No refunds! No SURVIVORS!", "That one's on the HOUSE!" ],
  tough: [ "Reduced to clear, was it?", "I've had stronger TEA!" ],
  taunts: [ "I AM the bag for life!", "Feel the quality of this PAPER!" ],
  off: [ "Did I buy something?", "Five pence for that, was it?" ]
}, {
  on: [ "Super sub! Hold my OXYGEN!", "The BASTARD is on the pitch!" ],
  hit: [ "Bollocks to the offside rule!", "Red card! Red FACE!", "Fetch that man a STRETCHER!", "And the crowd goes WILD!" ],
  tough: [ "Play on, ref! Felt NOTHING!", "Call THAT a tackle?" ],
  taunts: [ "Man of the match! EVERY match!", "Carve my name on the trophy!" ],
  off: [ "Are we still lost?", "I was having a lovely nap." ]
}, {
  on: [ "The night belongs to the BASTARD!", "Never fear! Actually, DO fear!" ],
  hit: [ "Bollocks to bedtime!", "Wakey wakey! Too LATE!", "I do this for FUN! And crisps!", "Get up! I wasn't FINISHED!" ],
  tough: [ "Go on, hit the bag! It LIKES it!", "I've had rougher SHAVES!" ],
  taunts: [ "The dark is scared of ME!", "I eat trouble! With GRAVY!" ],
  off: [ "Why's everyone lying down?", "Dark in there. Dark out here and all." ]
}, {
  on: [ "All aboard the BASTARD express!", "This carriage is MINE!" ],
  hit: [ "Bollocks to the quiet coach!", "THIS is your stop!", "Tickets? I AM the ticket!", "Mind the gap in your TEETH!" ],
  tough: [ "Delayed reaction! Still NOTHING!", "I've been on bumpier BUSES!" ],
  taunts: [ "First class! In EVERY sense!", "Fetch me a trolley of PIES!" ],
  off: [ "Are we nearly there yet?", "Must have nodded off." ]
} ];

const bagTalk = () => BAGTALK[WALKS.indexOf(WALK)] || BAGTALK[0];

const bagSay = (b, key, odds) => {
  if (b.tick < (b.hush || 0) || Math.random() > odds || b.hero.say || b.foes.some(o => o.say)) return;
  say(b.hero, nextLine(bagTalk()[key]), 1);
  b.hush = b.tick + b.hero.sayT + (TERSE ? 260 : 100);
};

function hideBag(b, from) {
  const spots = GATES.map((g, i) => [ g.at, i ]).filter(([at, i]) => i > 0 && i < GATES.length - 2 && at > from + 300);
  if (b.worn || !spots.length) return;
  b.items.push({
    kind: "paper",
    x: spots[Math.random() * spots.length | 0][0] - 200 + Math.random() * 290,
    z: 16 + Math.random() * (DEPTH - 32),
    y: 0,
    vy: 0,
    t: 30
  });
}

function bagOn(b, h) {
  b.worn = 1;
  h.bagT = BAG_T;
  h.bare = h.def;
  h.def = {
    ...h.def,
    set: h.def.id + "bag",
    power: h.def.power * 2,
    look: {
      ...h.def.look,
      bag: 1,
      bored: 0
    }
  };
  h.slices = 3;
  h.vx = h.vz = 0;
  if (h.st === "free" && h.y >= 0) {
    set(h, "taunt");
    h.t = -14;
  }
  b.hold = 16;
  b.lull = 150;
  b.onT = 66;
  for (const o of [ h, ...b.foes ]) {
    o.say = null;
    o.loud = 0;
  }
  b.hush = b.tick + 90;
  b.ev.push({
    k: "bagon",
    f: h,
    x: h.x,
    y: h.z - 170,
    z: h.z,
    name: clean("Carrier Bag Bastard")
  });
}

function bagOff(b, h, quiet) {
  if (!(h.bagT >= 0) || !h.bare) return;
  h.def = h.bare;
  h.bare = null;
  h.bagT = 0;
  b.ev.push({
    k: "bagoff",
    x: h.x,
    y: h.z - 190
  });
  if (quiet) return;
  h.inv = 8;
  b.offT = 34;
}

function wallop(b, a, v, m, dir) {
  if (v.def?.look.goat) {
    if (a === b.hero && b.phase === "walk" && b.tick > (b.kind || 0) && quip(b, "nohit", .5)) b.kind = b.tick + 420;
    return false;
  }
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
  if (v.inv > 0 || lying(v) || v === b.hero && b.phase === "clear") return false;
  if (v === b.hero && v.bagT > 0) {
    if (b.tick > (v.clonk || 0)) {
      v.clonk = b.tick + 12;
      b.ev.push({
        k: "clonk",
        x: v.x - dir * 26,
        y: v.z + v.y - 130
      });
      bagSay(b, "tough", .5);
    }
    return true;
  }
  if (v.arm && v !== a && m.down) dropArm(b, v);
  if (v === b.hero && v.st === "hold") letGo(v);
  const tough = v.st === "atk" && v.mv.armour && v.mt <= v.mv.s + v.mv.a && !m.big, mine = a === b.hero;
  const dmg = m.dmg * a.def.power * (mine ? 1 : [ .9, 1.35, 2.15 ][b.level]) * (v.st === "taunt" ? 1.35 : 1) * (tough || v.st === "ride" && v.def.moto && !(v.stall > 0) ? .6 : 1);
  v.hp = Math.max(0, v.hp - dmg);
  v.flash = 5;
  if (mine && v.def.brain === "lady") quip(b, "lady", .3); else if (mine && [ "h", "nick", "cadge", "queenie", "tony", "trish", "pete", "terry", "neil", "davey", "sockrates" ].includes(v.def.id) && v.hp > 0) quip(b, v.def.again ? "again" : "haggle", .12);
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
  if (mine && a.bagT > 0) {
    if (v.hp <= 0 || m.down) bagSay(b, "hit", v.hp <= 0 ? .8 : .4);
  } else if (v.hp > 0) mine ? remark(b, a, WALK.taunts || a.def.taunts, .12) : remark(b, a, a.def.lines || PATTER, .3); else if (mine && !v.boss) remark(b, a, WALK.taunts || a.def.taunts, .4);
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
  if (v.st === "ride" && v.def.moto) {
    v.took = (v.took || 0) + dmg;
    if (v.hp > 0) return true;
  }
  if (tough && v.hp > 0) return true;
  if (v.hp <= 0 && v.def.look.trolley && !v.boss && Math.random() < .25) b.items.push({
    kind: "strawbs",
    x: v.x,
    z: Math.max(8, v.z),
    y: -50,
    vy: -5,
    t: 0
  });
  if (v.hp <= 0 || m.down || v.y < 0 || v.st === "ride") {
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
    if (dx + wide < m.x[0] || dx - wide > m.x[1] * (f.def.reach && m.normal ? 1 + (f.def.reach - 1) * .6 : 1) || Math.abs(v.z - f.z) > (m.dz || (f.team ? 30 : 20)) || Math.abs(v.y - f.y) > 120 || m.low && v.y < -36) continue;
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
      f.inv = f === b.hero ? Math.max(45, f.inv) : 8;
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

const throwable = (f, o, r) => !o.boss && !o.def.again && !o.def.look.goat && (o.st === "free" || o.st === "hit") && o.y >= 0 && ![ "heavy", "lady" ].includes(o.def.brain) && Math.abs(o.x - f.x) < r && Math.abs(o.z - f.z) < 13 + (r - 50) / 5;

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
      const G = alive.find(o => o.def.look.goat && o.y >= 0);
      if (G) {
        set(G, "free");
        G.munch = 240;
        quip(b, "song", 1);
      }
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
  const throwing = dx => {
    f.buf.thr = 0;
    if (dx) f.face = dx;
    const near = o => Math.abs(o.x - f.x), v = alive.filter(o => throwable(f, o, 88)).sort((p, q) => ((p.x - f.x) * f.face < 0) - ((q.x - f.x) * f.face < 0) || near(p) - near(q))[0];
    f.vx = f.vz = 0;
    if (v) {
      if (f.arm) dropArm(b, f);
      if (!dx) f.face = Math.sign(v.x - f.x) || f.face;
      f.press = f.knees = f.knee = 0;
      f.buf = {};
      set(f, "hold");
      f.held = v;
      f.chuck = 9;
      set(v, "held");
      v.turn = 0;
      b.ev.push({
        k: "grab",
        x: f.x,
        z: f.z
      });
    } else if (alive.some(o => !lying(o) && near(o) < 110 && (o.x - f.x) * f.face > 0 && Math.abs(o.z - f.z) < 24)) kick(); else {
      set(f, "toss");
      b.ev.push({
        k: "swing"
      });
    }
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
    if (f.buf.kick > 0 || f.buf.jump > 0 || f.buf.thr > 0 || f.chuck && ! --f.chuck || dx === -f.face && f.buf.jab > 0) {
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
      const grip = dx && !f.arm && alive.find(o => throwable(f, o, 50) && (o.x - f.x) * f.face > 0), loot = f.buf.jab > 0 && !f.arm && b.items.find(o => ARMS[o.kind] && o.t > 10 && Math.abs(o.x - f.x) < 52 && Math.abs(o.z - f.z) < 26);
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
        f.chuck = 0;
        f.held = grip;
        set(grip, "held");
        grip.turn = 0;
        f.vx = f.vz = 0;
        b.ev.push({
          k: "grab",
          x: f.x,
          z: f.z
        });
      } else if (f.buf.thr > 0) throwing(dx); else if (f.buf.jab > 0) punch(); else if (f.buf.kick > 0) kick(); else if (f.buf.jump > 0) {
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
        speakUp(b, f, nextLine(f.bagT > 0 ? bagTalk().taunts : WALK.taunts || f.def.taunts));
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

function serve(b, f, m, k, h) {
  if (f.def.id === "cadge" && k === m.s + 1) {
    if (!b.found && m.prop !== "book") {
      b.found = 1;
      b.foundT = b.tick + 420;
      speakUp(b, h, WALK.chat.found[0]);
    } else if (b.found && !h.say && b.tick > b.foundT) quip(b, Math.random() < .55 ? m.prop : "found", .85, 1) && (b.foundT = b.tick + 400);
  }
  const n = b.stage || 0, at = (o = 0, T = 46) => ({
    vx: (h.x - f.x - f.face * 58) / T,
    vz: (h.z - f.z) / T + o
  });
  if (m.prop === "pie" && k === m.s + 1) for (const o of [ [ 0 ], [ -.7, .7 ], [ -1.1, 0, 1.1 ] ][n]) toss(b, f, "pie", {
    y: -150,
    vy: -7.9,
    g: .42,
    r: 20,
    dmg: 9,
    ...at(o),
    down: 0,
    stun: 24
  });
  if (m.prop === "sausage" && k > m.s && (k - m.s) % 11 === 1 && k - m.s <= 11 * (n + 1)) toss(b, f, "sausage", {
    y: -118,
    vx: f.face * (8.4 + n * .8),
    vz: Math.max(-.6, Math.min(.6, (h.z - f.z) / 70)),
    dmg: 6,
    down: 0,
    stun: 18,
    push: 4,
    r: 14
  });
  if (m.prop === "book" && k > m.s && (k - m.s) % 9 === 1 && k - m.s <= 9 * (n + 1)) toss(b, f, "book", {
    y: -122,
    vx: f.face * (9 + n * .6),
    vz: Math.max(-.7, Math.min(.7, (h.z - f.z) / 60)),
    dmg: 6,
    down: 0,
    stun: 18,
    push: 3,
    r: 15
  });
  if (m.prop === "stool" && k === m.s + 1) for (const o of [ [ 0 ], [ 0 ], [ -.8, .8 ] ][n]) toss(b, f, "stool", {
    y: -160,
    vy: -7.6,
    g: .42,
    r: 24,
    dmg: 11,
    push: 6,
    ...at(o, 44)
  });
  if (m.prop === "mower" && k === m.s + 1) toss(b, f, "mower", {
    y: -26,
    vx: f.face * (6.4 + n * .5),
    dmg: 14,
    push: 9,
    r: 30,
    life: 200,
    flat: 1
  });
  if (m.prop === "cabbage" && k === m.s + 1) for (const o of [ [ 0 ], [ -.7, .7 ], [ -1.1, 0, 1.1 ] ][n]) toss(b, f, "cabbage", {
    y: -130,
    vy: -7.8,
    g: .42,
    r: 20,
    dmg: 9,
    ...at(o, 44),
    down: 0,
    stun: 22
  });
  if (m.prop === "peas" && k > m.s && (k - m.s) % 13 === 1 && k - m.s <= 13 * (n + 1)) toss(b, f, "peas", {
    y: -15,
    vx: f.face * (7.4 + n * .6),
    vz: Math.max(-.5, Math.min(.5, (h.z - f.z) / 80)),
    dmg: 7,
    push: 5,
    r: 15,
    life: 170
  });
  if (m.prop === "kebab" && k === m.s + 1) toss(b, f, "kebab", {
    y: -190,
    vy: -6.6,
    g: .36,
    r: 34,
    dmg: 17,
    push: 9,
    boom: 1,
    ...at(0, 54)
  });
}

function makeUp(b, f) {
  f.vz = 0;
  f.inv = 0;
  if (f.st === "ko") {
    if (f.lie > 60) {
      set(f, "up");
      f.hp = 1;
      b.last = null;
    }
    return;
  }
  if (f.st !== "free") return;
  f.vx = 0;
  f.face = Math.sign(b.hero.x - f.x) || 1;
  if (!f.sorry && !b.hero.say) {
    f.sorry = b.pt;
    f.arm = "bag";
    speakUp(b, f, "Fine! Chips. Salt and vinegar?", 130);
  }
}

function drag(b, f, h) {
  if (h.st !== "held") {
    set(f, "free");
    b.nab = 0;
    return;
  }
  const s = Math.sign(WALK.church - f.x) || 1, need = [ 5, 8, 11 ][b.level], loose = (say, st) => {
    b.nab = 0;
    f.nabbed = b.tick + 300;
    h.buf = {};
    h.vx = h.vz = 0;
    h.inv = 50;
    set(f, "hit");
    f.stun = 44;
    f.vx = -f.face * 4;
    if (st) set(h, st);
    quip(b, say, 1, 1);
  };
  f.face = s;
  f.vx = f.t % 24 < 15 && Math.abs(f.x - WALK.church) > 8 ? s * 2 : 0;
  f.vz = -1.1;
  f.walk += 3;
  h.x = f.x - s * 50;
  h.z = Math.min(DEPTH, f.z + 1);
  h.face = s;
  h.vx = h.vz = 0;
  for (const k of [ "jab", "kick", "thr", "sp", "jump", "ck" ]) if (h.buf[k] > 0) {
    h.buf[k] = 0;
    h.tug = (h.tug || 0) + 1;
    b.ev.push({
      k: "tug",
      x: h.x,
      z: h.z
    });
  }
  if (h.tug >= need) return loose("loose", "free");
  if (f.t > 230 || f.t > 120 && Math.abs(f.x - WALK.church) < 14 && f.z < 6) {
    set(h, "free");
    h.inv = 0;
    wallop(b, f, h, {
      dmg: 10,
      push: 8,
      down: 1
    }, -s);
    b.nab = 0;
    f.nabbed = b.tick + 420;
    set(f, "free");
    f.cd = 80;
    if (h.hp > 0) speakUp(b, f, "Ten o'clock Sunday! Sharp!", 120);
  }
}

function bonk(b, f, n) {
  f.hp = Math.max(0, f.hp - 20 * n);
  f.vx = -f.face * 5;
  b.hold = 8;
  b.score += 250 * n;
  b.last = f;
  b.ev.push({
    k: "bonk",
    x: f.x + f.face * 90,
    y: f.z - 100,
    z: f.z,
    n: n
  });
  addCheek(b.hero, 14) && b.ev.push({
    k: "full",
    f: b.hero
  });
  if (f.hp <= 0) {
    set(f, "ko");
    f.lie = 0;
    b.score += f.def.points;
    b.hold = 40;
    return;
  }
  set(f, "free");
  f.turn = 0;
  f.cd = 0;
  f.puff = [ 150, 115, 84 ][b.level];
  quip(b, "bonk", .75, 1);
}

function ridePast(b, f, h) {
  const half = b.viewW / 2, over = b.phase !== "walk";
  f.vz = 0;
  if (f.wait > 0) {
    f.vx = 0;
    f.inv = 2;
    f.x = b.cam + f.side * (half + 170);
    if (over) f.gone = 1;
    if (h.st === "ko") return;
    if (f.wait === 48) {
      f.z = Math.max(4, Math.min(DEPTH - 4, h.z));
      b.ev.push({
        k: "bell"
      });
    }
    if (! --f.wait) {
      f.face = -f.side;
      f.x = b.cam + f.side * (half + 110);
      f.hitOne = 0;
      b.ev.push({
        k: "ride"
      });
    }
    return;
  }
  f.vx = f.face * 9.6 * [ .82, 1, 1.15 ][b.level];
  f.walk += 8;
  const at = (f.x - b.cam) * f.face, dx = Math.abs(h.x - f.x);
  f.lean = !over && !f.hitOne && Math.abs(h.z - f.z) < 30 && dx < 190 && (h.x - f.x) * f.face > -30;
  if (!over && !f.hitOne && dx < 62 && Math.abs(h.z - f.z) < 17 && h.y > -56 && wallop(b, f, h, {
    dmg: 9,
    push: 9,
    down: 1
  }, f.face)) f.hitOne = 1;
  if (!over && Math.abs(at) < half - 60) remark(b, f, f.def.lines, .02);
  if (f.pass >= 2 && Math.abs(at) < 60) {
    set(f, "free");
    f.y = -2;
    f.vy = -7;
    f.vx = f.face * 3;
    f.cd = 50;
    if (!h.loud && !h.say) say(f, nextLine([ "Battery has gone.", "Flat. Typical.", "It needs a charge." ]));
    return;
  }
  if (at > half + 120) {
    if (over) f.gone = 1;
    f.pass++;
    f.side = Math.sign(f.x - b.cam);
    f.wait = [ 140, 100, 72 ][b.level];
  }
}

function foeAct(b, f, i) {
  common(b, f);
  if (f.st === "ride") return f.def.moto ? scramble(b, f, b.hero) : ridePast(b, f, b.hero);
  if (b.thief === f && pinch(b, f, b.hero)) return;
  if (f.bike) {
    f.bike = 0;
    b.junk.push({
      junk: 1,
      kind: f.def.moto ? "scram" : "ebike",
      x: Math.max(b.cam - b.viewW / 2 + 60, Math.min(b.cam + b.viewW / 2 - 60, f.x)),
      z: f.z,
      y: 0,
      gift: "",
      hp: 1,
      shake: 0
    });
  }
  const h = b.hero, m = f.mv, dx = h.x - f.x, dist = Math.abs(dx), dz = h.z - f.z, slow = [ 1.35, 1, .78 ][b.level];
  if (b.phase === "clear" && f.def.id === "h") return makeUp(b, f);
  if (b.phase === "clear" && f.def.id === "nick") {
    f.vz = 0;
    if (!f.sorry && f.st === "ko" && f.lie > 50 && !h.say) {
      f.sorry = b.pt;
      b.last = null;
      speakUp(b, f, "Go on, then. Bless you. *hic*", 130);
    }
    return;
  }
  if (b.phase === "clear" && f.def.look.sits) {
    f.vz = 0;
    if (!f.sorry && f.st === "ko" && f.lie > 50 && !h.say) {
      f.sorry = b.pt;
      b.last = null;
      speakUp(b, f, f.def.beaten || "So is that a no?", 110);
    }
    return;
  }
  if (f.st === "hold") return f.def.fish ? reel(b, f, h) : drag(b, f, h);
  if (f.st === "atk") {
    const k = ++f.mt, on = k > m.s && k <= m.s + m.a;
    f.vx *= .8;
    f.vz = 0;
    if (m.kind === "menu") serve(b, f, m, k, h);
    if (m.again && on && (k - m.s) % m.again === 0) m.hit.clear();
    if (m.again && on && m.kind !== "mill") f.vx = f.face * 1.6;
    if (k < m.s * .6) f.face = Math.sign(dx) || f.face;
    if (m.kind === "mill") milling(b, f, h, m, k);
    if (m.kind === "dash" && on) {
      f.vx = f.face * m.speed;
      f.walk += 6;
      const wall = (f.x - b.cam) * f.face > b.viewW / 2 - 40 - (f.face > 0 ? b.padR || 0 : b.padL || 0) * ([ "ram", "butt" ].includes(m.pose) ? 1 : 0);
      if (f.def.look.goat && !f.landed) {
        const j = b.junk.find(j => j.hp > 0 && !WHEELS.includes(j.kind) && (j.x - f.x) * f.face > 0 && Math.abs(j.x - f.x) < 100 && Math.abs(j.z - f.z) < 26);
        if (j) {
          j.hp = 0;
          b.ev.push({
            k: "smash",
            x: j.x,
            y: j.z - 30,
            kind: j.kind
          });
          if (j.gift) b.items.push({
            kind: j.gift,
            x: j.x,
            z: Math.max(8, j.z),
            y: -30,
            vy: -5,
            t: 0
          });
          return bonk(b, f, 2);
        }
        if (wall && !m.twice) return bonk(b, f, 1);
      }
      if (wall && m.twice && !f.landed) {
        m.twice = 0;
        m.hit.clear();
        f.face *= -1;
        f.mt = m.s + 1;
        b.ev.push({
          k: "land",
          x: f.x,
          z: f.z
        });
      } else if (f.landed || wall) f.mt = m.s + m.a;
    }
    if (k === m.s + 1 && m.kind === "shot") for (const q of m.fan || [ 0 ]) toss(b, f, m.prop, {
      vx: f.face * 6.4,
      dmg: 7,
      down: 0,
      stun: 20,
      vz: Math.max(-.5, Math.min(.5, dz / 60)) + q,
      ...m.toss
    });
    if (k === m.s + 1 && m.kind === "brake") brake(b, f, h);
    if (m.kind === "brake" && k === 18 && !m.told) {
      m.told = 1;
      b.ev.push({
        k: "jumpnow",
        x: h.x,
        y: h.z - 260
      });
    }
    if (m.kind === "leap" && on) {
      const T = 40;
      if (k === m.s + 1) {
        f.vy = -15.6;
        f.y = -1;
        const far = b.viewW / 2 - 70, tx = m.hop ? Math.max(b.cam - far + (b.padL || 0), Math.min(b.cam + far - (b.padR || 0), m.hop)) : h.x;
        m.vx = Math.max(-13, Math.min(13, (tx - f.x) / T));
        m.vz = m.hop ? 0 : dz / T;
      }
      if (f.y < 0) {
        f.vx = m.vx;
        f.vz = m.vz;
      } else if (k > m.s + 3) {
        f.vx = 0;
        f.mt = m.s + m.a;
        b.ev.push({
          k: "thud",
          x: f.x,
          z: f.z
        });
        if (h.y > -34) reachFor(b, f, [ h ]);
      }
    }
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
      prop: f.def.id === "h" ? "pie" : f.def.id === "cadge" ? [ "book", "stool", "book" ][(k / 14 | 0) % 3] : f.def.id === "queenie" ? [ "cabbage", "peas" ][(k / 14 | 0) % 2] : "biscuit",
      x: h.x + (k * 37 % 180 - 90),
      ...f.def.rains && {
        prop: f.def.rains[(k / 14 | 0) % f.def.rains.length]
      },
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
    if (m.kind === "cast") {
      casting(b, f, h, m, k, dz);
      if (f.st !== "atk") return;
    } else if (m.kind === "nab") {
      if (on && !m.done && !lying(h) && h.inv <= 0 && !(h.bagT > 0) && h.y > -20 && dist < m.x[1] && Math.abs(dz) < m.dz && dx * f.face > -10) {
        m.done = 1;
        if (h.held) letGo(h);
        set(f, "hold");
        set(h, "held");
        h.arm && dropArm(b, h);
        h.vx = h.vz = h.tug = 0;
        h.buf = {};
        b.nab = 1;
        b.ev.push({
          k: "grab",
          x: h.x,
          z: h.z
        });
        speakUp(b, f, "Get in that church!", 80);
        return;
      }
    } else if (m.kind === "dip") {
      if (on && !m.done && !lying(h) && h.inv <= 0 && !(h.bagT > 0) && h.y > -30 && dist < m.x[1] && Math.abs(dz) < m.dz && dx * f.face > -10) {
        m.done = 1;
        b.score = Math.max(0, b.score - 20);
        b.dips = (b.dips || 0) + 1;
        b.ev.push({
          k: "dip",
          x: h.x,
          y: h.z - 170
        });
        speakUp(b, f, [ "Ta, lad!", "You are a gent.", "Lovely. Another 20p?" ][b.dips % 3], 80);
        f.mt = m.s + m.a;
      }
    } else if (m.kind === "sip") {
      if (on && k % 4 === 0) f.hp = Math.min(f.def.hp, f.hp + 2.2);
      if (k === m.s + m.a) b.ev.push({
        k: "sip",
        x: f.x + f.face * 20,
        y: f.z - 200
      });
    } else if (on && m.kind !== "leap") {
      reachFor(b, f, [ h ]);
      if (m.steals && m.hit.size && !f.mv0) {
        f.mv0 = 1;
        snatched(b, f, h);
      }
    }
    if (k > m.s + m.a + m.r) {
      set(f, "free");
      f.turn = 0;
      if (m.kind === "cast") snagged(b, f);
      if (m.steals) slipped(b, f);
      if (f.def.id === "terry" && m.speed && !f.landed) {
        f.puff = [ 125, 88, 60 ][b.level];
        if (!h.loud) say(f, nextLine([ "Hang on. Me knees.", "We are being held at a red.", "Short delay. Bear with me." ]));
      }
      if (f.def.id === "cadge") {
        f.lap = 74;
        f.lapX = h.x - (Math.sign(f.x - h.x) || 1) * 270;
        f.lapZ = 8 + Math.random() * (DEPTH - 16);
        f.laps = (f.laps || 0) + 1;
      }
      if (f.def.id === "queenie" && m.pose === "ram" && !f.landed) {
        f.puff = [ 120, 84, 58 ][b.level];
        if (!h.loud) say(f, nextLine(f.def.puffs || [ "Ooh. Two ticks.", "Let me get me breath.", "He moved! The cheek!" ]));
      }
      f.cd = (50 + Math.random() * 70) * slow * (f.def.id === "h" ? .32 : f.def.id === "nick" ? .26 : f.def.id === "cadge" ? .14 : f.def.id === "queenie" ? .24 : f.def.look.goat ? .3 : f.def.fare ? .4 : f.def.id === "terry" ? .42 : f.def.fish ? .4 : f.def.nono ? .42 : f.boss ? .55 : 1);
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
  const brain0 = f.def.brain, side = Math.sign(f.x - h.x) || 1, busy = b.foes.filter(o => o.turn && o.st !== "ko").length, off = f.x < b.cam - b.viewW / 2 + 30 + (b.padL || 0) || f.x > b.cam + b.viewW / 2 - 30 - (b.padR || 0);
  if (f.out > 0) {
    f.out--;
    f.vx = 0;
    f.vz = f.out < 14 ? 2.2 : 0;
    f.walk += 3;
    f.face = side < 0 ? 1 : -1;
    return;
  }
  if (b.phase === "clear" && brain0 === "lady") {
    go(SHOP, 0, 1.1);
    if (Math.abs(f.x - SHOP) < 14 && f.z < 6) f.gone = 1;
    return;
  }
  if (b.phase !== "walk" || h.st === "ko") return go(h.x + side * 210, f.lane * DEPTH, .6);
  if (!f.turn && f.cd <= 0 && !(b.lull > 0) && !lying(h) && !off && (f.boss || busy < [ 1, 2, 3 ][b.level] + (b.gate > 2))) f.turn = 1;
  if (f.opener && !off && !b.hero.loud) {
    f.opener = 0;
    speakUp(b, f, f.def.opens || (f.boss ? WALK.opens || "Oi. There is a queue." : nextLine(f.def.lines || PATTER)));
    if (f.boss) b.opened = b.gate;
  }
  if (f.def.look.goat && !(f.puff > 0)) remark(b, f, f.def.lines, .006);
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
  if (f.def.id === "h") {
    const n = b.stage || 0, far = f.cd < -8 + n * 4;
    if (f.hp < f.def.hp * (n ? .33 : .66) && n < 2) {
      b.stage = n + 1;
      speakUp(b, f, n ? "Right. Everything on the menu!" : "Ladies! We've got a live one!");
      if (n) hitIt("tin"); else strikeWith(f, {
        s: 40,
        a: 1,
        r: 14,
        pose: "summon",
        armour: 1
      });
      if (b.foes.filter(o => !o.boss).length < 2) b.queue.push([ "mo", 0, 70 ], [ "jean", 0, 110 ]);
      return;
    }
    if (dist < 118 && Math.abs(dz) < 18) return hitIt("hay");
    if (dist > 150 && far) {
      const r = Math.random();
      if (r > .78 && f.last !== "kebab") f.last = "kebab"; else if (r < .42 && Math.abs(dz) < 20) f.last = "sausage"; else f.last = "pie";
      return hitIt(f.last);
    }
    if (dist < 150 && f.cd < -70) {
      f.last = "pie";
      return hitIt("pie");
    }
    return go(h.x + side * 235, h.z, 1.15);
  }
  if (f.def.id === "queenie") {
    const n = b.stage || 0;
    if (f.hp < f.def.hp * (n ? .33 : .66) && n < 2) {
      b.stage = n + 1;
      f.puff = 0;
      speakUp(b, f, n ? "Right! Everything out the trolley!" : "Girls! He is pushing in!");
      if (n) hitIt("tin"); else strikeWith(f, {
        s: 40,
        a: 1,
        r: 14,
        pose: "summon",
        armour: 1
      });
      if (b.foes.length < 3) b.queue.push(...n ? [ [ "dot", -1, 90 ] ] : [ [ "edna", 1, 60 ], [ "winnie", -1, 110 ] ]);
      return;
    }
    if (f.puff > 0) {
      f.puff--;
      f.vx = f.vz = 0;
      return;
    }
    if (dist < 104 && Math.abs(dz) < 18) return hitIt("handbag");
    if (dist > 150) {
      const r = Math.random();
      if (r < .5 && f.last !== "reign") {
        if (Math.abs(dz) < 14) {
          f.last = "reign";
          return hitIt("reign", {
            twice: n > 0
          });
        }
        return go(f.x, h.z, 1.2);
      }
      return hitIt(f.last = r < .76 ? "cabbage" : "peas");
    }
    return go(h.x + side * 84, h.z, 1);
  }
  if (f.def.look.goat) {
    const n = b.stage || 0;
    if (f.puff > 0) {
      f.puff--;
      f.vx = f.vz = 0;
      return;
    }
    if (f.munch > 0) {
      f.munch--;
      f.vx = f.vz = 0;
      return;
    }
    if (f.hp <= f.def.hp * (n ? .34 : .67) && n < 2) {
      b.stage = n + 1;
      speakUp(b, f, n ? "MEHHHHH!" : "Meh?!");
      b.answer2 = b.tick + 130;
      if (b.foes.length < 3) b.queue.push(n ? [ "josh", -1, 70 ] : [ "fran", 1, 70 ]);
      return;
    }
    if (b.answer2 && b.tick > b.answer2) {
      b.answer2 = 0;
      quip(b, "baa", 1);
    }
    if (dist < 116 && Math.abs(dz) < 20) return hitIt("nudge");
    if (dist > 170 && Math.abs(dz) < 11) {
      f.back = 0;
      return hitIt("butt", {
        twice: n > 0 && Math.random() < .3 + n * .15
      });
    }
    if (n && dist > 120 && dist < 400 && f.cd < -30 && Math.random() < .03 * n) return hitIt("leap");
    if (dist > 190) return go(f.x, h.z, 1.25);
    const room = side > 0 ? b.cam + edge - (b.padR || 0) - f.x : f.x - b.cam + edge - (b.padL || 0);
    f.back = (f.back || 0) + 1;
    if (room < 40 || f.back > 60) {
      f.back = 0;
      return hitIt("leap", {
        hop: h.x - side * 340
      });
    }
    go(f.x + side * 200, h.z, 1.35);
    return;
  }
  if (f.def.moto) return onFoot(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.fare) return inspect(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.id === "terry") return driver(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.fish) return angler(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.sock) return sockrates(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.nono) return nono(b, f, h, dist, dz, side, go, hitIt);
  if (f.def.id === "cadge") {
    const n = b.stage || 0;
    if (f.hp < f.def.hp * (n ? .33 : .66) && n < 2) {
      b.stage = n + 1;
      f.lap = f.puff = 0;
      speakUp(b, f, n ? "10p then! Final offer!" : "I've loads in this coat, lad!");
      if (n) hitIt("tin"); else strikeWith(f, {
        s: 30,
        a: 1,
        r: 12,
        pose: "summon",
        armour: 1
      });
      if (b.foes.length < 3) b.queue.push(n ? [ "keith", -1, 80 ] : [ "bev", 1, 80 ]);
      return;
    }
    if (f.puff > 0) {
      f.puff--;
      f.vx = f.vz = 0;
      return;
    }
    if (f.lap > 0) {
      f.lap--;
      const ex = Math.max(b.cam - edge + (b.padL || 0), Math.min(b.cam + edge - (b.padR || 0), f.lapX));
      if (Math.abs(ex - f.x) > 16) {
        f.face = Math.sign(ex - f.x);
        go(f.lapX, f.lapZ, 1.15);
        f.face = Math.sign(ex - f.x);
        f.walk += 2;
        return;
      }
      f.lap = 0;
      if (f.laps % 3 === 0) {
        f.puff = [ 110, 72, 48 ][b.level];
        if (!h.loud) say(f, nextLine(f.def.puffs || [ "Hang on. Stitch.", "Phew. Two secs.", "Out of breath, me." ]));
      }
      return;
    }
    if (dist < 88 && Math.abs(dz) < 16) return hitIt(b.tick > (f.dipped || 0) && Math.random() < .5 ? (f.dipped = b.tick + 420, 
    "dip") : "pester");
    if (dist > 130) {
      const r = Math.random();
      if (r < .3 && Math.abs(dz) < 30 && f.last !== "mower") return hitIt(f.last = "mower");
      if (r < .62 && Math.abs(dz) < 34) return hitIt(f.last = "book");
      return hitIt(f.last = "stool");
    }
    return go(h.x + side * 62, h.z, .8);
  }
  if (f.def.id === "nick") {
    const n = b.stage || 0, wob = b.tick * .045;
    if (f.hp < f.def.hp * (n ? .33 : .66) && n < 2) {
      b.stage = n + 1;
      speakUp(b, f, n ? "Right. Collection plate's coming out!" : "Lads! This one never calls in!");
      strikeWith(f, {
        s: 40,
        a: 1,
        r: 14,
        pose: "summon",
        armour: 1
      });
      if (b.foes.length < 3) b.queue.push(...n ? [ [ "lou", 1, 60 ], [ "gary", -1, 120 ] ] : [ [ "macca", -1, 60 ] ]);
      return;
    }
    if (h.st === "atk" && h.mt < 3 && dist < 130 && Math.abs(dz) < 24 && f.dodged !== h.lastHit && Math.random() < .4 + n * .1) {
      f.dodged = h.lastHit;
      f.inv = 16;
      f.reel = 18;
      f.reelZ = f.z > DEPTH / 2 ? -1 : 1;
    }
    if (f.reel > 0) {
      f.reel--;
      f.vx = -f.face * 3.4;
      f.vz = f.reelZ * 2.2;
      f.walk += 5;
      return;
    }
    if (dist > 230 && f.hp < f.def.hp * .85 && (f.sips || 0) < 3 + n && b.tick > (f.dry || 0) && f.cd < 0) {
      f.sips = (f.sips || 0) + 1;
      f.dry = b.tick + 540;
      return hitIt("sip");
    }
    if (dist < 80 && Math.abs(dz) < 17) {
      const r = Math.random();
      return hitIt(r < .34 && b.tick > (f.nabbed || 0) ? "nab" : r < .66 ? "wag" : "hoof");
    }
    if (dist > 150 && dist < 340 && Math.abs(dz) < 18 && f.cd < -10 && Math.random() < .1) return hitIt("lurch");
    return go(h.x + side * (62 + Math.sin(wob) * 26), h.z + Math.sin(wob * 1.7) * 16, 1.05 + Math.sin(wob * 2.3) * .35);
  }
  if (brain === "lady" && f.def.look.trolley && dist > 130 && dist < 360 && Math.abs(dz) < 13 && f.lane < .55) {
    f.lane = Math.random();
    return hitIt("ram");
  }
  if (brain === "lady") {
    if (dist < 92 && Math.abs(dz) < 14) {
      f.lane = Math.random();
      return hitIt("flurry");
    }
    return go(h.x + side * 58, h.z, 1.1);
  }
  if (f.boss) {
    if (f.hp < f.def.hp / 2 && !b.rage) {
      b.rage = 1;
      speakUp(b, f, "Right. Whole tin.");
      hitIt("tin");
      {
        const [p, q] = WALK.half || [ "gaz", "baz" ];
        b.queue.push([ p, 1, 60 ], [ q, -1, 160 ]);
      }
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
    if (Math.abs(dz) < 14 && dist > 120 && dist < 420) return hitIt(f.def.throws || "egg");
    if (dist < 90 && Math.abs(dz) < 14) return hitIt("jab");
    return go(h.x + side * 250, h.z);
  }
  if (brain === "fast" && Math.abs(dz) < 14 && dist > 120 && dist < 260) {
    if (f.lane < (f.def.slides || (f.def.id === "baz" ? .6 : .25))) {
      f.lane = Math.random();
      return hitIt(f.def.tackle ? "tackle" : "dash");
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
  const boss = kind === "dunk" || !!FOES[kind].boss;
  let def = FOES[kind]?.boss ? {
    ...FOES[kind],
    hp: (FOES[kind].hps ? FOES[kind].hps : kind === "terry" ? [ 215, 245, 275 ] : kind === "tony" ? [ 230, 270, 310 ] : kind === "clive" ? [ 100, 120, 140 ] : kind === "queenie" ? [ 200, 240, 280 ] : kind === "cadge" ? [ 190, 230, 270 ] : kind === "nick" ? [ 230, 290, 340 ] : [ 220, 250, 280 ])[b.level]
  } : boss ? {
    ...ROSTER.find(r => r.id === "dunk"),
    hp: [ 190, 230, 280 ][b.level],
    speed: 2.5,
    power: 1.05,
    points: 2e3
  } : FOES[kind];
  if (def.again) {
    def = {
      ...def,
      hp: def.hps[b.level]
    };
    b.stage = 2;
  } else if (boss) b.stage = 0;
  if (def.lines === LEAGUE && b.gate > 2) def = {
    ...def,
    lines: CHASE
  };
  const f = newWalker(def, b.cam + side * (b.viewW / 2 + 70), 20 + Math.random() * (DEPTH - 40), -side, 0);
  f.boss = boss;
  b.foes.push(f);
  if (!side) {
    f.x = SHOP;
    f.z = 0;
    f.out = 44;
    f.face = b.hero.x < f.x ? -1 : 1;
    b.ev.push({
      k: "door"
    });
  }
  if (def.bike) {
    set(f, "ride");
    f.bike = 1;
    f.side = side || 1;
    f.wait = 50;
    f.pass = 0;
    return;
  }
  if (def.moto) {
    set(f, "ride");
    f.bike = 1;
    f.side = 1;
    f.wait = 200;
  }
  if (def.fare) {
    b.fares = (b.fares || 0) + 1;
    b.last = f;
    b.lastT = 200;
    b.ev.push({
      k: "boss",
      f: f
    });
    f.cd = 70;
  }
  if (def.again) {
    f.sips = 99;
    f.nabbed = f.dipped = 1e9;
    b.last = f;
    b.lastT = 260;
  }
  if (def.fish) f.arm = "rod";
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
    f.opener = b.opened !== b.gate && (WALK.end !== "out" || b.gate < 3 || def.lines === CHASE);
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
  }, trim = WALK.end === "trim", prize = {
    messages: "messages",
    out: "none"
  }[WALK.end] || "bag";
  h.buf = {};
  h.inv = 0;
  if (WALK.train && wreck(b, h)) return n;
  if (WALK.end === "home") return homeward(b, h, n);
  if (h.arm && h.arm !== prize) dropArm(b, h);
  if (WALK.end === "fish") return plaice(b, h, n);
  if (WALK.end === "brick") return bricked(b, h, n);
  if (h.inside && --h.inside < 2) {
    h.inside = 0;
    h.cut = 1;
    h.hp = h.def.hp;
    b.ev.push({
      k: "door"
    }, {
      k: "yum",
      x: h.x,
      y: h.z - 150,
      kind: "trim"
    });
  }
  if (h.inside) return n;
  if (b.pt < 70 || b.fed || h.st !== "free" || h.y < 0) return n;
  if (h.arm || h.cut) {
    if (h.z < 96) n.d = 1; else {
      b.fed = b.pt;
      h.face = -1;
      h.vx = h.vz = 0;
      set(h, "win");
      speakUp(b, h, h.def.chat ? nextLine(WALK.chat?.win || h.def.chat.win) : h.def.order || h.def.win, 260);
    }
    return n;
  }
  const P = (trim || prize !== "bag") && b.foes.find(f => f.def.look.sits);
  if (P) {
    if (!P.sorry || b.pt < P.sorry + 110) return n;
    if (!h.off2) {
      h.off2 = 1;
      quip(b, "sorry", 1, 1);
    }
    if (b.pt < P.sorry + 235) return n;
    b.locked = 0;
  }
  if (WALK.end === "out") {
    if (h.x < SHOP - 6) n.r = 1;
    if (h.z > 6) n.u = 1;
    if (!n.r && !n.u) {
      b.fed = b.pt;
      h.hp = h.def.hp;
      h.vx = h.vz = 0;
      set(h, "win");
      speakUp(b, h, nextLine(WALK.chat.win), 260);
    }
    return n;
  }
  if (WALK.end === "walk") {
    const N = b.foes.find(f => f.def.id === "nick" || f.boss && f.def.look.sits);
    if (N && !N.sorry) return n;
    if (N && b.pt < N.sorry + 130) return n;
    if (!h.off) {
      h.off = 1;
      b.locked = 0;
      h.hp = h.def.hp;
      quip(b, "sorry", 1, 1);
    }
    if (h.x < SHOP - 6) n.r = 1; else {
      b.fed = b.pt;
      h.vx = h.vz = 0;
      set(h, "win");
      speakUp(b, h, nextLine(WALK.chat.win), 260);
    }
    return n;
  }
  const H = b.foes.find(f => f.def.id === "h");
  if (H) {
    if (!H.sorry) return n;
    const s = Math.sign(h.x - H.x) || 1, gx = Math.max(b.cam - b.viewW / 2 + 60 + (b.padL || 0), Math.min(b.cam + b.viewW / 2 - 60 - (b.padR || 0), H.x + s * 96));
    if (Math.abs(gx - h.x) > 8 && b.pt < 480) n[gx > h.x ? "r" : "l"] = 1;
    if (Math.abs(H.z - h.z) > 6) n[H.z > h.z ? "d" : "u"] = 1;
    if (!n.r && !n.l) h.face = -s;
    if (!n.r && !n.l && !n.u && !n.d && b.pt > H.sorry + 95) {
      H.arm = null;
      H.say = null;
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
  if (Math.abs(SHOP - h.x) > 8 && b.pt < (P ? 1100 : 420)) n[SHOP > h.x ? "r" : "l"] = 1;
  if (h.z > 6) n.u = 1;
  if (!n.r && !n.l && !n.u && trim) {
    h.inside = 110;
    b.ev.push({
      k: "door"
    });
    return n;
  }
  if (!n.r && !n.l && !n.u) {
    h.arm = prize;
    h.left = 1;
    h.hp = h.def.hp;
    b.ev.push({
      k: "yum",
      x: h.x,
      y: h.z - 150,
      kind: prize
    });
  }
  return n;
}

function streetTick(b, n) {
  TERSE = b.terse;
  b.tick++;
  if (b.hold > 0) {
    b.hold--;
    return;
  }
  b.pt++;
  if (b.sockT > 0) b.sockT--;
  if (b.comboT > 0) b.comboT--;
  if (b.lastT > 0) b.lastT--;
  if (b.go > 0) b.go--;
  if (b.lull > 0) b.lull--;
  const h = b.hero, half = b.viewW / 2;
  if (b.tick === 25 && !b.gate) quip(b, "start", 1, 1);
  if (WALK === WALKS[0] && !b.wezzy && b.hero.x > 1800 && b.hero.x < 2500 && !b.locked && !b.hero.say) {
    b.wezzy = 1;
    quip(b, "wezzy", 1, 1);
  }
  if (b.answer && b.opened === b.gate && b.locked && !b.foes.some(f => f.say || f.opener) && !h.say) {
    b.hush = 0;
    quip(b, b.answer, 1, (!!WALK.train || !!WALK.loud) && b.answer === "boss");
    b.answer = null;
  }
  if (h.still === 420 || h.still === 1300) quip(b, "idle");
  if (h.bagT > 0 && b.phase === "walk") {
    h.bagT--;
    if (h.bagT <= 300 && h.bagT > 0 && h.bagT % 60 === 0) b.ev.push({
      k: "baglow",
      n: h.bagT / 60
    });
    if (!h.bagT) bagOff(b, h);
  }
  if (b.onT > 0 && ! --b.onT && h.bagT > 0 && b.phase === "walk") speakUp(b, h, nextLine(bagTalk().on));
  if (b.offT > 0 && ! --b.offT && b.phase === "walk") speakUp(b, h, nextLine(bagTalk().off));
  heroAct(b, b.phase === "walk" ? n : b.phase === "clear" ? toShop(b) : NOIN);
  b.foes.forEach((f, i) => foeAct(b, f, i));
  if (h.st === "held" && !b.foes.some(f => f.st === "hold")) {
    set(h, "free");
    b.nab = 0;
  }
  if (WALK.bumps) for (const f of [ h, ...b.foes ]) if (f.y >= 0) {
    const s = slope(f.x);
    if (f.st === "down" || f.st === "ko") f.vx -= s * 1.5; else if (f.st === "free") f.vx *= 1 - s * Math.sign(f.vx) * .4;
  }
  if (WALK.cage) cageTick(b, h);
  if (WALK.bridge) bridgeTick(b, h);
  copperTick(b, h);
  if (WALK.train) rattle(b);
  if (air().storm) tempest(b, h);
  if (WALK.riot) {
    stampede(b, h);
    riotTick(b, h);
  }
  if (WALK.mud) for (const f of [ h, ...b.foes ]) if (f.y >= 0 && f.st === "free") {
    const deep = WALK.mud.some(m => ((f.x - m[0]) / m[2]) ** 2 + ((f.z - m[1]) / m[3]) ** 2 < 1);
    if (deep) {
      f.vx *= .62;
      f.vz *= .62;
      if (f === h && b.tick % 14 === 0 && (f.vx || f.vz)) b.ev.push({
        k: "squelch",
        x: f.x,
        z: f.z
      });
      if (f === h && !b.muddy) {
        b.muddy = 1;
        quip(b, "mud");
      }
    }
  }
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
    if (lying(p) || lying(q) || p.st === "ride" || q.st === "ride") continue;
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
      if (v.def?.look.goat) {
        if (s.life > 0 && s.prop === "pizza" && b.phase === "walk" && Math.abs(v.x - s.x) < 80 && Math.abs(v.z - s.z) < 34 && v.y >= 0 && !(v.puff > 0) && !(v.st === "atk" && v.mt > v.mv.s)) {
          s.life = 0;
          set(v, "free");
          v.munch = [ 150, 120, 90 ][b.level];
          b.ev.push({
            k: "munch",
            x: v.x + v.face * 100,
            y: v.z - 110
          });
          quip(b, "munch", .7, 1);
        }
        continue;
      }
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
      if (s.boom) {
        b.ev.push({
          k: "boom",
          x: s.x,
          z: s.z
        });
        if (h.y > -30 && Math.abs(h.x - s.x) < 96 && Math.abs(h.z - s.z) < 32) wallop(b, s.by, h, {
          ...s,
          dmg: 11
        }, Math.sign(h.x - s.x) || 1);
      }
      if (s.prop === "pie" && b.phase === "walk") {
        if (Math.random() < .28 && !b.items.some(o => o.kind === "pie")) {
          b.items.push({
            kind: "pie",
            x: s.x,
            z: inLane(s.z),
            y: -8,
            vy: -4,
            t: 0
          });
          continue;
        }
        quip(b, "pies", .15);
      }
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
    j.roll = j.roll * .985 - slope(j.x) * .5;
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
  for (const j of b.junk) if (j.hp <= 0 && j.sock) {
    j.sock = 0;
    b.items.push({
      kind: "sock",
      x: j.x + (j.gift ? 46 : 0),
      z: Math.max(8, j.z),
      y: -40,
      vy: -7,
      t: 0
    });
  }
  b.shots = b.shots.filter(s => s.life > 0);
  b.junk = b.junk.filter(j => j.hp > 0);
  b.foes = b.foes.filter(f => !f.gone && !(f.st === "ko" && f.lie > 55 && !f.boss));
  for (const o of b.items) {
    if (o.kind === "sock" && o.t > 25 && !lying(h) && Math.abs(o.x - h.x) < 40 && Math.abs(o.z - h.z) < 28 && h.y > -40) {
      o.got = 1;
      const full = b.lives >= MAX_SOCKS;
      if (full) b.score += 1e3; else {
        b.lives++;
        b.sockT = 90;
        if (b.phase === "walk" && !(h.bagT > 0)) speakUp(b, h, nextLine(sockTalk().found));
      }
      b.ev.push({
        k: "yum",
        x: o.x,
        y: o.z - 60,
        kind: full ? "spare" : "sock"
      });
      continue;
    }
    if (o.kind === "paper" && b.phase === "walk" && !lying(h) && ![ "held", "hold" ].includes(h.st) && Math.abs(o.x - h.x) < 42 && Math.abs(o.z - h.z) < 28 && h.y > -40) {
      o.got = 1;
      bagOn(b, h);
      continue;
    }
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
      if (FOOD[o.kind] === 100) h.slices = 3;
      b.ev.push({
        k: "yum",
        x: o.x,
        y: o.z - 60,
        kind: o.kind
      });
    }
  }
  b.items = b.items.filter(o => !o.got);
  const gate = GATES[b.gate], cap = gate && b.phase !== "clear" ? gate.at : STREET_LEN - half;
  if (!b.locked) b.cam = Math.max(b.cam, Math.min(cap, Math.max(half, h.x + 40), STREET_LEN - half, b.cam + 5.5));
  if (gate && !b.locked && b.phase === "walk" && b.cam >= Math.min(cap, STREET_LEN - half) - 1) {
    b.locked = 1;
    b.queue = gate.wave.map(w => [ ...w ]);
    if (gate.quip) {
      quip(b, gate.quip, 1, 1);
      if (TERSE) b.opened = b.gate;
    } else b.answer = gate.boss ? "boss" : "wave";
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
      bagOff(b, h, 1);
      b.phase = "clear";
      b.pt = 0;
      b.score += h.hp * 10 | 0;
      b.queue = [];
      for (const s of b.shots) if (!s.team) s.life = 0;
      if (h.st === "ko") {
        h.hp = 20;
        set(h, "down");
        h.lie = 0;
      }
      for (const f of b.foes) if (f !== boss && f.st !== "ko" && f.def.brain !== "lady") {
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
  for (const f of b.foes) if (!h.off && (f.st === "hit" || lying(f))) {
    const x = Math.max(lo + 24, Math.min(hi - 24, f.x));
    f.x += (x - f.x) * (b.padL ? .25 : 1);
  }
  if (h.st === "ko" && b.phase === "walk" && h.lie === 14 && !b.thief) {
    b.robbed = b.robDone = 0;
    b.thief = b.foes.filter(f => f.st !== "ko" && f.st !== "ride" && !(f.out > 0)).sort((p, q) => Math.abs(p.x - h.x) - Math.abs(q.x - h.x))[0] || null;
    if (b.thief) b.thief.robT = b.thief.run = 0;
  }
  if (h.st === "ko" && b.phase === "walk" && (b.robDone || h.lie > (b.thief ? 260 : 70))) {
    if (!b.robbed) {
      b.sockT = 90;
      b.ev.push({
        k: "robbed",
        x: h.x,
        y: h.z - 30
      });
    }
    if (b.thief?.kept) {
      [b.thief.arm, b.thief.left] = b.thief.kept;
      b.thief.kept = null;
      set(b.thief, "free");
    }
    b.thief = null;
    b.robbed = b.robDone = 0;
    if (--b.lives > 0) {
      h.hp = h.def.hp;
      b.faint = 0;
      Math.random() < .7 ? speakUp(b, h, nextLine(sockTalk().gone)) : quip(b, "back", 1, 1);
      set(h, "up");
      h.lie = 0;
      h.inv = 130;
      h.slices = 3;
      h.y = 0;
      h.vy = 0;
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
  if (b.phase === "clear" && !b.done && (WALK.end === "home" ? b.pt > (b.fin10 || 4e3) : b.fed ? b.pt > b.fed + 190 : b.pt > (h.st === "ko" ? 200 : h.off || h.off2 ? 1700 : 700))) {
    b.done = 1;
    b.ev.push({
      k: "cleared"
    });
  }
}

function streetBot(b, skill = .6) {
  const h = b.hero, n = {
    ...NOIN
  }, live = b.foes.filter(f => !lying(f) && !(f.wait > 0)), R = Math.random;
  if (b.phase !== "walk") return n;
  if (h.st === "held") {
    if (R() < .08 + skill * .06) press(h, "jab");
    return n;
  }
  if (h.st === "hold") {
    if (R() < .12) press(h, R() < .5 ? "kick" : "jab");
    return n;
  }
  const near = live.sort((p, q) => Math.hypot(p.x - h.x, (p.z - h.z) * 2) - Math.hypot(q.x - h.x, (q.z - h.z) * 2))[0], snack = b.items.find(o => (FOOD[o.kind] || o.kind === "paper" || o.kind === "sock" || !h.arm) && o.x > b.cam - b.viewW / 2 + 60 + (b.padL || 0) && o.x < b.cam + b.viewW / 2 - 60 - (b.padR || 0));
  for (const o of [ ...(b.free8 || []).filter(o => o.wait < 26 && Math.abs(o.z - h.z) < 26 && (o.wait > 0 || (h.x - o.x) * -o.side > -40)), ...b.foes.filter(f => f.st === "atk" && f.mv.kind === "cast" && f.mt > 10 && f.mt < 64 && Math.abs(f.z - h.z) < 24).map(f => f.mv) ]) {
    o.seen ??= R() < .3 + skill * .6 ? 1 : 0;
    if (o.seen) {
      n[h.z > DEPTH / 2 ? "u" : "d"] = 1;
      return n;
    }
  }
  for (const o of b.bolts || []) if (o.t > 0 && o.t < 46 && Math.hypot(o.x - h.x, (o.z - h.z) * 2.4) < 90) {
    o.seen ??= R() < .3 + skill * .6 ? 1 : 0;
    if (o.seen) {
      n[h.x < o.x ? "l" : "r"] = 1;
      return n;
    }
  }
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
  const goat = live.find(f => f.def.look.goat);
  if (goat && (goat === near || goat.st === "atk")) {
    const a = goat.st === "atk" && [ "butt", "leap" ].includes(goat.mv.pose);
    if (!a) goat.wary = undefined; else if (goat.wary === undefined) goat.wary = R() < .35 + skill * .6;
    if (a && goat.wary && goat.mt > 14 && Math.abs(goat.z - h.z) < 40) {
      n[goat.away ||= h.z > DEPTH / 2 ? "u" : "d"] = 1;
      return n;
    }
    if (!a) goat.away = 0;
    if (!a && Math.abs(goat.x - h.x) < 230) n[goat.x > h.x ? h.x > b.cam - b.viewW / 2 + 90 ? "l" : "d" : h.x < b.cam + b.viewW / 2 - 90 ? "r" : "d"] = 1;
    return n;
  }
  const moto = live.find(f => f.def.moto && f.st === "ride" && !(f.stall > 0)) || b.foes.find(f => f.def.moto && f.wait > 0 && f.wait < 26);
  if (moto && (h.x - moto.x) * moto.face > -20 && Math.abs(h.x - moto.x) < 900 && !moto.hitOne) {
    if (moto.wary !== moto.pass) {
      moto.wary = moto.pass;
      moto.dodge = R() < .3 + skill * .6;
    }
    if (moto.dodge) {
      if (Math.abs(moto.z - h.z) < 46) n[moto.away ||= h.z > DEPTH / 2 ? "u" : "d"] = 1;
      return n;
    }
  } else if (moto) moto.away = 0;
  const dx = near.x - h.x, dz = near.z - h.z, threat = live.find(f => f.st === "atk" && f.mt < f.mv.s + f.mv.a && Math.abs(f.z - h.z) < 26 && Math.abs(f.x - h.x) < 260);
  {
    const L = live.find(f => f.st === "atk" && f.mv.kind === "brake");
    if (L && L.mt === L.mv.s - 14 && R() < .3 + skill * .6) press(h, "jump");
  }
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
