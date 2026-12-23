import { Component, Suspense, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import ProjectSchematic from '../ui/ProjectSchematic';
import { useReducedMotion } from '../../hooks/useReducedMotion';

class VisualErrorBoundary extends Component<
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

/* ============================================================================
   01. WORKFLOW ENGINE — SHOWSTOPPER MULTI-TIER ENTERPRISE ORCHESTRATION 3D
   ============================================================================ */
function Workflow3D({ detail }: { detail: boolean }) {
  const stageRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.InstancedMesh>(null);
  const gimbalARef = useRef<THREE.Mesh>(null);
  const gimbalBRef = useRef<THREE.Mesh>(null);
  const gimbalCRef = useRef<THREE.Mesh>(null);

  const { curves, tubes, nodes, packetSeeds } = useMemo(() => {
    const lanePaths: THREE.Vector3[][] = [
      // Upper Parallel Branch A
      [
        new THREE.Vector3(-3.1, -0.35, 0.2),
        new THREE.Vector3(-1.8, -0.1, 0.35),
        new THREE.Vector3(-0.6, 1.05, 0.7),
        new THREE.Vector3(0.75, 1.15, 0.35),
        new THREE.Vector3(1.9, 0.55, 0.1),
        new THREE.Vector3(2.95, 0.15, 0),
      ],
      // Central Rule Validation Conduit
      [
        new THREE.Vector3(-3.1, -0.35, 0.2),
        new THREE.Vector3(-1.8, -0.1, 0.35),
        new THREE.Vector3(-0.35, 0.15, -0.45),
        new THREE.Vector3(0.95, 0.25, -0.35),
        new THREE.Vector3(2.95, 0.15, 0),
      ],
      // Lower Parallel Branch B
      [
        new THREE.Vector3(-3.1, -0.35, 0.2),
        new THREE.Vector3(-1.8, -0.1, 0.35),
        new THREE.Vector3(-0.5, -1.1, 0.55),
        new THREE.Vector3(0.8, -1.0, -0.25),
        new THREE.Vector3(2.0, -0.4, 0.15),
        new THREE.Vector3(2.95, 0.15, 0),
      ],
      // Cross-branch Audit Feedback Path
      [
        new THREE.Vector3(-0.6, 1.05, 0.7),
        new THREE.Vector3(0.15, 0.05, 0.2),
        new THREE.Vector3(0.8, -1.0, -0.25),
      ],
      [
        new THREE.Vector3(-0.5, -1.1, 0.55),
        new THREE.Vector3(0.25, 0.2, -0.4),
        new THREE.Vector3(0.75, 1.15, 0.35),
      ],
    ];

    const cList = lanePaths.map((pts) => new THREE.CatmullRomCurve3(pts));
    const tList = cList.map((c, idx) =>
      new THREE.TubeGeometry(c, 72, idx < 3 ? 0.036 : 0.022, 8, false)
    );

    const nCoords: { pos: [number, number, number]; tier: number }[] = [
      { pos: [-3.1, -0.35, 0.2], tier: 0 },
      { pos: [-1.8, -0.1, 0.35], tier: 1 },
      { pos: [-0.6, 1.05, 0.7], tier: 2 },
      { pos: [-0.35, 0.15, -0.45], tier: 2 },
      { pos: [-0.5, -1.1, 0.55], tier: 2 },
      { pos: [0.75, 1.15, 0.35], tier: 2 },
      { pos: [0.95, 0.25, -0.35], tier: 2 },
      { pos: [0.8, -1.0, -0.25], tier: 2 },
      { pos: [1.9, 0.55, 0.1], tier: 1 },
      { pos: [2.0, -0.4, 0.15], tier: 1 },
      { pos: [2.95, 0.15, 0], tier: 3 },
    ];

    const seeds = Array.from({ length: 18 }, (_, i) => ({
      curveIdx: i % cList.length,
      speed: 0.24 + (i % 4) * 0.06,
      offset: (i * 0.17) % 1,
    }));

    return { curves: cList, tubes: tList, nodes: nCoords, packetSeeds: seeds };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      tubes.forEach((t) => t.dispose());
    };
  }, [tubes]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * 0.28) * (detail ? 0.24 : 0.18);
      stageRef.current.rotation.x = 0.18 + Math.cos(t * 0.24) * 0.06;
    }

    if (gimbalARef.current) gimbalARef.current.rotation.z += dt * 0.65;
    if (gimbalBRef.current) gimbalBRef.current.rotation.y -= dt * 0.5;
    if (gimbalCRef.current) gimbalCRef.current.rotation.x += dt * 0.45;

    if (packetsRef.current) {
      for (let i = 0; i < packetSeeds.length; i++) {
        const p = packetSeeds[i];
        const u = (t * p.speed + p.offset) % 1;
        curves[p.curveIdx].getPointAt(u, dummy.position);
        dummy.scale.setScalar(0.85 + Math.sin(u * Math.PI) * 0.35);
        dummy.updateMatrix();
        packetsRef.current.setMatrixAt(i, dummy.matrix);
      }
      packetsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={stageRef} scale={detail ? 0.96 : 0.84}>
      {/* Architectural Stepped Blueprint Grid Chassis */}
      <mesh position={[0, -1.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.6, 3.8, 18, 9]} />
        <meshBasicMaterial color="#363B43" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 1.65, -0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 2.6, 12, 6]} />
        <meshBasicMaterial color="#FF641F" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Multi-Branch Curved 3D Conduits */}
      {tubes.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color={idx === 0 || idx === 3 ? '#FF641F' : '#9BA2AA'}
            emissive={idx === 0 || idx === 3 ? '#C84412' : '#000000'}
            emissiveIntensity={idx === 0 || idx === 3 ? 0.65 : 0}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Interconnected Architectural Approval Station Housings */}
      {nodes.map((n, idx) => (
        <group key={idx} position={n.pos}>
          {/* Vertical Tier Structural Riser */}
          <mesh position={[0, (-1.65 - n.pos[1]) / 2, 0]}>
            <cylinderGeometry args={[0.012, 0.012, Math.abs(-1.65 - n.pos[1]), 6]} />
            <meshBasicMaterial color="#363B43" transparent opacity={0.55} />
          </mesh>

          <mesh rotation={[Math.PI / 6, Math.PI / 4, 0]}>
            <cylinderGeometry args={[n.tier === 3 ? 0.34 : 0.24, n.tier === 3 ? 0.34 : 0.24, 0.14, 6]} />
            <meshPhysicalMaterial
              color={n.tier === 3 ? '#FF641F' : n.tier === 0 ? '#F1F1EF' : '#2A2F36'}
              emissive={n.tier === 3 ? '#C84412' : '#000000'}
              emissiveIntensity={0.45}
              metalness={0.95}
              roughness={0.16}
              clearcoat={0.8}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[n.tier === 3 ? 0.44 : 0.31, 0.014, 8, 32]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#FF641F' : '#B8BDC3'} />
          </mesh>
        </group>
      ))}

      {/* 3-Axis SLA Enforcement Gimbal around Output Core */}
      <group position={[2.95, 0.15, 0]}>
        <mesh ref={gimbalARef}>
          <torusGeometry args={[0.68, 0.02, 10, 56]} />
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.75} />
        </mesh>
        <mesh ref={gimbalBRef} rotation={[0.8, 0.2, 0]}>
          <torusGeometry args={[0.84, 0.015, 10, 56]} />
          <meshStandardMaterial color="#C6CBD1" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh ref={gimbalCRef} rotation={[-0.6, 0.4, 0]}>
          <torusGeometry args={[0.52, 0.015, 10, 48]} />
          <meshStandardMaterial color="#F1F1EF" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* 18 High-Speed Telemetry Packets Traversing Branches */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, packetSeeds.length]}>
        <octahedronGeometry args={[0.075, 0]} />
        <meshBasicMaterial color="#FF641F" />
      </instancedMesh>
    </group>
  );
}

