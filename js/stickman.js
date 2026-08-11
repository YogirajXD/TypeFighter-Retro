/* ==========================================================================
   TYPE FIGHTER - SHADOW FIGHT 2 KINETIC PHYSICS & ALWAYS-FACING RIG ENGINE
   ========================================================================== */

function lerp(start, end, amt) {
  return (1 - amt) * start + amt * end;
}

const FIGHTER_POSES = {
  IDLE: {
    torsoAngle: -0.08, headOffsetY: 0,
    lShoulderAngle: 1.1, lElbowAngle: 1.7,
    rShoulderAngle: 1.1, rElbowAngle: 1.7,
    lHipAngle: 0.35, lKneeAngle: 0.4, rHipAngle: -0.35, rKneeAngle: 0.35, bodyOffsetY: 0
  },
  MICRO_JAB_L: {
    torsoAngle: 0.3, headOffsetY: 2,
    lShoulderAngle: 1.58, lElbowAngle: 0.02,
    rShoulderAngle: 1.0, rElbowAngle: 1.8,
    lHipAngle: 0.6, lKneeAngle: 0.4, rHipAngle: -0.4, rKneeAngle: 0.3, bodyOffsetY: 4
  },
  MICRO_JAB_R: {
    torsoAngle: 0.35, headOffsetY: 3,
    lShoulderAngle: 1.0, lElbowAngle: 1.8,
    rShoulderAngle: 1.62, rElbowAngle: 0.02,
    lHipAngle: 0.65, lKneeAngle: 0.5, rHipAngle: -0.45, rKneeAngle: 0.2, bodyOffsetY: 6
  },
  DRAGON_UPPERCUT: {
    torsoAngle: -0.2, headOffsetY: -14,
    lShoulderAngle: -0.5, lElbowAngle: 1.8,
    rShoulderAngle: 3.1, rElbowAngle: 0.02,
    lHipAngle: 1.2, lKneeAngle: 1.4, rHipAngle: -0.4, rKneeAngle: 0.2, bodyOffsetY: -35
  },
  TORNADO_KICK: {
    torsoAngle: 0.6, headOffsetY: -8,
    lShoulderAngle: 1.8, lElbowAngle: 0.2, rShoulderAngle: -1.2, rElbowAngle: 0.5,
    lHipAngle: 1.9, lKneeAngle: 0.02,
    rHipAngle: -0.8, rKneeAngle: 1.2, bodyOffsetY: -22
  },
  SUPERMAN_PUNCH: {
    torsoAngle: 0.7, headOffsetY: 4,
    lShoulderAngle: -0.6, lElbowAngle: 1.2,
    rShoulderAngle: 1.6, rElbowAngle: 0.02,
    lHipAngle: -0.9, lKneeAngle: 0.1, rHipAngle: -1.1, rKneeAngle: 0.1, bodyOffsetY: 12
  },
  HEADBUTT_SOMERSAULT: {
    torsoAngle: 1.1, headOffsetY: 18,
    lShoulderAngle: -1.2, lElbowAngle: 0.2, rShoulderAngle: -1.2, rElbowAngle: 0.2,
    lHipAngle: 1.4, lKneeAngle: 1.2, rHipAngle: -0.5, rKneeAngle: 0.8, bodyOffsetY: 22
  },
  SWEEP_JUGGLE: {
    torsoAngle: -0.5, headOffsetY: 10,
    lShoulderAngle: 0.8, lElbowAngle: 1.2, rShoulderAngle: -0.8, rElbowAngle: 1.2,
    lHipAngle: 1.85, lKneeAngle: 0.02, rHipAngle: -0.6, rKneeAngle: 1.4, bodyOffsetY: 28
  },
  BLACK_FLASH_STRIKE: {
    torsoAngle: 0.65, headOffsetY: -12,
    lShoulderAngle: 1.7, lElbowAngle: 0.02,
    rShoulderAngle: 1.7, rElbowAngle: 0.02,
    lHipAngle: 1.3, lKneeAngle: 0.2, rHipAngle: -0.8, rKneeAngle: 0.2, bodyOffsetY: -18
  },
  FLINCH: {
    torsoAngle: -0.38, headOffsetY: -4,
    lShoulderAngle: 0.2, lElbowAngle: 1.8, rShoulderAngle: 0.2, rElbowAngle: 1.8,
    lHipAngle: -0.2, lKneeAngle: 0.5, rHipAngle: 0.4, rKneeAngle: 0.4, bodyOffsetY: 4
  },
  JUGGLE_AIR_HURT: {
    torsoAngle: -0.8, headOffsetY: -16,
    lShoulderAngle: -1.2, lElbowAngle: 0.4, rShoulderAngle: -1.2, rElbowAngle: 0.4,
    lHipAngle: -0.6, lKneeAngle: 0.8, rHipAngle: 0.6, rKneeAngle: 0.8, bodyOffsetY: -45
  },
  STUMBLE_WHIFF: {
    torsoAngle: 0.65, headOffsetY: 12,
    lShoulderAngle: -0.8, lElbowAngle: 0.2, rShoulderAngle: -0.8, rElbowAngle: 0.2,
    lHipAngle: 1.2, lKneeAngle: 1.4, rHipAngle: -1.0, rKneeAngle: 0.1, bodyOffsetY: 18
  },
  KNOCKOUT: {
    torsoAngle: -1.35, headOffsetY: 35,
    lShoulderAngle: -1.2, lElbowAngle: 0.2, rShoulderAngle: -1.5, rElbowAngle: 0.3,
    lHipAngle: -0.2, lKneeAngle: 0.1, rHipAngle: 0.1, rKneeAngle: 0.1, bodyOffsetY: 40
  },
  VICTORY: {
    torsoAngle: 0.05, headOffsetY: -6,
    lShoulderAngle: 2.6, lElbowAngle: 0.1, rShoulderAngle: -0.2, rElbowAngle: 1.4,
    lHipAngle: 0.2, lKneeAngle: 0.2, rHipAngle: -0.2, rKneeAngle: 0.2, bodyOffsetY: -4
  }
};

