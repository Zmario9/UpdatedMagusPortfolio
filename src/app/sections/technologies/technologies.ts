import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TECHNOLOGIES_DATA, TechnologyItem } from '../../data/technologies.data';
import { DetailModal } from '../../shared/detail-modal/detail-modal';

@Component({
  selector: 'app-technologies',
  imports: [DetailModal],
  templateUrl: './technologies.html',
  styleUrl: './technologies.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Technologies {
  protected readonly technologies = TECHNOLOGIES_DATA;
  protected readonly selectedTech = signal<TechnologyItem | null>(null);
  protected readonly isExpanded = signal(false);

  protected toggleExpanded(): void {
    this.isExpanded.update((expanded) => !expanded);
  }

  protected openTechnology(tech: TechnologyItem): void {
    this.selectedTech.set(tech);
  }

  protected closeTechnology(): void {
    this.selectedTech.set(null);
  }
}