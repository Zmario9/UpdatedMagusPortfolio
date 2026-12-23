import {
  BINARY_DIGITS,
  BinaryParticle,
  Comet,
  NEBULA_PRESETS,
  Nebula,
  RenderOptions,
  SpaceSceneState,
  Sparkle,
  Star,
} from './space-scene.models';

function wrapCoord(value: number, min: number, max: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function createSpaceScene(width: number, height: number): SpaceSceneState {
  const baseRadius = Math.max(width, height);
  const area = width * height;

  const nebulae: Nebula[] = NEBULA_PRESETS.map((preset) => ({
    x: width * preset.xRatio,
    y: height * preset.yRatio,
    radius: baseRadius * preset.radiusRatio,
    scrollShiftX: preset.scrollShiftX,
    scrollShiftY: preset.scrollShiftY,
    scrollScale: preset.scrollScale,
    colorInner: preset.colorInner,
    colorMid: preset.colorMid,
    phase: preset.phase,
  }));

  const starCount = Math.min(200, Math.floor(area / 7500));
  const stars: Star[] = Array.from({ length: starCount }, (_, i) => {
    const radius = Math.random() * 1.4 + 0.3;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      alpha: Math.random() * 0.75 + 0.2,
      vy: Math.random() * 0.16 + 0.04,
      parallax: 0.08 + (radius / 1.7) * 0.28,
      twinklePhase: Math.random() * Math.PI * 2,
      tint: i % 3 === 0 ? '167, 243, 208' : i % 3 === 1 ? '165, 243, 252' : '255, 255, 255',
    };
  });

  const sparkleCount = Math.min(22, Math.floor(area / 48000));
  const sparkles: Sparkle[] = Array.from({ length: sparkleCount }, (_, s) => {
    const size = Math.random() * 8 + 5;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      alpha: Math.random() * 0.55 + 0.25,
      parallax: 0.2 + (size / 13) * 0.18,
      phase: Math.random() * Math.PI * 2,
      color: s % 2 === 0 ? '165, 243, 252' : '110, 231, 183',
    };
  });

  const comets: Comet[] = Array.from({ length: 3 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.7,
    vx: -(Math.random() * 1.4 + 1.1),
    vy: Math.random() * 0.4 + 0.25,
    length: Math.random() * 55 + 45,
    alpha: Math.random() * 0.45 + 0.25,
  }));

  const binaryCount = Math.min(44, Math.floor(area / 28000));
  const binaryParticles: BinaryParticle[] = Array.from({ length: binaryCount }, (_, j) => {
    const size = Math.floor(Math.random() * 5) + 12;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      digit: BINARY_DIGITS[j % 2],
      size,
      font: `${size}px "Space Mono", monospace`,
      alpha: Math.random() * 0.3 + 0.1,
      vy: Math.random() * 0.38 + 0.12,
      vx: (Math.random() - 0.5) * 0.1,
      parallax: 0.14 + ((size - 12) / 5) * 0.16,
    };
  }).sort((a, b) => a.size - b.size);

  return { width, height, nebulae, stars, sparkles, comets, binaryParticles };
}

export function renderSpaceScene(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  options: RenderOptions,
): void {
  ctx.clearRect(0, 0, scene.width, scene.height);

  drawNebulae(ctx, scene, options);
  drawStars(ctx, scene, options);
  drawSparkles(ctx, scene, options);

  if (!options.prefersReducedMotion) {
    drawComets(ctx, scene, options.scrollDelta);
  }

  drawBinaryParticles(ctx, scene, options);
}