class MotionTrail {
  constructor(x, y, rotation, isFacingRight, pose, color, alpha = 0.6) {
    this.x = x;
    this.y = y;
    this.rotation = rotation;
    this.isFacingRight = isFacingRight;
    this.pose = { ...pose };
    this.color = color;
    this.alpha = alpha;
    this.life = 0.25;
    this.maxLife = 0.25;
  }

  update(dt) {
    this.life -= dt;
  }
}

class ShockwaveRing {
  constructor(x, y, color = '#FFC93C') {
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = 10;
    this.maxRadius = 90;
    this.life = 0.3;
    this.maxLife = 0.3;
  }

  update(dt) {
    this.radius += (this.maxRadius - this.radius) * dt * 12;
    this.life -= dt;
  }

  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 6 * alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

class BlackFlashCrack {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.life = 0.4;
    this.maxLife = 0.4;
    this.branches = [];

    const numBranches = 14;
    for (let i = 0; i < numBranches; i++) {
      const angle = (i / numBranches) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
      const points = [{ x: 0, y: 0 }];
      let currentLen = 0;
      const targetLen = Math.random() * 120 + 90;

      while (currentLen < targetLen) {
        const segLen = Math.random() * 22 + 10;
        const segAngle = angle + (Math.random() * 0.6 - 0.3);
        const lastPt = points[points.length - 1];
        const nextPt = {
          x: lastPt.x + Math.cos(segAngle) * segLen,
          y: lastPt.y + Math.sin(segAngle) * segLen
        };
        points.push(nextPt);
        currentLen += segLen;
      }
      this.branches.push(points);
    }
  }

  update(dt) {
    this.life -= dt;
  }

  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(this.x, this.y);