/* ============================================================================
   02. FINTECH — VOLUMETRIC LEDGER MATRIX & DUAL EQUITY SPLINE RIBBONS
   ============================================================================ */
function Fintech3D({ detail }: { detail: boolean }) {
  const grpRef = useRef<THREE.Group>(null);
  const colsRef = useRef<THREE.InstancedMesh>(null);
  const jwtRingARef = useRef<THREE.Mesh>(null);
  const jwtRingBRef = useRef<THREE.Mesh>(null);

  const cols = 12;
  const rows = 4;
  const totalCols = cols * rows;

  const { cellMeta, equityTube, secondaryTube } = useMemo(() => {
    const meta = Array.from({ length: totalCols }, (_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: (c - (cols - 1) / 2) * 0.46,
        z: (r - (rows - 1) / 2) * 0.56,
        baseH: 0.35 + (c / cols) * 1.45 + Math.sin(c * 0.9 + r) * 0.25,
        phase: c * 0.4 + r * 0.65,
      };
    });

    const ptsMain = Array.from({ length: cols }, (_, c) => {
      const x = (c - (cols - 1) / 2) * 0.46;
      const y = 0.25 + (c / cols) * 1.7 + Math.sin(c * 0.8) * 0.24;
      return new THREE.Vector3(x, y, 0.72);
    });
    const ptsSec = Array.from({ length: cols }, (_, c) => {
      const x = (c - (cols - 1) / 2) * 0.46;
      const y = -0.05 + (c / cols) * 1.25 + Math.cos(c * 0.7) * 0.2;
      return new THREE.Vector3(x, y, -0.58);
    });

    return {
      cellMeta: meta,
      equityTube: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsMain), 72, 0.045, 8, false),
      secondaryTube: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsSec), 72, 0.028, 8, false),
    };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      equityTube.dispose();
      secondaryTube.dispose();
    };
  }, [equityTube, secondaryTube]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    if (grpRef.current) {
      grpRef.current.rotation.y = Math.sin(t * 0.25) * (detail ? 0.3 : 0.22);
      grpRef.current.rotation.x = 0.22;
    }

    if (colsRef.current) {
      for (let i = 0; i < cellMeta.length; i++) {
        const m = cellMeta[i];
        const h = m.baseH + Math.sin(t * 1.6 + m.phase) * 0.16;
        dummy.position.set(m.x, h / 2 - 1.15, m.z);
        dummy.scale.set(0.28, h, 0.28);
        dummy.updateMatrix();
        colsRef.current.setMatrixAt(i, dummy.matrix);
      }
      colsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (jwtRingARef.current) jwtRingARef.current.rotation.z += dt * 0.42;
    if (jwtRingBRef.current) jwtRingBRef.current.rotation.y -= dt * 0.35;
  });

  return (
    <group ref={grpRef} position={[0, -0.25, 0]} scale={detail ? 1 : 0.88}>
      <instancedMesh ref={colsRef} args={[undefined, undefined, totalCols]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#8A9199" metalness={0.94} roughness={0.18} clearcoat={0.7} />
      </instancedMesh>

      <mesh geometry={equityTube}>
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.8} />
      </mesh>
      <mesh geometry={secondaryTube}>
        <meshPhysicalMaterial color="#F1F1EF" metalness={0.95} roughness={0.12} />
      </mesh>

      {/* Financial Base Reference Plane */}
      <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.4, 3.0, 14, 7]} />
        <meshBasicMaterial color="#363B43" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Rotating JWT Security Perimeter Rings */}
      <group position={[0, 0.55, 0]}>
        <mesh ref={jwtRingARef} rotation={[Math.PI / 2.5, 0.15, 0]}>
          <torusGeometry args={[3.05, 0.022, 12, 96]} />
          <meshStandardMaterial color="#FF641F" emissive="#C84412" emissiveIntensity={0.55} />
        </mesh>
        <mesh ref={jwtRingBRef} rotation={[Math.PI / 3, -0.3, 0]}>
          <torusGeometry args={[2.6, 0.016, 10, 88]} />
          <meshStandardMaterial color="#C6CBD1" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
   03. CYBERSECURITY — MULTI-LAYER HEX ARMOR SHELLS & SWEEPING THREAT RADAR
   ============================================================================ */
