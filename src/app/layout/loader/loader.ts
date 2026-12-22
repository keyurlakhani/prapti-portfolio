import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { injectGsap } from '@angular-gsap/core';
import { Experience } from '../../services/experience';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader implements OnInit, OnDestroy {
  readonly experience = inject(Experience);
  private timeoutId: number | undefined;

  constructor() {
    injectGsap(({ gsap }) => {
      if (this.experience.loaded()) {
        return;
      }
      gsap.from('.loader-mark', { opacity: 0, y: 16, duration: 0.8 });
      gsap.to('.loader', {
        opacity: 0,
        duration: 0.7,
        delay: this.experience.reducedMotion() ? 0.15 : 1.4,
        onComplete: () => this.experience.markLoaded(),
      });
    });
  }

  ngOnInit(): void {
    if (this.experience.loaded() || this.experience.reducedMotion()) {
      this.experience.markLoaded();
      return;
    }
    this.timeoutId = window.setTimeout(() => this.experience.markLoaded(), 2600);
  }

  ngOnDestroy(): void {
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
    }
  }
}