    this.branches.forEach(points => {
      ctx.strokeStyle = '#FF1E27';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
    });

    ctx.restore();
  }
}

class Particle {
  constructor(x, y, color, vx, vy, size, life) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.vx = vx;
    this.vy = vy;
    this.size = size;
    this.maxLife = life;
    this.life = life;
  }

  update(dt) {
    this.x += this.vx * dt * 60;
    this.y += this.vy * dt * 60;
    this.vy += 0.18;
    this.life -= dt;
  }

  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

class DamageNumber {
  constructor(x, y, text, color, isCrit = false, isBlackFlash = false) {
    this.x = x;
    this.y = y - 20;
    this.text = text;
    this.color = color;
    this.isCrit = isCrit;
    this.isBlackFlash = isBlackFlash;
    this.vy = isBlackFlash ? -4.5 : -2.5;
    this.life = isBlackFlash ? 1.5 : 0.9;
    this.maxLife = this.life;
  }

  update(dt) {
    this.y += this.vy * dt * 60;
    this.vy += 0.08;
    this.life -= dt;
  }

  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';

    if (this.isBlackFlash) {
      ctx.font = "900 40px 'Rubik Mono One', sans-serif";
      ctx.strokeStyle = '#FF1E27';
      ctx.lineWidth = 10;
      ctx.strokeText(this.text, this.x, this.y);
      ctx.fillStyle = '#000000';
      ctx.fillText(this.text, this.x, this.y);
    } else {
      ctx.font = this.isCrit ? "bold 28px 'Press Start 2P', monospace" : "bold 20px 'Press Start 2P', monospace";
      ctx.strokeStyle = '#3E2723';
      ctx.lineWidth = 4;
      ctx.strokeText(this.text, this.x, this.y);
      ctx.fillStyle = this.color;
      ctx.fillText(this.text, this.x, this.y);
    }
    ctx.restore();
  }
}

class StickmanFighter {
  constructor(x, groundY, isFacingRight, config) {
    this.x = x;
    this.baseX = x;
    this.y = groundY;
    this.groundY = groundY;
    this.isFacingRight = isFacingRight;

    this.vx = 0;
    this.vy = 0;
    this.rotation = 0;
    this.targetRotation = 0;

    this.scaleX = 1.0;
    this.scaleY = 1.0;
    this.isGrounded = true;
    this.gravity = 30;

    // Shadow Fight 2 Sleek Silhouette Aesthetics (#121212 Body, #FFC93C Headband)
    this.primaryColor = config.primaryColor || '#121212';
    this.headbandColor = config.headbandColor || '#FFC93C';
    this.auraColor = config.auraColor || 'rgba(255, 111, 60, 0.45)';
    this.eyeColor = config.eyeColor || '#FFFFFF';

    this.currentPose = { ...FIGHTER_POSES.IDLE };
    this.targetPose = { ...FIGHTER_POSES.IDLE };
    this.jointVelocities = {};

    for (let key in FIGHTER_POSES.IDLE) {
      this.jointVelocities[key] = 0;
    }

    this.poseTimer = 0;
    this.poseDuration = 0.15;
    this.stateName = 'IDLE';

    this.bounceCycle = Math.random() * Math.PI * 2;
    this.swayCycle = Math.random() * Math.PI * 2;

    this.motionTrails = [];
    this.jabArmToggle = false;

    this.scarfNodes = [
      { x: x, y: groundY - 80 },
      { x: x - 10, y: groundY - 75 },
      { x: x - 20, y: groundY - 70 },
      { x: x - 30, y: groundY - 65 }
    ];

    this.limbLengths = {
      torso: 54, upperArm: 32, forearm: 30, thigh: 36, shin: 36, headRadius: 18
    };
  }

  // DYNAMIC ALWAYS-FACING ORIENTATION SYSTEM
  updateFacing(targetX) {
    this.isFacingRight = this.x <= targetX;
  }

