import { Component } from '@angular/core';
import { SITE } from '../../data/site';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  readonly site = SITE;
}
