import { ShieldCheck, Lock, CheckCircle2, Activity, Cpu, Database, Sparkles, TrendingUp, GitBranch, Layers } from 'lucide-react';

interface Props {
  projectId: string;
  compact?: boolean;
}

export default function ProjectPreview({ projectId, compact = false }: Props) {
  const scaleClass = compact ? 'scale-[0.92] sm:scale-100' : 'scale-100';

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-void-black via-deep-navy to-void-black p-3 sm:p-4 select-none">
      {/* Subtle adaptive grid */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-cyan/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-neon-violet/15 blur-2xl" />

      <div className={`relative z-10 flex h-full w-full items-center justify-center ${scaleClass}`}>
        {projectId === 'fintech' && <FintechMockup />}
        {projectId === 'workflow' && <WorkflowMockup />}
        {projectId === 'cybersecurity' && <CybersecurityMockup />}
        {projectId === 'quantum' && <QuantumMockup />}
        {projectId === 'procurement' && <ProcurementMockup />}
        {projectId === 'tfdb' && <TfdbMockup />}
      </div>
    </div>
  );
}

function FintechMockup() {
  return (
    <div className="flex w-full max-w-[300px] items-center gap-2.5">
      {/* Realistic Phone Frame */}
      <div className="w-[162px] shrink-0 rounded-2xl border border-electric-cyan/30 bg-deep-navy/95 p-2.5 shadow-xl">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-muted-gray/30" />
        <div className="flex items-center justify-between text-[9px] text-muted-gray">
          <span className="font-mono">PORTFOLIO</span>
          <span className="flex items-center gap-0.5 text-emerald-400 font-semibold">
            <TrendingUp size={9} /> +18.4%
          </span>
        </div>
        <div className="mt-0.5 font-heading text-sm font-bold text-soft-white">₺248,940</div>
        {/* Mini Sparkline */}
        <svg viewBox="0 0 120 36" className="mt-1.5 h-8 w-full overflow-visible">
          <defs>
            <linearGradient id="finFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 30 L20 24 L40 27 L62 14 L84 18 L104 6 L120 8 L120 36 L0 36 Z" fill="url(#finFill)" />
          <path d="M0 30 L20 24 L40 27 L62 14 L84 18 L104 6 L120 8" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="mt-1.5 space-y-1">
          <div className="flex items-center justify-between rounded bg-white/[0.04] px-1.5 py-1 text-[8px]">
            <span className="font-mono text-soft-white">TECH ETF</span>
            <span className="text-emerald-400">+4.2%</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/[0.04] px-1.5 py-1 text-[8px]">
            <span className="font-mono text-soft-white">BIST 30</span>
            <span className="text-electric-cyan">+2.9%</span>
          </div>
        </div>
      </div>

      {/* Floating Backend API Cards */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="rounded-lg border border-electric-cyan/25 bg-deep-navy/90 p-2 shadow-md">
          <div className="flex items-center gap-1 text-[8px] font-mono text-electric-cyan">
            <Lock size={9} /> JWT AUTH
          </div>
          <div className="mt-1 text-[9px] font-semibold text-soft-white">Spring Boot API</div>
          <div className="mt-0.5 font-mono text-[8px] text-emerald-400">200 OK · Secured</div>
        </div>
        <div className="rounded-lg border border-neon-violet/25 bg-deep-navy/90 p-2 shadow-md">
          <div className="text-[8px] font-mono text-neon-violet">P&amp;L ENGINE</div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-white/10">
            <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-electric-cyan to-neon-violet" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowMockup() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-electric-cyan/25 bg-deep-navy/95 p-3 shadow-xl">
      {/* Window Bar */}
      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[8px] text-muted-gray">workflow-engine.sys</span>
        <span className="rounded bg-electric-cyan/15 px-1.5 py-0.5 font-mono text-[8px] text-electric-cyan">RBAC</span>
      </div>

      {/* Parallel Flow Diagram */}
      <div className="flex items-center justify-between gap-1.5">
        <div className="rounded-md border border-electric-cyan/30 bg-electric-cyan/10 px-2 py-1.5 text-center">
          <div className="font-mono text-[8px] text-electric-cyan">STEP 01</div>
          <div className="text-[9px] font-semibold text-soft-white">Request</div>
        </div>

        <GitBranch size={12} className="shrink-0 text-muted-gray" />

        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between rounded-md border border-neon-violet/30 bg-neon-violet/10 px-2 py-1">
            <span className="text-[8px] font-semibold text-soft-white">Finance</span>
            <CheckCircle2 size={10} className="text-emerald-400" />
          </div>
          <div className="flex items-center justify-between rounded-md border border-electric-cyan/30 bg-electric-cyan/10 px-2 py-1">
            <span className="text-[8px] font-semibold text-soft-white">Legal</span>
            <CheckCircle2 size={10} className="text-electric-cyan" />
          </div>
        </div>

        <div className="rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-1.5 text-center">
          <div className="font-mono text-[8px] text-emerald-400">SLA</div>
          <div className="text-[9px] font-bold text-soft-white">Done</div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="mt-2.5 flex items-center justify-between rounded bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-muted-gray">
        <span>Spring Boot + JPA</span>
        <span className="text-electric-cyan">Dynamic Forms Active</span>
      </div>
    </div>
  );
}

function CybersecurityMockup() {
  return (
    <div className="flex w-full max-w-[290px] items-center gap-3">
      <div className="w-[152px] shrink-0 rounded-2xl border border-neon-violet/35 bg-deep-navy/95 p-2.5 shadow-xl">
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-muted-gray/30" />
        <div className="flex flex-col items-center py-1">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-electric-cyan bg-electric-cyan/10">
            <ShieldCheck size={20} className="text-electric-cyan" />
          </div>
          <div className="mt-1.5 font-heading text-xs font-bold text-soft-white">Score: 92%</div>
          <div className="font-mono text-[8px] text-neon-violet">Level 4 Defender</div>
        </div>
        <div className="mt-2 space-y-1">
          <div className="rounded bg-white/[0.04] px-2 py-1 text-[8px] text-soft-white">
            ✓ Phishing Defense
          </div>
          <div className="rounded bg-white/[0.04] px-2 py-1 text-[8px] text-electric-cyan">
            ● API Security Quiz
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div className="rounded-lg border border-electric-cyan/25 bg-deep-navy/90 p-2">
          <div className="font-mono text-[8px] text-electric-cyan">FLUTTER UI</div>
          <div className="mt-0.5 text-[9px] font-semibold text-soft-white">Daily Tasks</div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-white/10">
            <div className="h-1.5 w-3/4 rounded-full bg-electric-cyan" />
          </div>
        </div>
        <div className="rounded-lg border border-neon-violet/25 bg-deep-navy/90 p-2">
          <div className="font-mono text-[8px] text-neon-violet">FIREBASE</div>
          <div className="mt-0.5 text-[9px] text-muted-gray">Cloud Progress Sync</div>
        </div>
      </div>
    </div>
  );
}

function QuantumMockup() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-neon-violet/30 bg-deep-navy/95 p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1 font-mono text-[8px] text-electric-cyan">
          <Activity size={10} /> POWER TRACE OSCILLOSCOPE
        </span>
        <span className="rounded border border-neon-violet/30 bg-neon-violet/10 px-1.5 py-0.5 font-mono text-[8px] text-neon-violet">
          1D-CNN
        </span>
      </div>

      {/* Oscilloscope Waveform */}
      <div className="rounded-lg border border-white/10 bg-void-black/80 p-2">
        <svg viewBox="0 0 260 54" className="h-12 w-full">
          <path
            d="M0 30 L18 30 L24 14 L30 44 L36 10 L42 38 L50 28 L72 28 L78 8 L85 48 L92 16 L98 36 L112 28 L138 28 L145 12 L152 42 L158 18 L166 32 L190 28 L198 6 L206 46 L214 14 L222 30 L260 30"
            fill="none"
            stroke="var(--accent-cyan)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M0 36 L34 36 L44 24 L54 44 L64 26 L90 36 L124 36 L134 22 L144 46 L156 28 L180 36 L260 36"
            fill="none"
            stroke="var(--accent-violet)"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center font-mono text-[8px]">
        <div className="rounded bg-white/[0.04] p-1.5">
          <div className="text-muted-gray">ALGO</div>
          <div className="mt-0.5 font-semibold text-electric-cyan">Kyber</div>
        </div>
        <div className="rounded bg-white/[0.04] p-1.5">
          <div className="text-muted-gray">MODEL</div>
          <div className="mt-0.5 font-semibold text-neon-violet">Conv1D</div>
        </div>
        <div className="rounded bg-white/[0.04] p-1.5">
          <div className="text-muted-gray">STACK</div>
          <div className="mt-0.5 font-semibold text-soft-white">Python</div>
        </div>
      </div>
    </div>
  );
}

