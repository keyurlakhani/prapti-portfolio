import { AfterViewInit, Component, computed, ElementRef, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgtCanvas } from 'angular-three/dom';
import { CATEGORY_LABELS, PROJECTS, projectBySlug, roomForCategory } from '../../data/projects';
import { AtelierRoom, Experience, ROOM_LABELS } from '../../services/experience';
import { ROOM_DOORS } from '../scene/atelier-layout';
import { AtelierScene } from '../scene/atelier-scene';

@Component({
  selector: 'app-atelier',
  imports: [NgtCanvas, AtelierScene, RouterLink],
  templateUrl: './atelier.html',
  styleUrl: './atelier.scss',
})
export class Atelier implements OnInit, AfterViewInit, OnDestroy {
  readonly experience = inject(Experience);
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly onNativeWheel = (event: WheelEvent): void => this.onWheel(event);
  private readonly onNativeTouchMove = (event: TouchEvent): void => this.onTouchMove(event);

  readonly labels = ROOM_LABELS;
  readonly categoryLabels = CATEGORY_LABELS;
  readonly rooms = ROOM_DOORS;
  readonly camera = computed(() => ({
    position: [0, 1.72, 6.15] as [number, number, number],
    fov: this.experience.fov(),
  }));
  readonly dpr = computed((): [number, number] => (this.experience.compact() ? [1, 1.2] : [1, 1.6]));
  readonly shadows = computed(() => !this.experience.compact());
  readonly touch = computed(() => this.experience.compact() || this.experience.coarsePointer());

  readonly hovered = computed(() => {
    const slug = this.experience.hoveredSlug();
    return slug ? projectBySlug(slug) : undefined;
  });

  readonly hoveredRoom = computed(() => {
    const room = this.experience.hoveredRoom();
    return room ? this.rooms.find((item) => item.id === room) : undefined;
  });

  readonly activeRoom = computed(() => {
    const zone = this.experience.zone();
    return zone === 'hall' ? undefined : this.rooms.find((item) => item.id === zone);
  });

  readonly roomProjects = computed(() => {
    const zone = this.experience.zone();
    if (zone === 'hall') {
      return [];
    }
    return PROJECTS.filter((project) => roomForCategory(project.category) === zone);
  });

  ngOnInit(): void {
    document.documentElement.classList.add('atelier-lock');
  }

  ngAfterViewInit(): void {
    const el = this.host.nativeElement;
    el.addEventListener('wheel', this.onNativeWheel, { passive: false });
    el.addEventListener('touchmove', this.onNativeTouchMove, { passive: false });
  }

  ngOnDestroy(): void {
    const el = this.host.nativeElement;
    el.removeEventListener('wheel', this.onNativeWheel);
    el.removeEventListener('touchmove', this.onNativeTouchMove);
    document.documentElement.classList.remove('atelier-lock');
  }

  start(): void {
    this.experience.startExperience();
  }

  enter(room: AtelierRoom): void {
    this.experience.enterRoom(room);
  }

  backToHall(): void {
    this.experience.returnToHall();
  }

  open(slug: string): void {
    void this.router.navigate(['/projects', slug]);
  }

  onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' && this.twoFingerSwipe) {
      return;
    }
    this.updatePointer(event.currentTarget as HTMLElement, event.clientX, event.clientY);
  }

  onTouchStart(event: TouchEvent): void {
    if (event.touches.length >= 2) {
      this.beginTwoFingerSwipe(event);
    }
  }

  onTouchMove(event: TouchEvent): void {
    if (event.touches.length >= 2) {
      event.preventDefault();
      if (!this.twoFingerSwipe) {
        this.beginTwoFingerSwipe(event);
      }
      const point = this.touchMidpoint(event.touches);
      this.swipeLastX = point.x;
      this.swipeLastY = point.y;
      return;
    }
    if (this.twoFingerSwipe) {
      return;
    }
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    this.updatePointer(event.currentTarget as HTMLElement, touch.clientX, touch.clientY);
  }

  onTouchEnd(event: TouchEvent): void {
    if (!this.twoFingerSwipe) {
      return;
    }
    if (event.touches.length >= 2) {
      return;
    }
    this.finishSwipe(this.swipeLastX, this.swipeLastY);
    this.twoFingerSwipe = false;
  }

  onWheel(event: WheelEvent): void {
    if (!this.experience.started()) {
      return;
    }
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!horizontal && Math.abs(event.deltaY) < 2) {
      return;
    }
    event.preventDefault();
    if (!horizontal) {
      return;
    }
    this.wheelDelta += event.deltaX;
    window.clearTimeout(this.wheelIdle);
    this.wheelIdle = window.setTimeout(() => {
      this.wheelDelta = 0;
    }, 180);
    if (Math.abs(this.wheelDelta) < 70 || this.swipeLocked) {
      return;
    }
    this.commitSwipe(this.wheelDelta > 0 ? 1 : -1);
    this.wheelDelta = 0;
  }

  private twoFingerSwipe = false;
  private swipeStartX = 0;
  private swipeStartY = 0;
  private swipeLastX = 0;
  private swipeLastY = 0;
  private wheelDelta = 0;
  private wheelIdle = 0;
  private swipeLocked = false;
  private swipeUnlock = 0;

  private beginTwoFingerSwipe(event: TouchEvent): void {
    const point = this.touchMidpoint(event.touches);
    this.twoFingerSwipe = true;
    this.swipeStartX = point.x;
    this.swipeStartY = point.y;
    this.swipeLastX = point.x;
    this.swipeLastY = point.y;
  }

  private finishSwipe(clientX: number, clientY: number): void {
    const dx = clientX - this.swipeStartX;
    const dy = clientY - this.swipeStartY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) {
      return;
    }
    this.commitSwipe(dx < 0 ? 1 : -1);
  }

  private commitSwipe(direction: -1 | 1): void {
    if (this.swipeLocked) {
      return;
    }
    this.swipeLocked = true;
    this.experience.navigateBySwipe(direction);
    window.clearTimeout(this.swipeUnlock);
    this.swipeUnlock = window.setTimeout(() => {
      this.swipeLocked = false;
    }, 900);
  }

  private touchMidpoint(touches: TouchList): { x: number; y: number } {
    const first = touches[0];
    const second = touches[1] ?? first;
    return {
      x: (first.clientX + second.clientX) / 2,
      y: (first.clientY + second.clientY) / 2,
    };
  }

  private updatePointer(target: HTMLElement, clientX: number, clientY: number): void {
    const rect = target.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.experience.setPointer(x, y);
  }
}
