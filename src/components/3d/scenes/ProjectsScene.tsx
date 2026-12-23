import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const artifactPositions: [number, number, number][] = [
  [-3.2, 1.5, -1.0],
  [3.1, 1.3, -1.2],
  [-3.6, -0.4, -1.6],
  [3.5, -0.5, -1.4],
  [-2.6, -1.9, -0.8],
  [2.7, -1.8, -1.0],
];

export default function ProjectsScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const stageRef = useRef<THREE.Group>(null);
  const trackOuterRef = useRef<THREE.Mesh>(null);
  const trackInnerRef = useRef<THREE.Mesh>(null);
  const artifactRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const connectionGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const hub = new THREE.Vector3(0, 0, -2.0);
    artifactPositions.forEach((p, idx) => {
      const target = new THREE.Vector3(...p);
      pts.push(hub, target);
      const next = new THREE.Vector3(...artifactPositions[(idx + 1) % artifactPositions.length]);
      pts.push(target, next);
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useEffect(() => () => connectionGeo.dispose(), [connectionGeo]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 2) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (stageRef.current) {
      stageRef.current.rotation.y += (scrollState.mouseX * 0.22 + (s - 0.5) * 0.35 - stageRef.current.rotation.y) * 0.04;
      stageRef.current.rotation.x += (-scrollState.mouseY * 0.14 - stageRef.current.rotation.x) * 0.04;
    }

    if (trackOuterRef.current) {
      trackOuterRef.current.rotation.z += dt * 0.1;
    }
    if (trackInnerRef.current) {
      trackInnerRef.current.rotation.z -= dt * 0.16;
    }

    artifactRefs.current.forEach((grp, i) => {
      if (!grp) return;
      const base = artifactPositions[i];
      grp.position.y = base[1] + Math.sin(t * 0.75 + i * 1.1) * 0.22;
      grp.rotation.y += dt * (0.32 + i * 0.05);
      grp.rotation.x += dt * 0.14;
    });

    pulseRefs.current.forEach((pulse, i) => {
      if (!pulse) return;
      const dest = artifactPositions[i];
      const u = (t * 0.38 + i * 0.17) % 1;
      pulse.position.set(
        THREE.MathUtils.lerp(0, dest[0], u),
        THREE.MathUtils.lerp(0, dest[1], u),
        THREE.MathUtils.lerp(-2.0, dest[2], u)
      );
    });
  });

  return (
    <group ref={stageRef} position={[0, 0, -0.8]} scale={isMobile ? 0.68 : 1}>
      {/* Wide Exhibition Orbital Rails */}
      <mesh ref={trackOuterRef} rotation={[Math.PI / 2.6, 0.2, 0]} position={[0, 0, -2.0]}>
        <torusGeometry args={[4.1, 0.024, 14, 128]} />
        <meshStandardMaterial color="#8A9199" metalness={0.94} roughness={0.22} />
      </mesh>
      <mesh ref={trackInnerRef} rotation={[Math.PI / 2.2, -0.35, 0]} position={[0, 0, -2.0]}>
        <torusGeometry args={[3.15, 0.02, 12, 110]} />
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.65} />
      </mesh>

      {/* Central Exhibition Architectural Anchor */}
      <mesh position={[0, 0, -2.0]} rotation={[0.4, 0.6, 0]}>
        <octahedronGeometry args={[0.95, 0]} />
        <meshStandardMaterial color="#686D73" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Illuminated Orange Laser Connection Mesh */}
      <lineSegments geometry={connectionGeo}>
        <lineBasicMaterial color="#FF641F" transparent opacity={0.42} />
      </lineSegments>

      {/* Traveling Light Packets along Connection Lines */}
      {artifactPositions.map((_, idx) => (
        <mesh
          key={`pulse-${idx}`}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshBasicMaterial color="#FF641F" />
        </mesh>
      ))}

      {/* 6 Distinct Rotating Technological Artifact Structures */}
      {artifactPositions.map((pos, idx) => (
        <group
          key={idx}
          ref={(el) => {
            artifactRefs.current[idx] = el;
          }}
          position={pos}
        >
          {idx % 3 === 0 && (
            <>
              <mesh>
                <icosahedronGeometry args={[0.48, 0]} />
                <meshPhysicalMaterial color="#B8BDC3" metalness={0.96} roughness={0.14} clearcoat={0.8} envMapIntensity={2} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.72, 0.018, 10, 48]} />
                <meshStandardMaterial color="#FF641F" emissive="#C84412" emissiveIntensity={0.65} />
              </mesh>
            </>
          )}
          {idx % 3 === 1 && (
            <>
              <mesh>
                <boxGeometry args={[0.58, 0.58, 0.58]} />
                <meshPhysicalMaterial color="#2A2F36" metalness={0.95} roughness={0.18} envMapIntensity={1.8} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.84, 0.84, 0.84]} />
                <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.55} />
              </mesh>
            </>
          )}
          {idx % 3 === 2 && (
            <mesh>
              <torusKnotGeometry args={[0.38, 0.1, 48, 10]} />
              <meshPhysicalMaterial color="#C6CBD1" metalness={0.98} roughness={0.12} envMapIntensity={2.2} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