  setPose(poseName, duration = 0.15) {
    if (!FIGHTER_POSES[poseName]) return;
    this.stateName = poseName;
    this.targetPose = { ...FIGHTER_POSES[poseName] };
    this.poseTimer = 0;
    this.poseDuration = duration;
  }

  executeDragonUppercut() {
    this.vy = -16;
    this.isGrounded = false;
    this.scaleY = 1.35;
    this.scaleX = 0.8;
    this.setPose('DRAGON_UPPERCUT', 0.45);
    this.addMotionTrail();
  }

  executeTornadoKick() {
    this.vy = -8;
    this.isGrounded = false;
    this.targetRotation = Math.PI * 2;
    this.setPose('TORNADO_KICK', 0.5);
    this.addMotionTrail();
  }

  executeSupermanPunch() {
    const dir = this.isFacingRight ? 1 : -1;
    this.vx = dir * 26;
    this.scaleX = 1.4;
    this.scaleY = 0.75;
    this.setPose('SUPERMAN_PUNCH', 0.35);
    this.addMotionTrail();
  }

  executeHeadbuttSomersault() {
    this.vy = -10;
    this.isGrounded = false;
    this.targetRotation = -Math.PI * 2;
    this.setPose('HEADBUTT_SOMERSAULT', 0.4);
    this.addMotionTrail();
  }

  executeJuggleHurt() {
    this.vy = -14;
    this.isGrounded = false;
    this.setPose('JUGGLE_AIR_HURT', 0.5);
  }

  triggerMicroJab() {
    this.jabArmToggle = !this.jabArmToggle;
    const poseName = this.jabArmToggle ? 'MICRO_JAB_L' : 'MICRO_JAB_R';
    this.setPose(poseName, 0.06);

    const dir = this.isFacingRight ? 1 : -1;
    this.vx = dir * 14;
    this.addMotionTrail();
  }

  triggerFlinch() {
    this.setPose('FLINCH', 0.12);
    const dir = this.isFacingRight ? -1 : 1;
    this.vx = dir * 8;
  }

  triggerStumble() {
    this.setPose('STUMBLE_WHIFF', 0.35);
    const dir = this.isFacingRight ? 1 : -1;
    this.vx = dir * 10;
  }

  dash(dist, speed = 16) {
    const dir = this.isFacingRight ? 1 : -1;
    this.vx = dist > 0 ? dir * speed : -dir * speed;
    this.addMotionTrail();
  }

  addMotionTrail() {
    this.motionTrails.push(new MotionTrail(
      this.x, this.y, this.rotation, this.isFacingRight, this.currentPose, this.headbandColor, 0.6
    ));
  }

  update(dt, stageWidth = 1400) {
    this.bounceCycle += dt * 9;
    this.swayCycle += dt * 4;

    this.x += this.vx * dt * 60;
    this.y += this.vy * dt * 60;

    if (!this.isGrounded) {
      this.vy += this.gravity * dt;
      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.isGrounded = true;
        this.rotation = 0;
        this.targetRotation = 0;
        this.scaleY = 0.7;
        this.scaleX = 1.3;
      }
    }

    this.scaleX = lerp(this.scaleX, 1.0, 0.15);
    this.scaleY = lerp(this.scaleY, 1.0, 0.15);
    this.rotation = lerp(this.rotation, this.targetRotation, 0.2);

    if (this.isGrounded) {
      this.vx *= 0.76;
      if (Math.abs(this.vx) < 0.1) this.vx = 0;
    }

    // STRICT STAGE BOUNDARY CLAMPING (FIGHTERS NEVER GO OUT OF BOUNDS!)
    const margin = 60;
    this.x = Math.max(margin, Math.min(stageWidth - margin, this.x));

    // Scarf Physics
    const headX = this.x;
    const headY = this.y - 70;
    const dir = this.isFacingRight ? 1 : -1;
    this.scarfNodes[0] = { x: headX - dir * 12, y: headY };

