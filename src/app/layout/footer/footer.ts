import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly author = input('ErMagus / José Manuel Correa Castro');
  readonly tagline = input('BAJO UN CIELO ESTRELLADO // PORTAFOLIO');
  protected readonly currentYear = new Date().getFullYear();
}