function Cyber3D({ detail }: { detail: boolean }) {
  const outerArmorRef = useRef<THREE.Mesh>(null);
  const innerArmorRef = useRef<THREE.Mesh>(null);
  const sweepGroupRef = useRef<THREE.Group>(null);
  const sentinelRef = useRef<THREE.Group>(null);

  const linkGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * 2.45, Math.sin(a * 2) * 0.45, Math.sin(a) * 2.45));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useEffect(() => () => linkGeo.dispose(), [linkGeo]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerArmorRef.current) {
      outerArmorRef.current.rotation.y += dt * 0.22;
      outerArmorRef.current.rotation.z -= dt * 0.08;
    }
    if (innerArmorRef.current) {
      innerArmorRef.current.rotation.y -= dt * 0.35;
      innerArmorRef.current.rotation.x += dt * 0.16;
    }
    if (sweepGroupRef.current) {
      sweepGroupRef.current.rotation.y += dt * 0.9;
    }
    if (sentinelRef.current) {
      sentinelRef.current.rotation.y += dt * 0.3;
    }
  });

  return (
    <group scale={detail ? 1.05 : 0.92}>
      <lineSegments geometry={linkGeo}>
        <lineBasicMaterial color="#686D73" transparent opacity={0.42} />
      </lineSegments>

      {/* Nested Defensive Armor Shells */}
      <mesh ref={outerArmorRef}>
        <dodecahedronGeometry args={[1.95, 0]} />
        <meshStandardMaterial color="#B8BDC3" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh ref={innerArmorRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.72} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.7, 0]} />
        <meshPhysicalMaterial color="#1D2127" metalness={0.96} roughness={0.14} clearcoat={1} />
      </mesh>

      {/* Volumetric Sweeping Threat Radar Sector */}
      <group ref={sweepGroupRef} rotation={[0.25, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.75, 2.55, 32, 1, 0, Math.PI / 3]} />
          <meshBasicMaterial color="#FF641F" transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.55, 0.024, 12, 96, Math.PI * 1.45]} />
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.85} />
        </mesh>
      </group>

      {/* Perimeter Checkpoint Pillars */}
      <group ref={sentinelRef}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.45, Math.sin(a * 2) * 0.45, Math.sin(a) * 2.45]}>
              <boxGeometry args={[0.16, 0.34, 0.16]} />
              <meshPhysicalMaterial
                color={i % 2 === 0 ? '#F1F1EF' : '#FF641F'}
                emissive={i % 2 === 0 ? '#000000' : '#C84412'}
                emissiveIntensity={0.55}
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ============================================================================
   04. QUANTUM CRYPTOGRAPHY — WAVE HARMONIC MANIFOLD & 1D-CNN POWER TRACES
   ============================================================================ */
