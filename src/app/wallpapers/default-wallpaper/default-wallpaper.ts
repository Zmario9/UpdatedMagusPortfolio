import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { PC_ZONES, PcAnchorPosition, SpaceSceneState } from './space-scene.models';
import { createSpaceScene, renderSpaceScene } from './space-scene.renderer';

@Component({
  selector: 'app-default-wallpaper',
  imports: [],
  templateUrl: './default-wallpaper.html',
  styleUrl: './default-wallpaper.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefaultWallpaper {
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('spaceCanvas');
  private readonly pcAnchorRefs = viewChildren<ElementRef<HTMLElement>>('pcAnchor');

  protected readonly pcAnchors = signal<PcAnchorPosition[]>([
    { left: 72, top: 14, parallax: 0.24, zoneIndex: 1, spawnScrollY: 0 },
    { left: 8, top: 48, parallax: 0.34, zoneIndex: 2, spawnScrollY: 0 },
    { left: 66, top: 64, parallax: 0.28, zoneIndex: 3, spawnScrollY: 0 },
  ]);

  private ctx: CanvasRenderingContext2D | null = null;
  private scene: SpaceSceneState | null = null;
  private scrollRatio = 0;
  private lastScrollY = 0;
  private pendingScrollDelta = 0;
  private prefersReducedMotion = false;
  private animationFrameId: number | null = null;
  private resizeTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect((onCleanup) => {
      const canvas = this.canvasRef()?.nativeElement;
      if (typeof window === 'undefined' || !canvas) {
        return;
      }

      const cleanup = untracked(() => this.initializeCanvas(canvas));
      if (cleanup) {
        onCleanup(cleanup);
      }
    });
  }

  protected repositionPc(index: number): void {
    if (this.prefersReducedMotion || typeof window === 'undefined') {
      return;
    }

    const current = this.pcAnchors();
    const occupiedZones = new Set(
      current.filter((_, i) => i !== index).map((anchor) => anchor.zoneIndex),
    );
    const availableZones = PC_ZONES.map((_, z) => z).filter((z) => !occupiedZones.has(z));
    const nextZoneIndex =
      availableZones[Math.floor(Math.random() * availableZones.length)] ??
      Math.floor(Math.random() * PC_ZONES.length);

    const zone = PC_ZONES[nextZoneIndex];
    const left = Number((zone.minX + Math.random() * (zone.maxX - zone.minX)).toFixed(1));
    const top = Number((zone.minY + Math.random() * (zone.maxY - zone.minY)).toFixed(1));

    this.pcAnchors.update((anchors) =>
      anchors.map((anchor, i) =>
        i === index
          ? { ...anchor, left, top, zoneIndex: nextZoneIndex, spawnScrollY: window.scrollY }
          : anchor,
      ),
    );

    const anchorEl = this.pcAnchorRefs()[index]?.nativeElement;
    if (anchorEl) {
      anchorEl.style.transform = 'translate3d(0, 0, 0)';
    }
  }

  private initializeCanvas(canvas: HTMLCanvasElement): (() => void) | void {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    this.ctx = ctx;
    this.lastScrollY = window.scrollY;
    this.prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!this.prefersReducedMotion) {
      for (let i = 0; i < this.pcAnchors().length; i++) {
        this.repositionPc(i);
      }
    }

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
      this.updateScrollState();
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

    return () => {
      stopLoop();
      if (this.resizeTimeoutId !== null) {
        clearTimeout(this.resizeTimeoutId);
        this.resizeTimeoutId = null;
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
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

    this.lastScrollY = window.scrollY;
    this.updateScrollState();
    this.scene = createSpaceScene(width, height);
  }

  private updateScrollState(): void {
    const currentY = window.scrollY;
    this.pendingScrollDelta += currentY - this.lastScrollY;
    this.lastScrollY = currentY;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, currentY / maxScroll)) : 0;

    if (!this.prefersReducedMotion) {
      const anchors = this.pcAnchors();
      const refs = this.pcAnchorRefs();
      for (let i = 0; i < refs.length; i++) {
        const anchor = anchors[i];
        if (!anchor) continue;
        const offsetY = -(currentY - anchor.spawnScrollY) * anchor.parallax;
        refs[i].nativeElement.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
      }
    }
  }

  private render(time: number): void {
    if (!this.ctx || !this.scene) {
      return;
    }

    const scrollDelta = this.prefersReducedMotion ? 0 : this.pendingScrollDelta;
    this.pendingScrollDelta = 0;

    renderSpaceScene(this.ctx, this.scene, {
      time,
      scrollRatio: this.scrollRatio,
      scrollDelta,
      prefersReducedMotion: this.prefersReducedMotion,
    });
  }
}