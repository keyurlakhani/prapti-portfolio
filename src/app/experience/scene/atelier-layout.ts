import * as THREE from 'three';
import { AtelierRoom, AtelierZone } from '../../services/experience';

export interface CameraShot {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

export interface RoomDoor {
  id: AtelierRoom;
  chapter: string;
  label: string;
  position: [number, number, number];
  rotation: [number, number, number];
}

export const ROOM_DOORS: RoomDoor[] = [
  {
    id: 'fashion',
    chapter: 'Ch. I',
    label: 'Fashion',
    position: [-3.75, 1.58, -4.16],
    rotation: [0, 0, 0],
  },
  {
    id: 'about',
    chapter: 'Ch. II',
    label: 'About',
    position: [0, 1.58, -4.16],
    rotation: [0, 0, 0],
  },
  {
    id: 'forecasting',
    chapter: 'Ch. III',
    label: 'Forecasting',
    position: [3.75, 1.58, -4.16],
    rotation: [0, 0, 0],
  },
  {
    id: 'marketing',
    chapter: 'Ch. IV',
    label: 'Marketing',
    position: [-6.16, 1.58, -1.85],
    rotation: [0, Math.PI / 2, 0],
  },
  {
    id: 'product',
    chapter: 'Ch. V',
    label: 'Product',
    position: [6.16, 1.58, -1.85],
    rotation: [0, -Math.PI / 2, 0],
  },
];

export const CAMERA_SHOTS: Record<AtelierZone, CameraShot> = {
  hall: {
    position: new THREE.Vector3(0, 1.72, 6.15),
    lookAt: new THREE.Vector3(0, 1.48, -2.1),
  },
  fashion: {
    position: new THREE.Vector3(-3.75, 1.62, -6.2),
    lookAt: new THREE.Vector3(-4.15, 1.68, -12.05),
  },
  about: {
    position: new THREE.Vector3(0, 1.62, -6.15),
    lookAt: new THREE.Vector3(0, 1.72, -12.05),
  },
  forecasting: {
    position: new THREE.Vector3(3.75, 1.62, -6.2),
    lookAt: new THREE.Vector3(4.15, 1.68, -12.05),
  },
  marketing: {
    position: new THREE.Vector3(-8.15, 1.62, -1.85),
    lookAt: new THREE.Vector3(-13.85, 1.68, -1.85),
  },
  product: {
    position: new THREE.Vector3(8.15, 1.62, -1.85),
    lookAt: new THREE.Vector3(13.85, 1.68, -1.85),
  },
};

const HALL = {
  halfW: 6.2,
  back: -4.2,
  front: 6.5,
  height: 4.45,
  doorW: 2.2,
  doorH: 3.18,
};

function material(color: string, roughness = 0.88, metalness = 0.02): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function addBox(
  group: THREE.Group,
  size: [number, number, number],
  position: [number, number, number],
  color: string,
  roughness = 0.88,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, roughness));
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addWallZ(
  group: THREE.Group,
  z: number,
  x0: number,
  x1: number,
  color: string,
  doors: number[] = [],
): void {
  const thickness = 0.18;
  const height = HALL.height;
  const cuts = [...doors].sort((a, b) => a - b);
  let cursor = x0;

  for (const doorX of cuts) {
    const left = doorX - HALL.doorW / 2;
    const right = doorX + HALL.doorW / 2;
    if (left > cursor) {
      addBox(group, [left - cursor, height, thickness], [(cursor + left) / 2, height / 2, z], color);
    }
    addBox(
      group,
      [HALL.doorW, height - HALL.doorH, thickness],
      [doorX, HALL.doorH + (height - HALL.doorH) / 2, z],
      color,
    );
    cursor = right;
  }

  if (x1 > cursor) {
    addBox(group, [x1 - cursor, height, thickness], [(cursor + x1) / 2, height / 2, z], color);
  }
}

function addWallX(
  group: THREE.Group,
  x: number,
  z0: number,
  z1: number,
  color: string,
  doors: number[] = [],
): void {
  const thickness = 0.18;
  const height = HALL.height;
  const cuts = [...doors].sort((a, b) => a - b);
  let cursor = z0;

  for (const doorZ of cuts) {
    const near = doorZ - HALL.doorW / 2;
    const far = doorZ + HALL.doorW / 2;
    if (near > cursor) {
      addBox(group, [thickness, height, near - cursor], [x, height / 2, (cursor + near) / 2], color);
    }
    addBox(
      group,
      [thickness, height - HALL.doorH, HALL.doorW],
      [x, HALL.doorH + (height - HALL.doorH) / 2, doorZ],
      color,
    );
    cursor = far;
  }

  if (z1 > cursor) {
    addBox(group, [thickness, height, z1 - cursor], [x, height / 2, (cursor + z1) / 2], color);
  }
}