function Quantum3D({ detail }: { detail: boolean }) {
  const waveGeo = useMemo(() => new THREE.PlaneGeometry(6.6, 4.2, 40, 26), []);
  const coreRef = useRef<THREE.Group>(null);
  const traceGroupRef = useRef<THREE.Group>(null);

  const traceTubes = useMemo(() => {
    const makeTrace = (zOff: number, amp: number, seed: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 44; i++) {
        const x = -2.9 + (i / 44) * 5.8;
        const spike = Math.sin(i * 1.9 + seed) * Math.cos(i * 0.7 + seed) * amp;
        pts.push(new THREE.Vector3(x, 0.95 + spike, zOff));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, 0.025, 6, false);
    };
    return [makeTrace(0.55, 0.48, 0.4), makeTrace(-0.55, 0.36, 1.8)];
  }, []);

  const latticeNodes = useMemo(() => {
    const coords: [number, number, number][] = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          coords.push([x * 0.42, y * 0.42, z * 0.42]);
        }
      }
    }
    return coords;
  }, []);

  useEffect(() => {
    return () => {
      waveGeo.dispose();
      traceTubes.forEach((t) => t.dispose());
    };
  }, [waveGeo, traceTubes]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const pos = waveGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.hypot(x, y);
      pos.setZ(
        i,
        Math.sin(x * 1.8 + t * 1.9) * 0.28 +
          Math.cos(y * 2.1 - t * 1.5) * 0.24 +
          Math.sin(r * 2.4 - t * 2.2) * 0.14
      );
    }
    pos.needsUpdate = true;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.x += dt * 0.18;
    }
    if (traceGroupRef.current) {
      traceGroupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
  });

  return (
    <group scale={detail ? 0.98 : 0.86}>
      {/* Undulating Quantum Probability Surface */}
      <mesh geometry={waveGeo} rotation={[-Math.PI / 2.65, 0, 0]} position={[0, -0.8, 0]}>
        <meshBasicMaterial color="#9BA2AA" wireframe transparent opacity={0.44} />
      </mesh>

      {/* Suspended CRYSTALS-Kyber 3x3x3 Lattice Core */}
      <group ref={coreRef} position={[0, 0.3, 0]}>
        {latticeNodes.map((p, idx) => (
          <mesh key={idx} position={p}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshPhysicalMaterial
              color={idx === 13 || idx % 5 === 0 ? '#FF641F' : '#C6CBD1'}
              emissive={idx === 13 ? '#FF641F' : '#000'}
              emissiveIntensity={idx === 13 ? 0.85 : 0}
              metalness={0.94}
              roughness={0.16}
            />
          </mesh>
        ))}
        <mesh>
          <boxGeometry args={[1.08, 1.08, 1.08]} />
          <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.38} />
        </mesh>
      </group>

      {/* Dual 3D Side-Channel Power Trace Curves */}
      <group ref={traceGroupRef}>
        <mesh geometry={traceTubes[0]}>
          <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.75} />
        </mesh>
        <mesh geometry={traceTubes[1]}>
          <meshStandardMaterial color="#F1F1EF" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

