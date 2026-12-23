import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function WebGLCorridor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (reduced || contextLost) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const isLight = () => document.documentElement.classList.contains('light');
    const fogColorDark = new THREE.Color(0x050913);
    const fogColorLight = new THREE.Color(0xecf2fa);
    const fog = new THREE.FogExp2(isLight() ? 0xecf2fa : 0x050913, 0.015);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      180
    );

    const splinePoints = [
      new THREE.Vector3(0, 1.0, 10),
      new THREE.Vector3(1.6, 0.7, -14),
      new THREE.Vector3(-1.8, 1.2, -38),
      new THREE.Vector3(1.8, 0.6, -62),
      new THREE.Vector3(-1.4, 1.1, -86),
      new THREE.Vector3(1.2, 0.8, -110),
      new THREE.Vector3(0, 1.0, -138),
    ];
    const curve = new THREE.CatmullRomCurve3(splinePoints, false, 'catmullrom', 0.5);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // Multi-layered 3D WebGL Intro Scene (Wireframe Icosahedron + Cube + Energy Rings + Flowing Data Lines)
    const introGroup = new THREE.Group();
    introGroup.position.set(0, 1.0, 14.8);

    const introIcoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const introCubeGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45);
    const introRing1Geo = new THREE.TorusGeometry(2.45, 0.03, 12, 64);
    const introRing2Geo = new THREE.TorusGeometry(2.95, 0.025, 12, 64);

    const introIcoMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.78,
    });
    const introCubeMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const introRing1Mat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.6,
    });
    const introRing2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.5,
    });

    const introIco = new THREE.Mesh(introIcoGeo, introIcoMat);
    const introCube = new THREE.Mesh(introCubeGeo, introCubeMat);
    const introRing1 = new THREE.Mesh(introRing1Geo, introRing1Mat);
    const introRing2 = new THREE.Mesh(introRing2Geo, introRing2Mat);
    introRing1.rotation.x = Math.PI / 3;
    introRing2.rotation.y = Math.PI / 4;
    introGroup.add(introIco, introCube, introRing1, introRing2);

    // Data/node lines flowing into the center
    const linkPts: THREE.Vector3[] = [];
    for (let i = 0; i < 24; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.8;
      linkPts.push(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }
    const linkGeo = new THREE.BufferGeometry().setFromPoints(linkPts);
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.42,
    });
    introGroup.add(new THREE.LineSegments(linkGeo, linkMat));
    scene.add(introGroup);
    geometriesToDispose.push(introIcoGeo, introCubeGeo, introRing1Geo, introRing2Geo, linkGeo);
    materialsToDispose.push(introIcoMat, introCubeMat, introRing1Mat, introRing2Mat, linkMat);

    // Subtle, calm distant starfield (reduced density so foreground 3D shines)
    const particleCount = window.innerWidth < 768 ? 220 : 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x00e5ff);
    const cViolet = new THREE.Color(0x8b5cf6);
    const cMuted = new THREE.Color(0x64748b);

    for (let i = 0; i < particleCount; i++) {
      const t = Math.random();
      const basePt = curve.getPointAt(t);
      positions[i * 3] = basePt.x + (Math.random() - 0.5) * 36;
      positions[i * 3 + 1] = basePt.y + (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = basePt.z + (Math.random() - 0.5) * 20;

      const pick = Math.random();
      const col = pick < 0.35 ? cCyan : pick < 0.65 ? cViolet : cMuted;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.095,
      vertexColors: true,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    geometriesToDispose.push(particleGeo);
    materialsToDispose.push(particleMat);

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let introActive = sessionStorage.getItem('gazihan-3d-intro-seen') !== '1';
    let introZoom = introActive ? 9.5 : 0;

    const onIntroDone = () => {
      introActive = false;
    };
    window.addEventListener('nexus-intro-done', onIntroDone);

    let targetScroll = 0;
    let currentScroll = 0;
    let mouseX = 0;
    let mouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    };
    updateScroll();

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);

    const lookAtPos = new THREE.Vector3();
    const lightCobalt = new THREE.Color(0x0284c7);
    const darkCyan = new THREE.Color(0x00e5ff);
    const lightIndigo = new THREE.Color(0x4338ca);
    const darkViolet = new THREE.Color(0x8b5cf6);

    let rafId: number;
    let clockTime = 0;

    const animate = () => {
      clockTime += 0.016;

      // Instant theme sync for FogExp2 & intro colors
      const lightMode = isLight();
      fog.color.lerp(lightMode ? fogColorLight : fogColorDark, 0.14);
      introIcoMat.color.lerp(lightMode ? lightCobalt : darkCyan, 0.14);
      introRing1Mat.color.lerp(lightMode ? lightCobalt : darkCyan, 0.14);
      linkMat.color.lerp(lightMode ? lightCobalt : darkCyan, 0.14);
      introCubeMat.color.lerp(lightMode ? lightIndigo : darkViolet, 0.14);
      introRing2Mat.color.lerp(lightMode ? lightIndigo : darkViolet, 0.14);
      particleMat.opacity = lightMode ? 0.28 : 0.38;

      if (introActive) {
        introIco.rotation.x += 0.012;
        introIco.rotation.y += 0.018;
        introCube.rotation.x -= 0.014;
        introCube.rotation.y -= 0.012;
        introRing1.rotation.z += 0.022;
        introRing2.rotation.x += 0.018;
        introZoom += (6.0 - introZoom) * 0.045;
        introGroup.visible = true;
      } else if (introZoom > 0.05) {
        // Camera zoom-through fade out
        introZoom += (0 - introZoom) * 0.09;
        introIcoMat.opacity = Math.max(0, introIcoMat.opacity - 0.04);
        introCubeMat.opacity = Math.max(0, introCubeMat.opacity - 0.04);
        introRing1Mat.opacity = Math.max(0, introRing1Mat.opacity - 0.04);
        introRing2Mat.opacity = Math.max(0, introRing2Mat.opacity - 0.04);
        linkMat.opacity = Math.max(0, linkMat.opacity - 0.03);
        if (introZoom <= 0.1) introGroup.visible = false;
      } else {
        introGroup.visible = false;
      }

      currentScroll += (targetScroll - currentScroll) * 0.075;
      currentMouseX += (mouseX - currentMouseX) * 0.06;
      currentMouseY += (mouseY - currentMouseY) * 0.06;

      const safeT = Math.min(Math.max(currentScroll * 0.94, 0), 0.94);
      const lookT = Math.min(safeT + 0.055, 0.999);

      const camPos = curve.getPointAt(safeT);
      const aheadPos = curve.getPointAt(lookT);

      camera.position.set(
        camPos.x + currentMouseX * 0.85,
        camPos.y - currentMouseY * 0.55,
        camPos.z + introZoom
      );

      lookAtPos.set(
        aheadPos.x + currentMouseX * 1.4,
        aheadPos.y - currentMouseY * 0.9,
        aheadPos.z
      );
      camera.lookAt(lookAtPos);
      camera.rotation.z += -currentMouseX * 0.02;

      particles.rotation.z = Math.sin(clockTime * 0.05) * 0.025;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('nexus-intro-done', onIntroDone);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [reduced, contextLost]);

  if (reduced || contextLost) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
