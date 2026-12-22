import { Injectable, computed, signal } from '@angular/core';
import { AtelierRoom } from '../data/projects';

export type { AtelierRoom };
export type AtelierZone = 'hall' | AtelierRoom;

export const ROOM_CYCLE: AtelierRoom[] = ['fashion', 'marketing'];

export const ROOM_LABELS: Record<AtelierRoom, string> = {
  fashion: 'Fashion Design',
  marketing: 'Direct & Digital Marketing',
};

@Injectable({ providedIn: 'root' })
export class Experience {
  readonly loaded = signal(this.readFlag('pg-atelier-loaded'));
  readonly started = signal(this.readFlag('pg-atelier-started'));
  readonly zone = signal<AtelierZone>('hall');
  readonly hoveredSlug = signal<string | null>(null);
  readonly hoveredRoom = signal<AtelierRoom | null>(null);
  readonly pointer = signal({ x: 0, y: 0 });
  readonly listMode = signal(false);

  readonly reducedMotion = signal(this.detectReducedMotion());
  readonly webgl = signal(this.detectWebgl());
  readonly compact = signal(this.detectCompact());
  readonly coarsePointer = signal(this.detectCoarsePointer());
  readonly viewport = signal(this.readViewport());

  readonly useAtelier = computed(
    () => this.webgl() && !this.reducedMotion() && !this.listMode(),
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

  enterRoom(room: AtelierRoom): void {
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

  setPointer(x: number, y: number): void {
    this.pointer.set({ x, y });
  }

  adjacentRoom(direction: -1 | 1): AtelierRoom {
    const current = this.zone();
    const index = current === 'hall' ? 0 : ROOM_CYCLE.indexOf(current);
    const next = (index + direction + ROOM_CYCLE.length) % ROOM_CYCLE.length;
    return ROOM_CYCLE[next];
  }

  navigateBySwipe(direction: -1 | 1): void {
    if (!this.started() || this.listMode()) {
      return;
    }
    if (this.zone() === 'hall') {
      this.enterRoom(direction < 0 ? 'fashion' : 'marketing');
      return;
    }
    this.enterRoom(this.adjacentRoom(direction));
  }

  refreshViewport(): void {
    this.reducedMotion.set(this.detectReducedMotion());
    this.compact.set(this.detectCompact());
    this.coarsePointer.set(this.detectCoarsePointer());
    this.viewport.set(this.readViewport());
  }

  fov(): number {
    const { width, aspect } = this.viewport();
    if (width < 860) {
      return aspect < 0.85 ? 88 : 76;
    }
    if (aspect < 1.15) {
      return 70;
    }
    if (aspect > 1.9) {
      return 58;
    }
    return 64;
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

  private readViewport(): { width: number; height: number; aspect: number } {
    if (typeof window === 'undefined') {
      return { width: 1440, height: 900, aspect: 1.6 };
    }
    const width = window.visualViewport?.width ?? window.innerWidth;
    const height = window.visualViewport?.height ?? window.innerHeight;
    return { width, height, aspect: width / Math.max(height, 1) };
  }

  private detectCompact(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }
    return this.readViewport().width < 860;
  }

  private detectCoarsePointer(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  }

  private detectWebgl(): boolean {
    if (typeof document === 'undefined') {
      return false;
    }
    try {
      const canvas = document.createElement('canvas');
      return Boolean(
        canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'),
      );
    } catch {
      return false;
    }
  }
}
