import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const energyVS = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const energyFS = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  varying vec2 vUv;
  void main() {
    float flow = fract(vUv.x * 2.0 - uTime * uSpeed);
    float pulse = smoothstep(0.0, 0.14, flow) * (1.0 - smoothstep(0.14, 0.36, flow));
    vec3 col = mix(vec3(0.22, 0.24, 0.27), vec3(1.0, 0.392, 0.122) * 1.55, pulse);
    gl_FragColor = vec4(col, 0.34 + pulse * 0.66);
  }
`;

function createParametricRibbon(uSeg: number, vSeg: number) {
  const count = (uSeg + 1) * (vSeg + 1);
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const indices: number[] = [];

  let ptr = 0;
  for (let i = 0; i <= uSeg; i++) {
    const u = (i / uSeg) * Math.PI * 2;
    const R = 1.48 + 0.34 * Math.cos(3 * u);
    const twist = 1.5 * u;
    const lift = 0.44 * Math.sin(2 * u);

    for (let j = 0; j <= vSeg; j++) {
      const v = (j / vSeg) * Math.PI * 2;
      const r = 0.26 + 0.12 * Math.cos(2 * v + 3 * u);
      const a = v + twist;
      const x = (R + r * Math.cos(a)) * Math.cos(u);
      const z = (R + r * Math.cos(a)) * Math.sin(u);
      const y = r * Math.sin(a) + lift;

      positions[ptr] = x;
      positions[ptr + 1] = y;
      positions[ptr + 2] = z;
      basePositions[ptr] = x;
      basePositions[ptr + 1] = y;
      basePositions[ptr + 2] = z;
      ptr += 3;
    }
  }

  for (let i = 0; i < uSeg; i++) {
    for (let j = 0; j < vSeg; j++) {
      const a = i * (vSeg + 1) + j;
      const b = (i + 1) * (vSeg + 1) + j;
      const c = (i + 1) * (vSeg + 1) + (j + 1);
      const d = i * (vSeg + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, basePositions };
}

function createEnergyTube(radius: number, tilt: number, seed: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = (i / 64) * Math.PI * 2;
    const r = radius + Math.sin(t * 3 + seed) * 0.16;
    const v = new THREE.Vector3(Math.cos(t) * r, Math.sin(t * 2 + seed) * 0.5, Math.sin(t) * r);
    v.applyAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), tilt);
    pts.push(v);
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, 0.018, 8, true);
}

export default function HeroScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const groupRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const membraneRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const emergeRef = useRef(scrollState.introDone ? 1 : 0);

  const { geo: ribbonGeo, basePositions } = useMemo(
    () => createParametricRibbon(isMobile ? 64 : 124, isMobile ? 18 : 34),
    [isMobile]
  );
  const tubeGeoA = useMemo(() => createEnergyTube(2.3, 0.72, 0), []);
  const tubeGeoB = useMemo(() => createEnergyTube(2.68, -0.88, 1.4), []);
  const energyMatA = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: energyVS,
        fragmentShader: energyFS,
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 }, uSpeed: { value: 0.3 } },
      }),
    []
  );
  const energyMatB = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: energyVS,
        fragmentShader: energyFS,
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 }, uSpeed: { value: 0.22 } },
      }),
    []
  );

  useEffect(() => {
    return () => {
      ribbonGeo.dispose();
      tubeGeoA.dispose();
      tubeGeoB.dispose();
      energyMatA.dispose();
      energyMatB.dispose();
    };
  }, [ribbonGeo, tubeGeoA, tubeGeoB, energyMatA, energyMatB]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 0) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;
    energyMatA.uniforms.uTime.value = t;
    energyMatB.uniforms.uTime.value = t + 2.0;

    if (groupRef.current) {
      const targetEmerge = scrollState.introDone ? 1 : 0.2;
      emergeRef.current += (targetEmerge - emergeRef.current) * Math.min(1, dt * 4.2);
      const baseScale = isMobile ? 0.68 : 1;
      groupRef.current.scale.setScalar(baseScale * (0.72 + 0.28 * emergeRef.current));
      groupRef.current.rotation.y += (scrollState.mouseX * 0.32 + (s - 0.5) * 0.45 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-scrollState.mouseY * 0.18 - groupRef.current.rotation.x) * 0.05;
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.08 + (s - 0.5) * 0.6;
    }

    if (ribbonRef.current) {
      ribbonRef.current.rotation.y += dt * 0.14;
      if (!isMobile) {
        const pos = ribbonGeo.attributes.position as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const wave = 1.0 + Math.sin(bx * 1.6 + by * 2.0 + t * 0.95) * 0.026;
          arr[i] = bx * wave;
          arr[i + 1] = by * wave;
          arr[i + 2] = bz * wave;
        }
        pos.needsUpdate = true;
      }
    }

    if (membraneRef.current) {
      membraneRef.current.rotation.y -= dt * 0.07;
      membraneRef.current.rotation.x += dt * 0.05;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z += dt * 0.11;
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.y += dt * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={isMobile ? [0, 0.2, 0] : [2.05, 0, 0]} scale={isMobile ? 0.68 : 1}>
      <mesh ref={ribbonRef} geometry={ribbonGeo}>
        <meshPhysicalMaterial
          color="#C6CBD1"
          metalness={1.0}
          roughness={0.07}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          envMapIntensity={2.4}
        />
      </mesh>
      <mesh ref={membraneRef}>
        <icosahedronGeometry args={[1.98, 2]} />
        <meshBasicMaterial color="#9BA2AA" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={haloRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[2.9, 0.014, 12, 110]} />
        <meshStandardMaterial color="#9BA2AA" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.56, 0]} />
        <meshPhysicalMaterial color="#181B20" metalness={0.95} roughness={0.18} envMapIntensity={1.8} />
      </mesh>
      <mesh geometry={tubeGeoA} material={energyMatA} />
      <mesh geometry={tubeGeoB} material={energyMatB} />
      <group ref={shardsRef}>
        <mesh position={[2.45, 0.55, 0.35]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#F1F1EF" metalness={0.95} roughness={0.12} />
        </mesh>
        <mesh position={[-2.25, -0.62, 0.72]}>
          <tetrahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