function ProcurementMockup() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-electric-cyan/25 bg-deep-navy/95 p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="flex items-center gap-1 font-mono text-[8px] text-electric-cyan">
          <Sparkles size={10} /> PROCUREMENT PORTAL
        </span>
        <span className="font-mono text-[8px] text-muted-gray">React + REST</span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2 py-1.5">
          <div>
            <div className="text-[9px] font-semibold text-soft-white">Supplier Alpha</div>
            <div className="font-mono text-[7px] text-muted-gray">Offer #402 · Ready</div>
          </div>
          <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-400">
            96 pts
          </span>
        </div>

        <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2 py-1.5">
          <div>
            <div className="text-[9px] font-semibold text-soft-white">Supplier Beta</div>
            <div className="font-mono text-[7px] text-muted-gray">Offer #403 · Review</div>
          </div>
          <span className="rounded bg-electric-cyan/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-electric-cyan">
            89 pts
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[8px] text-muted-gray">
        <span>Order Tracking</span>
        <span className="text-neon-violet">Frontend UI</span>
      </div>
    </div>
  );
}

function TfdbMockup() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-neon-violet/30 bg-deep-navy/95 p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1 font-mono text-[8px] text-neon-violet">
          <Database size={10} /> ANIMAL TFDB PIPELINE
        </span>
        <span className="rounded border border-electric-cyan/30 bg-electric-cyan/10 px-1.5 py-0.5 font-mono text-[8px] text-electric-cyan">
          TÜBİTAK 1002
        </span>
      </div>

      {/* Pipeline Stages */}
      <div className="grid grid-cols-4 gap-1 text-center font-mono text-[7px]">
        <div className="rounded border border-electric-cyan/25 bg-electric-cyan/10 py-1 text-electric-cyan">Scrape</div>
        <div className="rounded border border-neon-violet/25 bg-neon-violet/10 py-1 text-neon-violet">Clean</div>
        <div className="rounded border border-electric-cyan/25 bg-electric-cyan/10 py-1 text-electric-cyan">Label</div>
        <div className="rounded border border-emerald-400/30 bg-emerald-400/10 py-1 text-emerald-400">Train</div>
      </div>

      {/* Dataset Preview Table */}
      <div className="mt-2 space-y-1 rounded-lg border border-white/10 bg-void-black/70 p-2 font-mono text-[8px]">
        <div className="flex justify-between text-muted-gray">
          <span>TF_ID</span>
          <span>FAMILY</span>
          <span>STATUS</span>
        </div>
        <div className="flex justify-between text-soft-white">
          <span>ENS00142</span>
          <span className="text-electric-cyan">bZIP</span>
          <span className="text-emerald-400">VALID</span>
        </div>
        <div className="flex justify-between text-soft-white">
          <span>ENS00891</span>
          <span className="text-neon-violet">Homeobox</span>
          <span className="text-emerald-400">VALID</span>
        </div>
      </div>

      <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-muted-gray">
        <span className="flex items-center gap-1"><Cpu size={9} className="text-electric-cyan" /> Deep Learning Ready</span>
        <span className="flex items-center gap-1"><Layers size={9} className="text-neon-violet" /> Python</span>
      </div>
    </div>
  );
}
