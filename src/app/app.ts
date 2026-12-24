import { Component, signal, DestroyRef, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultWallpaper } from './wallpapers/default-wallpaper/default-wallpaper';
import { Header } from './layout/header/header';
import { MobileNav } from './layout/mobile-nav/mobile-nav';
import { DEFAULT_NAV_ITEMS } from './layout/navigation.config';
import { ScrollSpyService } from './layout/scroll-spy';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Projects } from './sections/projects/projects';
import { Technologies } from './sections/technologies/technologies';
import { Certifications } from './sections/certifications/certifications';
import { Contacts } from './sections/contacts/contacts';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    DefaultWallpaper, 
    Header, 
    MobileNav, 
    Hero, 
    About, 
    Projects,
    Technologies,
    Certifications,
    Contacts,
    Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly title = signal('UpdatedMagusPortfolio');
  protected readonly activeHref = this.scrollSpy.activeHref;

  constructor() {
    afterNextRender(() => {
      const sectionIds = [
        'inicio',
        ...DEFAULT_NAV_ITEMS.map((item) => item.href.replace('#', '')),
      ];
      this.scrollSpy.observe(sectionIds);
    });

    this.destroyRef.onDestroy(() => {
      this.scrollSpy.disconnect();
    });
  }

}
