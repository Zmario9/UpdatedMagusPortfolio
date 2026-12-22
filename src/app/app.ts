import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultWallpaper } from './wallpapers/default-wallpaper/default-wallpaper';
import { Header } from './layout/header/header';
import { MobileNav } from './layout/mobile-nav/mobile-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DefaultWallpaper, Header, MobileNav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('UpdatedMagusPortfolio');
}
