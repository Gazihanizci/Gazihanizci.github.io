import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const milestones = Array.from({ length: 10 }, (_, idx) => {
  const y = -3.4 + idx * 0.76;
  const angle = idx * 0.78;
  return { y, angle, radius: 1.55 };
});

export default function ExperienceScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const corridorRef = useRef<THREE.Group>(null);
  const beaconRefs = useRef<(THREE.Mesh | null)[]>([]);

  const helixGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const y = -4.2 + t * 8.4;
      const a = t * Math.PI * 5.2;
      pts.push(new THREE.Vector3(Math.cos(a) * 1.15, y, Math.sin(a) * 1.15));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.025, 8, false);
  }, []);

  useEffect(() => () => helixGeo.dispose(), [helixGeo]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 4) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (corridorRef.current) {
      const targetRotY = s * Math.PI * 0.9 + scrollState.mouseX * 0.25;
      corridorRef.current.rotation.y += (targetRotY - corridorRef.current.rotation.y) * 0.06;
      corridorRef.current.rotation.x += (-scrollState.mouseY * 0.14 - corridorRef.current.rotation.x) * 0.05;
      corridorRef.current.position.y = (0.5 - s) * 1.8;
    }

    beaconRefs.current.forEach((ring, i) => {
      if (!ring) return;
      ring.rotation.z += dt * (i % 2 === 0 ? 0.45 : -0.35);
      const scale = 1 + Math.sin(t * 1.5 + i) * 0.06;
      ring.scale.setScalar(scale);
    });
  });

  return (
    <group ref={corridorRef} position={[isMobile ? 0 : 2.35, 0, -1.2]} scale={isMobile ? 0.72 : 1}>
      {/* Twin Brushed-Chrome Structural Timeline Rails */}
      <mesh position={[-0.42, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 8.6, 12]} />
        <meshPhysicalMaterial color="#B8BDC3" metalness={0.96} roughness={0.18} envMapIntensity={1.9} />
      </mesh>
      <mesh position={[0.42, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 8.6, 12]} />
        <meshPhysicalMaterial color="#B8BDC3" metalness={0.96} roughness={0.18} envMapIntensity={1.9} />
      </mesh>

      {/* Central Electric Orange Helix Conduit */}
      <mesh geometry={helixGeo}>
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.78} />
      </mesh>

      {/* Floating Chronological Plates & Orbital Beacon Markers */}
      {milestones.map((m, idx) => (
        <group key={idx} position={[0, m.y, 0]}>
          <mesh
            position={[Math.cos(m.angle) * m.radius, 0, Math.sin(m.angle) * m.radius]}
            rotation={[0, -m.angle, 0]}
          >
            <boxGeometry args={[1.35, 0.14, 0.56]} />
            <meshPhysicalMaterial
              color={idx % 3 === 0 ? '#FF641F' : '#9BA2AA'}
              emissive={idx % 3 === 0 ? '#C84412' : '#000000'}
              emissiveIntensity={idx % 3 === 0 ? 0.45 : 0}
              metalness={0.94}
              roughness={0.18}
              envMapIntensity={2}
            />
          </mesh>

          <mesh
            ref={(el) => {
              beaconRefs.current[idx] = el;
            }}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[1.45, 0.015, 10, 64]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#686D73' : '#FF641F'} transparent opacity={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
