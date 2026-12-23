import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function createParametricChromeRibbon(uSeg: number, vSeg: number) {
  const vertexCount = (uSeg + 1) * (vSeg + 1);
  const positions = new Float32Array(vertexCount * 3);
  const basePositions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices: number[] = [];

  let ptr = 0;
  let uvPtr = 0;

  for (let i = 0; i <= uSeg; i++) {
    const u = (i / uSeg) * Math.PI * 2;
    const R = 1.48 + 0.32 * Math.cos(3 * u);
    const twist = 1.5 * u;
    const verticalWave = 0.42 * Math.sin(2 * u);

    for (let j = 0; j <= vSeg; j++) {
      const v = (j / vSeg) * Math.PI * 2;
      const r = 0.27 + 0.13 * Math.cos(2 * v + 3 * u);
      const angle = v + twist;

      const x = (R + r * Math.cos(angle)) * Math.cos(u);
      const z = (R + r * Math.cos(angle)) * Math.sin(u);
      const y = r * Math.sin(angle) + verticalWave;

      positions[ptr] = x;
      positions[ptr + 1] = y;
      positions[ptr + 2] = z;

      basePositions[ptr] = x;
      basePositions[ptr + 1] = y;
      basePositions[ptr + 2] = z;

      uvs[uvPtr] = i / uSeg;
      uvs[uvPtr + 1] = j / vSeg;

      ptr += 3;
      uvPtr += 2;
    }
  }

  for (let i = 0; i < uSeg; i++) {
    for (let j = 0; j < vSeg; j++) {
      const a = i * (vSeg + 1) + j;
      const b = (i + 1) * (vSeg + 1) + j;
      const c = (i + 1) * (vSeg + 1) + (j + 1);
      const d = i * (vSeg + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  return { geo, basePositions };
}

function ChromeSculpture({
  mouseRef,
  isMobile,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const { geo: ribbonGeo, basePositions } = useMemo(
    () => createParametricChromeRibbon(isMobile ? 72 : 136, isMobile ? 22 : 38),
    [isMobile]
  );

  useEffect(() => {
    return () => {
      ribbonGeo.dispose();
    };
  }, [ribbonGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetRotY = mouseRef.current.x * 0.25;
      const targetRotX = -mouseRef.current.y * 0.16;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.06;
    }

    if (ribbonRef.current) {
      ribbonRef.current.rotation.y += dt * 0.12;
      ribbonRef.current.rotation.z = Math.sin(t * 0.25) * 0.06;

      // Subtle continuous liquid-chrome deformation on desktop
      if (!isMobile) {
        const posAttr = ribbonGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const ripple = 1.0 + Math.sin(bx * 1.8 + by * 2.1 + t * 0.85) * 0.025;
          arr[i] = bx * ripple;
          arr[i + 1] = by * ripple;
          arr[i + 2] = bz * ripple;
        }
        posAttr.needsUpdate = true;
      }
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.18;
      coreRef.current.rotation.x += dt * 0.09;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.07;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * 0.06;
    }
  });

  return (
    <group
      ref={groupRef}
      position={isMobile ? [0, 0.25, 0] : [2.15, -0.05, 0]}
      scale={isMobile ? 0.68 : 1.0}
    >
      {/* Primary Parametric Liquid Chrome Ribbon */}
      <mesh ref={ribbonRef} geometry={ribbonGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#DDE0E4"
          metalness={1.0}
          roughness={0.07}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={1.0}
          envMapIntensity={2.1}
        />
      </mesh>

      {/* Suspended Dark Titanium Faceted Core */}
      <mesh ref={coreRef} castShadow>
        <octahedronGeometry args={[0.56, 0]} />
        <meshPhysicalMaterial
          color="#171A1F"
          metalness={0.92}
          roughness={0.28}
          clearcoat={0.5}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Intersecting Brushed Steel Architectural Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[2.38, 0.015, 16, 128]} />
        <meshStandardMaterial color="#C6CBD1" metalness={0.96} roughness={0.22} />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.5, 0.25]}>
        <torusGeometry args={[2.76, 0.01, 16, 128]} />
        <meshStandardMaterial color="#737B85" metalness={0.92} roughness={0.34} />
      </mesh>

      {/* Gallery Plinth Disc */}
      <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.4, 64]} />
        <meshStandardMaterial color="#0D1014" metalness={0.85} roughness={0.36} />
      </mesh>
    </group>
  );
}

export default function ChromeMonument() {
  const reduced = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [paused, setPaused] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('mousemove', onMouse, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  const fallback = (
    <div
      className="pointer-events-none absolute inset-0 z-0 chrome-vignette"
      aria-hidden="true"
    />
  );

  if (reduced || contextLost) return fallback;

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          frameloop={paused ? 'never' : 'always'}
          camera={{ position: [0, 0.2, 8.2], fov: 40, near: 0.1, far: 60 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.08;
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <fogExp2 attach="fog" args={['#080A0D', 0.036]} />
          <ambientLight intensity={0.22} color="#171A1F" />
          <directionalLight
            position={[5.5, 7, 5]}
            intensity={2.6}
            color="#F1F2F0"
            castShadow={!isMobile}
          />
          <directionalLight position={[-6, -2, -4]} intensity={1.2} color="#737B85" />
          <pointLight position={[2.2, 2.8, 3.8]} intensity={1.5} distance={14} color="#DDE0E4" />

          {/* Monochromatic Studio Environment for Polished Chrome Reflections */}
          <Environment resolution={isMobile ? 128 : 256}>
            <group rotation={[-Math.PI / 3, 0, 0.8]}>
              <Lightformer
                form="rect"
                intensity={3.2}
                color="#F1F2F0"
                position={[0, 6, -4]}
                scale={[12, 2.2, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#C6CBD1"
                position={[-6, 2, 3]}
                scale={[7, 1.4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.2}
                color="#737B85"
                position={[6, -2, 2]}
                scale={[6, 2, 1]}
              />
              <Lightformer
                form="ring"
                intensity={0.9}
                color="#DDE0E4"
                position={[0, -5, 0]}
                scale={5}
              />
            </group>
          </Environment>

          <ChromeSculpture mouseRef={mouseRef} isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
