import { Injectable, computed, signal } from '@angular/core';
import { ProjectCategory } from '../data/projects';

export type AtelierZone = 'hall' | ProjectCategory;

@Injectable({ providedIn: 'root' })
export class Experience {
  readonly loaded = signal(this.readFlag('pg-atelier-loaded'));
  readonly started = signal(this.readFlag('pg-atelier-started'));
  readonly zone = signal<AtelierZone>('hall');
  readonly hoveredSlug = signal<string | null>(null);
  readonly hoveredRoom = signal<ProjectCategory | null>(null);
  readonly listMode = signal(false);

  readonly reducedMotion = signal(this.detectReducedMotion());
  readonly webgl = signal(this.detectWebgl());
  readonly compact = signal(this.detectCompact());

  readonly useAtelier = computed(
    () => this.webgl() && !this.reducedMotion() && !this.compact() && !this.listMode(),
  );

  markLoaded(): void {
    this.loaded.set(true);
    this.writeFlag('pg-atelier-loaded');
  }

  startExperience(): void {
    this.started.set(true);
    this.zone.set('hall');
    this.hoveredRoom.set(null);
    this.hoveredSlug.set(null);
    this.writeFlag('pg-atelier-started');
  }

  enterRoom(room: ProjectCategory): void {
    this.zone.set(room);
    this.hoveredRoom.set(null);
    this.hoveredSlug.set(null);
  }

  returnToHall(): void {
    this.zone.set('hall');
    this.hoveredRoom.set(null);
    this.hoveredSlug.set(null);
  }

  setZone(zone: AtelierZone): void {
    if (zone === 'hall') {
      this.returnToHall();
      return;
    }
    this.enterRoom(zone);
  }

  refreshViewport(): void {
    this.reducedMotion.set(this.detectReducedMotion());
    this.compact.set(this.detectCompact());
  }

  private readFlag(key: string): boolean {
    try {
      return sessionStorage.getItem(key) === '1';
    } catch {
      return false;
    }
  }

  private writeFlag(key: string): void {
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      // Ignore private-mode storage failures.
    }
  }

  private detectReducedMotion(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private detectCompact(): boolean {
    return typeof window !== 'undefined' && window.innerWidth < 860;
  }

  private detectWebgl(): boolean {
    if (typeof document === 'undefined') {
      return false;
    }
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      return false;
    }
  }
}
