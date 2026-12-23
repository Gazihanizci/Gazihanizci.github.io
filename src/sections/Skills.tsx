import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../components/ui/SectionHeader';
import { skillCategories } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { scrollState } from '../components/3d/scrollState';

interface SphereNode {
  id: string;
  name: string;
  catKey: string;
  titleKey: string;
  x: number;
  y: number;
  z: number;
}

export default function Skills() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [rot, setRot] = useState({ x: 0.24, y: 0 });
  const [activeCat, setActiveCat] = useState<string>('backend');
  const [activeNode, setActiveNode] = useState<SphereNode | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const mouseOffsetRef = useRef({ x: 0, y: 0 });
  const rotRef = useRef({ x: 0.24, y: 0 });
  const hoveredRef = useRef(false);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const nodes: SphereNode[] = useMemo(() => {
    const seen = new Set<string>();
    const list: { name: string; catKey: string; titleKey: string }[] = [];
    for (const cat of skillCategories) {
      for (const s of cat.skills) {
        if (!seen.has(s.name)) {
          seen.add(s.name);
          list.push({ name: s.name, catKey: cat.key, titleKey: cat.titleKey });
        }
      }
    }

    const n = list.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return list.map((item, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        id: `${item.catKey}-${item.name}`,
        name: item.name,
        catKey: item.catKey,
        titleKey: item.titleKey,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  useEffect(() => {
    if (reduced) return;
    let rafId: number;

    const tick = () => {
      const speed = hoveredRef.current ? 0.0012 : 0.003;
      const scrollBias = scrollState.activeSectionProgress * 0.0035;
      rotRef.current.y += speed + scrollBias + mouseOffsetRef.current.x * 0.014;
      rotRef.current.x +=
        (0.24 + (scrollState.activeSectionProgress - 0.5) * 0.35 + mouseOffsetRef.current.y * 0.35 - rotRef.current.x) *
        0.045;
      setRot({ x: rotRef.current.x, y: rotRef.current.y });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  const radius = viewportWidth < 480 ? 124 : viewportWidth < 768 ? 164 : 222;
  const viewHalf = radius + 72;

  const projected = useMemo(() => {
    const cosY = Math.cos(rot.y);
    const sinY = Math.sin(rot.y);
    const cosX = Math.cos(rot.x);
    const sinX = Math.sin(rot.x);

    const raw = nodes.map((node) => {
      const x1 = node.x * cosY - node.z * sinY;
      const z1 = node.z * cosY + node.x * sinY;
      const y2 = node.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + node.y * sinX;
      const perspectiveScale = 1 / (1 - z2 * 0.24);
      const depth = (z2 + 1) / 2;

      return {
        ...node,
        px: x1 * radius * perspectiveScale,
        py: y2 * radius * perspectiveScale,
        pz: z2,
        depth,
      };
    });

    const focusCat = activeNode ? activeNode.catKey : activeCat;
    const focusName = activeNode ? activeNode.name : '';

    const sorted = [...raw].sort((a, b) => {
      const aPri = a.name === focusName ? 2 : a.catKey === focusCat ? 1 : 0;
      const bPri = b.name === focusName ? 2 : b.catKey === focusCat ? 1 : 0;
      if (aPri !== bPri) return bPri - aPri;
      return b.pz - a.pz;
    });

    const visibleLabels = new Set<string>();
    const placed: { x: number; y: number }[] = [];

    for (const item of sorted) {
      const isSelected = item.name === focusName;
      // Show labels on the front hemisphere with generous collision clearance so text stays sharp and uncrowded
      if (!isSelected && item.pz <= 0.18) continue;

      const distFromCenter = Math.hypot(item.px, item.py);
      if (!isSelected && distFromCenter < 38) continue;

      const minDx = viewportWidth < 640 ? 96 : 124;
      const minDy = viewportWidth < 640 ? 34 : 40;
      const collides = placed.some(
        (box) => Math.abs(box.x - item.px) < minDx && Math.abs(box.y - item.py) < minDy
      );
      if (!collides || isSelected) {
        visibleLabels.add(item.id);
        placed.push({ x: item.px, y: item.py });
      }
    }

    return raw.map((item) => ({
      ...item,
      showLabel: visibleLabels.has(item.id),
    }));
  }, [nodes, rot, radius, viewportWidth, activeCat, activeNode]);

  const focusCat = activeNode ? activeNode.catKey : activeCat;

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="04"
          tag={t('skills.sectionTag')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Enlarged Interactive 3D Neural Technology Sphere */}
          {!reduced && (
            <div
              className="relative mx-auto flex h-[380px] w-full max-w-[600px] items-center justify-center overflow-hidden rounded-none select-none sm:h-[520px] lg:col-span-6 lg:h-[560px]"
              onMouseEnter={() => {
                hoveredRef.current = true;
              }}
              onMouseLeave={() => {
                hoveredRef.current = false;
                mouseOffsetRef.current = { x: 0, y: 0 };
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                mouseOffsetRef.current = {
                  x: (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2),
                  y: (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2),
                };
              }}
            >
              {/* Concentric Orbital Halo Backing behind Sphere */}
              <svg
                viewBox={`${-viewHalf} ${-viewHalf} ${viewHalf * 2} ${viewHalf * 2}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx={0}
                  cy={0}
                  r={radius * 1.04}
                  fill="none"
                  stroke="#363B43"
                  strokeOpacity={0.65}
                  strokeWidth={1}
                  strokeDasharray="4 8"
                />
                <ellipse
                  cx={0}
                  cy={0}
                  rx={radius * 1.08}
                  ry={radius * 0.34}
                  fill="none"
                  stroke="#FF641F"
                  strokeOpacity={0.32}
                  strokeWidth={1}
                  transform={`rotate(${(rot.y * 18) % 360})`}
                />
                <ellipse
                  cx={0}
                  cy={0}
                  rx={radius * 0.42}
                  ry={radius * 1.04}
                  fill="none"
                  stroke="#9BA2AA"
                  strokeOpacity={0.22}
                  strokeWidth={0.85}
                />

                {projected.map((a, i) =>
                  projected.slice(i + 1).map((b) => {
                    if (a.catKey !== b.catKey) return null;
                    const isActiveEdge = a.catKey === focusCat;
                    const avgDepth = (a.depth + b.depth) / 2;
                    return (
                      <line
                        key={`${a.id}-${b.id}`}
                        x1={a.px}
                        y1={a.py}
                        x2={b.px}
                        y2={b.py}
                        stroke={isActiveEdge ? '#FF641F' : '#8A9199'}
                        strokeWidth={isActiveEdge ? 1.45 : 0.7}
                        strokeOpacity={isActiveEdge ? 0.25 + avgDepth * 0.45 : 0.09 + avgDepth * 0.11}
                      />
                    );
                  })
                )}
              </svg>

              {/* Central Glowing Core Node */}
              <div
                aria-hidden="true"
                className="pointer-events-none h-3.5 w-3.5 rounded-full border border-[#FF641F] bg-[#FF641F]/30 shadow-[0_0_24px_rgba(255,100,31,0.5)]"
              />

              {projected.map((node) => {
                const isSelected = activeNode?.name === node.name;
                const isCatActive = node.catKey === focusCat;
                const scale = 0.75 + node.depth * 0.42;
                const opacity = 0.45 + node.depth * 0.55;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveNode(node);
                      setActiveCat(node.catKey);
                    }}
                    onClick={() => {
                      setActiveNode(node);
                      setActiveCat(node.catKey);
                    }}
                    aria-label={node.name}
                    style={{
                      transform: `translate3d(${node.px.toFixed(1)}px, ${node.py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                      opacity,
                      zIndex: isSelected ? 90 : node.showLabel ? Math.round(node.depth * 50) + 15 : Math.round(node.depth * 20),
                    }}
                    className="group absolute flex items-center gap-2"
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                        isSelected
                          ? 'scale-150 bg-[#FF641F] shadow-[0_0_16px_#FF641F]'
                          : isCatActive
                          ? 'bg-[#F1F1EF] shadow-[0_0_8px_rgba(241,241,239,0.5)]'
                          : 'bg-[#9BA2AA] group-hover:bg-[#FF641F]'
                      }`}
                    />
                    {node.showLabel && (
                      <span
                        className={`border px-2.5 py-1 font-mono text-xs font-semibold whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.92)] backdrop-blur-md transition-colors ${
                          isSelected
                            ? 'border-[#FF641F] bg-[#050505]/96 text-[#FF641F]'
                            : isCatActive
                            ? 'border-[#B8BDC3]/80 bg-[#050505]/95 text-[#F1F1EF]'
                            : 'border-[#363B43] bg-[#050505]/94 text-[#F1F1EF]'
                        }`}
                      >
                        {node.name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Right: High-Contrast Grouped Hierarchical Engineering Matrix (No FOCUS NODE panel) */}
          <div className={reduced ? 'lg:col-span-12' : 'lg:col-span-6'}>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillCategories.map((cat) => {
                const isActive = focusCat === cat.key;
                return (
                  <div
                    key={cat.key}
                    onMouseEnter={() => {
                      setActiveCat(cat.key);
                      setActiveNode(null);
                    }}
                    onClick={() => {
                      setActiveCat(cat.key);
                      setActiveNode(null);
                    }}
                    className={`cursor-pointer border p-5 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors duration-300 ${
                      isActive
                        ? 'border-[#FF641F]/80 bg-[#0B0E13]/96'
                        : 'border-[#363B43]/85 bg-[#07090C]/92 hover:border-[#9BA2AA]'
                    }`}
                  >
                    <div className="mb-3.5 flex items-center justify-between">
                      <h3 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#F1F1EF] uppercase">
                        {t(cat.titleKey)}
                      </h3>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-[#FF641F]' : 'bg-[#4B525C]'
                        }`}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => {
                        const isNodeHit = activeNode?.name === skill.name;
                        return (
                          <span
                            key={skill.name}
                            className={`border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                              isNodeHit
                                ? 'border-[#FF641F] bg-[#FF641F]/20 text-[#FF641F]'
                                : isActive
                                ? 'border-[#4B525C] bg-[#0D1015] text-[#F1F1EF]'
                                : 'border-[#25292D] bg-[#050505]/95 text-[#DDE2E7]'
                            }`}
                          >
                            {skill.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
