import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { DEFAULT_NAV_ITEMS, NavItem } from '../navigation.config';

@Component({
  selector: 'app-mobile-nav',
  imports: [],
  templateUrl: './mobile-nav.html',
  styleUrl: './mobile-nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class MobileNav {
  readonly navItems = input<readonly NavItem[]>(DEFAULT_NAV_ITEMS);
  protected readonly isOpen = signal(false);
  readonly activeHref = input<string | null>(null);

  protected toggleMenu(): void {
    this.isOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.isOpen.set(false);
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeMenu();
    }
  }
}