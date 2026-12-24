import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly activeHrefState = signal<string | null>(null);
  readonly activeHref = this.activeHrefState.asReadonly();

  private scrollListener: (() => void) | null = null;
  private resizeListener: (() => void) | null = null;
  private rafId: number | null = null;

  observe(sectionIds: readonly string[]): void {
    this.disconnect();

    if (typeof window === 'undefined') {
      return;
    }

    const computeActive = (): void => {
      this.rafId = null;

      const lastId = sectionIds[sectionIds.length - 1];
      const isAtBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48;

      if (isAtBottom && lastId) {
        this.activeHrefState.set(`#${lastId}`);
        return;
      }

      // Línea de lectura: 35% desde el borde superior (debajo del header sticky)
      const triggerLine = window.innerHeight * 0.35;
      let activeId: string | null = null;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) {
          continue;
        }
        if (element.getBoundingClientRect().top <= triggerLine) {
          activeId = id;
        }
      }

      this.activeHrefState.set(activeId ? `#${activeId}` : null);
    };

    const scheduleUpdate = (): void => {
      if (this.rafId !== null) {
        return;
      }
      this.rafId = window.requestAnimationFrame(computeActive);
    };

    this.scrollListener = scheduleUpdate;
    this.resizeListener = scheduleUpdate;

    window.addEventListener('scroll', this.scrollListener, { passive: true });
    window.addEventListener('resize', this.resizeListener, { passive: true });

    computeActive();
  }

  disconnect(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
      this.scrollListener = null;
    }

    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
      this.resizeListener = null;
    }
  }
}