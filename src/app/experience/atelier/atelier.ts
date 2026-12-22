import { Component, computed, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgtCanvas } from 'angular-three/dom';
import { CATEGORY_LABELS, PROJECTS, projectBySlug, roomForCategory } from '../../data/projects';
import { AtelierRoom, Experience, ROOM_LABELS } from '../../services/experience';
import { ROOM_DOORS } from '../scene/atelier-layout';
import { AtelierScene } from '../scene/atelier-scene';

@Component({
  selector: 'app-atelier',
  imports: [NgtCanvas, AtelierScene, RouterLink],
  templateUrl: './atelier.html',
  styleUrl: './atelier.scss',
})
export class Atelier implements OnInit, OnDestroy {
  readonly experience = inject(Experience);
  private readonly router = inject(Router);

  readonly labels = ROOM_LABELS;
  readonly categoryLabels = CATEGORY_LABELS;
  readonly rooms = ROOM_DOORS;
  readonly camera = computed(() => ({
    position: [0, 1.72, 6.15] as [number, number, number],
    fov: this.experience.compact() ? 74 : 64,
  }));
  readonly dpr = computed((): [number, number] => (this.experience.compact() ? [1, 1.2] : [1, 1.6]));
  readonly shadows = computed(() => !this.experience.compact());
  readonly touch = computed(() => this.experience.compact() || this.experience.coarsePointer());

  readonly hovered = computed(() => {
    const slug = this.experience.hoveredSlug();
    return slug ? projectBySlug(slug) : undefined;
  });

  readonly hoveredRoom = computed(() => {
    const room = this.experience.hoveredRoom();
    return room ? this.rooms.find((item) => item.id === room) : undefined;
  });

  readonly activeRoom = computed(() => {
    const zone = this.experience.zone();
    return zone === 'hall' ? undefined : this.rooms.find((item) => item.id === zone);
  });

  readonly roomProjects = computed(() => {
    const zone = this.experience.zone();
    if (zone === 'hall') {
      return [];
    }
    return PROJECTS.filter((project) => roomForCategory(project.category) === zone);
  });

  ngOnInit(): void {
    document.documentElement.classList.add('atelier-lock');
  }

  ngOnDestroy(): void {
    document.documentElement.classList.remove('atelier-lock');
  }

  start(): void {
    this.experience.startExperience();
  }

  enter(room: AtelierRoom): void {
    this.experience.enterRoom(room);
  }

  backToHall(): void {
    this.experience.returnToHall();
  }

  open(slug: string): void {
    void this.router.navigate(['/projects', slug]);
  }

  onPointerMove(event: PointerEvent): void {
    this.updatePointer(event.currentTarget as HTMLElement, event.clientX, event.clientY);
  }

  onTouchMove(event: TouchEvent): void {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    this.updatePointer(event.currentTarget as HTMLElement, touch.clientX, touch.clientY);
  }

  private updatePointer(target: HTMLElement, clientX: number, clientY: number): void {
    const rect = target.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.experience.setPointer(x, y);
  }
}
