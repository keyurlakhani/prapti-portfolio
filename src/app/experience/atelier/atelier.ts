import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgtCanvas } from 'angular-three/dom';
import { CATEGORY_LABELS, PROJECTS, projectBySlug } from '../../data/projects';
import { AtelierZone, Experience } from '../../services/experience';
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
  readonly zones: { id: AtelierZone; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'product', label: 'Product' },
    { id: 'forecasting', label: 'Forecasting' },
  ];

  readonly hovered = computed(() => {
    const slug = this.experience.hoveredSlug();
    return slug ? projectBySlug(slug) : undefined;
  });

  readonly zoneProjects = computed(() => {
    const zone = this.experience.zone();
    if (zone === 'overview') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === zone);
  });

  open(slug: string): void {
    void this.router.navigate(['/projects', slug]);
  }
}
