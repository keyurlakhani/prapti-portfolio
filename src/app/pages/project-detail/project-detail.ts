import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CATEGORY_LABELS, projectBySlug, PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly labels = CATEGORY_LABELS;
  readonly project = computed(() => projectBySlug(this.slug()));
  readonly next = computed(() => {
    const current = this.project();
    if (!current) {
      return PROJECTS[0];
    }
    const index = PROJECTS.findIndex((item) => item.slug === current.slug);
    return PROJECTS[(index + 1) % PROJECTS.length];
  });
}
