import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

const galleryAngles = [-1.05, -0.62, -0.2, 0.2, 0.62, 1.05];

export default function CertificatesScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const arcadeRef = useRef<THREE.Group>(null);
  const beamARef = useRef<THREE.Mesh>(null);
  const beamBRef = useRef<THREE.Mesh>(null);
  const plinthRef = useRef<THREE.Mesh>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 7) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (arcadeRef.current) {
      const targetRotY = Math.sin(t * 0.24) * 0.22 + scrollState.mouseX * 0.22 + (s - 0.5) * 0.3;
      arcadeRef.current.rotation.y += (targetRotY - arcadeRef.current.rotation.y) * 0.04;
      arcadeRef.current.rotation.x += (-scrollState.mouseY * 0.1 - arcadeRef.current.rotation.x) * 0.04;
    }

    if (beamARef.current) {
      beamARef.current.rotation.z = Math.sin(t * 0.55) * 0.42;
    }
    if (beamBRef.current) {
      beamBRef.current.rotation.z = -Math.sin(t * 0.42 + 1.2) * 0.38;
    }
    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = Math.sin(t * 0.75) * 3.4;
    }
    if (plinthRef.current) {
      plinthRef.current.rotation.z += dt * 0.08;
    }
  });

  return (
    <group ref={arcadeRef} position={[0, 0.15, -1.3]} scale={isMobile ? 0.68 : 1}>
      {/* Moving Gallery Sweep Illumination */}
      <pointLight ref={sweepLightRef} position={[0, 2.8, 1.5]} intensity={3.0} distance={14} color="#FF641F" />

      {/* Volumetric-Style Sweeping Spotlight Shafts */}
      <mesh ref={beamARef} position={[-1.4, 2.6, 0.2]} rotation={[0.15, 0, 0.2]}>
        <coneGeometry args={[1.55, 6.4, 24, 1, true]} />
        <meshBasicMaterial color="#F1F1EF" transparent opacity={0.075} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh ref={beamBRef} position={[1.4, 2.6, 0.2]} rotation={[0.15, 0, -0.2]}>
        <coneGeometry args={[1.4, 6.4, 24, 1, true]} />
        <meshBasicMaterial color="#FF641F" transparent opacity={0.085} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {/* Curved Architectural Exhibition Arcade of Metallic + Glass Frames */}
      {galleryAngles.map((angle, idx) => {
        const radius = 3.6;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * 2.1 - 2.2;
        const y = idx % 2 === 0 ? 0.28 : -0.25;
        return (
          <group key={idx} position={[x, y, z]} rotation={[0, -angle * 0.7, 0]}>
            {/* Outer Metallic Frame Wire */}
            <mesh>
              <boxGeometry args={[1.22, 1.66, 0.06]} />
              <meshPhysicalMaterial
                color={idx === 2 || idx === 3 ? '#FF641F' : '#8A9199'}
                emissive={idx === 2 || idx === 3 ? '#C84412' : '#000000'}
                emissiveIntensity={idx === 2 || idx === 3 ? 0.45 : 0}
                wireframe
                transparent
                opacity={0.72}
              />
            </mesh>
            {/* Inner Frosted / Reflective Exhibition Glass Sheet */}
            <mesh>
              <boxGeometry args={[1.08, 1.5, 0.02]} />
              <meshPhysicalMaterial
                color="#25292D"
                metalness={0.85}
                roughness={0.12}
                transparent
                opacity={0.42}
                clearcoat={1}
                envMapIntensity={2.2}
              />
            </mesh>
          </group>
        );
      })}

      {/* Rotating Exhibition Hall Calibration Ring */}
      <mesh ref={plinthRef} rotation={[Math.PI / 2.25, 0, 0]} position={[0, -1.65, -0.8]}>
        <torusGeometry args={[3.95, 0.02, 12, 128]} />
        <meshStandardMaterial color="#B8BDC3" metalness={0.94} roughness={0.2} />
      </mesh>
    </group>
  );
}
