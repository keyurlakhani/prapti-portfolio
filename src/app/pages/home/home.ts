import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectGsap } from '@angular-gsap/core';
import { SITE } from '../../data/site';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  readonly site = SITE;

  constructor() {
    injectGsap(({ gsap }) => {
      gsap.from('.home-copy > *', { y: 28, opacity: 0, stagger: 0.12, duration: 0.9 });
      gsap.from('.home-portrait', { scale: 1.08, opacity: 0, duration: 1.4 });
    });
  }
}
