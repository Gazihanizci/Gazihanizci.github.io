import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const monolithSpecs = [
  { pos: [-3.4, 1.1, -1.2] as [number, number, number], size: [0.42, 2.5, 0.42] as [number, number, number], phase: 0.2 },
  { pos: [-2.3, -0.9, -0.6] as [number, number, number], size: [0.55, 1.9, 0.35] as [number, number, number], phase: 1.4 },
  { pos: [2.8, 1.35, -1.4] as [number, number, number], size: [0.36, 2.2, 0.36] as [number, number, number], phase: 2.3 },
  { pos: [3.6, -0.8, -0.8] as [number, number, number], size: [0.48, 2.7, 0.42] as [number, number, number], phase: 3.1 },
  { pos: [-1.1, 1.8, -2.1] as [number, number, number], size: [0.28, 1.6, 0.28] as [number, number, number], phase: 4.0 },
  { pos: [1.4, -1.7, -1.9] as [number, number, number], size: [0.32, 1.8, 0.32] as [number, number, number], phase: 5.2 },
];

export default function AboutScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const rootRef = useRef<THREE.Group>(null);
  const gimbalARef = useRef<THREE.Mesh>(null);
  const gimbalBRef = useRef<THREE.Mesh>(null);
  const gimbalCRef = useRef<THREE.Mesh>(null);
  const coreCageRef = useRef<THREE.Mesh>(null);
  const monolithRefs = useRef<(THREE.Mesh | null)[]>([]);
  const tracerRef = useRef<THREE.Mesh>(null);

  const energyCurve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(a) * 3.15,
          Math.sin(a * 2) * 0.65,
          Math.sin(a) * 2.2
        )
      );
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }, []);

  const arcGeo = useMemo(
    () => new THREE.TubeGeometry(energyCurve, 120, 0.022, 8, true),
    [energyCurve]
  );

  useEffect(() => () => arcGeo.dispose(), [arcGeo]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 1) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (rootRef.current) {
      rootRef.current.rotation.y += (scrollState.mouseX * 0.25 + (s - 0.5) * 0.5 - rootRef.current.rotation.y) * 0.04;
      rootRef.current.rotation.x += (-scrollState.mouseY * 0.16 - rootRef.current.rotation.x) * 0.04;
    }

    if (gimbalARef.current) {
      gimbalARef.current.rotation.z += dt * 0.22;
      gimbalARef.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.12;
    }
    if (gimbalBRef.current) {
      gimbalBRef.current.rotation.y -= dt * 0.28;
      gimbalBRef.current.rotation.z += dt * 0.1;
    }
    if (gimbalCRef.current) {
      gimbalCRef.current.rotation.x += dt * 0.18;
      gimbalCRef.current.rotation.y += dt * 0.15;
    }
    if (coreCageRef.current) {
      coreCageRef.current.rotation.y -= dt * 0.2;
      coreCageRef.current.rotation.z = Math.sin(t * 0.35) * 0.2;
    }

    monolithRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const spec = monolithSpecs[i];
      mesh.position.y = spec.pos[1] + Math.sin(t * 0.8 + spec.phase) * 0.28;
      mesh.rotation.y = t * 0.14 + spec.phase;
    });

    if (tracerRef.current) {
      const u = (t * 0.16) % 1;
      energyCurve.getPointAt(u, tracerRef.current.position);
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, -1.2]} scale={isMobile ? 0.72 : 1}>
      {/* Central Gimbal Calibration Rings */}
      <mesh ref={gimbalARef}>
        <torusGeometry args={[2.35, 0.036, 16, 110]} />
        <meshPhysicalMaterial color="#C6CBD1" metalness={0.98} roughness={0.14} clearcoat={0.8} envMapIntensity={2} />
      </mesh>
      <mesh ref={gimbalBRef}>
        <torusGeometry args={[1.85, 0.024, 14, 96]} />
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.75} roughness={0.2} />
      </mesh>
      <mesh ref={gimbalCRef}>
        <torusGeometry args={[1.38, 0.028, 12, 84]} />
        <meshStandardMaterial color="#9BA2AA" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* Wireframe Geometric Core & Solid Architectural Nucleus */}
      <mesh ref={coreCageRef}>
        <cylinderGeometry args={[0.92, 0.92, 2.2, 6, 3]} />
        <meshStandardMaterial color="#B8BDC3" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[0.45, 0.5, 0.2]}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshPhysicalMaterial color="#25292D" metalness={0.96} roughness={0.16} clearcoat={0.9} envMapIntensity={2} />
      </mesh>

      {/* Flowing Orange Light Path & Traveling Signal Node */}
      <mesh geometry={arcGeo}>
        <meshStandardMaterial color="#FF641F" emissive="#C84412" emissiveIntensity={0.55} transparent opacity={0.65} />
      </mesh>
      <mesh ref={tracerRef}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshBasicMaterial color="#FF641F" />
      </mesh>

      {/* Floating Metallic Architectural Monolith Columns */}
      {monolithSpecs.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            monolithRefs.current[idx] = el;
          }}
          position={spec.pos}
        >
          <boxGeometry args={spec.size} />
          <meshPhysicalMaterial
            color={idx % 2 === 0 ? '#2A2F36' : '#8A9199'}
            metalness={0.92}
            roughness={0.22}
            clearcoat={0.5}
            envMapIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}