    for (let i = 1; i < this.scarfNodes.length; i++) {
      const prev = this.scarfNodes[i - 1];
      const curr = this.scarfNodes[i];
      const targetX = prev.x - dir * 12 - this.vx * 0.5;
      const targetY = prev.y + Math.sin(this.bounceCycle + i) * 3 - this.vy * 0.3;
      curr.x = lerp(curr.x, targetX, 0.35);
      curr.y = lerp(curr.y, targetY, 0.35);
    }

    // ELASTIC SPRING PHYSICS ANIMATION ENGINE
    const springK = 0.25;
    const damping = 0.72;

    for (let key in this.targetPose) {
      if (this.jointVelocities[key] === undefined) this.jointVelocities[key] = 0;
      const force = (this.targetPose[key] - this.currentPose[key]) * springK;
      this.jointVelocities[key] = (this.jointVelocities[key] + force) * damping;
      this.currentPose[key] += this.jointVelocities[key];
    }

    if (this.poseTimer < this.poseDuration) {
      this.poseTimer += dt;
    }

    if (this.poseTimer >= this.poseDuration && this.stateName !== 'IDLE' && this.stateName !== 'KNOCKOUT') {
      this.setPose('IDLE', 0.18);
    }

    for (let i = this.motionTrails.length - 1; i >= 0; i--) {
      this.motionTrails[i].update(dt);
      if (this.motionTrails[i].life <= 0) this.motionTrails.splice(i, 1);
    }
  }

  draw(ctx) {
    this.motionTrails.forEach(trail => {
      const alpha = trail.life / trail.maxLife * trail.alpha;
      ctx.save();
      ctx.globalAlpha = alpha;
      this.drawSkeleton(ctx, trail.x, trail.y, trail.rotation, trail.isFacingRight, trail.pose, trail.color);
      ctx.restore();
    });

    const toeBounceY = (this.stateName === 'IDLE' && this.isGrounded) ? Math.abs(Math.sin(this.bounceCycle)) * 4 : 0;
    const torsoSwayX = (this.stateName === 'IDLE' && this.isGrounded) ? Math.sin(this.swayCycle) * 3 : 0;

    this.drawSkeleton(ctx, this.x + torsoSwayX, this.y - toeBounceY, this.rotation, this.isFacingRight, this.currentPose, this.primaryColor);
  }

  drawSkeleton(ctx, drawX, drawY, rot, isFacingRight, p, color) {
    ctx.save();
    const dir = isFacingRight ? 1 : -1;

    // SHADOW FIGHT 2 ENERGY AURA GLOW
    const auraGrad = ctx.createRadialGradient(drawX, drawY - 45, 10, drawX, drawY - 45, 65);
    auraGrad.addColorStop(0, this.auraColor);
    auraGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(drawX, drawY - 45, 65, 0, Math.PI * 2);
    ctx.fill();

    // Ground Shadow
    if (this.isGrounded) {
      ctx.fillStyle = 'rgba(44, 26, 29, 0.3)';
      ctx.beginPath();
      ctx.ellipse(this.x, this.groundY + 2, 28 * this.scaleX, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(drawX, drawY + p.bodyOffsetY);
    ctx.rotate(rot);
    ctx.scale(this.scaleX, this.scaleY);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const hipX = 0;
    const hipY = -40;
    const torsoLen = this.limbLengths.torso;
    const neckX = hipX + Math.sin(p.torsoAngle * dir) * torsoLen * 0.3;
    const neckY = hipY - Math.cos(p.torsoAngle) * torsoLen;

    const headRadius = this.limbLengths.headRadius;
    const headX = neckX + Math.sin(p.torsoAngle * dir) * 10;
    const headY = neckY - headRadius + p.headOffsetY;

    // Back limbs
    this.drawLeg(ctx, hipX, hipY, p.lHipAngle * dir, p.lKneeAngle);
    this.drawArm(ctx, neckX, neckY, p.lShoulderAngle * dir, p.lElbowAngle, dir);

    // Torso
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(neckX, neckY);
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(headX, headY, headRadius, 0, Math.PI * 2);
    ctx.fill();

    // High Contrast Headband / Scarf
    if (this.headbandColor) {
      ctx.strokeStyle = this.headbandColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(headX - dir * headRadius, headY - 2);
      for (let i = 1; i < this.scarfNodes.length; i++) {
        ctx.lineTo(this.scarfNodes[i].x - drawX, this.scarfNodes[i].y - (drawY + p.bodyOffsetY));
      }
      ctx.stroke();
    }

    // Glowing Eyes
    ctx.fillStyle = this.eyeColor;
    ctx.shadowColor = this.eyeColor;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(headX + dir * 6, headY - 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = color;
    ctx.lineWidth = 7;

    // Front limbs
    this.drawLeg(ctx, hipX, hipY, p.rHipAngle * dir, p.rKneeAngle);
    this.drawArm(ctx, neckX, neckY, p.rShoulderAngle * dir, p.rElbowAngle, dir);

    ctx.restore();
  }

  drawArm(ctx, shoulderX, shoulderY, shoulderAngle, elbowAngle, dir) {
    const upperArmLen = this.limbLengths.upperArm;
    const forearmLen = this.limbLengths.forearm;
    const elbowX = shoulderX + Math.sin(shoulderAngle) * upperArmLen;
    const elbowY = shoulderY + Math.cos(shoulderAngle) * upperArmLen;
    const handAngle = shoulderAngle + elbowAngle * dir;
    const handX = elbowX + Math.sin(handAngle) * forearmLen;
    const handY = elbowY + Math.cos(handAngle) * forearmLen;

    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(handX, handY);
    ctx.stroke();
  }

  drawLeg(ctx, hipX, hipY, hipAngle, kneeAngle) {
    const thighLen = this.limbLengths.thigh;
    const shinLen = this.limbLengths.shin;
    const kneeX = hipX + Math.sin(hipAngle) * thighLen;
    const kneeY = hipY + Math.cos(hipAngle) * thighLen;
    const footAngle = hipAngle + kneeAngle;
    const footX = kneeX + Math.sin(footAngle) * shinLen;
    const footY = kneeY + Math.cos(footAngle) * shinLen;

    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(footX, footY);
    ctx.stroke();
  }
}

class ArenaEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.damageNumbers = [];
    this.blackFlashCracks = [];
    this.shockwaves = [];

    this.shakeTime = 0;
    this.shakeIntensity = 0;

    this.stageWidth = 1400;
    this.cameraX = 700;
    this.cameraY = 288;
    this.cameraZoom = 1.0;

    this.hitStopDuration = 0;
    this.screenFlashFrame = false;
  }

  triggerHitStop(durationMs = 120) {
    this.hitStopDuration = durationMs / 1000;
  }

  triggerScreenFlash() {
    this.screenFlashFrame = true;
  }

  triggerShake(intensity = 10, duration = 0.25) {
    this.shakeIntensity = intensity;
    this.shakeTime = duration;
  }

  spawnMicroParticles(x, y) {
    for (let i = 0; i < 4; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;
      this.particles.push(new Particle(x, y, '#FFC93C', Math.cos(angle) * speed, Math.sin(angle) * speed, 3, 0.15));
    }
  }

  spawnHitParticles(x, y, isCrit = false) {
    const count = isCrit ? 20 : 10;
    const colors = isCrit ? ['#FFC93C', '#FF6F3C', '#E84545', '#FFF'] : ['#FF6F3C', '#FFC93C'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.particles.push(new Particle(x, y, colors[Math.floor(Math.random() * colors.length)], Math.cos(angle) * speed, Math.sin(angle) * speed, 4, 0.25));
    }
    this.shockwaves.push(new ShockwaveRing(x, y, isCrit ? '#FFC93C' : '#FF6F3C'));
  }

  spawnBlackFlash(x, y) {
    this.blackFlashCracks.push(new BlackFlashCrack(x, y));
    this.shockwaves.push(new ShockwaveRing(x, y, '#FF1E27'));
  }

  spawnDamageNumber(x, y, text, color = '#E84545', isCrit = false, isBlackFlash = false) {
    this.damageNumbers.push(new DamageNumber(x, y, text, color, isCrit, isBlackFlash));
  }

  update(dt, player, opponent) {
    if (this.hitStopDuration > 0) {
      this.hitStopDuration -= dt;
      return;
    }

    if (this.shakeTime > 0) this.shakeTime -= dt;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update(dt);
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      this.shockwaves[i].update(dt);
      if (this.shockwaves[i].life <= 0) this.shockwaves.splice(i, 1);
    }

    for (let i = this.blackFlashCracks.length - 1; i >= 0; i--) {
      this.blackFlashCracks[i].update(dt);
      if (this.blackFlashCracks[i].life <= 0) this.blackFlashCracks.splice(i, 1);
    }

    for (let i = this.damageNumbers.length - 1; i >= 0; i--) {
      this.damageNumbers[i].update(dt);
      if (this.damageNumbers[i].life <= 0) this.damageNumbers.splice(i, 1);
    }

    if (player && opponent) {
      const midX = (player.x + opponent.x) / 2;
      const dist = Math.abs(player.x - opponent.x);
      const targetCamX = Math.max(this.canvas.width / 2, Math.min(this.stageWidth - this.canvas.width / 2, midX));
      this.cameraX = lerp(this.cameraX, targetCamX, 0.12);

      const targetZoom = Math.max(0.9, Math.min(1.35, 1.35 - (dist / 800)));
      this.cameraZoom = lerp(this.cameraZoom, targetZoom, 0.1);
    }
  }

  drawBackground() {
    const ctx = this.ctx;
    const w = this.stageWidth;
    const h = this.canvas.height;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.75);
    skyGrad.addColorStop(0, '#FFA07A');
    skyGrad.addColorStop(0.5, '#F2E3C9');
    skyGrad.addColorStop(1, '#FAF3E0');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Sun
    ctx.save();
    ctx.fillStyle = 'rgba(255, 111, 60, 0.22)';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.55, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 201, 60, 0.35)';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.55, 140, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Mountains
    ctx.fillStyle = 'rgba(62, 39, 35, 0.15)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72);
    for (let x = 0; x <= w; x += 150) {
      ctx.lineTo(x, (x % 300 === 0) ? h * 0.58 : h * 0.65);
    }
    ctx.lineTo(w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fill();

    // Ground Platform
    const groundY = h * 0.76;
    ctx.fillStyle = '#4A2E2B';
    ctx.fillRect(0, groundY, w, h - groundY);

    ctx.strokeStyle = '#3E2723';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();
  }

  render(dt, player, opponent) {
    const ctx = this.ctx;

    if (this.screenFlashFrame) {
      this.screenFlashFrame = false;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      return;
    }

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.save();

    if (this.shakeTime > 0) {
      const offsetX = (Math.random() * 2 - 1) * this.shakeIntensity;
      const offsetY = (Math.random() * 2 - 1) * this.shakeIntensity;
      ctx.translate(offsetX, offsetY);
    }

    const viewW = this.canvas.width;
    const viewH = this.canvas.height;
    ctx.translate(viewW / 2, viewH / 2);
    ctx.scale(this.cameraZoom, this.cameraZoom);
    ctx.translate(-this.cameraX, -viewH / 2);

    this.drawBackground();

    player.draw(ctx);
    opponent.draw(ctx);

    this.particles.forEach(p => p.draw(ctx));
    this.shockwaves.forEach(s => s.draw(ctx));
    this.blackFlashCracks.forEach(c => c.draw(ctx));
    this.damageNumbers.forEach(d => d.draw(ctx));

    ctx.restore();
  }
}
