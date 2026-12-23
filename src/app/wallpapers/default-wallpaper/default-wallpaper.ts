import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { SpaceSceneState } from './space-scene.models';
import { createSpaceScene, renderSpaceScene } from './space-scene.renderer';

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
  private scene: SpaceSceneState | null = null;
  private scrollRatio = 0;
  private prefersReducedMotion = false;
  private animationFrameId: number | null = null;
  private resizeTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    afterNextRender(() => {
      this.initializeCanvas();
    });
  }

  private initializeCanvas(): void {
    const canvas = this.canvasRef()?.nativeElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }

    this.ctx = ctx;
    this.prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderLoop = (time: number): void => {
      this.animationFrameId = null;
      this.render(time);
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
          this.render(0);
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
      this.render(0);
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

  private resize(canvas: HTMLCanvasElement): void {
    if (!this.ctx) {
      return;
    }

    const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.updateScrollRatio();
    this.scene = createSpaceScene(width, height);
  }

  private updateScrollRatio(): void {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  }

  private render(time: number): void {
    if (!this.ctx || !this.scene) {
      return;
    }

    renderSpaceScene(this.ctx, this.scene, {
      time,
      scrollRatio: this.scrollRatio,
      prefersReducedMotion: this.prefersReducedMotion,
    });
  }
}