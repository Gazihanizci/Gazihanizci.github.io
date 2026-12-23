import * as THREE from 'three';

export type ParticleTier = 64 | 128 | 256;

export interface FormationTextures {
  intro: THREE.DataTexture;
  heroCore: THREE.DataTexture;
  storyPath: THREE.DataTexture;
}

function createTargetTexture(size: number, fillFn: (i: number, total: number, out: [number, number, number, number]) => void): THREE.DataTexture {
  const total = size * size;
  const data = new Float32Array(total * 4);
  const out: [number, number, number, number] = [0, 0, 0, 1];

  for (let i = 0; i < total; i++) {
    fillFn(i, total, out);
    const idx = i * 4;
    data[idx] = out[0];
    data[idx + 1] = out[1];
    data[idx + 2] = out[2];
    data[idx + 3] = out[3];
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.FloatType);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

export function buildPhase2Formations(size: number): FormationTextures {
  // 0. Intro: single point of light burst seed
  const intro = createTargetTexture(size, (i, total, out) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 0.04 + ((i * 13) % 100) * 0.0005;
    out[0] = r * Math.sin(phi) * Math.cos(theta);
    out[1] = r * Math.sin(phi) * Math.sin(theta);
    out[2] = r * Math.cos(phi);
    out[3] = 1.0;
  });

  // 1. Hero: Living NEXUS Core + 2 tilted orbital rings + glowing nodal clusters
  const heroCore = createTargetTexture(size, (i, total, out) => {
    const ratio = i / total;
    if (ratio < 0.58) {
      // Dense spherical core
      const idx = i;
      const count = Math.floor(total * 0.58);
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const shell = idx % 5 === 0 ? 1.85 : 1.35 + ((idx % 17) / 17) * 0.35;
      out[0] = shell * Math.sin(phi) * Math.cos(theta);
      out[1] = shell * Math.sin(phi) * Math.sin(theta);
      out[2] = shell * Math.cos(phi);
      out[3] = idx % 9 === 0 ? 1.6 : 1.0; // w > 1.2 marks HDR emissive nodes
    } else if (ratio < 0.8) {
      // Orbital Ring 1 (tilted)
      const t = ((ratio - 0.58) / 0.22) * Math.PI * 2;
      const r = 2.85 + Math.sin(t * 6) * 0.06;
      const x = Math.cos(t) * r;
      const y = Math.sin(t) * r * 0.36;
      const z = Math.sin(t) * r * 0.93;
      out[0] = x;
      out[1] = y;
      out[2] = z;
      out[3] = 1.35;
    } else {
      // Orbital Ring 2 (counter-tilted)
      const t = ((ratio - 0.8) / 0.2) * Math.PI * 2;
      const r = 3.35 + Math.cos(t * 5) * 0.05;
      const x = Math.cos(t) * r * 0.86;
      const y = Math.sin(t) * r * 0.72;
      const z = -Math.cos(t) * r * 0.5;
      out[0] = x;
      out[1] = y;
      out[2] = z;
      out[3] = 1.25;
    }
  });

  // 2. Story: Camera dives INTO core -> unfolds into a light path with milestone stations
  const storyPath = createTargetTexture(size, (i, total, out) => {
    const ratio = i / total;
    const zDepth = -2.0 - ratio * 18.0; // Unfolds along -Z corridor

    // 4 milestone stations along the Story light path
    const stationIdx = Math.floor(ratio * 4);
    const localT = (ratio * 4) % 1;

    if (localT < 0.22) {
      // Glowing milestone ring station
      const ringT = (localT / 0.22) * Math.PI * 2;
      const r = 2.4;
      const stationZ = -3.5 - stationIdx * 4.5;
      out[0] = Math.cos(ringT) * r;
      out[1] = Math.sin(ringT) * r * 0.65;
      out[2] = stationZ;
      out[3] = 1.65;
    } else {
      // Flowing dual light-path ribbons connecting milestones
      const side = i % 2 === 0 ? 1 : -1;
      const wave = Math.sin(zDepth * 0.45) * 1.4;
      out[0] = side * 2.1 + wave + (((i * 7) % 100) / 100 - 0.5) * 0.55;
      out[1] = -1.35 + Math.cos(zDepth * 0.35) * 0.4 + (((i * 13) % 100) / 100 - 0.5) * 0.35;
      out[2] = zDepth;
      out[3] = 1.0;
    }
  });

  return { intro, heroCore, storyPath };
}
