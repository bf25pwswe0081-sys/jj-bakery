import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Generates a porous baked sponge / crumb bump & roughness texture on an offscreen canvas.
 */
export function getCrumbBumpTexture(seed = 1): THREE.CanvasTexture {
  const key = `crumb-bump-${seed}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#999999';
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random pores for realistic baked crumb
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.4;
    const shade = Math.floor(40 + rand() * 140);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a subtle speckled stoneware ceramic texture for the plate.
 */
export function getStonewareTexture(): THREE.CanvasTexture {
  const key = 'stoneware';
  if (textureCache.has(key)) return textureCache.get(key)!;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7F3EA';
  ctx.fillRect(0, 0, size, size);

  let s = 1337;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.4 + rand() * 1.1;
    ctx.fillStyle = `rgba(90, 72, 58, ${0.06 + rand() * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a torched-meringue gradient texture (pale ivory base -> caramelized amber tip).
 */
export function getTorchedMeringueTexture(): THREE.CanvasTexture {
  const key = 'torched-meringue';
  if (textureCache.has(key)) return textureCache.get(key)!;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0, '#FFFDF9');
  grad.addColorStop(0.55, '#FAF0DD');
  grad.addColorStop(0.82, '#D89B54');
  grad.addColorStop(1, '#7B421A');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}
