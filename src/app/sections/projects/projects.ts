import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { PROJECTS_DATA, ProjectFilter, ProjectItem } from '../../data/projects.data';
import { DetailModal } from '../../shared/detail-modal/detail-modal';

interface FilterOption {
  readonly id: ProjectFilter;
  readonly label: string;
  readonly count: number;
}

@Component({
  selector: 'app-projects',
  imports: [DetailModal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('carouselTrack');

  protected readonly activeFilter = signal<ProjectFilter>('all');
  protected readonly selectedProject = signal<ProjectItem | null>(null);

  protected readonly filterOptions: readonly FilterOption[] = [
    { id: 'all', label: 'Todos', count: PROJECTS_DATA.length },
    {
      id: 'web',
      label: 'Páginas web',
      count: PROJECTS_DATA.filter((item) => item.category === 'web').length,
    },
    {
      id: 'game',
      label: 'Juegos',
      count: PROJECTS_DATA.filter((item) => item.category === 'game').length,
    },
  ];

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);
  });

  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
    const track = this.trackRef()?.nativeElement;
    if (track) {
      track.scrollLeft = 0;
    }
  }

  protected scrollCarousel(direction: -1 | 1): void {
    const track = this.trackRef()?.nativeElement;
    if (!track) {
      return;
    }

    const firstCard = track.querySelector<HTMLElement>('article');
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  protected openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }
}