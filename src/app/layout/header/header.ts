import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface NavItem {
  label: string;
  href: string;
  isHighlighted?: boolean;
}

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly isMobileMenuOpen = signal(false);

  protected readonly navItems: readonly NavItem[] = [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Tecnologías', href: '#tecnologias' },
    { label: 'Mis proyectos', href: '#mis-proyectos' },
    { label: 'Certificaciones', href: '#certificaciones' },
    { label: 'Contactos', href: '#contactos', isHighlighted: true },
  ];

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeMobileMenu();
    }
  }
}