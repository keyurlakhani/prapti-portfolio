import { Component, HostListener, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Loader } from './layout/loader/loader';
import { Experience } from './services/experience';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Loader],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  readonly experience = inject(Experience);

  ngOnInit(): void {
    this.experience.refreshViewport();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.experience.refreshViewport();
  }
}
