/* Level data definitions for Inventory Puzzle (Adventure G0641) */
(function () {
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  const LEVELS = [
    {
      index: 0,
      id: "level1",
      name: "Level 1 · Sunlit Courtyard",
      shortName: "Sunlit Courtyard",
      theme: "courtyard",
      isTraining: true,
      timeLimit: null, // No time pressure in Level 1 training!
      maxHits: 3,
      introMessage:
        "Training Courtyard: No timer! Collect objects and use them in unexpected ways to unlock the gate.",
      bounds: { left: 40, right: 920, top: 90, bottom: 500 },
      spawn: { x: 480, y: 448 },
      gate: { x: 480, y: 94, radius: 44 },
      obstacles: [
        { x: 255, y: 270, w: 96, h: 30 },
        { x: 609, y: 270, w: 96, h: 30 }
      ],
      items: [
        {
          id: "duck",
          name: "Rubber Duck",
          x: 155,
          y: 418,
          pickupMsg: "Picked up Rubber Duck! Usually a bath toy... maybe it can plug something noisy?"
        },
        {
          id: "pan",
          name: "Frying Pan",
          x: 480,
          y: 280,
          pickupMsg: "Picked up Frying Pan! That cast-iron surface is shiny like a mirror."
        },
        {
          id: "feather",
          name: "Giant Feather",
          x: 805,
          y: 418,
          pickupMsg: "Picked up Giant Feather! Soft, fluffy, and dangerously ticklish."
        }
      ],
      hotspots: [
        {
          id: "steam_vent",
          label: "Leaky Steam Pipe",
          x: 165,
          y: 175,
          radius: 40,
          accepts: "duck",
          score: 250,
          hint: "That steam pipe needs a squishy plug — try the Rubber Duck!",
          solvedMsg: "QUACK! Unexpected genius! The rubber duck sealed the brass steam leak.",
          wrongMsg: {
            pan: "Too rigid — steam just blasts straight around the pan.",
            feather: "The steam instantly gave the feather a bad hair day. No seal!"
          },
          inspectMsg: "Steam is roaring out! Something soft and squeaky could cork that nozzle."
        },
        {
          id: "sunbeam_spot",
          label: "Sunbeam Pedestal",
          x: 755,
          y: 195,
          radius: 40,
          accepts: "pan",
          score: 250,
          hint: "Bounce the sunbeam into the Solar crystal using the shiny Frying Pan!",
          solvedMsg: "SHINE! The polished frying pan redirected the sunbeam right into the solar lock!",
          wrongMsg: {
            duck: "The duck got a warm suntan, nothing else happened.",
            feather: "Fluffy, not reflective. The solar sensor stays dark."
          },
          inspectMsg: "A bright sunbeam hits this stand — angle something shiny to hit the SOLAR crystal!"
        },
        {
          id: "gargoyle_gate",
          label: "Sleepy Gargoyle",
          x: 480,
          y: 172,
          radius: 42,
          accepts: "feather",
          score: 250,
          hint: "Don't push the stone gargoyle — tickle its nose with the Giant Feather!",
          solvedMsg: "ACHHOO! Tickling the gargoyle made it sneeze clear off the gate switch!",
          wrongMsg: {
            duck: "It squeaked, he snored louder. Still blocking the button!",
            pan: "Bonk! Too heavy — he just frowned harder in his sleep."
          },
          inspectMsg: "Heavy stone gargoyle snoring on the gate button. Look at that twitchy nose..."
        }
      ],
      blockers: []
    },
    {
      index: 1,
      id: "level2",
      name: "Level 2 · Clockwork Vault",
      shortName: "Clockwork Vault",
      theme: "vault",
      isTraining: false,
      timeLimit: 90, // Tighter timing escalation!
      maxHits: 3,
      introMessage:
        "Clockwork Vault: Dodge moving blockers & solve all 4 unexpected puzzles before time runs out!",
      bounds: { left: 42, right: 918, top: 92, bottom: 498 },
      spawn: { x: 480, y: 468 },
      gate: { x: 480, y: 94, radius: 44 },
      obstacles: [
        { x: 312, y: 205, w: 32, h: 112 },
        { x: 616, y: 205, w: 32, h: 112 }
      ],
      items: [
        {
          id: "banana",
          name: "Banana Peel",
          x: 115,
          y: 440,
          pickupMsg: "Picked up Banana Peel! Zero friction waiting to happen."
        },
        {
          id: "balloon",
          name: "Party Balloon",
          x: 842,
          y: 440,
          pickupMsg: "Picked up Party Balloon! Light enough to catch a strong draft."
        },
        {
          id: "spoon",
          name: "Silver Spoon",
          x: 480,
          y: 278,
          pickupMsg: "Picked up Silver Spoon! Sturdy cafeteria steel... basically a mini crowbar."
        },
        {
          id: "ice",
          name: "Ice Cube",
          x: 120,
          y: 135,
          pickupMsg: "Picked up Ice Cube! Freezing cold — hurry before things heat up!"
        }
      ],
      hotspots: [
        {
          id: "heavy_crate",
          label: "Stuck Vault Crate",
          x: 108,
          y: 288,
          radius: 42,
          accepts: "banana",
          score: 300,
          hint: "Slide the stuck crate onto its green switch with the slippery Banana Peel!",
          solvedMsg: "SLIP! Zero friction — the heavy vault crate glided right onto the switch!",
          wrongMsg: {
            balloon: "Pop? Nope, way too heavy for one party balloon.",
            spoon: "That crate weighs a ton — even a stout spoon bends!",
            ice: "A little slick, wait — something yellow and peel-y is way slipperier!"
          },
          inspectMsg: "This heavy crate is stuck just left of its switch. Needs cartoon-level slipperiness!"
        },
        {
          id: "floor_fan",
          label: "Updraft Alarm Vent",
          x: 816,
          y: 175,
          radius: 40,
          accepts: "balloon",
          score: 300,
          hint: "Launch the Party Balloon up the floor fan draft to block the red laser!",
          solvedMsg: "UP UP! The updraft lifted the balloon right across the alarm beam!",
          wrongMsg: {
            banana: "The fan just flipped the peel into orbit. No laser blocked!",
            spoon: "Too heavy for the draft — it clattered straight back down.",
            ice: "Cold breeze! Still didn't block the overhead alarm beam."
          },
          inspectMsg: "A red alarm beam passes right above this blowing air vent. Float something into it!"
        },
        {
          id: "gear_box",
          label: "Jammed Gear Box",
          x: 480,
          y: 178,
          radius: 40,
          accepts: "spoon",
          score: 300,
          hint: "Pry the stuck brass gears loose with the Silver Spoon!",
          solvedMsg: "PRY! One humble spoon outsmarted a century of clockwork engineering!",
          wrongMsg: {
            banana: "Ew, mashed banana gears! That definitely didn't unjam them.",
            balloon: "The gears chewed right near it — need something metal to pry!",
            ice: "Chilled brass is still jammed brass."
          },
          inspectMsg: "The clockwork teeth are wedged tight. A thin metal lever could pop them free!"
        },
        {
          id: "thermal_pad",
          label: "Overheat Lock Pad",
          x: 818,
          y: 318,
          radius: 40,
          accepts: "ice",
          score: 300,
          hint: "Cool down the red-hot thermal lock pad using the Ice Cube!",
          solvedMsg: "HISS! Flash-freeze bypassed the vault's overheat safety lockout!",
          wrongMsg: {
            banana: "Smells like roasted plantain, still overheating!",
            balloon: "Whoa, almost popped from the heat!",
            spoon: "Now you just have a very hot spoon."
          },
          inspectMsg: "This lock sensor is glowing red-hot! Drop something freezing on it."
        }
      ],
      blockers: [
        {
          id: "drone_left",
          kind: "drone",
          ax: 248,
          ay: 150,
          bx: 248,
          by: 420,
          speed: 122,
          phase: 0,
          radius: 21,
          damageTime: 5
        },
        {
          id: "drone_right",
          kind: "drone",
          ax: 716,
          ay: 420,
          bx: 716,
          by: 150,
          speed: 132,
          phase: 0.35,
          radius: 21,
          damageTime: 5
        },
        {
          id: "sweeper_center",
          kind: "barrier",
          ax: 388,
          ay: 382,
          bx: 572,
          by: 382,
          speed: 112,
          phase: 0.5,
          w: 84,
          h: 24,
          radius: 26,
          damageTime: 5
        }
      ]
    }
  ];

  window.GameLevels = {
    count: LEVELS.length,
    getLevel(index) {
      return clone(LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))]);
    }
  };
})();
