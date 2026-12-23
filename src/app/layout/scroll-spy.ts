import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly activeHrefState = signal<string | null>(null);
  readonly activeHref = this.activeHrefState.asReadonly();

  private observer: IntersectionObserver | null = null;
  private visibleIds = new Set<string>();

  observe(sectionIds: readonly string[]): void {
    this.disconnect();

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.visibleIds.add(entry.target.id);
          } else {
            this.visibleIds.delete(entry.target.id);
          }
        }

        // Mantiene el orden real de las secciones en la página
        const activeId = sectionIds.find((id) => this.visibleIds.has(id)) ?? null;
        this.activeHrefState.set(activeId ? `#${activeId}` : null);
      },
      {
        // Banda de lectura debajo del header sticky
        rootMargin: '-15% 0px -55% 0px',
        threshold: 0,
      },
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) {
        this.observer.observe(element);
      }
    }
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.visibleIds.clear();
  }
}