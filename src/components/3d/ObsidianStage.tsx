import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function createSculptedObsidianGeometry() {
  const geo = new THREE.IcosahedronGeometry(1.42, 5);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const rib = Math.sin(angle * 4.0 + v.y * 2.2) * 0.14;
    const flute = Math.cos(v.y * 3.4 - angle * 2.0) * 0.08;
    const scale = 1.0 + rib + flute;
    v.multiplyScalar(scale);
    // Elongate vertically into an architectural monolith form
    v.y *= 1.24;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

function ObsidianSculpture({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.Group>(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const sculptedGeo = useMemo(() => createSculptedObsidianGeometry(), []);

  useEffect(() => {
    return () => {
      sculptedGeo.dispose();
    };
  }, [sculptedGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetRotY = mouseRef.current.x * 0.24;
      const targetRotX = -mouseRef.current.y * 0.16;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.14;
      coreRef.current.rotation.z = Math.sin(t * 0.35) * 0.08;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.11;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.09;
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.y += dt * 0.18;
    }
  });

  return (
    <group
      ref={groupRef}
      position={isMobile ? [0, 0.2, 0] : [2.1, -0.05, 0]}
      scale={isMobile ? 0.72 : 1}
    >
      {/* Sculpted Matte-Brushed Obsidian Monolith */}
      <mesh ref={coreRef} geometry={sculptedGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#131210"
          metalness={0.88}
          roughness={0.24}
          clearcoat={0.65}
          clearcoatRoughness={0.22}
          reflectivity={0.9}
        />
      </mesh>

      {/* Subtle Champagne Wireframe Contour */}
      <mesh geometry={sculptedGeo} scale={1.012}>
        <meshBasicMaterial color="#806B50" wireframe transparent opacity={0.07} />
      </mesh>

      {/* Champagne Gold Architectural Gimbal Ring */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.35, 0.016, 16, 120]} />
        <meshStandardMaterial color="#D6C3A1" metalness={0.95} roughness={0.22} />
      </mesh>

      {/* Antique Bronze Counter-Ring */}
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.45, 0.3]}>
        <torusGeometry args={[2.72, 0.012, 16, 120]} />
        <meshStandardMaterial color="#806B50" metalness={0.9} roughness={0.32} />
      </mesh>

      {/* Precision Orbiting Obsidian-Gold Shards */}
      <group ref={shardsRef}>
        <mesh position={[2.35, 0.55, 0.4]} rotation={[0.4, 0.6, 0.2]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color="#D6C3A1" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[-2.1, -0.75, 0.8]} rotation={[0.8, 0.2, 0.5]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#A88E67" metalness={0.92} roughness={0.26} />
        </mesh>
        <mesh position={[0.4, 1.85, -1.5]} rotation={[0.2, 0.9, 0.4]}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color="#D6C3A1" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

export default function ObsidianStage() {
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

  if (reduced || contextLost) {
    return (
      <div
        className="pointer-events-none absolute inset-0 z-0 obsidian-vignette"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={paused ? 'never' : 'always'}
        camera={{ position: [0, 0.1, 7.6], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <fogExp2 attach="fog" args={['#111111', 0.04]} />
        <ambientLight intensity={0.28} color="#24211D" />
        <directionalLight position={[5, 6, 4]} intensity={2.4} color="#FFE7C4" />
        <directionalLight position={[-6, -3, -4]} intensity={1.1} color="#806B50" />
        <pointLight position={[2.2, 2.4, 3.5]} intensity={1.8} distance={12} color="#D6C3A1" />

        {/* Procedural Studio Lightformers for Metallic Champagne Reflections */}
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFE6C2"
              position={[0, 5, -5]}
              scale={[10, 2, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.3}
              color="#D6C3A1"
              position={[-5, 2, 2]}
              scale={[6, 1.5, 1]}
            />
            <Lightformer
              form="ring"
              intensity={0.9}
              color="#806B50"
              position={[4, -3, 2]}
              scale={4}
            />
          </group>
        </Environment>

        <ObsidianSculpture mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}
