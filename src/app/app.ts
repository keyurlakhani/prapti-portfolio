import { Component, HostListener, inject, OnDestroy, OnInit } from '@angular/core';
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
export class App implements OnInit, OnDestroy {
  readonly experience = inject(Experience);
  private readonly onViewportChange = (): void => this.experience.refreshViewport();

  ngOnInit(): void {
    this.experience.refreshViewport();
    window.visualViewport?.addEventListener('resize', this.onViewportChange);
  }

  ngOnDestroy(): void {
    window.visualViewport?.removeEventListener('resize', this.onViewportChange);
  }

  @HostListener('window:resize')
  @HostListener('window:orientationchange')
  onResize(): void {
    this.experience.refreshViewport();
  }
}
