import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import { buildPhase2Formations, type ParticleTier } from './formations';
import {
  simVertexShader,
  simFragmentShader,
  renderVertexShader,
  renderFragmentShader,
} from './shaders';
import { scrollState } from './scrollState';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function createFBO(size: number) {
  return new THREE.WebGLRenderTarget(size, size, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.FloatType,
    depthBuffer: false,
    stencilBuffer: false,
  });
}

function GPUSimulation({
  tier,
  onTierChange,
}: {
  tier: ParticleTier;
  onTierChange: (next: ParticleTier) => void;
}) {
  const { gl, camera } = useThree();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Measured FPS tier calibration
  const fpsFramesRef = useRef(0);
  const fpsAccumRef = useRef(0);
  const tierLockedRef = useRef(false);

  const formations = useMemo(() => buildPhase2Formations(tier), [tier]);

  const [rtA, rtB] = useMemo(() => [createFBO(tier), createFBO(tier)], [tier]);
  const pingRef = useRef(0);

  const simScene = useMemo(() => new THREE.Scene(), []);
  const simCam = useMemo(() => new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), []);
  const simQuadGeo = useMemo(() => new THREE.PlaneGeometry(2, 2), []);

  const simMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: simVertexShader,
        fragmentShader: simFragmentShader,
        uniforms: {
          uPosition: { value: formations.intro },
          uTargetA: { value: formations.intro },
          uTargetB: { value: formations.heroCore },
          uMorph: { value: 0 },
          uTime: { value: 0 },
          uBurst: { value: 1 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uDelta: { value: 0.016 },
        },
      }),
    [formations]
  );

  useEffect(() => {
    const mesh = new THREE.Mesh(simQuadGeo, simMat);
    simScene.add(mesh);

    // Seed initial FBO state
    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(rtA);
    gl.render(simScene, simCam);
    gl.setRenderTarget(rtB);
    gl.render(simScene, simCam);
    gl.setRenderTarget(prevTarget);

    return () => {
      simScene.remove(mesh);
      simQuadGeo.dispose();
      simMat.dispose();
      rtA.dispose();
      rtB.dispose();
      formations.intro.dispose();
      formations.heroCore.dispose();
      formations.storyPath.dispose();
    };
  }, [gl, rtA, rtB, simScene, simCam, simQuadGeo, simMat, formations]);

  const pointsGeo = useMemo(() => {
    const count = tier * tier;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = (i % tier) / tier + 0.5 / tier;
      const v = Math.floor(i / tier) / tier + 0.5 / tier;
      pos[i * 3] = u;
      pos[i * 3 + 1] = v;
      pos[i * 3 + 2] = 0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [tier]);

  const renderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: renderVertexShader,
        fragmentShader: renderFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uPosition: { value: rtA.texture },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2) },
          uPointSize: { value: tier === 256 ? 2.4 : tier === 128 ? 3.2 : 4.4 },
          uIsLight: { value: 0 },
        },
      }),
    [rtA.texture, tier, isMobile]
  );

  useEffect(() => {
    return () => {
      pointsGeo.dispose();
      renderMat.dispose();
    };
  }, [pointsGeo, renderMat]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Adaptive FPS tiering over first 55 frames
    if (!tierLockedRef.current) {
      fpsFramesRef.current += 1;
      fpsAccumRef.current += dt;
      if (fpsFramesRef.current >= 55) {
        tierLockedRef.current = true;
        const avgFPS = fpsFramesRef.current / Math.max(fpsAccumRef.current, 0.001);
        if (!isMobile && avgFPS >= 54 && tier === 128) {
          onTierChange(256);
          return;
        }
        if (avgFPS < 36 && tier > 64) {
          onTierChange(64);
          return;
        }
      }
    }

    const isLight = document.documentElement.classList.contains('light') ? 1.0 : 0.0;
    renderMat.uniforms.uIsLight.value = isLight;

    // Intro burst -> Hero Core -> Story Light Path
    const hts = scrollState.heroToStory;
    if (!scrollState.introDone) {
      simMat.uniforms.uTargetA.value = formations.intro;
      simMat.uniforms.uTargetB.value = formations.heroCore;
      simMat.uniforms.uMorph.value = Math.min(state.clock.elapsedTime / 1.4, 1.0);
      simMat.uniforms.uBurst.value = Math.max(0, 1.0 - state.clock.elapsedTime / 1.5);
    } else {
      simMat.uniforms.uTargetA.value = formations.heroCore;
      simMat.uniforms.uTargetB.value = formations.storyPath;
      simMat.uniforms.uMorph.value = hts;
      simMat.uniforms.uBurst.value = 0;
    }

    simMat.uniforms.uTime.value = state.clock.elapsedTime;
    simMat.uniforms.uDelta.value = dt;
    simMat.uniforms.uMouse.value.set(scrollState.mouseX, scrollState.mouseY);

    // Ping-pong FBO step
    const readRT = pingRef.current === 0 ? rtA : rtB;
    const writeRT = pingRef.current === 0 ? rtB : rtA;
    simMat.uniforms.uPosition.value = readRT.texture;

    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(writeRT);
    gl.render(simScene, simCam);
    gl.setRenderTarget(prevTarget);

    renderMat.uniforms.uPosition.value = writeRT.texture;
    pingRef.current = 1 - pingRef.current;

    // Camera journey: Hero orbiting Core -> dives INTO Core -> unfolds Story Light Path
    const targetCamZ = 7.4 - hts * 17.5;
    const targetCamX = scrollState.mouseX * 0.75 + Math.sin(hts * Math.PI) * 0.8;
    const targetCamY = scrollState.mouseY * 0.45 + (1 - hts) * 0.2;

    camera.position.x += (targetCamX - camera.position.x) * 0.08;
    camera.position.y += (targetCamY - camera.position.y) * 0.08;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;

    lookTarget.set(
      scrollState.mouseX * 0.4,
      scrollState.mouseY * 0.25,
      -hts * 14.0
    );
    camera.lookAt(lookTarget);
  });

  return <points geometry={pointsGeo} material={renderMat} frustumCulled={false} />;
}

function PostEffects() {
  const caOffset = useMemo(() => new THREE.Vector2(0, 0), []);

  useFrame(() => {
    const p = scrollState.transitionPulse * 0.0028;
    caOffset.set(p, p * 0.6);
  });

  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur luminanceThreshold={1.05} intensity={0.75} />
      <ChromaticAberration offset={caOffset} radialModulation={false} modulationOffset={0} />
      <Noise opacity={0.024} />
    </EffectComposer>
  );
}

export default function NexusCanvas() {
  const reduced = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [tier, setTier] = useState<ParticleTier>(isMobile ? 64 : 128);
  const [paused, setPaused] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    const onMouse = (e: MouseEvent) => {
      scrollState.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollState.mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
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
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_30%,#080D1B_0%,#050711_80%)]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={paused ? 'never' : 'always'}
        camera={{ position: [0, 0.2, 7.4], fov: 55, near: 0.1, far: 100 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <fogExp2 attach="fog" args={['#050711', 0.028]} />
        <GPUSimulation tier={tier} onTierChange={setTier} />
        <PostEffects />
      </Canvas>
    </div>
  );
}
