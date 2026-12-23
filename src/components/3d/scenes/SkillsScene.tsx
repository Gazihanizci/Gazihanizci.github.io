import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';
import { useSectionScroll } from '../Section3DBackground';

interface EdgePair {
  a: THREE.Vector3;
  b: THREE.Vector3;
  speed: number;
  offset: number;
}

export default function SkillsScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const sectionScroll = useSectionScroll();
  const rootRef = useRef<THREE.Group>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const midCageRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const pulsesMeshRef = useRef<THREE.InstancedMesh>(null);

  const nodeCount = isMobile ? 120 : 220;
  const pulseCount = isMobile ? 18 : 34;

  const { nodeCoords, lineGeo, orangeLineGeo, trunkGeo, activeEdges } = useMemo(() => {
    const coords: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const layer = i % 3;
      const rad = layer === 0 ? 2.1 : layer === 1 ? 3.45 : 4.65;
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      coords.push(
        new THREE.Vector3(
          Math.cos(theta) * r * rad,
          y * rad * 0.9,
          Math.sin(theta) * r * rad - 0.6
        )
      );
    }

    const structPts: THREE.Vector3[] = [];
    const energyPts: THREE.Vector3[] = [];
    const trunkPts: THREE.Vector3[] = [];
    const edges: EdgePair[] = [];

    for (let i = 0; i < coords.length; i++) {
      let linked = 0;
      for (let j = i + 1; j < coords.length && linked < 4; j++) {
        const d = coords[i].distanceTo(coords[j]);
        if (d < 2.05) {
          if ((i + j) % 4 === 0) {
            energyPts.push(coords[i], coords[j]);
            if (edges.length < pulseCount) {
              edges.push({
                a: coords[i],
                b: coords[j],
                speed: 0.35 + ((i * 7) % 10) * 0.045,
                offset: ((i * 13) % 100) / 100,
              });
            }
          } else {
            structPts.push(coords[i], coords[j]);
          }
          linked++;
        }
      }
    }

    // Internal electric-orange energy trunks passing straight through the sphere core
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      const elev = Math.sin(k * 1.3) * 2.2;
      const p1 = new THREE.Vector3(Math.cos(a) * 4.5, elev, Math.sin(a) * 4.5 - 0.6);
      const p2 = new THREE.Vector3(-Math.cos(a) * 4.5, -elev, -Math.sin(a) * 4.5 - 0.6);
      trunkPts.push(p1, p2);
      if (edges.length < pulseCount + 8) {
        edges.push({ a: p1, b: p2, speed: 0.28 + (k % 3) * 0.07, offset: (k * 0.17) % 1 });
      }
    }

    return {
      nodeCoords: coords,
      lineGeo: new THREE.BufferGeometry().setFromPoints(structPts),
      orangeLineGeo: new THREE.BufferGeometry().setFromPoints(energyPts),
      trunkGeo: new THREE.BufferGeometry().setFromPoints(trunkPts),
      activeEdges: edges,
    };
  }, [nodeCount, pulseCount]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      orangeLineGeo.dispose();
      trunkGeo.dispose();
    };
  }, [lineGeo, orangeLineGeo, trunkGeo]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (scrollState.displayedRoom !== 3) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = sectionScroll.current;

    if (rootRef.current) {
      rootRef.current.rotation.y += dt * 0.1 + scrollState.mouseX * 0.007;
      rootRef.current.rotation.x += (-scrollState.mouseY * 0.24 + (s - 0.5) * 0.45 - rootRef.current.rotation.x) * 0.04;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y -= dt * 0.08;
      outerCageRef.current.rotation.z += dt * 0.05;
    }
    if (midCageRef.current) {
      midCageRef.current.rotation.y += dt * 0.13;
      midCageRef.current.rotation.x -= dt * 0.06;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.22;
    }

    if (nodesMeshRef.current) {
      for (let i = 0; i < nodeCoords.length; i++) {
        const c = nodeCoords[i];
        const pulse = 0.85 + Math.sin(t * 2.1 + i * 0.35) * 0.35;
        dummy.position.copy(c);
        dummy.scale.setScalar(pulse);
        dummy.updateMatrix();
        nodesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pulsesMeshRef.current) {
      for (let i = 0; i < activeEdges.length; i++) {
        const e = activeEdges[i];
        const u = (t * e.speed + e.offset) % 1;
        dummy.position.lerpVectors(e.a, e.b, u);
        dummy.scale.setScalar(1.1 + Math.sin(u * Math.PI) * 0.55);
        dummy.updateMatrix();
        pulsesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} position={[isMobile ? 0 : -1.5, 0, -2.1]} scale={isMobile ? 0.56 : 0.96}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#9BA2AA" transparent opacity={0.22} />
      </lineSegments>
      <lineSegments geometry={orangeLineGeo}>
        <lineBasicMaterial color="#FF641F" transparent opacity={0.42} />
      </lineSegments>
      <lineSegments geometry={trunkGeo}>
        <lineBasicMaterial color="#FF641F" transparent opacity={0.32} />
      </lineSegments>

      <instancedMesh ref={nodesMeshRef} args={[undefined, undefined, nodeCoords.length]}>
        <octahedronGeometry args={[0.06, 0]} />
        <meshStandardMaterial color="#DDE2E7" metalness={0.92} roughness={0.18} />
      </instancedMesh>

      {activeEdges.length > 0 && (
        <instancedMesh ref={pulsesMeshRef} args={[undefined, undefined, activeEdges.length]}>
          <sphereGeometry args={[0.085, 10, 10]} />
          <meshBasicMaterial color="#FF641F" />
        </instancedMesh>
      )}

      <mesh ref={outerCageRef}>
        <icosahedronGeometry args={[4.4, 1]} />
        <meshStandardMaterial color="#9BA2AA" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={midCageRef}>
        <icosahedronGeometry args={[2.6, 1]} />
        <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.36} />
      </mesh>
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshPhysicalMaterial color="#181B20" metalness={0.95} roughness={0.15} envMapIntensity={2} />
      </mesh>
    </group>
  );
}
