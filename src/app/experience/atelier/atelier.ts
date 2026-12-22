import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgtCanvas } from 'angular-three/dom';
import { CATEGORY_LABELS, PROJECTS, ProjectCategory, projectBySlug } from '../../data/projects';
import { Experience } from '../../services/experience';
import { ROOM_DOORS } from '../scene/atelier-layout';
import { AtelierScene } from '../scene/atelier-scene';

@Component({
  selector: 'app-atelier',
  imports: [NgtCanvas, AtelierScene, RouterLink],
  templateUrl: './atelier.html',
  styleUrl: './atelier.scss',
})
export class Atelier {
  readonly experience = inject(Experience);
  private readonly router = inject(Router);

  readonly labels = CATEGORY_LABELS;
  readonly rooms = ROOM_DOORS;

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
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === zone);
  });

  start(): void {
    this.experience.startExperience();
  }

  enter(room: ProjectCategory): void {
    this.experience.enterRoom(room);
  }

  backToHall(): void {
    this.experience.returnToHall();
  }

  open(slug: string): void {
    void this.router.navigate(['/projects', slug]);
  }
}
