import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultWallpaper } from './wallpapers/default-wallpaper/default-wallpaper';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DefaultWallpaper, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('UpdatedMagusPortfolio');
}
