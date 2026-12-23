import { Component, Suspense, type MutableRefObject, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, View } from '@react-three/drei';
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

type TransitionPhase = 'steady' | 'exiting' | 'entering';

const EXIT_DURATION = 0.18;  // 180 ms (within 150-250 ms budget)
const ENTER_DURATION = 0.24; // 240 ms (within 200-300 ms budget)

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
  phaseRef,
  progressRef,
  children,
}: {
  index: number;
  phaseRef: MutableRefObject<TransitionPhase>;
  progressRef: MutableRefObject<number>;
  children: ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const grp = groupRef.current;
    if (!grp) return;

    // Only one background 3D scene may ever be visible at a time (no two-scene overlap)
    if (scrollState.displayedRoom !== index) {
      grp.visible = false;
      return;
    }

    grp.visible = true;
    const p = phaseRef.current === 'steady' ? 1 : progressRef.current;
    const eased = THREE.MathUtils.smoothstep(p, 0, 1);

    grp.scale.setScalar(0.74 + 0.26 * eased);
    grp.position.z = (1 - eased) * -2.4;
    grp.position.y = (1 - eased) * (phaseRef.current === 'exiting' ? 0.35 : -0.35);
  });

  return <group ref={groupRef}>{children}</group>;
}

function MainStageRenderer() {
  // Explicit priority 1 render pass so Drei <View index={2}> never suppresses the main 3D background
  useFrame((state) => {
    state.gl.setScissorTest(false);
    state.gl.setViewport(0, 0, state.size.width, state.size.height);
    state.gl.render(state.scene, state.camera);
  }, 1);

  return null;
}

function StageDirector({ fogRef }: { fogRef: MutableRefObject<THREE.FogExp2 | null> }) {
  const initialIdx = syncActiveSection().index;
  scrollState.displayedRoom = initialIdx;

  const phaseRef = useRef<TransitionPhase>('steady');
  const progressRef = useRef<number>(1);

  useFrame((state, delta) => {
    // Sync active section deterministically every frame across scroll down, scroll up, jump & reload
    syncActiveSection();

    const dt = Math.min(delta, 0.05);
    const targetIdx = scrollState.activeRoom;
    const currentIdx = scrollState.displayedRoom;

    if (targetIdx !== currentIdx) {
      // On rapid multi-section jumps or mid-entrance switches, cancel previous animation cleanly & jump straight to latest room
      if (
        (phaseRef.current === 'entering' && progressRef.current < 0.35) ||
        Math.abs(targetIdx - currentIdx) > 1
      ) {
        scrollState.displayedRoom = targetIdx;
        phaseRef.current = 'entering';
        progressRef.current = 0;
      } else if (phaseRef.current !== 'exiting') {
        phaseRef.current = 'exiting';
      }
    } else if (phaseRef.current === 'exiting') {
      // User reversed direction back to current section mid-close: resume entrance smoothly
      phaseRef.current = 'entering';
    }

    if (phaseRef.current === 'exiting') {
      progressRef.current = Math.max(0, progressRef.current - dt / EXIT_DURATION);
      if (progressRef.current <= 0) {
        // Old scene is completely closed; immediately activate latest active section (never queue stale rooms)
        scrollState.displayedRoom = scrollState.activeRoom;
        phaseRef.current = 'entering';
        progressRef.current = 0;
      }
    } else if (phaseRef.current === 'entering') {
      progressRef.current = Math.min(1, progressRef.current + dt / ENTER_DURATION);
      if (progressRef.current >= 1) {
        phaseRef.current = 'steady';
        progressRef.current = 1;
      }
    }

    // Smooth atmospheric depth fade during single-scene exit/enter (zero black screen flash)
    if (fogRef.current) {
      const p = phaseRef.current === 'steady' ? 1 : progressRef.current;
      const eased = THREE.MathUtils.smoothstep(p, 0, 1);
      fogRef.current.density = THREE.MathUtils.lerp(0.135, 0.024, eased);
    }

    // Continuous 3D camera parallax & scroll depth
    const targetCamX = scrollState.mouseX * 0.44;
    const targetCamY = -scrollState.mouseY * 0.26 + 0.1;
    const targetCamZ = 7.8 - Math.sin(scrollState.activeSectionProgress * Math.PI) * 0.38;

    state.camera.position.x += (targetCamX - state.camera.position.x) * 0.06;
    state.camera.position.y += (targetCamY - state.camera.position.y) * 0.06;
    state.camera.position.z += (targetCamZ - state.camera.position.z) * 0.06;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <SceneRoom index={0} phaseRef={phaseRef} progressRef={progressRef}>
        <HeroScene />
      </SceneRoom>
      <SceneRoom index={1} phaseRef={phaseRef} progressRef={progressRef}>
        <AboutScene />
      </SceneRoom>
      <SceneRoom index={2} phaseRef={phaseRef} progressRef={progressRef}>
        <ProjectsScene />
      </SceneRoom>
      <SceneRoom index={3} phaseRef={phaseRef} progressRef={progressRef}>
        <SkillsScene />
      </SceneRoom>
      <SceneRoom index={4} phaseRef={phaseRef} progressRef={progressRef}>
        <ExperienceScene />
      </SceneRoom>
      <SceneRoom index={5} phaseRef={phaseRef} progressRef={progressRef}>
        <ResearchScene />
      </SceneRoom>
      <SceneRoom index={6} phaseRef={phaseRef} progressRef={progressRef}>
        <CommunityScene />
      </SceneRoom>
      <SceneRoom index={7} phaseRef={phaseRef} progressRef={progressRef}>
        <CertificatesScene />
      </SceneRoom>
      <SceneRoom index={8} phaseRef={phaseRef} progressRef={progressRef}>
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
  const fogRef = useRef<THREE.FogExp2 | null>(null);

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
    <div className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full" aria-hidden="true">
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={isMobile ? [1, 1.3] : [1, 1.75]}
            frameloop={hidden ? 'never' : 'always'}
            camera={{ position: [0, 0.08, 7.8], fov: 44, near: 0.1, far: 80 }}
            gl={{
              antialias: !isMobile,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.18;
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
              gl.domElement.addEventListener('webglcontextrestored', () => {
                setContextLost(false);
              });
            }}
          >
            <fogExp2 ref={fogRef} attach="fog" args={['#050505', 0.024]} />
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

            <StageDirector fogRef={fogRef} />
            <MainStageRenderer />
            <View.Port />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
