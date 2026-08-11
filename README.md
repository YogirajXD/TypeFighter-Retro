# 🥊 TYPE FIGHTER: Flawless Black Flash Edition

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML5 / Canvas](https://img.shields.io/badge/Tech-HTML5%20Canvas-orange)](index.html)
[![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20API-blue)](js/audio.js)

**Type Fighter** is an immersive, high-fidelity HTML5 Canvas typing-combat game inspired by the mechanics of *Shadow Fight 2* and the cinematic choreography of *Jujutsu Kaisen*. Players execute high-speed martial arts combos by typing target letters, culminating in the devastating **Black Flash** when typing flawlessly with rhythm.

---

## 🎮 Core Mechanics

### 1. Per-Letter Kinetic Striking
Unlike traditional typing games that wait for whole words, every keystroke in **Type Fighter** immediately triggers a micro-jab, flinch reaction, and particle burst. Attack weight scales with typing speed (WPM) and accuracy.

### 2. Flawless Black Flash Rule
- **Perfect Keystrokes**: Any typo instantly resets the **Black Flash Gauge** to 0 and cancels combat readiness.
- **Rhythm Streak**: Flawless, rapid key entries (<220ms) fill the gauge. At 100% capacity, the next word finisher unleashes a JJK-inspired **Black Flash**—slowing time, flashing the screen, and playing Yuji Itadori's English "BLACK FLASH!" vocal impact.

### 3. Shadow Fight 2 Physics & Silhouette Visuals
- **Always-Facing Logic**: Dynamic relative position tracking guarantees that the player and opponent always face each other during leaps, cross-ups, and wall jumps.
- **Strict Boundary Control**: Absolute boundary checking prevents characters from clipping out of the map or going off-screen.
- **Sleek Silhouettes**: High-contrast jet-black fighters contrasted against retro warm arcade background gradients with glowing eye markers and dynamic wind-fluttering scarves.

### 4. Dynamic Spring Animation Engine
All limbs are simulated using a spring-damping physics algorithm rather than rigid keyframes. Bending joints feature organic recoil momentum, drag inertia, and weight shifts that make punches, kicks, flips, and hit stumbles feel physically grounded and satisfying.

---

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/YogirajXD/TypeFighter-Retro.git
   cd TypeFighter-Retro
   ```
2. Launch the application:
   - Double-click `index.html` to open directly in any modern desktop browser.
   - Or run a local HTTP server:
     ```bash
     python -m http.server 8080
     ```
     And visit `http://localhost:8080` in your browser.

---

## 📂 Project Architecture

```
├── index.html       # Game view layout & DOM overlays (HUD, main menu, modals)
├── style.css        # Design system styles, typography, and animation keyframes
├── LICENSE          # MIT License
├── README.md        # Documentation
└── js/
    ├── audio.js     # Web Audio API retro chiptune synthesizer and voice manager
    ├── words.js     # Dictionary containing categorized words and trick-mapped poses
    ├── stickman.js  # Canvas loop, elastic spring joints, particles, and camera zoom
    └── game.js      # Core combat state machine, inputs, statistics, and AI loop
```

---

## 🕹️ Controls & Tricks Guide

To execute acrobatic martial arts moves, type the target prompt words flawlessly:

| Target Prompt | Move Type | Acrobatics Performed | Damage Rating |
| :--- | :--- | :--- | :--- |
| **`UPPERCUT`** | Dragon Uppercut | Launches high into air with rising fist, juggling target | High |
| **`TORNADO`** | Flying Tornado Kick | 360-degree aerial spin kick across screen | High |
| **`SUPERMAN`** / **`PUNCH`** | Superman Dash | Horizontal flying sprint punch pushing target back | Medium |
| **`HEADBUTT`** / **`SLAM`** | Headbutt Somersault | Heavy forward headbutt ending in backflip | Medium |
| **`SWEEP`** | Sweep & Juggle | Low-leg sweep launching opponent into juggle state | Low-Medium |
| **`BLACK FLASH IMPACT`** | Black Flash Finisher | 1-frame screen flash, hit-stop, red-outlined crack lightning | Extreme |

---

## 🎨 Visual Aesthetics & HUD Design

- **Retro Warm Arcade Palette**: Features cream/tan backgrounds, warm sunset gradients, and silhouette styling.
- **Dynamic Camera Tracking**: High-zoom camera tracking (scaling up to **1.35x**) that scales automatically based on fighter distance.
- **Micro-Animations**: Shaking prompts on typos, pop-up combo counters, and screen-shake vibration levels corresponding to attack impacts.

---

## 🔊 Sound Design & Voice Synthesis

- **Dynamic Web Audio Synthesizer**: Procedural oscillator synthesis generates clean chiptune sound effects, custom hit impact thuds, and dynamic tempo BGM tracks.
- **Yuji English voice synthesis**: Triggers a pitch-modulated, bass-reverberating "BLACK FLASH!" spoken voice audio alert using native web speech engines on critical impact.

---

## 📄 License & Contributions

- Developed by **[YogirajXD](https://github.com/YogirajXD)** (byogiraj455@gmail.com).
- Released under the [MIT License](LICENSE). Contributions, bug reports, and pull requests are welcome!






