import { Component, Suspense, type MutableRefObject, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from './scrollState';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { syncActiveSection } from '../../hooks/useActiveSection';

import HeroScene from './scenes/HeroScene';
import AboutScene from './scenes/AboutScene';
import ProjectsScene from './scenes/ProjectsScene';
import SkillsScene from './scenes/SkillsScene';
import ExperienceScene from './scenes/ExperienceScene';
import ResearchScene from './scenes/ResearchScene';
import CommunityScene from './scenes/CommunityScene';
import CertificatesScene from './scenes/CertificatesScene';
import ContactScene from './scenes/ContactScene';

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

function SceneRoom({
  index,
  continuousRoomRef,
  children,
}: {
  index: number;
  continuousRoomRef: MutableRefObject<number>;
  children: ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const grp = groupRef.current;
    if (!grp) return;

    const diff = index - continuousRoomRef.current;
    const absDiff = Math.abs(diff);

    // Pause visibility when well outside transition range; resume immediately when scrolled back
    if (absDiff >= 0.98) {
      grp.visible = false;
      return;
    }

    grp.visible = true;
    const weight = 1 - absDiff;
    const smoothWeight = THREE.MathUtils.smoothstep(weight, 0, 1);

    grp.position.z = -absDiff * 5.2;
    grp.position.y = -diff * 1.35;
    grp.scale.setScalar(0.45 + 0.55 * smoothWeight);
  });

  return <group ref={groupRef}>{children}</group>;
}

function StageDirector() {
  const continuousRoomRef = useRef<number>(syncActiveSection().index);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetRoom = scrollState.activeRoom;
    const dampFactor = 1 - Math.exp(-dt * 6.5);
    continuousRoomRef.current += (targetRoom - continuousRoomRef.current) * dampFactor;

    // Snap very close values to stabilize visibility checks
    if (Math.abs(targetRoom - continuousRoomRef.current) < 0.002) {
      continuousRoomRef.current = targetRoom;
    }

    // Subtle cinematic camera parallax & scroll reactivity across rooms
    const targetCamX = scrollState.mouseX * 0.42;
    const targetCamY = -scrollState.mouseY * 0.24 + 0.08;
    const targetCamZ = 7.8 - Math.sin(scrollState.activeSectionProgress * Math.PI) * 0.35;

    state.camera.position.x += (targetCamX - state.camera.position.x) * 0.05;
    state.camera.position.y += (targetCamY - state.camera.position.y) * 0.05;
    state.camera.position.z += (targetCamZ - state.camera.position.z) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <SceneRoom index={0} continuousRoomRef={continuousRoomRef}>
        <HeroScene />
      </SceneRoom>
      <SceneRoom index={1} continuousRoomRef={continuousRoomRef}>
        <AboutScene />
      </SceneRoom>
      <SceneRoom index={2} continuousRoomRef={continuousRoomRef}>
        <ProjectsScene />
      </SceneRoom>
      <SceneRoom index={3} continuousRoomRef={continuousRoomRef}>
        <SkillsScene />
      </SceneRoom>
      <SceneRoom index={4} continuousRoomRef={continuousRoomRef}>
        <ExperienceScene />
      </SceneRoom>
      <SceneRoom index={5} continuousRoomRef={continuousRoomRef}>
        <ResearchScene />
      </SceneRoom>
      <SceneRoom index={6} continuousRoomRef={continuousRoomRef}>
        <CommunityScene />
      </SceneRoom>
      <SceneRoom index={7} continuousRoomRef={continuousRoomRef}>
        <CertificatesScene />
      </SceneRoom>
      <SceneRoom index={8} continuousRoomRef={continuousRoomRef}>
        <ContactScene />
      </SceneRoom>
    </>
  );
}

export default function ComputationalStage() {
  const reduced = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [hidden, setHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const fallback = (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(255,100,31,0.09),transparent_55%),radial-gradient(ellipse_at_30%_75%,rgba(184,189,195,0.06),transparent_55%)]"
      aria-hidden="true"
    />
  );

  if (reduced || contextLost) {
    return fallback;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={isMobile ? [1, 1.35] : [1, 1.85]}
            frameloop={hidden ? 'never' : 'always'}
            camera={{ position: [0, 0.08, 7.8], fov: 44, near: 0.1, far: 80 }}
            gl={{
              antialias: !isMobile,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.15;
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <fogExp2 attach="fog" args={['#050505', 0.042]} />
            <ambientLight intensity={0.44} color="#181b20" />
            <directionalLight position={[6, 8, 6]} intensity={2.7} color="#F1F1EF" />
            <directionalLight position={[-6, -3, -4]} intensity={1.4} color="#9BA2AA" />
            <pointLight position={[2.8, 2.2, 4.2]} intensity={2.3} distance={18} color="#FF641F" />
            <pointLight position={[-3.4, -2.0, 2.6]} intensity={1.1} distance={15} color="#C84412" />

            <Environment resolution={isMobile ? 64 : 128}>
              <group rotation={[-Math.PI / 3, 0, 0.8]}>
                <Lightformer form="rect" intensity={3.5} color="#F1F1EF" position={[0, 6, -4]} scale={[12, 2.6, 1]} />
                <Lightformer form="rect" intensity={2.1} color="#B8BDC3" position={[-6, 2, 3]} scale={[7, 1.8, 1]} />
                <Lightformer form="rect" intensity={1.9} color="#9BA2AA" position={[6, -1, 3]} scale={[5, 2, 1]} />
                <Lightformer form="ring" intensity={1.3} color="#FF641F" position={[3, -4, 1]} scale={3.2} />
              </group>
            </Environment>

            <StageDirector />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
