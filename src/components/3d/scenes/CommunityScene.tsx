import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const hubSpecs = [
  { base: [-3.1, 1.4, -0.6] as [number, number, number], speed: 0.55, amp: 0.42 },
  { base: [3.2, 1.2, -1.2] as [number, number, number], speed: 0.68, amp: 0.38 },
  { base: [0.0, 0.2, -1.8] as [number, number, number], speed: 0.42, amp: 0.26 },
  { base: [-2.7, -1.4, -1.4] as [number, number, number], speed: 0.62, amp: 0.4 },
  { base: [2.9, -1.3, -0.5] as [number, number, number], speed: 0.5, amp: 0.35 },
  { base: [0.4, 2.1, -2.2] as [number, number, number], speed: 0.72, amp: 0.32 },
];

const links: [number, number][] = [
  [0, 2],
  [1, 2],
  [3, 2],
  [4, 2],
  [5, 2],
  [0, 5],
  [1, 5],
  [0, 3],
  [1, 4],
  [3, 4],
];

export default function CommunityScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const rootRef = useRef<THREE.Group>(null);
  const hubRefs = useRef<(THREE.Group | null)[]>([]);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const signalRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { dynamicLineGeo, lineAttr, hubPositions } = useMemo(() => {
    const positions = new Float32Array(links.length * 2 * 3);
    const geo = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(positions, 3);
    geo.setAttribute('position', attr);
    const coords = hubSpecs.map((h) => new THREE.Vector3(...h.base));
    return { dynamicLineGeo: geo, lineAttr: attr, hubPositions: coords };
  }, []);

  useEffect(() => () => dynamicLineGeo.dispose(), [dynamicLineGeo]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 6) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (rootRef.current) {
      rootRef.current.rotation.y += (scrollState.mouseX * 0.24 + (s - 0.5) * 0.4 - rootRef.current.rotation.y) * 0.04;
      rootRef.current.rotation.x += (-scrollState.mouseY * 0.14 - rootRef.current.rotation.x) * 0.04;
    }

    hubSpecs.forEach((spec, idx) => {
      const grp = hubRefs.current[idx];
      if (!grp) return;
      const spread = 1 + Math.sin(t * 0.45 + idx) * 0.08;
      const x = spec.base[0] * spread + Math.cos(t * spec.speed + idx) * 0.22;
      const y = spec.base[1] * spread + Math.sin(t * spec.speed * 1.1 + idx) * spec.amp;
      const z = spec.base[2] + Math.sin(t * 0.5 + idx * 1.4) * 0.28;
      grp.position.set(x, y, z);
      grp.rotation.y += dt * (0.28 + idx * 0.04);
      grp.rotation.x += dt * 0.12;
      hubPositions[idx].set(x, y, z);
    });

    const arr = lineAttr.array as Float32Array;
    links.forEach(([aIdx, bIdx], lIdx) => {
      const a = hubPositions[aIdx];
      const b = hubPositions[bIdx];
      const o = lIdx * 6;
      arr[o] = a.x;
      arr[o + 1] = a.y;
      arr[o + 2] = a.z;
      arr[o + 3] = b.x;
      arr[o + 4] = b.y;
      arr[o + 5] = b.z;

      const sig = signalRefs.current[lIdx];
      if (sig) {
        const u = (t * 0.42 + lIdx * 0.13) % 1;
        sig.position.lerpVectors(a, b, u);
      }
    });
    lineAttr.needsUpdate = true;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.1;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, -0.8]} scale={isMobile ? 0.68 : 1}>
      {/* Live Dynamic Animated Conduit Lines */}
      <lineSegments geometry={dynamicLineGeo}>
        <lineBasicMaterial color="#FF641F" transparent opacity={0.58} />
      </lineSegments>

      {/* Moving Signal Orbs */}
      {links.map((_, idx) => (
        <mesh
          key={`sig-${idx}`}
          ref={(el) => {
            signalRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.065, 10, 10]} />
          <meshBasicMaterial color="#FF641F" />
        </mesh>
      ))}

      {/* Interconnected Metallic Architectural Cluster Hubs */}
      {hubSpecs.map((spec, idx) => (
        <group
          key={idx}
          ref={(el) => {
            hubRefs.current[idx] = el;
          }}
          position={spec.base}
        >
          <mesh>
            <dodecahedronGeometry args={[idx === 2 ? 0.85 : 0.48, 0]} />
            <meshPhysicalMaterial
              color={idx === 2 ? '#C6CBD1' : '#8A9199'}
              metalness={0.95}
              roughness={0.18}
              clearcoat={0.7}
              envMapIntensity={2}
              wireframe={idx % 2 === 1}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[idx === 2 ? 0.42 : 0.22, 0]} />
            <meshStandardMaterial color="#FF641F" emissive="#C84412" emissiveIntensity={0.65} />
          </mesh>
        </group>
      ))}

      <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.2, 0]} position={[0, 0, -1.6]}>
        <torusGeometry args={[3.9, 0.02, 12, 120]} />
        <meshStandardMaterial color="#8A9199" metalness={0.92} roughness={0.22} />
      </mesh>
    </group>
  );
}
