import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Props {
  onPhaseHandoff: () => void;
  onComplete: () => void;
}

const DURATION = 3.55;

export default function Intro3DScene({ onPhaseHandoff, onComplete }: Props) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const masterRef = useRef<THREE.Group>(null);
  const seedSparkRef = useRef<THREE.Mesh>(null);
  const seedHaloRef = useRef<THREE.Mesh>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const innerCageRef = useRef<THREE.Mesh>(null);
  const midCageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const shockRingRef = useRef<THREE.Mesh>(null);
  const shockSecondaryRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const orangeLineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const innerCageMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const midCageMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const shockMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const shockSecMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const dustMatRef = useRef<THREE.PointsMaterial>(null);

  const elapsedRef = useRef(0);
  const handoffFiredRef = useRef(false);
  const completeFiredRef = useRef(false);

  const nodeCount = isMobile ? 110 : 240;
  const pulseCount = isMobile ? 14 : 30;
  const dustCount = isMobile ? 220 : 520;

  const {
    nodeTargets,
    nodeBurstDirs,
    nodeLayers,
    silverLineGeo,
    orangeLineGeo,
    pulseEdges,
    dustGeo,
    dustBase,
    dustDirs,
  } = useMemo(() => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const targets: THREE.Vector3[] = [];
    const bursts: THREE.Vector3[] = [];
    const layers: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const layer = i % 3;
      const rad = layer === 0 ? 1.15 : layer === 1 ? 1.85 : 2.45;
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const pt = new THREE.Vector3(
        Math.cos(theta) * r * rad,
        y * rad,
        Math.sin(theta) * r * rad
      );
      targets.push(pt);
      layers.push(layer);

      const dir = pt.clone().normalize();
      dir.x += Math.sin(i * 3.1) * 0.35;
      dir.y += Math.cos(i * 2.3) * 0.35;
      dir.z += Math.sin(i * 1.7) * 0.35;
      bursts.push(dir.normalize());
    }

    const silverPts: THREE.Vector3[] = [];
    const orangePts: THREE.Vector3[] = [];
    const edges: { a: THREE.Vector3; b: THREE.Vector3; speed: number; off: number }[] = [];

    for (let i = 0; i < targets.length; i++) {
      let links = 0;
      for (let j = i + 1; j < targets.length && links < 4; j++) {
        const d = targets[i].distanceTo(targets[j]);
        if (d < 1.18) {
          if ((i + j) % 4 === 0) {
            orangePts.push(targets[i], targets[j]);
            if (edges.length < pulseCount) {
              edges.push({
                a: targets[i],
                b: targets[j],
                speed: 0.65 + (i % 5) * 0.14,
                off: (i * 0.19) % 1,
              });
            }
          } else {
            silverPts.push(targets[i], targets[j]);
          }
          links++;
        }
      }
    }

    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const elev = Math.sin(k * 1.7) * 1.5;
      const pA = new THREE.Vector3(Math.cos(a) * 2.35, elev, Math.sin(a) * 2.35);
      const pB = pA.clone().negate();
      orangePts.push(pA, pB);
      if (edges.length < pulseCount + 8) {
        edges.push({ a: pA, b: pB, speed: 0.8 + (k % 3) * 0.2, off: (k * 0.23) % 1 });
      }
    }

    const dPos = new Float32Array(dustCount * 3);
    const dBase = new Float32Array(dustCount * 3);
    const dDirs = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i++) {
      const u = ((i * 7919) % 1000) / 1000;
      const v = ((i * 3571) % 1000) / 1000;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const radius = 2.65 + ((i * 17) % 100) / 55;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const idx = i * 3;
      dPos[idx] = 0;
      dPos[idx + 1] = 0;
      dPos[idx + 2] = 0;
      dBase[idx] = x;
      dBase[idx + 1] = y;
      dBase[idx + 2] = z;

      const len = Math.hypot(x, y, z) || 1;
      dDirs[idx] = x / len;
      dDirs[idx + 1] = y / len;
      dDirs[idx + 2] = z / len;
    }

    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));

    return {
      nodeTargets: targets,
      nodeBurstDirs: bursts,
      nodeLayers: layers,
      silverLineGeo: new THREE.BufferGeometry().setFromPoints(silverPts),
      orangeLineGeo: new THREE.BufferGeometry().setFromPoints(orangePts),
      pulseEdges: edges,
      dustGeo: dGeo,
      dustBase: dBase,
      dustDirs: dDirs,
    };
  }, [nodeCount, pulseCount, dustCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    return () => {
      silverLineGeo.dispose();
      orangeLineGeo.dispose();
      dustGeo.dispose();
    };
  }, [silverLineGeo, orangeLineGeo, dustGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const formP = THREE.MathUtils.clamp((t - 0.38) / 1.25, 0, 1);
    const formEase = 1 - Math.pow(1 - formP, 3);

    const expandP = THREE.MathUtils.clamp((t - 1.65) / 0.72, 0, 1);
    const expandEase = expandP * expandP * (3 - 2 * expandP);

    const explodeP = THREE.MathUtils.clamp((t - 2.35) / 0.75, 0, 1);
    const explodeEase = 1 - Math.pow(1 - explodeP, 2.4);

    const morphP = THREE.MathUtils.clamp((t - 2.82) / 0.72, 0, 1);
    const morphEase = morphP * morphP * (3 - 2 * morphP);

    if (t >= 2.75 && !handoffFiredRef.current) {
      handoffFiredRef.current = true;
      onPhaseHandoff();
    }
    if (t >= DURATION && !completeFiredRef.current) {
      completeFiredRef.current = true;
      onComplete();
    }

    const sparkIn = THREE.MathUtils.clamp(t / 0.45, 0, 1);
    const sparkGlow = sparkIn * (1 + expandEase * 1.4) * (1 - explodeP * 0.9);
    if (seedSparkRef.current) {
      seedSparkRef.current.scale.setScalar(0.18 + sparkGlow * 0.85);
    }
    if (seedHaloRef.current) {
      seedHaloRef.current.scale.setScalar(0.4 + sparkGlow * 2.1);
      seedHaloRef.current.rotation.z = t * 1.2;
    }

    const heroTargetX = isMobile ? 0 : 2.05;
    const heroTargetY = isMobile ? 0.2 : 0;

    if (masterRef.current) {
      const baseRotSpeed = 0.22 + expandEase * 0.65 + explodeEase * 0.35;
      masterRef.current.rotation.y += dt * baseRotSpeed;
      masterRef.current.rotation.x = Math.sin(t * 0.6) * 0.14;
      masterRef.current.position.x = THREE.MathUtils.lerp(0, heroTargetX, morphEase);
      masterRef.current.position.y = THREE.MathUtils.lerp(0, heroTargetY, morphEase);

      const masterScale =
        (0.12 + formEase * 0.88) *
        (1 + expandEase * 0.42) *
        THREE.MathUtils.lerp(1, isMobile ? 0.68 : 1, morphEase);
      masterRef.current.scale.setScalar(masterScale);
    }

    const camZ =
      t < 1.7
        ? THREE.MathUtils.lerp(10.5, 7.6, formEase)
        : t < 2.38
        ? THREE.MathUtils.lerp(7.6, 5.9, expandEase)
        : THREE.MathUtils.lerp(5.9, 8.2, explodeEase);
    state.camera.position.set(
      Math.sin(t * 0.45) * 0.25 * (1 - morphEase),
      Math.cos(t * 0.35) * 0.14 * (1 - morphEase) + morphEase * 0.15,
      camZ
    );
    state.camera.lookAt(0, 0, 0);

    const cageFade = formEase * (1 - explodeP * 0.92);
    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y -= dt * (0.5 + expandEase * 1.1);
      coreMeshRef.current.scale.setScalar(0.35 + formEase * 0.65 + expandEase * 0.25 - explodeEase * 0.75);
    }
    if (innerCageRef.current) {
      innerCageRef.current.rotation.y += dt * (0.35 + expandEase * 0.8);
      innerCageRef.current.rotation.z += dt * 0.22;
      innerCageRef.current.scale.setScalar(1 + explodeEase * 1.8);
    }
    if (midCageRef.current) {
      midCageRef.current.rotation.y -= dt * (0.28 + expandEase * 0.75);
      midCageRef.current.rotation.x += dt * 0.25;
      midCageRef.current.scale.setScalar(1 + explodeEase * 2.2);
    }
    if (innerCageMatRef.current) innerCageMatRef.current.opacity = 0.48 * cageFade;
    if (midCageMatRef.current) midCageMatRef.current.opacity = 0.32 * cageFade;
    if (lineMatRef.current) lineMatRef.current.opacity = 0.36 * formEase * (1 - explodeP);
    if (orangeLineMatRef.current) {
      orangeLineMatRef.current.opacity = (0.45 + expandEase * 0.45) * formEase * (1 - explodeP);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * (0.4 + expandEase * 1.4);
      ringARef.current.scale.setScalar(1 + explodeEase * 1.9);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * (0.35 + expandEase * 1.3);
      ringBRef.current.scale.setScalar(1 + explodeEase * 2.3);
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += dt * (0.45 + expandEase * 1.6);
      ringCRef.current.scale.setScalar(1 + explodeEase * 2.6);
    }

    if (shockRingRef.current && shockMatRef.current) {
      if (explodeP > 0) {
        shockRingRef.current.visible = true;
        shockRingRef.current.scale.setScalar(0.35 + explodeEase * 5.8);
        shockMatRef.current.opacity = Math.max(0, (1 - explodeEase) * 0.85);
      } else {
        shockRingRef.current.visible = false;
      }
    }
    if (shockSecondaryRef.current && shockSecMatRef.current) {
      if (explodeP > 0.08) {
        const p2 = THREE.MathUtils.clamp((explodeP - 0.08) / 0.92, 0, 1);
        const e2 = 1 - Math.pow(1 - p2, 2);
        shockSecondaryRef.current.visible = true;
        shockSecondaryRef.current.scale.setScalar(0.3 + e2 * 4.6);
        shockSecMatRef.current.opacity = Math.max(0, (1 - e2) * 0.55);
      } else {
        shockSecondaryRef.current.visible = false;
      }
    }

    if (nodesRef.current) {
      for (let i = 0; i < nodeTargets.length; i++) {
        const target = nodeTargets[i];
        const dir = nodeBurstDirs[i];
        const layer = nodeLayers[i];
        const radialBurst = explodeEase * (2.6 + layer * 1.15) * (1 - morphEase * 0.65);

        tmpVec.set(
          target.x * formEase + dir.x * radialBurst,
          target.y * formEase + dir.y * radialBurst,
          target.z * formEase + dir.z * radialBurst
        );

        if (morphEase > 0) {
          tmpVec.lerp(
            new THREE.Vector3(Math.cos(i) * 1.6, Math.sin(i * 1.3) * 0.9, Math.sin(i) * 1.6),
            morphEase * 0.55
          );
        }

        const nScale =
          (0.25 + formEase * 0.85) * (1 + expandEase * 0.25) * (1 - morphEase * 0.45);
        dummy.position.copy(tmpVec);
        dummy.rotation.set(t + i * 0.2, t * 0.7, 0);
        dummy.scale.setScalar(Math.max(0.01, nScale));
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pulsesRef.current) {
      const speedMult = 1 + expandEase * 2.2;
      for (let i = 0; i < pulseEdges.length; i++) {
        const e = pulseEdges[i];
        const u = (t * e.speed * speedMult + e.off) % 1;
        dummy.position.lerpVectors(e.a, e.b, u).multiplyScalar(formEase);
        const pScale = formEase * (1 - explodeEase * 0.9) * (0.9 + Math.sin(u * Math.PI) * 0.5);
        dummy.scale.setScalar(Math.max(0.005, pScale));
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (dustRef.current && dustMatRef.current) {
      const attr = dustGeo.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        const idx = i * 3;
        const bx = dustBase[idx];
        const by = dustBase[idx + 1];
        const bz = dustBase[idx + 2];
        const dx = dustDirs[idx];
        const dy = dustDirs[idx + 1];
        const dz = dustDirs[idx + 2];

        const orbit = formEase * (1 + expandEase * 0.35);
        const burst = explodeEase * (4.2 + (i % 7) * 0.45) * (1 - morphEase * 0.5);
        arr[idx] = bx * orbit + dx * burst;
        arr[idx + 1] = by * orbit + dy * burst;
        arr[idx + 2] = bz * orbit + dz * burst;
      }
      attr.needsUpdate = true;
      dustMatRef.current.opacity = Math.max(0, (0.2 + formEase * 0.72) * (1 - morphEase * 0.85));
    }
  });

  return (
    <>
      <mesh ref={shockRingRef} visible={false} rotation={[0.15, 0, 0]}>
        <torusGeometry args={[1.0, 0.045, 16, 120]} />
        <meshBasicMaterial ref={shockMatRef} color="#FF641F" transparent opacity={0.8} depthWrite={false} />
      </mesh>
      <mesh ref={shockSecondaryRef} visible={false} rotation={[-0.35, 0.25, 0]}>
        <torusGeometry args={[1.0, 0.02, 12, 96]} />
        <meshBasicMaterial ref={shockSecMatRef} color="#F1F1EF" transparent opacity={0.5} depthWrite={false} />
      </mesh>

      <group ref={masterRef}>
        <mesh ref={seedSparkRef}>
          <octahedronGeometry args={[0.24, 1]} />
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={1.6} roughness={0.15} />
        </mesh>
        <mesh ref={seedHaloRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.28, 0.42, 32]} />
          <meshBasicMaterial color="#FF641F" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>

        <mesh ref={coreMeshRef}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshPhysicalMaterial
            color="#25292D"
            metalness={0.96}
            roughness={0.14}
            clearcoat={1}
            envMapIntensity={2.2}
          />
        </mesh>

        <mesh ref={innerCageRef}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial ref={innerCageMatRef} color="#FF641F" wireframe transparent opacity={0.45} />
        </mesh>
        <mesh ref={midCageRef}>
          <icosahedronGeometry args={[2.3, 2]} />
          <meshStandardMaterial ref={midCageMatRef} color="#B8BDC3" wireframe transparent opacity={0.3} />
        </mesh>

        <mesh ref={ringARef} rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[2.65, 0.022, 12, 110]} />
          <meshStandardMaterial color="#B8BDC3" metalness={0.96} roughness={0.16} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-0.75, 0.9, 0]}>
          <torusGeometry args={[2.15, 0.025, 12, 110]} />
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.85} />
        </mesh>
        <mesh ref={ringCRef} rotation={[0.35, -0.5, 0.8]}>
          <torusGeometry args={[3.05, 0.015, 10, 110]} />
          <meshStandardMaterial color="#686D73" metalness={0.92} roughness={0.22} />
        </mesh>

        <lineSegments geometry={silverLineGeo}>
          <lineBasicMaterial ref={lineMatRef} color="#B8BDC3" transparent opacity={0.35} />
        </lineSegments>
        <lineSegments geometry={orangeLineGeo}>
          <lineBasicMaterial ref={orangeLineMatRef} color="#FF641F" transparent opacity={0.6} />
        </lineSegments>

        <instancedMesh ref={nodesRef} args={[undefined, undefined, nodeCount]}>
          <octahedronGeometry args={[0.068, 0]} />
          <meshPhysicalMaterial color="#DDE2E7" metalness={0.94} roughness={0.16} envMapIntensity={2} />
        </instancedMesh>

        <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulseEdges.length]}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshBasicMaterial color="#FF641F" />
        </instancedMesh>

        <points ref={dustRef} geometry={dustGeo}>
          <pointsMaterial
            ref={dustMatRef}
            color="#B8BDC3"
            size={isMobile ? 0.055 : 0.042}
            transparent
            opacity={0.7}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
}
