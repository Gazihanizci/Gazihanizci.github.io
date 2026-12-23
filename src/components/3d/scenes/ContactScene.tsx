import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

export default function ContactScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const portalRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringEnergyRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const streamMeshRef = useRef<THREE.InstancedMesh>(null);

  const packetCount = isMobile ? 24 : 42;
  const packetSeeds = useMemo(
    () =>
      Array.from({ length: packetCount }, (_, i) => ({
        angle: (i / packetCount) * Math.PI * 2 + (i % 3) * 0.4,
        radius: 1.15 + (i % 5) * 0.35,
        speed: 0.28 + (i % 4) * 0.09,
        offset: (i * 0.19) % 1,
      })),
    [packetCount]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 8) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (portalRef.current) {
      portalRef.current.rotation.y += (scrollState.mouseX * 0.26 + (s - 0.5) * 0.35 - portalRef.current.rotation.y) * 0.04;
      portalRef.current.rotation.x += (-scrollState.mouseY * 0.16 - portalRef.current.rotation.x) * 0.04;
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.16;
    }
    if (ringEnergyRef.current) {
      ringEnergyRef.current.rotation.z -= dt * 0.24;
      ringEnergyRef.current.rotation.y = Math.sin(t * 0.45) * 0.35;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.x += dt * 0.2;
      ringInnerRef.current.rotation.y += dt * 0.15;
    }

    if (streamMeshRef.current) {
      for (let i = 0; i < packetSeeds.length; i++) {
        const p = packetSeeds[i];
        const u = (t * p.speed + p.offset) % 1;
        const z = -6.0 + u * 6.4;
        const converge = 1 - u * 0.48;
        const theta = p.angle + t * 0.35;
        dummy.position.set(
          Math.cos(theta) * p.radius * converge,
          Math.sin(theta) * p.radius * converge,
          z
        );
        dummy.rotation.set(0, 0, theta);
        dummy.scale.set(0.055, 0.055, 0.48 + u * 0.35);
        dummy.updateMatrix();
        streamMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      streamMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={portalRef} position={isMobile ? [0, 0.15, -1.0] : [2.15, 0.1, -0.8]} scale={isMobile ? 0.68 : 1}>
      {/* Heavy Polished Chrome Portal Ring */}
      <mesh ref={ringOuterRef}>
        <torusGeometry args={[2.25, 0.075, 22, 128]} />
        <meshPhysicalMaterial
          color="#C6CBD1"
          metalness={1.0}
          roughness={0.08}
          clearcoat={1}
          envMapIntensity={2.4}
        />
      </mesh>

      {/* Electric Orange Energy Relay Ring */}
      <mesh ref={ringEnergyRef}>
        <torusGeometry args={[1.72, 0.025, 14, 110]} />
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.85} />
      </mesh>

      {/* Outer Architectural Calibration Frame Ring */}
      <mesh rotation={[Math.PI / 2.25, 0.15, 0]}>
        <torusGeometry args={[2.85, 0.016, 12, 110]} />
        <meshStandardMaterial color="#8A9199" metalness={0.94} roughness={0.22} />
      </mesh>

      {/* Central Geodesic Transmission Core */}
      <mesh ref={ringInnerRef}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Streaming Data Transmission Beams Converging Through Portal */}
      <instancedMesh ref={streamMeshRef} args={[undefined, undefined, packetSeeds.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#FF641F" transparent opacity={0.75} />
      </instancedMesh>
    </group>
  );
}
