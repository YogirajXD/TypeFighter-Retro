/* ==========================================================================
   TYPE FIGHTER - MARTIAL ARTS TRICK & WORD DICTIONARY
   ========================================================================== */

const DICTIONARY = {
  // Short Words (3-5 letters) -> Micro-jabs & Superman Dash Punches
  SHORT: [
    { text: "PUNCH", trick: "SUPERMAN_PUNCH", label: "💥 SUPERMAN PUNCH" },
    { text: "JAB", trick: "SUPERMAN_PUNCH", label: "🥊 FAST DASH JAB" },
    { text: "KICK", trick: "TORNADO_KICK", label: "🦵 FLUID SNAP KICK" },
    { text: "SLAM", trick: "HEADBUTT_SOMERSAULT", label: "🤸 HEADBUTT SLAM" },
    { text: "DASH", trick: "SUPERMAN_PUNCH", label: "🏃 DASH STRIKE" },
    { text: "HIT", trick: "SUPERMAN_PUNCH", label: "💥 HARD HIT" },
    { text: "RUSH", trick: "SUPERMAN_PUNCH", label: "⚡ PHANTOM RUSH" },
    { text: "SWEEP", trick: "SWEEP_JUGGLE", label: "🦵 SWEEP & JUGGLE" },
    { text: "CLAW", trick: "SUPERMAN_PUNCH", label: "🐾 TIGER CLAW" }
  ],

  // Medium Words (6-8 letters) -> Dragon Uppercuts & Tornado Kicks
  MEDIUM: [
    { text: "UPPERCUT", trick: "DRAGON_UPPERCUT", label: "🐉 DRAGON UPPERCUT" },
    { text: "TORNADO", trick: "TORNADO_KICK", label: "🌪️ FLYING TORNADO KICK" },
    { text: "HEADBUTT", trick: "HEADBUTT_SOMERSAULT", label: "🤸 HEADBUTT BACKFLIP" },
    { text: "SUPERKICK", trick: "TORNADO_KICK", label: "🦵 AERIAL SUPERKICK" },
    { text: "SHATTER", trick: "DRAGON_UPPERCUT", label: "💥 SHATTERING UPPERCUT" },
    { text: "TEMPEST", trick: "TORNADO_KICK", label: "🌪️ TEMPEST KICK" },
    { text: "BEHEAD", trick: "SUPERMAN_PUNCH", label: "💥 DECAPITATOR PUNCH" },
    { text: "IRONFIST", trick: "SUPERMAN_PUNCH", label: "👊 IRON FIST DASH" },
    { text: "CLEAVE", trick: "SUPERMAN_PUNCH", label: "😈 DEMONIC CLEAVE" },
    { text: "DISMANTLE", trick: "SUPERMAN_PUNCH", label: "😈 CURSED DISMANTLE" }
  ],

  // Long Words (9-13 letters) -> Black Flash & Ultimate Combos
  LONG: [
    { text: "THUNDER PUNCH", trick: "DRAGON_UPPERCUT", label: "⚡ THUNDER DRAGON UPPERCUT" },
    { text: "FLYING DRAGON KICK", trick: "TORNADO_KICK", label: "🐉 FLYING TORNADO DRAGON" },
    { text: "ULTIMATE UPPERCUT", trick: "DRAGON_UPPERCUT", label: "🐉 ULTIMATE RISING UPPERCUT" },
    { text: "SHADOW REAPER STRIKE", trick: "SUPERMAN_PUNCH", label: "⚡ SHADOW REAPER DASH" },
    { text: "BLACK FLASH IMPACT", trick: "BLACK_FLASH", label: "🖤 JJK BLACK FLASH" },
    { text: "LIMITLESS INFINITY", trick: "DRAGON_UPPERCUT", label: "👁️ LIMITLESS INFINITY" },
    { text: "HOLLOW PURPLE BLAST", trick: "BLACK_FLASH", label: "🟣 HOLLOW PURPLE Finisher" }
  ]
};

class WordManager {
  constructor() {
    this.lastText = "";
    this.streakCount = 0;
  }

  getNextWord() {
    this.streakCount++;
    let category = "SHORT";

    if (this.streakCount % 3 === 0) {
      category = "LONG";
    } else if (this.streakCount % 2 === 0) {
      category = "MEDIUM";
    }

    const list = DICTIONARY[category];
    let selected = null;
    let attempts = 0;

    do {
      selected = list[Math.floor(Math.random() * list.length)];
      attempts++;
    } while (selected.text === this.lastText && attempts < 8);

    this.lastText = selected.text;

    return {
      text: selected.text,
      trick: selected.trick,
      label: selected.label,
      category: category,
      length: selected.text.length
    };
  }
}

window.wordManager = new WordManager();
