import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

interface Nebula {
  x: number;
  y: number;
  radius: number;
  scrollShiftX: number;
  scrollShiftY: number;
  scrollScale: number;
  colorInner: string;
  colorMid: string;
  phase: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vy: number;
  twinklePhase: number;
  tint: string;
}

interface Sparkle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
}

interface BinaryParticle {
  x: number;
  y: number;
  digit: '0' | '1';
  size: number;
  font: string;
  alpha: number;
  vy: number;
  vx: number;
}

const BINARY_DIGITS: readonly ('0' | '1')[] = ['0', '1'];

@Component({
  selector: 'app-default-wallpaper',
  imports: [],
  templateUrl: './default-wallpaper.html',
  styleUrl: './default-wallpaper.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefaultWallpaper {
  private readonly destroyRef = inject(DestroyRef);
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('spaceCanvas');

  private ctx: CanvasRenderingContext2D | null = null;
  private width = 0;
  private height = 0;
  private scrollRatio = 0;
  private prefersReducedMotion = false;
  private animationFrameId: number | null = null;
  private resizeTimeoutId: ReturnType<typeof setTimeout> | null = null;

  private nebulae: Nebula[] = [];
  private stars: Star[] = [];
  private sparkles: Sparkle[] = [];
  private comets: Comet[] = [];
  private binaryParticles: BinaryParticle[] = [];

  constructor() {
    afterNextRender(() => {
      this.initializeCanvas();
    });
  }

  private initializeCanvas(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    this.ctx = ctx;
    this.prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderLoop = (time: number): void => {
      this.animationFrameId = null;
      this.drawFrame(time);
      startLoop();
    };

    const startLoop = (): void => {
      if (this.animationFrameId !== null || this.prefersReducedMotion) {
        return;
      }
      this.animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    const stopLoop = (): void => {
      if (this.animationFrameId !== null) {
        window.cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
    };

    const handleScroll = (): void => {
      this.updateScrollRatio();
    };

    const handleResize = (): void => {
      if (this.resizeTimeoutId !== null) {
        clearTimeout(this.resizeTimeoutId);
      }
      this.resizeTimeoutId = setTimeout(() => {
        this.resize(canvas);
        if (this.prefersReducedMotion) {
          this.drawFrame(0);
        }
      }, 120);
    };

    const handleVisibilityChange = (): void => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    this.resize(canvas);

    if (this.prefersReducedMotion) {
      this.drawFrame(0);
    } else {
      startLoop();
    }

    this.destroyRef.onDestroy(() => {
      stopLoop();
      if (this.resizeTimeoutId !== null) {
        clearTimeout(this.resizeTimeoutId);
        this.resizeTimeoutId = null;
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    });
  }

  private updateScrollRatio(): void {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  }

  private resize(canvas: HTMLCanvasElement): void {
    if (!this.ctx) {
      return;
    }

    const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    canvas.width = Math.floor(this.width * dpr);
    canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.updateScrollRatio();
    this.initParticles();
  }

  private initParticles(): void {
    const baseRadius = Math.max(this.width, this.height);

    this.nebulae = [
      {
        x: this.width * 0.18,
        y: this.height * 0.28,
        radius: baseRadius * 0.42,
        scrollShiftX: 0.22,
        scrollShiftY: -0.1,
        scrollScale: 0.18,
        colorInner: 'rgba(14, 116, 144, 0.28)',
        colorMid: 'rgba(8, 51, 68, 0.16)',
        phase: 0.4,
      },
      {
        x: this.width * 0.56,
        y: this.height * 0.36,
        radius: baseRadius * 0.36,
        scrollShiftX: -0.18,
        scrollShiftY: 0.16,
        scrollScale: -0.12,
        colorInner: 'rgba(52, 211, 153, 0.30)',
        colorMid: 'rgba(16, 185, 129, 0.14)',
        phase: 1.5,
      },
      {
        x: this.width * 0.62,
        y: this.height * 0.42,
        radius: baseRadius * 0.28,
        scrollShiftX: -0.25,
        scrollShiftY: -0.12,
        scrollScale: 0.22,
        colorInner: 'rgba(34, 211, 238, 0.26)',
        colorMid: 'rgba(6, 182, 212, 0.10)',
        phase: 2.7,
      },
      {
        x: this.width * 0.84,
        y: this.height * 0.55,
        radius: baseRadius * 0.34,
        scrollShiftX: -0.2,
        scrollShiftY: -0.15,
        scrollScale: 0.15,
        colorInner: 'rgba(20, 184, 166, 0.24)',
        colorMid: 'rgba(15, 23, 42, 0.12)',
        phase: 3.9,
      },
      {
        x: this.width * 0.28,
        y: this.height * 0.78,
        radius: baseRadius * 0.36,
        scrollShiftX: 0.28,
        scrollShiftY: -0.22,
        scrollScale: 0.2,
        colorInner: 'rgba(14, 165, 233, 0.20)',
        colorMid: 'rgba(7, 89, 133, 0.10)',
        phase: 5.1,
      },
    ];

    const area = this.width * this.height;
    const starCount = Math.min(200, Math.floor(area / 7500));
    const sparkleCount = Math.min(22, Math.floor(area / 48000));
    const binaryCount = Math.min(44, Math.floor(area / 28000));

    this.stars = [];
    for (let i = 0; i < starCount; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.75 + 0.2,
        vy: Math.random() * 0.16 + 0.04,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: i % 3 === 0 ? '167, 243, 208' : i % 3 === 1 ? '165, 243, 252' : '255, 255, 255',
      });
    }

    this.sparkles = [];
    for (let s = 0; s < sparkleCount; s++) {
      this.sparkles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 8 + 5,
        alpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2,
        color: s % 2 === 0 ? '165, 243, 252' : '110, 231, 183',
      });
    }

    this.comets = [];
    for (let c = 0; c < 3; c++) {
      this.comets.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.7,
        vx: -(Math.random() * 1.4 + 1.1),
        vy: Math.random() * 0.4 + 0.25,
        length: Math.random() * 55 + 45,
        alpha: Math.random() * 0.45 + 0.25,
      });
    }

    this.binaryParticles = [];
    for (let j = 0; j < binaryCount; j++) {
      const size = Math.floor(Math.random() * 5) + 12;
      this.binaryParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        digit: BINARY_DIGITS[j % 2],
        size,
        font: `${size}px "Space Mono", monospace`,
        alpha: Math.random() * 0.3 + 0.1,
        vy: Math.random() * 0.38 + 0.12,
        vx: (Math.random() - 0.5) * 0.1,
      });
    }

    // Ordenar por tamaño minimiza los cambios de ctx.font en cada frame
    this.binaryParticles.sort((a, b) => a.size - b.size);
  }

  private drawSparkle(x: number, y: number, size: number, alpha: number, rgb: string): void {
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
    ctx.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
    ctx.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
    ctx.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
    ctx.fill();
    ctx.restore();
  }

  private drawFrame(time: number): void {
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }

    ctx.clearRect(0, 0, this.width, this.height);

    // Nebulosas esmeralda-cian reactivas al scroll
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const nebula of this.nebulae) {
      const driftX = this.prefersReducedMotion ? 0 : Math.sin(time * 0.00028 + nebula.phase) * 32;
      const driftY = this.prefersReducedMotion ? 0 : Math.cos(time * 0.00022 + nebula.phase) * 24;
      const nx = nebula.x + driftX + this.scrollRatio * this.width * nebula.scrollShiftX;
      const ny = nebula.y + driftY + this.scrollRatio * this.height * nebula.scrollShiftY;
      const nr = Math.max(80, nebula.radius * (1 + this.scrollRatio * nebula.scrollScale));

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

    // Estrellas de fondo
    for (const star of this.stars) {
      if (!this.prefersReducedMotion) {
        star.y -= star.vy;
        if (star.y < -4) {
          star.y = this.height + 4;
          star.x = Math.random() * this.width;
        }
      }
      const pulse = this.prefersReducedMotion
        ? 1
        : 0.65 + 0.35 * Math.sin(time * 0.002 + star.twinklePhase);
      ctx.fillStyle = `rgba(${star.tint}, ${(star.alpha * pulse).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Destellos estelares de 4 puntas
    for (const sparkle of this.sparkles) {
      const pulse = this.prefersReducedMotion
        ? 1
        : 0.55 + 0.45 * Math.sin(time * 0.0025 + sparkle.phase);
      this.drawSparkle(
        sparkle.x,
        sparkle.y,
        sparkle.size * (0.85 + 0.15 * pulse),
        sparkle.alpha * pulse,
        sparkle.color,
      );
    }

    // Estrellas fugaces / cometas
    if (!this.prefersReducedMotion) {
      for (const comet of this.comets) {
        comet.x += comet.vx;
        comet.y += comet.vy;
        if (comet.x < -120 || comet.y > this.height + 80) {
          comet.x = this.width + Math.random() * 200;
          comet.y = Math.random() * this.height * 0.5;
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

    // Ceros y unos flotando (solo reasigna ctx.font cuando cambia el tamaño)
    ctx.textBaseline = 'middle';
    let lastFont = '';
    for (const particle of this.binaryParticles) {
      if (!this.prefersReducedMotion) {
        particle.y -= particle.vy;
        particle.x += particle.vx;
        if (particle.y < -20) {
          particle.y = this.height + 20;
          particle.x = Math.random() * this.width;
        }
        if (particle.x < -30) {
          particle.x = this.width + 20;
        }
        if (particle.x > this.width + 30) {
          particle.x = -20;
        }
      }
      if (particle.font !== lastFont) {
        ctx.font = particle.font;
        lastFont = particle.font;
      }
      ctx.fillStyle = `rgba(165, 243, 252, ${particle.alpha.toFixed(3)})`;
      ctx.fillText(particle.digit, particle.x, particle.y);
    }
  }
}