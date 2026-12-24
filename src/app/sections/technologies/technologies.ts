import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TECHNOLOGIES_DATA, TechnologyItem } from '../../data/technologies.data';
import { DetailModal } from '../../shared/detail-modal/detail-modal';
import { ExpandableDrawer } from '../../shared/expandable-drawer/expandable-drawer';

@Component({
  selector: 'app-technologies',
  imports: [DetailModal, ExpandableDrawer],
  templateUrl: './technologies.html',
  styleUrl: './technologies.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Technologies {
  protected readonly technologies = TECHNOLOGIES_DATA;
  protected readonly selectedTech = signal<TechnologyItem | null>(null);

  protected openTechnology(tech: TechnologyItem): void {
    this.selectedTech.set(tech);
  }

  protected closeTechnology(): void {
    this.selectedTech.set(null);
  }
}