function drawNebulae(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  { time, scrollRatio, prefersReducedMotion }: RenderOptions,
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  for (const nebula of scene.nebulae) {
    const driftX = prefersReducedMotion ? 0 : Math.sin(time * 0.00028 + nebula.phase) * 32;
    const driftY = prefersReducedMotion ? 0 : Math.cos(time * 0.00022 + nebula.phase) * 24;
    const nx = nebula.x + driftX + scrollRatio * scene.width * nebula.scrollShiftX;
    const ny = nebula.y + driftY + scrollRatio * scene.height * nebula.scrollShiftY;
    const nr = Math.max(80, nebula.radius * (1 + scrollRatio * nebula.scrollScale));

    const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
    grad.addColorStop(0, nebula.colorInner);
    grad.addColorStop(0.45, nebula.colorMid);
    grad.addColorStop(1, 'rgba(8, 15, 17, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(nx, ny, nr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawStars(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  { time, scrollDelta, prefersReducedMotion }: RenderOptions,
): void {
  for (const star of scene.stars) {
    if (!prefersReducedMotion) {
      const nextY = star.y - (star.vy + scrollDelta * star.parallax);
      if (nextY < -4 || nextY > scene.height + 4) {
        star.x = Math.random() * scene.width;
      }
      star.y = wrapCoord(nextY, -4, scene.height + 4);
    }

    const pulse = prefersReducedMotion
      ? 1
      : 0.65 + 0.35 * Math.sin(time * 0.002 + star.twinklePhase);
    ctx.fillStyle = `rgba(${star.tint}, ${(star.alpha * pulse).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSparkles(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  { time, scrollDelta, prefersReducedMotion }: RenderOptions,
): void {
  for (const sparkle of scene.sparkles) {
    if (!prefersReducedMotion && scrollDelta !== 0) {
      const nextY = sparkle.y - scrollDelta * sparkle.parallax;
      if (nextY < -16 || nextY > scene.height + 16) {
        sparkle.x = Math.random() * scene.width;
      }
      sparkle.y = wrapCoord(nextY, -16, scene.height + 16);
    }

    const pulse = prefersReducedMotion
      ? 1
      : 0.55 + 0.45 * Math.sin(time * 0.0025 + sparkle.phase);
    const size = sparkle.size * (0.85 + 0.15 * pulse);
    const alpha = sparkle.alpha * pulse;

    ctx.save();
    ctx.translate(sparkle.x, sparkle.y);
    ctx.fillStyle = `rgba(${sparkle.color}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
    ctx.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
    ctx.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
    ctx.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
    ctx.fill();
    ctx.restore();
  }
}

function drawComets(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  scrollDelta: number,
): void {
  for (const comet of scene.comets) {
    comet.x += comet.vx;
    comet.y += comet.vy - scrollDelta * 0.2;

    if (comet.x < -120 || comet.y > scene.height + 80 || comet.y < -80) {
      comet.x = scene.width + Math.random() * 200;
      comet.y = Math.random() * scene.height * 0.5;
    }

    const tailX = comet.x - comet.vx * (comet.length / 2);
    const tailY = comet.y - comet.vy * (comet.length / 2);
    const grad = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY);
    grad.addColorStop(0, `rgba(167, 243, 208, ${comet.alpha.toFixed(2)})`);
    grad.addColorStop(1, 'rgba(34, 211, 238, 0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(comet.x, comet.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }
}

function drawBinaryParticles(
  ctx: CanvasRenderingContext2D,
  scene: SpaceSceneState,
  { scrollDelta, prefersReducedMotion }: RenderOptions,
): void {
  ctx.textBaseline = 'middle';
  let lastFont = '';

  for (const particle of scene.binaryParticles) {
    if (!prefersReducedMotion) {
      const nextY = particle.y - (particle.vy + scrollDelta * particle.parallax);
      if (nextY < -20 || nextY > scene.height + 20) {
        particle.x = Math.random() * scene.width;
      }
      particle.y = wrapCoord(nextY, -20, scene.height + 20);
      particle.x = wrapCoord(particle.x + particle.vx, -30, scene.width + 30);
    }

    if (particle.font !== lastFont) {
      ctx.font = particle.font;
      lastFont = particle.font;
    }

    ctx.fillStyle = `rgba(165, 243, 252, ${particle.alpha.toFixed(3)})`;
    ctx.fillText(particle.digit, particle.x, particle.y);
  }
}