/* ============================================================================
   05. AI PROCUREMENT — ENTERPRISE SUPPLY NETWORK & PARABOLIC BID ARCS
   ============================================================================ */
function Procurement3D({ detail }: { detail: boolean }) {
  const grpRef = useRef<THREE.Group>(null);
  const turbineRef = useRef<THREE.Mesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);

  const docks: [number, number, number][] = [
    [-2.5, 0.75, 0.65],
    [2.5, 0.85, -0.55],
    [-2.35, -0.8, -0.7],
    [2.4, -0.75, 0.7],
    [0, 1.5, -1.0],
    [0, -1.35, 1.05],
  ];

  const { curves, tubes } = useMemo(() => {
    const cList = docks.map((p) => {
      const start = new THREE.Vector3(...p);
      const mid = start.clone().multiplyScalar(0.5);
      mid.y += 0.65;
      return new THREE.CatmullRomCurve3([start, mid, new THREE.Vector3(0, 0, 0)]);
    });
    const tList = cList.map((c) => new THREE.TubeGeometry(c, 48, 0.024, 8, false));
    return { curves: cList, tubes: tList };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => () => tubes.forEach((t) => t.dispose()), [tubes]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    if (grpRef.current) {
      grpRef.current.rotation.y += dt * 0.22;
      grpRef.current.rotation.x = 0.22 + Math.sin(t * 0.35) * 0.08;
    }
    if (turbineRef.current) {
      turbineRef.current.rotation.z -= dt * 0.5;
    }
    if (pulsesRef.current) {
      for (let i = 0; i < curves.length; i++) {
        const u = (t * 0.34 + i * 0.16) % 1;
        curves[i].getPointAt(u, dummy.position);
        dummy.scale.setScalar(0.9);
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={grpRef} scale={detail ? 0.98 : 0.88}>
      {tubes.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#FF641F' : '#9BA2AA'}
            emissive={idx % 2 === 0 ? '#C84412' : '#000000'}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Central Bid-Evaluation Turbine Core */}
      <mesh>
        <octahedronGeometry args={[0.72, 0]} />
        <meshPhysicalMaterial color="#C6CBD1" metalness={0.96} roughness={0.14} clearcoat={1} />
      </mesh>
      <mesh ref={turbineRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.032, 12, 64]} />
        <meshStandardMaterial color="#FF641F" emissive="#FF641F" emissiveIntensity={0.75} />
      </mesh>

      {/* Supplier & Procurement Dock Modules */}
      {docks.map((p, i) => (
        <group key={i} position={p}>
          <mesh rotation={[0.4, i * 0.6, 0]}>
            <boxGeometry args={[0.46, 0.34, 0.46]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#2A2F36' : '#B8BDC3'}
              metalness={0.94}
              roughness={0.18}
            />
          </mesh>
          <mesh rotation={[0.4, i * 0.6, 0]}>
            <boxGeometry args={[0.62, 0.48, 0.62]} />
            <meshStandardMaterial color="#FF641F" wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      ))}

      <instancedMesh ref={pulsesRef} args={[undefined, undefined, curves.length]}>
        <octahedronGeometry args={[0.095, 0]} />
        <meshBasicMaterial color="#FF641F" />
      </instancedMesh>
    </group>
  );
}

/* ============================================================================
   06. ANIMAL TFDB — GENOMIC DOUBLE-HELIX & DATA FILTERING PIPELINE PLANES
   ============================================================================ */
function Tfdb3D({ detail }: { detail: boolean }) {
  const helixRef = useRef<THREE.Group>(null);
  const stagesRef = useRef<THREE.Group>(null);

  const { tubeA, tubeB, rungs } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    const rList: { x: number; a: number }[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -3.1 + t * 6.2;
      const a = t * Math.PI * 4.2;
      ptsA.push(new THREE.Vector3(x, Math.sin(a) * 0.92, Math.cos(a) * 0.92));
      ptsB.push(new THREE.Vector3(x, Math.sin(a + Math.PI) * 0.92, Math.cos(a + Math.PI) * 0.92));
      if (i % 3 === 0) rList.push({ x, a });
    }
    return {
      tubeA: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 96, 0.048, 8, false),
      tubeB: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 96, 0.048, 8, false),
      rungs: rList,
    };
  }, []);

  useEffect(() => {
    return () => {
      tubeA.dispose();
      tubeB.dispose();
    };
  }, [tubeA, tubeB]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (helixRef.current) {
      helixRef.current.rotation.x += dt * 0.38;
      helixRef.current.rotation.y = Math.sin(t * 0.25) * 0.22;
    }
    if (stagesRef.current) {
      stagesRef.current.rotation.z = Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <group scale={detail ? 0.96 : 0.86}>
      {/* Diagonal Double-Helix Strand & Base-Pair Bridges */}
      <group ref={helixRef} rotation={[0, 0, 0.16]}>
        <mesh geometry={tubeA}>
          <meshStandardMaterial color="#FF641F" emissive="#C84412" emissiveIntensity={0.7} />
        </mesh>
        <mesh geometry={tubeB}>
          <meshPhysicalMaterial color="#C6CBD1" metalness={0.96} roughness={0.14} clearcoat={0.8} />
        </mesh>
        {rungs.map((r, i) => (
          <group key={i} position={[r.x, 0, 0]} rotation={[r.a, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.022, 0.022, 1.82, 8]} />
              <meshStandardMaterial color={i % 3 === 0 ? '#FF641F' : '#8A9199'} metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.9, 0]}>
              <octahedronGeometry args={[0.07, 0]} />
              <meshBasicMaterial color="#F1F1EF" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Stepped Dataset Transformation Filter Planes (Scrape -> Clean -> DL Matrix) */}
      <group ref={stagesRef}>
        {[-1.7, 0, 1.7].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <ringGeometry args={[1.22, 1.48, 6]} />
            <meshStandardMaterial
              color={idx === 2 ? '#FF641F' : '#9BA2AA'}
              emissive={idx === 2 ? '#C84412' : '#000000'}
              emissiveIntensity={0.5}
              side={THREE.DoubleSide}
              wireframe={idx !== 2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ============================================================================
   SHARED CANVAS WRAPPER FOR BOTH PROJECT CARDS & EXPANDED DETAIL STAGE
   ============================================================================ */
export function ProjectCardVisual({
  projectId,
  paused = false,
}: {
  projectId: string;
  paused?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '80px 0px', threshold: 0.01 }
    );
    obs.observe(el);

    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const fallback = <ProjectSchematic projectId={projectId} />;

  if (reduced || contextLost) {
    return <div ref={hostRef} className="h-full w-full">{fallback}</div>;
  }

  return (
    <div ref={hostRef} className="relative h-full w-full bg-[#07080B]">
      <div className="computational-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      {inView ? (
        <VisualErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={[1, 1.3]}
              frameloop={hidden || paused ? 'never' : 'always'}
              camera={{ position: [0, 0.45, 5.5], fov: 44 }}
              gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
              onCreated={({ gl }) => {
                gl.toneMapping = THREE.ACESFilmicToneMapping;
                gl.toneMappingExposure = 1.15;
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              <ambientLight intensity={0.6} color="#1a1d22" />
              <directionalLight position={[5, 6, 5]} intensity={2.6} color="#F1F1EF" />
              <directionalLight position={[-5, -2, -4]} intensity={1.3} color="#B8BDC3" />
              <pointLight position={[2.2, 2.0, 3.2]} intensity={2.0} color="#FF641F" />
              {projectId === 'workflow' && <Workflow3D detail={false} />}
              {projectId === 'fintech' && <Fintech3D detail={false} />}
              {projectId === 'cybersecurity' && <Cyber3D detail={false} />}
              {projectId === 'quantum' && <Quantum3D detail={false} />}
              {projectId === 'procurement' && <Procurement3D detail={false} />}
              {projectId === 'tfdb' && <Tfdb3D detail={false} />}
            </Canvas>
          </Suspense>
        </VisualErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default function ProjectDetailVisual({ projectId }: { projectId: string }) {
  const reduced = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  const fallback = <ProjectSchematic projectId={projectId} />;

  if (reduced || contextLost) {
    return <div className="h-full w-full">{fallback}</div>;
  }

  return (
    <div className="relative h-full w-full bg-[#060709]">
      <div className="computational-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <VisualErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 1.65]}
            camera={{ position: [0, 0.5, 5.2], fov: 44 }}
            gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.2;
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <ambientLight intensity={0.48} color="#181b20" />
            <directionalLight position={[5, 6, 5]} intensity={2.6} color="#F1F1EF" />
            <directionalLight position={[-5, -2, -4]} intensity={1.4} color="#9BA2AA" />
            <pointLight position={[-2.8, 2.2, 3.2]} intensity={2.0} color="#FF641F" />
            <Environment resolution={64}>
              <Lightformer form="rect" intensity={3.2} color="#F1F1EF" position={[0, 5, -3]} scale={[8, 2, 1]} />
              <Lightformer form="rect" intensity={1.8} color="#B8BDC3" position={[-5, 2, 3]} scale={[6, 1.5, 1]} />
              <Lightformer form="ring" intensity={1.3} color="#FF641F" position={[3, -3, 2]} scale={2.4} />
            </Environment>
            {projectId === 'workflow' && <Workflow3D detail={true} />}
            {projectId === 'fintech' && <Fintech3D detail={true} />}
            {projectId === 'cybersecurity' && <Cyber3D detail={true} />}
            {projectId === 'quantum' && <Quantum3D detail={true} />}
            {projectId === 'procurement' && <Procurement3D detail={true} />}
            {projectId === 'tfdb' && <Tfdb3D detail={true} />}
          </Canvas>
        </Suspense>
      </VisualErrorBoundary>
    </div>
  );
}