function addDoorFrame(
  group: THREE.Group,
  position: [number, number, number],
  rotationY: number,
): void {
  const frame = new THREE.Group();
  frame.position.set(...position);
  frame.rotation.y = rotationY;
  const trim = '#8d6a3d';
  addBox(frame, [0.12, HALL.doorH + 0.12, 0.16], [-HALL.doorW / 2, HALL.doorH / 2, 0], trim, 0.55);
  addBox(frame, [0.12, HALL.doorH + 0.12, 0.16], [HALL.doorW / 2, HALL.doorH / 2, 0], trim, 0.55);
  addBox(frame, [HALL.doorW + 0.24, 0.12, 0.16], [0, HALL.doorH, 0], trim, 0.55);
  group.add(frame);
}

export function buildAtelierArchitecture(): THREE.Group {
  const group = new THREE.Group();
  const plaster = '#cbb8a2';
  const plasterWarm = '#d4c2ad';
  const plasterCool = '#c3b09a';
  const fashionWall = '#d7c4ae';
  const aboutWall = '#e0d0bc';
  const forecastWall = '#cfc0ae';
  const marketingWall = '#c8b49e';
  const productWall = '#d8c8b4';

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(32, 28), material('#3a2a20', 0.84));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(32, 28), material('#efe4d6', 1));
  ceiling.position.y = HALL.height;
  ceiling.rotation.x = Math.PI / 2;
  group.add(ceiling);

  addBox(group, [5.4, 0.03, 3.6], [0, 0.02, 0.6], '#6b2f2a', 0.95);

  addWallZ(group, HALL.back, -HALL.halfW, HALL.halfW, plaster, [-3.75, 0, 3.75]);
  addWallZ(group, HALL.front, -HALL.halfW, HALL.halfW, plasterWarm);
  addWallX(group, -HALL.halfW, HALL.back, HALL.front, plasterCool, [-1.85]);
  addWallX(group, HALL.halfW, HALL.back, HALL.front, plasterWarm, [-1.85]);

  addWallZ(group, -12.35, -6.45, -1.78, fashionWall);
  addWallX(group, -6.45, -12.35, HALL.back, fashionWall);
  addWallX(group, -1.78, -12.35, HALL.back, fashionWall);

  addWallZ(group, -12.35, -1.62, 1.62, aboutWall);
  addWallX(group, -1.62, -12.35, HALL.back, aboutWall);
  addWallX(group, 1.62, -12.35, HALL.back, aboutWall);

  addWallZ(group, -12.35, 1.78, 6.45, forecastWall);
  addWallX(group, 6.45, -12.35, HALL.back, forecastWall);
  addWallX(group, 1.78, -12.35, HALL.back, forecastWall);

  addWallX(group, -14.15, -5.55, 1.85, marketingWall);
  addWallZ(group, -5.55, -14.15, -HALL.halfW, marketingWall);
  addWallZ(group, 1.85, -14.15, -HALL.halfW, marketingWall);

  addWallX(group, 14.15, -5.55, 1.85, productWall);
  addWallZ(group, -5.55, HALL.halfW, 14.15, productWall);
  addWallZ(group, 1.85, HALL.halfW, 14.15, productWall);

  addDoorFrame(group, [-3.75, 0, HALL.back], 0);
  addDoorFrame(group, [0, 0, HALL.back], 0);
  addDoorFrame(group, [3.75, 0, HALL.back], 0);
  addDoorFrame(group, [-HALL.halfW, 0, -1.85], Math.PI / 2);
  addDoorFrame(group, [HALL.halfW, 0, -1.85], Math.PI / 2);

  addBox(group, [1.5, 0.08, 0.62], [-4.15, 0.74, -10.35], '#4a3428', 0.7);
  addBox(group, [1.5, 0.74, 0.62], [-4.15, 0.37, -10.35], '#4a3428', 0.7);
  addBox(group, [1.35, 0.08, 0.58], [4.15, 0.74, -10.35], '#5a4030', 0.68);
  addBox(group, [1.35, 0.74, 0.58], [4.15, 0.37, -10.35], '#5a4030', 0.68);
  addBox(group, [1.1, 0.42, 0.42], [0, 0.21, -10.55], '#6a4a38', 0.62);
  addBox(group, [0.7, 0.9, 1.6], [-12.3, 0.45, -1.85], '#4a3428', 0.7);
  addBox(group, [0.85, 1.05, 0.85], [12.35, 0.52, -1.85], '#d9c3a4', 0.42);

  const windowLight = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8, 2.4),
    new THREE.MeshBasicMaterial({ color: '#ffe7bf' }),
  );
  windowLight.position.set(-6.08, 2.55, 3.6);
  windowLight.rotation.y = Math.PI / 2;
  group.add(windowLight);

  return group;
}
