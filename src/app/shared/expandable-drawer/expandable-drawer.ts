import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-expandable-drawer',
  imports: [],
  templateUrl: './expandable-drawer.html',
  styleUrl: './expandable-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpandableDrawer {
  readonly enabled = input(true);
  readonly expandLabel = input('Ver más');
  readonly collapseLabel = input('Ver menos');
  readonly disableOnDesktop = input(false);

  protected readonly isExpanded = signal(false);

  protected toggle(): void {
    this.isExpanded.update((expanded) => !expanded);
  }
}