import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';

let nextModalId = 0;
@Component({
  selector: 'app-detail-modal',
  imports: [],
  templateUrl: './detail-modal.html',
  styleUrl: './detail-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class DetailModal {
  readonly isOpen = input(false);
  readonly eyebrow = input('');
  readonly title = input('');
  readonly closed = output<void>();
  protected readonly titleId = `detail-modal-title-${++nextModalId}`;

  constructor() {
    // Bloquea el scroll de la página mientras el modal está abierto (seguro para SSR)
    effect((onCleanup) => {
      if (typeof document === 'undefined') {
        return;
      }

      if (this.isOpen()) {
        document.body.style.overflow = 'hidden';
        onCleanup(() => {
          document.body.style.overflow = '';
        });
      }
    });
  }

  protected close(): void {
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  protected onEscape(): void {
    if (this.isOpen()) {
      this.close();
    }
  }
}