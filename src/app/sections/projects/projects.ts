import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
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
  private readonly destroyRef = inject(DestroyRef);
  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('carouselTrack');

  protected readonly activeFilter = signal<ProjectFilter>('all');
  protected readonly selectedProject = signal<ProjectItem | null>(null);
  protected readonly canScrollLeft = signal(false);
  protected readonly canScrollRight = signal(false);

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

  constructor() {
    afterNextRender(() => {
      this.updateScrollEdges();
      const handleResize = (): void => this.updateScrollEdges();
      window.addEventListener('resize', handleResize, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('resize', handleResize);
      });
    });
  }

  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
    const track = this.trackRef()?.nativeElement;
    if (track) {
      track.scrollLeft = 0;
    }
    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(() => this.updateScrollEdges());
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

  protected updateScrollEdges(): void {
    const track = this.trackRef()?.nativeElement;
    if (!track) {
      return;
    }

    const maxScroll = track.scrollWidth - track.clientWidth;
    this.canScrollLeft.set(track.scrollLeft > 28);
    this.canScrollRight.set(maxScroll - track.scrollLeft > 28);
  }

  protected openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }
}