import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_LABELS, PROJECTS, ProjectCategory } from '../../data/projects';
import { Experience } from '../../services/experience';
import { Atelier } from '../../experience/atelier/atelier';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, Atelier],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsPage {
  readonly experience = inject(Experience);
  readonly projects = PROJECTS;
  readonly labels = CATEGORY_LABELS;
  readonly categories: ProjectCategory[] = ['fashion', 'marketing', 'product', 'forecasting'];

  grouped(category: ProjectCategory) {
    return this.projects.filter((project) => project.category === category);
  }
}
