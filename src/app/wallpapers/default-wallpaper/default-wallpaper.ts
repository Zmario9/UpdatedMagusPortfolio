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
  private prefersReducedMotion = false;
  private animationFrameId: number | null = null;

  private nebulae: Nebula[] = [];
  private stars: Star[] = [];
  private sparkles: Sparkle[] = [];
  private comets: Comet[] = [];
  private binaryParticles: BinaryParticle[] = [];

  constructor() {
    // afterNextRender solo se ejecuta en el navegador (seguro con Angular SSR)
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

    const handleResize = (): void => {
      this.resize(canvas);
      if (this.prefersReducedMotion) {
        this.drawFrame(0);
      }
    };

    window.addEventListener('resize', handleResize);
    this.resize(canvas);

    const renderLoop = (time: number): void => {
      this.drawFrame(time);
      if (!this.prefersReducedMotion) {
        this.animationFrameId = window.requestAnimationFrame(renderLoop);
      }
    };

    this.animationFrameId = window.requestAnimationFrame(renderLoop);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('resize', handleResize);
      if (this.animationFrameId !== null) {
        window.cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
    });
  }

  private resize(canvas: HTMLCanvasElement): void {
    if (!this.ctx) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    canvas.width = Math.floor(this.width * dpr);
    canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.initParticles();
  }

  private initParticles(): void {
    const baseRadius = Math.max(this.width, this.height);

    this.nebulae = [
      // Banda diagonal azul-cian profunda
      {
        x: this.width * 0.18,
        y: this.height * 0.28,
        radius: baseRadius * 0.42,
        colorInner: 'rgba(14, 116, 144, 0.28)',
        colorMid: 'rgba(8, 51, 68, 0.16)',
        phase: 0.4,
      },
      // Núcleo principal esmeralda-verde brillante
      {
        x: this.width * 0.56,
        y: this.height * 0.36,
        radius: baseRadius * 0.36,
        colorInner: 'rgba(52, 211, 153, 0.30)',
        colorMid: 'rgba(16, 185, 129, 0.14)',
        phase: 1.5,
      },
      // Halo cian luminoso superpuesto
      {
        x: this.width * 0.62,
        y: this.height * 0.42,
        radius: baseRadius * 0.28,
        colorInner: 'rgba(34, 211, 238, 0.26)',
        colorMid: 'rgba(6, 182, 212, 0.10)',
        phase: 2.7,
      },
      // Extensión diagonal derecha esmeralda-azul
      {
        x: this.width * 0.84,
        y: this.height * 0.55,
        radius: baseRadius * 0.34,
        colorInner: 'rgba(20, 184, 166, 0.24)',
        colorMid: 'rgba(15, 23, 42, 0.12)',
        phase: 3.9,
      },
      // Bruma azul cósmica inferior izquierda
      {
        x: this.width * 0.28,
        y: this.height * 0.78,
        radius: baseRadius * 0.36,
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
      this.binaryParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        digit: BINARY_DIGITS[j % 2],
        size: Math.floor(Math.random() * 5) + 12,
        alpha: Math.random() * 0.3 + 0.1,
        vy: Math.random() * 0.38 + 0.12,
        vx: (Math.random() - 0.5) * 0.1,
      });
    }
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

    // Nebulosas esmeralda-cian en capas con brillo aditivo suave
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const nebula of this.nebulae) {
      const offsetX = this.prefersReducedMotion ? 0 : Math.sin(time * 0.00028 + nebula.phase) * 32;
      const offsetY = this.prefersReducedMotion ? 0 : Math.cos(time * 0.00022 + nebula.phase) * 24;
      const nx = nebula.x + offsetX;
      const ny = nebula.y + offsetY;

      const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, nebula.radius);
      grad.addColorStop(0, nebula.colorInner);
      grad.addColorStop(0.45, nebula.colorMid);
      grad.addColorStop(1, 'rgba(8, 15, 17, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(nx, ny, nebula.radius, 0, Math.PI * 2);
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

    // Ceros y unos flotando en el espacio
    ctx.textBaseline = 'middle';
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
      ctx.font = `${particle.size}px "Space Mono", monospace`;
      ctx.fillStyle = `rgba(165, 243, 252, ${particle.alpha.toFixed(3)})`;
      ctx.fillText(particle.digit, particle.x, particle.y);
    }
  }
}
