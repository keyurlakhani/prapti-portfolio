import { Injectable, computed, signal } from '@angular/core';
import { ProjectCategory } from '../data/projects';

export type AtelierZone = 'overview' | ProjectCategory;

@Injectable({ providedIn: 'root' })
export class Experience {
  readonly loaded = signal(this.readLoaded());
  readonly zone = signal<AtelierZone>('overview');
  readonly hoveredSlug = signal<string | null>(null);
  readonly listMode = signal(false);

  readonly reducedMotion = signal(this.detectReducedMotion());
  readonly webgl = signal(this.detectWebgl());
  readonly compact = signal(this.detectCompact());

  readonly useAtelier = computed(
    () => this.webgl() && !this.reducedMotion() && !this.compact() && !this.listMode(),
  );

  markLoaded(): void {
    this.loaded.set(true);
    try {
      sessionStorage.setItem('pg-atelier-loaded', '1');
    } catch {
      // Ignore private-mode storage failures.
    }
  }

  private readLoaded(): boolean {
    try {
      return sessionStorage.getItem('pg-atelier-loaded') === '1';
    } catch {
      return false;
    }
  }

  setZone(zone: AtelierZone): void {
    this.zone.set(zone);
  }

  refreshViewport(): void {
    this.reducedMotion.set(this.detectReducedMotion());
    this.compact.set(this.detectCompact());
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
