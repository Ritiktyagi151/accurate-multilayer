import * as THREE from 'three';

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates a subtle procedural paper-fiber albedo texture in SRGBColorSpace.
 */
export function createPaperAlbedoTexture(
  baseHex: string,
  fleckDensity: number,
  maxAnisotropy: number,
  seed = 42,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(seed);
  const baseColor = new THREE.Color(baseHex);
  const luminance = 0.2126 * baseColor.r + 0.7152 * baseColor.g + 0.0722 * baseColor.b;
  const isDark = luminance < 0.25;

  // Fine organic paper pulp flecks and fibers
  for (let i = 0; i < fleckDensity; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 1.5 + rand() * 5.5;
    const angle = rand() * Math.PI * 2;
    const lighter = rand() > 0.45;
    const alpha = isDark ? 0.06 + rand() * 0.08 : 0.04 + rand() * 0.09;

    ctx.strokeStyle = lighter
      ? `rgba(255, 255, 255, ${alpha})`
      : `rgba(20, 22, 18, ${alpha})`;
    ctx.lineWidth = 0.6 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  // Subtle calendered micro-grain dots
  for (let i = 0; i < Math.floor(fleckDensity * 0.4); i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.5 + rand() * 1.1;
    ctx.fillStyle = isDark
      ? `rgba(255,255,255,${0.03 + rand() * 0.04})`
      : `rgba(30,28,24,${0.03 + rand() * 0.06})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a linear-space bump map for tactile fibrous paper & laminated edges.
 */
export function createPaperBumpTexture(
  maxAnisotropy: number,
  seed = 108,
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(seed);
  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(100 + rand() * 56);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Soft radial contact shadow canvas texture so 3D boards sit grounded cleanly.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(5, 10, 8, 0.65)');
  grad.addColorStop(0.55, 'rgba(5, 10, 8, 0.28)');
  grad.addColorStop(1, 'rgba(5, 10, 8, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
