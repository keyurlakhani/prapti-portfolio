import {
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  effect,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  beforeRender,
  extend,
  injectStore,
  loaderResource,
  NgtArgs,
} from 'angular-three';
import { NgtpBloom, NgtpEffectComposer, NgtpVignette } from 'angular-three-postprocessing';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { PROJECTS, Project, ProjectCategory, projectsByCategory } from '../../data/projects';
import { SITE } from '../../data/site';
import { AtelierRoom, Experience } from '../../services/experience';
import { CAMERA_SHOTS, ROOM_DOORS, buildAtelierArchitecture } from './atelier-layout';

extend(THREE);

interface FramePlacement {
  project: Project;
  room: ProjectCategory;
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
}

@Component({
  selector: 'app-atelier-scene',
  imports: [NgtArgs, NgtpEffectComposer, NgtpBloom, NgtpVignette],
  templateUrl: './atelier-scene.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AtelierScene {
  readonly Math = Math;
  readonly doors = ROOM_DOORS;
  readonly aboutPortrait = SITE.aboutPortrait;
  readonly experience = inject(Experience);
  private readonly store = injectStore();
  private readonly router = inject(Router);
  private readonly cameraPos = CAMERA_SHOTS.hall.position.clone();
  private readonly lookAt = CAMERA_SHOTS.hall.lookAt.clone();
  private readonly lookTarget = CAMERA_SHOTS.hall.lookAt.clone();
  private flying = false;
  private hoverRoomSince = 0;
  private edgeDir: -1 | 0 | 1 = 0;
  private edgeSince = 0;
  private edgeArmed = true;

  readonly architecture = buildAtelierArchitecture();
  readonly frames = computed(() => this.buildFrames());
  readonly dust = this.createDust();

  readonly textures = loaderResource(
    () => THREE.TextureLoader,
    (): Record<string, string> => ({
      ...Object.fromEntries(PROJECTS.map((project) => [project.slug, project.cover])),
      about: SITE.aboutPortrait,
    }),
    {
      onLoad: (maps) => {
        Object.values(maps).forEach((texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = 8;
        });
      },
    },
  );

  constructor() {
    effect(() => {
      const zone = this.experience.started() ? this.experience.zone() : 'hall';
      this.flyTo(zone);
    });

    beforeRender(() => {
      const camera = this.store.camera();
      this.applyMouseLook();
      this.maybeSwitchRooms();
      camera.position.copy(this.cameraPos);
      if (!this.flying && this.experience.started()) {
        const t = performance.now() * 0.00016;
        camera.position.x += Math.sin(t) * 0.05;
        camera.position.y += Math.sin(t * 0.7) * 0.015;
      }
      this.lookAt.lerp(this.lookTarget, this.flying ? 1 : 0.08);
      camera.lookAt(this.lookAt);
      this.dust.rotation.y += 0.0007;
      this.syncCursor();
    });
  }

  hoverRoom(room: AtelierRoom | null): void {
    if (this.experience.zone() !== 'hall') {
      return;
    }
    this.experience.hoveredRoom.set(room);
    this.experience.hoveredSlug.set(null);
    this.hoverRoomSince = room ? performance.now() : 0;
  }

  enterRoom(room: AtelierRoom, event?: { stopPropagation?: () => void }): void {
    event?.stopPropagation?.();
    if (!this.experience.started()) {
      return;
    }
    this.experience.enterRoom(room);
  }

  hover(slug: string | null): void {
    this.experience.hoveredSlug.set(slug);
  }

  open(slug: string, event?: { stopPropagation?: () => void }): void {
    event?.stopPropagation?.();
    void this.router.navigate(['/projects', slug]);
  }

  isHovered(slug: string): boolean {
    return this.experience.hoveredSlug() === slug;
  }

  isRoomHovered(room: AtelierRoom): boolean {
    return this.experience.hoveredRoom() === room;
  }

  canEnterRooms(): boolean {
    return this.experience.started() && this.experience.zone() === 'hall';
  }

  canOpenWorks(room: ProjectCategory): boolean {
    return this.experience.started() && this.experience.zone() === room;
  }

  private flyTo(zone: keyof typeof CAMERA_SHOTS): void {
    const shot = CAMERA_SHOTS[zone];
    this.flying = true;
    this.hoverRoomSince = 0;
    this.edgeDir = 0;
    this.edgeArmed = false;
    gsap.killTweensOf(this.cameraPos);
    gsap.killTweensOf(this.lookTarget);
    const duration = this.experience.reducedMotion() ? 0.01 : 3.25;
    gsap.to(this.cameraPos, {
      x: shot.position.x,
      y: shot.position.y,
      z: shot.position.z,
      duration,
      ease: 'power1.inOut',
      onComplete: () => {
        this.flying = false;
      },
    });
    gsap.to(this.lookTarget, {
      x: shot.lookAt.x,
      y: shot.lookAt.y,
      z: shot.lookAt.z,
      duration,
      ease: 'power1.inOut',
    });
  }

  private applyMouseLook(): void {
    if (this.flying || !this.experience.started()) {
      return;
    }
    const zone = this.experience.zone();
    const shot = CAMERA_SHOTS[zone];
    const pointer = this.experience.pointer();
    const yaw = zone === 'hall' ? 1.15 : 0.55;
    const pitch = zone === 'hall' ? 0.38 : 0.22;
    this.lookTarget.set(
      shot.lookAt.x + pointer.x * yaw,
      shot.lookAt.y + pointer.y * pitch,
      shot.lookAt.z,
    );
  }

  private maybeSwitchRooms(): void {
    if (this.flying || !this.experience.started()) {
      return;
    }

    const now = performance.now();
    const zone = this.experience.zone();
    const hovered = this.experience.hoveredRoom();

    const touchNav = this.experience.compact() || this.experience.coarsePointer();

    if (
      !touchNav &&
      zone === 'hall' &&
      hovered &&
      this.hoverRoomSince &&
      now - this.hoverRoomSince > 780
    ) {
      this.experience.enterRoom(hovered);
      return;
    }

    if (zone === 'hall' || touchNav) {
      this.edgeDir = 0;
      return;
    }

    const pointerX = this.experience.pointer().x;
    if (Math.abs(pointerX) < 0.45) {
      this.edgeArmed = true;
    }
    const nextDir: -1 | 0 | 1 = pointerX <= -0.86 ? -1 : pointerX >= 0.86 ? 1 : 0;
    if (!this.edgeArmed || nextDir === 0) {
      this.edgeDir = 0;
      return;
    }
    if (this.edgeDir !== nextDir) {
      this.edgeDir = nextDir;
      this.edgeSince = now;
      return;
    }
    if (now - this.edgeSince > 620) {
      this.edgeArmed = false;
      this.experience.enterRoom(this.experience.adjacentRoom(nextDir));
    }
  }

  private syncCursor(): void {
    const canvas = this.store.gl()?.domElement;
    if (!canvas) {
      return;
    }
    const hovering =
      Boolean(this.experience.hoveredRoom()) || Boolean(this.experience.hoveredSlug());
    canvas.style.cursor = hovering ? 'pointer' : 'default';
  }

  private buildFrames(): FramePlacement[] {
    const fashion = projectsByCategory('fashion').map((project, index) => ({
      project,
      room: 'fashion' as const,
      position: [-5.85 + index * 1.12, 1.82, -12.12] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      size: [0.96, 1.34] as [number, number],
    }));
    const forecasting = projectsByCategory('forecasting').map((project, index) => ({
      project,
      room: 'forecasting' as const,
      position: [3.15 + index * 1.85, 1.85, -12.12] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      size: [1.42, 1.9] as [number, number],
    }));
    const marketing = projectsByCategory('marketing').map((project, index) => ({
      project,
      room: 'marketing' as const,
      position: [-13.92, 1.82, -4.25 + index * 1.6] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
      size: [1.28, 1.74] as [number, number],
    }));
    const product = projectsByCategory('product').map((project) => ({
      project,
      room: 'product' as const,
      position: [13.92, 1.88, -1.85] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number],
      size: [1.7, 2.2] as [number, number],
    }));
    return [...fashion, ...marketing, ...product, ...forecasting];
  }

  private createDust(): THREE.Points {
    const count = 320;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = Math.random() * 4.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: '#f0d7b0',
      size: 0.03,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    return new THREE.Points(geometry, material);
  }
}
