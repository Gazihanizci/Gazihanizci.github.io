import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

export default function ResearchScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const rootRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const orbitsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const { waveGeo, baseX, baseY } = useMemo(() => {
    const segsX = isMobile ? 22 : 44;
    const segsY = isMobile ? 16 : 28;
    const plane = new THREE.PlaneGeometry(8.8, 5.8, segsX, segsY);
    const pos = plane.attributes.position as THREE.BufferAttribute;
    const bx = new Float32Array(pos.count);
    const by = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      bx[i] = pos.getX(i);
      by[i] = pos.getY(i);
    }
    return { waveGeo: plane, baseX: bx, baseY: by };
  }, [isMobile]);

  const fieldCount = isMobile ? 60 : 120;
  const fieldSeeds = useMemo(
    () =>
      Array.from({ length: fieldCount }, (_, i) => ({
        x: ((i % 12) - 5.5) * 0.72,
        y: (Math.floor(i / 12) - 4.5) * 0.56,
        phase: i * 0.35,
      })),
    [fieldCount]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => () => waveGeo.dispose(), [waveGeo]);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 5) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (rootRef.current) {
      rootRef.current.rotation.y += (scrollState.mouseX * 0.22 + (s - 0.5) * 0.28 - rootRef.current.rotation.y) * 0.04;
      rootRef.current.rotation.x += (-scrollState.mouseY * 0.14 - rootRef.current.rotation.x) * 0.04;
    }

    const pos = waveGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = baseX[i];
      const y = baseY[i];
      const r = Math.sqrt(x * x + y * y);
      const z =
        Math.sin(x * 1.15 + t * 1.2) * 0.34 +
        Math.cos(y * 1.35 - t * 0.95) * 0.28 +
        Math.sin(r * 1.6 - t * 1.4) * 0.18;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;

    if (particlesRef.current) {
      for (let i = 0; i < fieldSeeds.length; i++) {
        const pt = fieldSeeds[i];
        const z =
          Math.sin(pt.x * 1.15 + t * 1.2) * 0.34 +
          Math.cos(pt.y * 1.35 - t * 0.95) * 0.28 +
          0.42 +
          Math.sin(t * 2.0 + pt.phase) * 0.08;
        dummy.position.set(pt.x, pt.y, z);
        dummy.scale.setScalar(0.75 + Math.sin(t * 2.4 + pt.phase) * 0.35);
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.24;
      knotRef.current.rotation.x += dt * 0.12;
    }
    if (orbitsRef.current) {
      orbitsRef.current.rotation.z -= dt * 0.18;
      orbitsRef.current.rotation.y += dt * 0.1;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.35, -1.6]} scale={isMobile ? 0.72 : 1}>
      {/* Animated Mathematical Wave Function Surface */}
      <group rotation={[-Math.PI / 2.75, 0.12, 0.18]} position={[0, -0.65, 0]}>
        <mesh geometry={waveGeo}>
          <meshBasicMaterial color="#9BA2AA" wireframe transparent opacity={0.34} />
        </mesh>
        {particlesRef && (
          <instancedMesh ref={particlesRef} args={[undefined, undefined, fieldSeeds.length]}>
            <octahedronGeometry args={[0.042, 0]} />
            <meshBasicMaterial color="#FF641F" />
          </instancedMesh>
        )}
      </group>

      {/* Suspended Quantum Resonator & Orbital Rings */}
      <group position={[isMobile ? 0 : -1.8, 0.95, 0.4]}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.88, 0.18, 84, 14]} />
          <meshPhysicalMaterial
            color="#C6CBD1"
            metalness={0.96}
            roughness={0.14}
            wireframe
            envMapIntensity={2.0}
          />
        </mesh>
        <group ref={orbitsRef}>
          {[0.4, -0.5, 1.15].map((tilt, idx) => (
            <mesh key={idx} rotation={[Math.PI / 2 + tilt, tilt * 0.6, 0]}>
              <torusGeometry args={[1.55 + idx * 0.24, 0.016, 10, 96]} />
              <meshStandardMaterial
                color={idx === 1 ? '#FF641F' : '#8A9199'}
                emissive={idx === 1 ? '#FF641F' : '#000000'}
                emissiveIntensity={idx === 1 ? 0.75 : 0}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
