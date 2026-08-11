/* ==========================================================================
   TYPE FIGHTER - SHADOW FIGHT 2 & ALWAYS-FACING COMBAT ENGINE
   ========================================================================== */

class GameEngine {
  constructor() {
    this.canvas = document.getElementById('fight-canvas');
    this.arena = new ArenaEngine(this.canvas);

    this.player = null;
    this.opponent = null;

    this.state = 'MENU';
    this.difficulty = 'medium';
    this.opponentType = 'shadow';

    this.diffConfig = {
      easy: { name: 'NOVICE', aiInterval: 5.0, aiDmg: 10, aiSpeed: 3.5 },
      medium: { name: 'WARRIOR', aiInterval: 3.5, aiDmg: 15, aiSpeed: 5.0 },
      hard: { name: 'MASTER', aiInterval: 2.5, aiDmg: 20, aiSpeed: 6.5 },
      nightmare: { name: 'SPEED DEMON', aiInterval: 1.6, aiDmg: 26, aiSpeed: 8.5 }
    };

    this.playerHP = 100;
    this.opponentHP = 100;

    this.playerRoundWins = 0;
    this.opponentRoundWins = 0;
    this.currentRound = 1;

    this.currentWordObj = null;
    this.typedIndex = 0;

    // Zero-Error Flawless Black Flash Tracker
    this.hasTypoInCurrentWord = false;
    this.lastKeyTimestamp = 0;
    this.rhythmStreak = 0;
    this.blackFlashGauge = 0;

    this.totalTypedChars = 0;
    this.correctTypedChars = 0;
    this.typoCount = 0;
    this.comboCount = 0;
    this.maxCombo = 0;
    this.matchStartTime = 0;

    this.timeScale = 1.0;
    this.dilationTimer = 0;

    this.aiAttackTimer = 0;
    this.aiAttackMax = 3.5;

    this.matchTimeRemaining = 90;
    this.clockInterval = null;
    this.lastFrameTime = performance.now();

    this.highScores = this.loadHighScores();

    this.initDOM();
    this.initFighters();
    this.bindEvents();
    this.updateMenuStatsDisplay();

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  initDOM() {
    this.menuOverlay = document.getElementById('menu-overlay');
    this.pauseOverlay = document.getElementById('pause-overlay');
    this.endOverlay = document.getElementById('end-overlay');
    this.announcerOverlay = document.getElementById('announcer-overlay');
    this.announcerText = document.getElementById('announcer-text');

    this.playerHpFill = document.getElementById('player-hp-fill');
    this.playerHpDamage = document.getElementById('player-hp-damage');
    this.playerHpNum = document.getElementById('player-hp-num');

    this.opponentHpFill = document.getElementById('opponent-hp-fill');
    this.opponentHpDamage = document.getElementById('opponent-hp-damage');
    this.opponentHpNum = document.getElementById('opponent-hp-num');

    this.blackFlashGaugeFill = document.getElementById('black-flash-gauge-fill');

    this.liveWpmEl = document.getElementById('live-wpm');
    this.liveAccEl = document.getElementById('live-acc');
    this.timerEl = document.getElementById('match-timer');
    this.roundBadgeEl = document.getElementById('round-badge');

    this.typedTextEl = document.getElementById('typed-text');
    this.untypedTextEl = document.getElementById('untyped-text');
    this.promptBox = document.getElementById('prompt-box');
    this.moveTypeBadge = document.getElementById('move-type-badge');
    this.moveDmgEst = document.getElementById('move-dmg-est');

    this.comboDisplay = document.getElementById('combo-display');
    this.comboCountText = document.getElementById('combo-count-text');
    this.comboMultSub = document.getElementById('combo-multiplier-sub');
    this.comboBrokenBanner = document.getElementById('combo-broken-banner');

    this.aiWarningContainer = document.getElementById('ai-warning-bar-container');
    this.aiWarningFill = document.getElementById('ai-warning-fill');
  }

  initFighters() {
    const groundY = this.canvas.height * 0.76;

    // Player Shadow Fighter
    this.player = new StickmanFighter(550, groundY, true, {
      primaryColor: '#121212',
      headbandColor: '#FFC93C',
      auraColor: 'rgba(255, 111, 60, 0.45)',
      eyeColor: '#FFFFFF'
    });

    const opponentConfigs = {
      shadow: { primaryColor: '#121212', headbandColor: '#16A085', auraColor: 'rgba(22, 160, 133, 0.45)', name: 'SHADOW NINJA' },
      blaze: { primaryColor: '#121212', headbandColor: '#FF6F3C', auraColor: 'rgba(255, 111, 60, 0.45)', name: 'SHADOW BRAWLER' },
      titan: { primaryColor: '#121212', headbandColor: '#F39C12', auraColor: 'rgba(243, 156, 18, 0.45)', name: 'SHADOW GOLIATH' }
    };
    const oppConf = opponentConfigs[this.opponentType] || opponentConfigs.shadow;

    this.opponent = new StickmanFighter(670, groundY, false, {
      primaryColor: oppConf.primaryColor,
      headbandColor: oppConf.headbandColor,
      auraColor: oppConf.auraColor,
      eyeColor: '#FFFFFF'
    });

    document.getElementById('opponent-name-display').innerText = oppConf.name;
  }

  bindEvents() {
    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');
        this.difficulty = target.dataset.diff;
        document.getElementById('hud-diff-label').innerText = this.diffConfig[this.difficulty].name;
      });
    });

    document.querySelectorAll('.char-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.char-btn').forEach(b => b.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');
        this.opponentType = target.dataset.char;
        this.initFighters();
      });
    });

    document.getElementById('audio-toggle-menu').addEventListener('click', () => {
      const isMuted = soundEngine.toggleMute();
      document.getElementById('audio-toggle-menu').innerText = isMuted ? '🔇 SOUND: OFF' : '🔊 SOUND: ON';
      document.getElementById('in-game-audio-btn').innerText = isMuted ? '🔇' : '🔊';
    });

    document.getElementById('in-game-audio-btn').addEventListener('click', () => {
      const isMuted = soundEngine.toggleMute();
      document.getElementById('audio-toggle-menu').innerText = isMuted ? '🔇 SOUND: OFF' : '🔊 SOUND: ON';
      document.getElementById('in-game-audio-btn').innerText = isMuted ? '🔇' : '🔊';
    });

    document.getElementById('start-btn').addEventListener('click', () => this.startMatch());
    document.getElementById('resume-btn').addEventListener('click', () => this.resumeMatch());
    document.getElementById('restart-btn').addEventListener('click', () => this.startMatch());
    document.getElementById('quit-btn').addEventListener('click', () => this.quitToMenu());
    document.getElementById('rematch-btn').addEventListener('click', () => this.startMatch());
    document.getElementById('menu-return-btn').addEventListener('click', () => this.quitToMenu());

    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
  }

  startMatch() {
    soundEngine.ensureContext();
    soundEngine.startBGM();

    this.playerRoundWins = 0;
    this.opponentRoundWins = 0;
    this.currentRound = 1;

    this.menuOverlay.classList.remove('active');
    this.pauseOverlay.classList.add('hidden');
    this.endOverlay.classList.add('hidden');

    this.startRound();
  }

  startRound() {
    this.playerHP = 100;
    this.opponentHP = 100;
    this.blackFlashGauge = 0;
    this.updateHealthUI();

    this.totalTypedChars = 0;
    this.correctTypedChars = 0;
    this.typoCount = 0;
    this.comboCount = 0;
    this.maxCombo = 0;
    this.rhythmStreak = 0;
    this.hasTypoInCurrentWord = false;
    this.matchStartTime = performance.now();

    this.roundBadgeEl.innerText = `ROUND ${this.currentRound}`;
    this.matchTimeRemaining = 90;
    this.timerEl.innerText = '90';

    this.aiAttackMax = this.diffConfig[this.difficulty].aiInterval;
    this.aiAttackTimer = 0;

    this.initFighters();
    this.loadNextWord();

    this.state = 'COUNTDOWN';
    this.showAnnouncer('READY...', 800, () => {
      this.showAnnouncer('FIGHT!', 600, () => {
        this.state = 'FIGHTING';
        this.startTimer();
      });
      soundEngine.playAnnouncerSFX('FIGHT');
    });
  }

  startTimer() {
    if (this.clockInterval) clearInterval(this.clockInterval);
    this.clockInterval = setInterval(() => {
      if (this.state === 'FIGHTING') {
        this.matchTimeRemaining--;
        this.timerEl.innerText = this.matchTimeRemaining;
        if (this.matchTimeRemaining <= 0) this.handleTimeOut();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
  }

  pauseMatch() {
    if (this.state !== 'FIGHTING') return;
    this.state = 'PAUSED';
    this.stopTimer();
    this.pauseOverlay.classList.remove('hidden');
  }

  resumeMatch() {
    if (this.state !== 'PAUSED') return;
    this.pauseOverlay.classList.add('hidden');
    this.state = 'FIGHTING';
    this.startTimer();
  }

  quitToMenu() {
    this.stopTimer();
    soundEngine.stopBGM();
    this.state = 'MENU';
    this.pauseOverlay.classList.add('hidden');
    this.endOverlay.classList.add('hidden');
    this.menuOverlay.classList.add('active');
    this.updateMenuStatsDisplay();
  }

  // --- PER-LETTER COMBAT & ZERO-ERROR BLACK FLASH RULE ---

  loadNextWord() {
    this.currentWordObj = wordManager.getNextWord();
    this.typedIndex = 0;
    this.hasTypoInCurrentWord = false;
    this.renderPrompt();
  }

  renderPrompt() {
    if (!this.currentWordObj) return;

    const fullText = this.currentWordObj.text;
    const typed = fullText.slice(0, this.typedIndex);
    const untyped = fullText.slice(this.typedIndex);

    this.typedTextEl.innerText = typed;
    this.untypedTextEl.innerText = untyped;

    let badgeText = this.currentWordObj.label || "🥊 SHADOW STRIKE";
    let badgeClass = "jab-badge";

    if (!this.hasTypoInCurrentWord && (this.blackFlashGauge >= 100 || this.rhythmStreak >= 4)) {
      badgeText = "⚡ FLAWLESS BLACK FLASH!";
      badgeClass = "special-badge";
    } else if (this.currentWordObj.category === 'LONG' || this.currentWordObj.category === 'MEDIUM') {
      badgeClass = "heavy-badge";
    }

    this.moveTypeBadge.innerText = badgeText;
    this.moveTypeBadge.className = `badge ${badgeClass}`;

    const mult = this.getComboMultiplier();
    this.moveDmgEst.innerText = `COMBO ${mult}x`;
  }

  getComboMultiplier() {
    if (this.comboCount >= 10) return 2.5;
    if (this.comboCount >= 7) return 2.0;
    if (this.comboCount >= 4) return 1.5;
    if (this.comboCount >= 2) return 1.2;
    return 1.0;
  }

  handleKeyDown(e) {
    if (e.key === 'Escape') {
      if (this.state === 'FIGHTING') this.pauseMatch();
      else if (this.state === 'PAUSED') this.resumeMatch();
      return;
    }

    if (this.state !== 'FIGHTING' || !this.currentWordObj) return;
    if (e.key.length !== 1) return;

    const now = performance.now();
    const dtKey = now - this.lastKeyTimestamp;
    this.lastKeyTimestamp = now;

    const charTyped = e.key.toUpperCase();
    const expectedChar = this.currentWordObj.text[this.typedIndex];

    this.totalTypedChars++;

    if (charTyped === expectedChar) {
      this.typedIndex++;
      this.correctTypedChars++;

      if (!this.hasTypoInCurrentWord) {
        if (dtKey > 0 && dtKey < 220) {
          this.rhythmStreak++;
          this.blackFlashGauge = Math.min(100, this.blackFlashGauge + 25);
        } else {
          this.blackFlashGauge = Math.min(100, this.blackFlashGauge + 15);
          this.rhythmStreak = 1;
        }
      }
      this.updateHealthUI();

      this.player.triggerMicroJab();
      this.opponent.triggerFlinch();
      this.arena.spawnMicroParticles(this.opponent.x - 20, this.opponent.y - 45);
      soundEngine.playMicroJab();

      this.renderPrompt();

      if (this.typedIndex >= this.currentWordObj.text.length) {
        this.executeAcrobaticTrickFinisher();
      }
    } else {
      // ZERO-ERROR RULE: MISTYPE CANCELS BLACK FLASH!
      this.typoCount++;
      this.hasTypoInCurrentWord = true;
      this.rhythmStreak = 0;
      this.blackFlashGauge = 0; // RESET GAUGE TO 0!
      this.updateHealthUI();

      soundEngine.playTypoBuzzer();

      this.promptBox.classList.add('typo-flash');
      setTimeout(() => this.promptBox.classList.remove('typo-flash'), 250);

      if (this.comboCount > 0) this.showComboBroken();
      this.comboCount = 0;
      this.updateComboUI();

      this.player.triggerStumble();
      this.arena.spawnDamageNumber(this.player.x, this.player.y - 40, 'TYPO! BLACK FLASH CANCELED', '#E74C3C', false);

      setTimeout(() => {
        if (this.state === 'FIGHTING') this.executeAIAttack();
      }, 150);
    }

    this.updateMetricsUI();
  }

  // --- ACROBATICAL TRICK FINISHER & YUJI VOICE BLACK FLASH ---

  executeAcrobaticTrickFinisher() {
    this.comboCount++;
    if (this.comboCount > this.maxCombo) this.maxCombo = this.comboCount;
    this.updateComboUI();

    const isBlackFlash = !this.hasTypoInCurrentWord && (this.rhythmStreak >= 4 || this.blackFlashGauge >= 100 || this.currentWordObj.trick === 'BLACK_FLASH');
    const trick = this.currentWordObj.trick;

    let damage = isBlackFlash ? 65 : 25;
    const mult = this.getComboMultiplier();
    damage = Math.round(damage * mult);

    if (isBlackFlash) {
      this.blackFlashGauge = 0;
      this.updateHealthUI();

      this.arena.triggerScreenFlash();
      this.arena.triggerHitStop(120);
      this.arena.spawnBlackFlash(this.opponent.x - 20, this.opponent.y - 40);

      this.player.setPose('BLACK_FLASH_STRIKE', 0.55);
      this.player.dash(200, 26);
      this.opponent.executeJuggleHurt();

      this.arena.triggerShake(24, 0.45);
      soundEngine.playBlackFlashThunder();

      this.arena.spawnDamageNumber(this.opponent.x, this.opponent.y - 50, `-${damage}`, '#000000', true, true);
      this.showAnnouncer('BLACK FLASH', 1000);

      this.timeScale = 0.3;
      this.dilationTimer = 0.4;
    } else {
      if (trick === 'DRAGON_UPPERCUT') {
        this.player.executeDragonUppercut();
        this.opponent.executeJuggleHurt();
        this.arena.spawnHitParticles(this.opponent.x, this.opponent.y - 60, true);
        this.arena.triggerShake(14, 0.3);
        soundEngine.playHitSound(damage, true);
      } else if (trick === 'TORNADO_KICK') {
        this.player.executeTornadoKick();
        this.opponent.setPose('HURT', 0.35);
        this.opponent.dash(-80, 12);
        this.arena.spawnHitParticles(this.opponent.x, this.opponent.y - 40, true);
        this.arena.triggerShake(12, 0.25);
        soundEngine.playHitSound(damage, true);
      } else if (trick === 'SUPERMAN_PUNCH') {
        this.player.executeSupermanPunch();
        this.opponent.setPose('HURT', 0.35);
        this.opponent.dash(-100, 14);
        this.arena.spawnHitParticles(this.opponent.x, this.opponent.y - 40, true);
        this.arena.triggerShake(10, 0.25);
        soundEngine.playHitSound(damage, true);
      } else if (trick === 'HEADBUTT_SOMERSAULT') {
        this.player.executeHeadbuttSomersault();
        this.opponent.setPose('HURT', 0.35);
        this.opponent.dash(-60, 10);
        this.arena.spawnHitParticles(this.opponent.x, this.opponent.y - 40, true);
        this.arena.triggerShake(10, 0.25);
        soundEngine.playHitSound(damage, true);
      } else {
        this.player.setPose('SWEEP_JUGGLE', 0.35);
        this.opponent.executeJuggleHurt();
        this.arena.spawnHitParticles(this.opponent.x, this.opponent.y - 30, true);
        this.arena.triggerShake(10, 0.25);
        soundEngine.playHitSound(damage, true);
      }

      this.arena.spawnDamageNumber(this.opponent.x, this.opponent.y - 40, `-${damage}`, '#FFC93C', true);
      if (this.comboCount > 1) soundEngine.playComboChime(this.comboCount);
    }

    this.opponentHP = Math.max(0, this.opponentHP - damage);
    this.updateHealthUI();

    this.aiAttackTimer = Math.max(0, this.aiAttackTimer - 1.8);

    if (this.opponentHP <= 0) {
      this.handleRoundWin(true);
    } else {
      this.loadNextWord();
    }
  }

  // --- AI SPATIAL ENGINE & AUTOMATIC STAGE CLOSING ---

  updateAI(dt) {
    if (this.state !== 'FIGHTING') return;

    const dist = Math.abs(this.player.x - this.opponent.x);
    const aiSpeed = this.diffConfig[this.difficulty].aiSpeed;

    if (dist > 115 && this.player.isGrounded && this.opponent.isGrounded) {
      const step = aiSpeed * dt * 60;
      if (this.player.x < this.opponent.x) {
        this.player.x += step * 0.5;
        this.opponent.x -= step * 0.5;
      } else {
        this.player.x -= step * 0.5;
        this.opponent.x += step * 0.5;
      }
    }

    this.aiAttackTimer += dt;
    const progress = Math.min(1, this.aiAttackTimer / this.aiAttackMax);

    if (progress > 0.4) {
      this.aiWarningContainer.classList.remove('hidden');
      this.aiWarningFill.style.width = `${progress * 100}%`;
    } else {
      this.aiWarningContainer.classList.add('hidden');
    }

    if (this.aiAttackTimer >= this.aiAttackMax) {
      this.executeAIAttack();
      this.aiAttackTimer = 0;
    }
  }

  executeAIAttack() {
    const aiDmg = this.diffConfig[this.difficulty].aiDmg;

    if (Math.random() < 0.5) {
      this.opponent.executeDragonUppercut();
      this.player.executeJuggleHurt();
    } else {
      this.opponent.executeSupermanPunch();
      this.player.setPose('HURT', 0.35);
    }

    soundEngine.playHitSound(aiDmg, false);
    this.arena.spawnHitParticles(this.player.x + 20, this.player.y - 40, false);
    this.arena.triggerShake(8, 0.2);

    this.arena.spawnDamageNumber(this.player.x, this.player.y - 40, `-${aiDmg}`, '#E84545', false);

    this.playerHP = Math.max(0, this.playerHP - aiDmg);
    this.updateHealthUI();

    if (this.playerHP <= 0) {
      this.handleRoundWin(false);
    }
  }

  // --- ROUND & MATCH FLOW ---

  handleTimeOut() {
    if (this.playerHP >= this.opponentHP) this.handleRoundWin(true);
    else this.handleRoundWin(false);
  }

  handleRoundWin(isPlayerWinner) {
    this.state = 'ROUND_END';
    this.stopTimer();

    if (isPlayerWinner) {
      this.playerRoundWins++;
      this.opponent.setPose('KNOCKOUT', 1.5);
      this.player.setPose('VICTORY', 1.5);
      soundEngine.playKOExplosion();
      this.showAnnouncer('FINISH HIM!', 1200);
    } else {
      this.opponentRoundWins++;
      this.player.setPose('KNOCKOUT', 1.5);
      this.opponent.setPose('VICTORY', 1.5);
      soundEngine.playKOExplosion();
      this.showAnnouncer('DEFEAT', 1200);
    }

    setTimeout(() => {
      if (this.playerRoundWins >= 2 || this.opponentRoundWins >= 2) {
        this.endMatch(this.playerRoundWins >= 2);
      } else {
        this.currentRound++;
        this.startRound();
      }
    }, 2200);
  }

  endMatch(isPlayerVictory) {
    this.state = 'MATCH_END';

    const endTitle = document.getElementById('end-title');
    const endSubtitle = document.getElementById('end-subtitle');

    if (isPlayerVictory) {
      endTitle.innerText = 'VICTORY!';
      endTitle.className = 'end-title KO-VICTORY';
      endSubtitle.innerText = `YOU DOMINATED THE ${this.diffConfig[this.difficulty].name} ARENA!`;
      soundEngine.playAnnouncerSFX('VICTORY');
      this.updateHighScores();
    } else {
      endTitle.innerText = 'DEFEAT!';
      endTitle.className = 'end-title KO-DEFEAT';
      endSubtitle.innerText = 'TRAIN YOUR RHYTHM AND RETURN TO BATTLE!';
    }

    const finalWPM = this.calculateWPM();
    const finalAcc = this.calculateAccuracy();

    document.getElementById('end-wpm').innerText = finalWPM;
    document.getElementById('end-combo').innerText = `${this.maxCombo}x`;
    document.getElementById('end-acc').innerText = `${finalAcc}%`;
    document.getElementById('end-rounds').innerText = `${this.playerRoundWins} - ${this.opponentRoundWins}`;

    this.endOverlay.classList.remove('hidden');
  }

  // --- UI METRICS & GAUGE UPDATER ---

  updateHealthUI() {
    this.playerHpFill.style.width = `${this.playerHP}%`;
    this.playerHpDamage.style.width = `${this.playerHP}%`;
    this.playerHpNum.innerText = `${this.playerHP} HP`;
    if (this.playerHP < 30) this.playerHpFill.classList.add('low-hp');
    else this.playerHpFill.classList.remove('low-hp');

    this.opponentHpFill.style.width = `${this.opponentHP}%`;
    this.opponentHpDamage.style.width = `${this.opponentHP}%`;
    this.opponentHpNum.innerText = `${this.opponentHP} HP`;
    if (this.opponentHP < 30) this.opponentHpFill.classList.add('low-hp');
    else this.opponentHpFill.classList.remove('low-hp');

    if (this.blackFlashGaugeFill) {
      this.blackFlashGaugeFill.style.width = `${this.blackFlashGauge}%`;
    }
  }

  updateMetricsUI() {
    this.liveWpmEl.innerText = this.calculateWPM();
    this.liveAccEl.innerText = `${this.calculateAccuracy()}%`;
  }

  updateComboUI() {
    if (this.comboCount >= 2) {
      this.comboDisplay.classList.remove('hidden');
      this.comboCountText.innerText = `COMBO x${this.comboCount}!`;
      const mult = this.getComboMultiplier();
      this.comboMultSub.innerText = `DAMAGE ${mult}x`;

      this.comboDisplay.style.animation = 'none';
      void this.comboDisplay.offsetWidth;
      this.comboDisplay.style.animation = 'bounceCombo 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    } else {
      this.comboDisplay.classList.add('hidden');
    }
  }

  showComboBroken() {
    this.comboBrokenBanner.classList.remove('hidden');
    this.comboBrokenBanner.style.animation = 'none';
    void this.comboBrokenBanner.offsetWidth;
    this.comboBrokenBanner.style.animation = 'fadeOutUp 1.2s forwards';
    setTimeout(() => this.comboBrokenBanner.classList.add('hidden'), 1200);
  }

  showAnnouncer(text, duration = 800, callback = null) {
    this.announcerText.innerText = text;
    this.announcerOverlay.classList.remove('hidden');

    if (text === 'BLACK FLASH') {
      this.announcerText.style.color = '#000000';
      this.announcerText.style.textShadow = '0 0 15px #FF1E27, 4px 4px 0px #FF1E27';
    } else {
      this.announcerText.style.color = 'var(--accent-gold)';
      this.announcerText.style.textShadow = '6px 6px 0px var(--border-dark)';
    }

    setTimeout(() => {
      this.announcerOverlay.classList.add('hidden');
      if (callback) callback();
    }, duration);
  }

  calculateWPM() {
    const elapsedSecs = (performance.now() - this.matchStartTime) / 1000;
    if (elapsedSecs < 1) return 0;
    const wordsTyped = (this.correctTypedChars / 5);
    const wpm = Math.round((wordsTyped / elapsedSecs) * 60);
    return isNaN(wpm) ? 0 : wpm;
  }

  calculateAccuracy() {
    if (this.totalTypedChars === 0) return 100;
    const acc = Math.round((this.correctTypedChars / this.totalTypedChars) * 100);
    return isNaN(acc) ? 100 : acc;
  }

  loadHighScores() {
    try {
      const saved = localStorage.getItem('type_fighter_stats');
      return saved ? JSON.parse(saved) : { bestWPM: 0, maxCombo: 0, wins: 0 };
    } catch (e) {
      return { bestWPM: 0, maxCombo: 0, wins: 0 };
    }
  }

  updateHighScores() {
    const currentWPM = this.calculateWPM();
    if (currentWPM > this.highScores.bestWPM) this.highScores.bestWPM = currentWPM;
    if (this.maxCombo > this.highScores.maxCombo) this.highScores.maxCombo = this.maxCombo;
    this.highScores.wins++;
    try {
      localStorage.setItem('type_fighter_stats', JSON.stringify(this.highScores));
    } catch (e) {}
    this.updateMenuStatsDisplay();
  }

  updateMenuStatsDisplay() {
    const bestWpmEl = document.getElementById('best-wpm-val');
    const bestComboEl = document.getElementById('best-combo-val');
    const winsEl = document.getElementById('wins-val');
    if (bestWpmEl) bestWpmEl.innerText = this.highScores.bestWPM;
    if (bestComboEl) bestComboEl.innerText = `${this.highScores.maxCombo}x`;
    if (winsEl) winsEl.innerText = this.highScores.wins;
  }

  gameLoop(timestamp) {
    let rawDt = Math.min(0.1, (timestamp - this.lastFrameTime) / 1000);
    this.lastFrameTime = timestamp;

    if (this.dilationTimer > 0) {
      this.dilationTimer -= rawDt;
      if (this.dilationTimer <= 0) {
        this.timeScale = 1.0;
      }
    }

    const dt = rawDt * this.timeScale;

    if (this.state === 'FIGHTING') {
      this.updateAI(dt);
    }

    // ALWAYS-FACING ORIENTATION ENGINE (FIGHTERS NEVER FACE AWAY FROM EACH OTHER!)
    if (this.player && this.opponent) {
      this.player.updateFacing(this.opponent.x);
      this.opponent.updateFacing(this.player.x);
    }

    if (this.player) this.player.update(dt, this.arena.stageWidth);
    if (this.opponent) this.opponent.update(dt, this.arena.stageWidth);

    this.arena.update(dt, this.player, this.opponent);
    this.arena.render(dt, this.player, this.opponent);

    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// PROTOTYPE GUARANTEE FOR updateMenuStatsDisplay
GameEngine.prototype.updateMenuStatsDisplay = function() {
  const bestWpmEl = document.getElementById('best-wpm-val');
  const bestComboEl = document.getElementById('best-combo-val');
  const winsEl = document.getElementById('wins-val');
  if (bestWpmEl) bestWpmEl.innerText = this.highScores ? this.highScores.bestWPM : 0;
  if (bestComboEl) bestComboEl.innerText = `${this.highScores ? this.highScores.maxCombo : 0}x`;
  if (winsEl) winsEl.innerText = this.highScores ? this.highScores.wins : 0;
};

window.addEventListener('DOMContentLoaded', () => {
  window.gameEngine = new GameEngine();
});
