import {
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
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
import * as THREE from 'three';
import { PROJECTS, Project, projectsByCategory } from '../../data/projects';
import { AtelierZone, Experience } from '../../services/experience';

extend(THREE);

interface FramePlacement {
  project: Project;
  position: [number, number, number];
  rotation: [number, number, number];
}

const ZONE_CAMERA: Record<AtelierZone, { position: THREE.Vector3; lookAt: THREE.Vector3 }> = {
  overview: {
    position: new THREE.Vector3(0, 2.15, 9.1),
    lookAt: new THREE.Vector3(0, 1.7, -1.5),
  },
  fashion: {
    position: new THREE.Vector3(0, 2.05, 2.4),
    lookAt: new THREE.Vector3(0, 2.1, -7.2),
  },
  marketing: {
    position: new THREE.Vector3(-3.4, 2.0, 2.6),
    lookAt: new THREE.Vector3(-8.4, 2.0, 0.2),
  },
  product: {
    position: new THREE.Vector3(3.2, 1.9, 2.8),
    lookAt: new THREE.Vector3(8.2, 1.7, 0.4),
  },
  forecasting: {
    position: new THREE.Vector3(2.6, 2.05, -1.4),
    lookAt: new THREE.Vector3(7.4, 2.15, -6.6),
  },
};

@Component({
  selector: 'app-atelier-scene',
  imports: [NgtArgs, NgtpEffectComposer, NgtpBloom, NgtpVignette],
  templateUrl: './atelier-scene.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AtelierScene {
  readonly Math = Math;
  private readonly store = injectStore();
  private readonly experience = inject(Experience);
  private readonly router = inject(Router);
  private readonly lookAt = new THREE.Vector3();

  readonly frames = computed(() => this.buildFrames());
  readonly dust = this.createDust();

  readonly textures = loaderResource(
    () => THREE.TextureLoader,
    () => Object.fromEntries(PROJECTS.map((project) => [project.slug, project.cover])),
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
    beforeRender(() => {
      const camera = this.store.camera();
      const target = ZONE_CAMERA[this.experience.zone()];
      camera.position.lerp(target.position, 0.045);
      this.lookAt.lerp(target.lookAt, 0.06);
      camera.lookAt(this.lookAt);
      this.dust.rotation.y += 0.0007;
    });
  }

  textureFor(slug: string): THREE.Texture | undefined {
    return this.textures.value()?.[slug];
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

  private buildFrames(): FramePlacement[] {
    const fashion = projectsByCategory('fashion').map((project, index) => ({
      project,
      position: [-3.3 + index * 2.2, 2.35, -7.35] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
    }));
    const marketing = projectsByCategory('marketing').map((project, index) => ({
      project,
      position: [-8.35, 2.15, -2.4 + index * 1.7] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
    }));
    const product = projectsByCategory('product').map((project) => ({
      project,
      position: [8.35, 2.05, 0.3] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number],
    }));
    const forecasting = projectsByCategory('forecasting').map((project, index) => ({
      project,
      position: [5.4 + index * 2.1, 2.3, -7.35] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
    }));
    return [...fashion, ...marketing, ...product, ...forecasting];
  }

  private createDust(): THREE.Points {
    const count = 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = Math.random() * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: '#f0d7b0',
      size: 0.035,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    return new THREE.Points(geometry, material);
  }
}
