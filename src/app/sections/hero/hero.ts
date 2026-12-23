import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';

const DEFAULT_ROLES: readonly string[] = ['páginas web', 'videojuegos', 'aplicaciones móviles'];

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private readonly destroyRef = inject(DestroyRef);

  readonly eyebrow = input('ERMAGUS // JOSÉ MANUEL CORREA CASTRO');
  readonly roles = input<readonly string[]>(DEFAULT_ROLES);
  readonly summary = input(
    'Diseño y construyo experiencias digitales atractivas, mantenibles y responsivas para cualquier dispositivo, explorando también el desarrollo móvil y los videojuegos.',
  );

  protected readonly currentRole = signal(DEFAULT_ROLES[0]);

  constructor() {
    afterNextRender(() => {
      this.startTypewriter();
    });
  }

  private startTypewriter(): void {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const words = this.roles();
    if (prefersReducedMotion || words.length <= 1) {
      this.currentRole.set(words[0] ?? '');
      return;
    }

    let roleIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const tick = (): void => {
      const activeWord = words[roleIndex];

      if (isDeleting) {
        charIndex--;
        this.currentRole.set(activeWord.slice(0, charIndex));

        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % words.length;
          timeoutId = setTimeout(tick, 320);
          return;
        }
        timeoutId = setTimeout(tick, 45);
      } else {
        charIndex++;
        this.currentRole.set(activeWord.slice(0, charIndex));

        if (charIndex >= activeWord.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 1900);
          return;
        }
        timeoutId = setTimeout(tick, 75);
      }
    };

    timeoutId = setTimeout(tick, 1900);

    this.destroyRef.onDestroy(() => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    });
  }
}