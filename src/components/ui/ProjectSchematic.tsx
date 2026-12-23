import { motion } from 'framer-motion';

interface Props {
  projectId: string;
}

export default function ProjectSchematic({ projectId }: Props) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0B0D10] via-[#07080A] to-[#121418] p-4 select-none">
      <div className="computational-grid pointer-events-none absolute inset-0 opacity-65" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,100,31,0.08),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        {projectId === 'workflow' && <WorkflowSchematic />}
        {projectId === 'fintech' && <FintechSchematic />}
        {projectId === 'cybersecurity' && <CyberSchematic />}
        {projectId === 'quantum' && <QuantumSchematic />}
        {projectId === 'procurement' && <ProcurementSchematic />}
        {projectId === 'tfdb' && <TfdbSchematic />}
      </div>
    </div>
  );
}

function WorkflowSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <path d="M40 95 H115 C145 95 145 45 175 45 H255" fill="none" stroke="#9BA2AA" strokeWidth="1.6" />
      <path d="M40 95 H115 C145 95 145 145 175 145 H255" fill="none" stroke="#686D73" strokeWidth="1.6" />
      <path d="M255 45 H275 C295 45 295 95 315 95" fill="none" stroke="#FF641F" strokeWidth="1.8" />
      <path d="M255 145 H275 C295 145 295 95 315 95" fill="none" stroke="#C6CBD1" strokeWidth="1.6" />

      <motion.circle
        r="4"
        fill="#FF641F"
        animate={{ cx: [40, 115, 175, 255, 315], cy: [95, 95, 45, 45, 95] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        r="3"
        fill="#F1F1EF"
        animate={{ cx: [40, 115, 175, 255, 315], cy: [95, 95, 145, 145, 95] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
      />

      <rect x="16" y="75" width="48" height="40" fill="#141619" stroke="#C6CBD1" strokeWidth="1.2" />
      <text x="40" y="98" textAnchor="middle" fill="#F1F1EF" fontSize="8.5" fontFamily="monospace">INIT</text>

      <rect x="172" y="27" width="78" height="36" fill="#141619" stroke="#FF641F" strokeWidth="1.2" />
      <text x="211" y="48" textAnchor="middle" fill="#F1F1EF" fontSize="8.5" fontFamily="monospace">APPROVAL_A</text>

      <rect x="172" y="127" width="78" height="36" fill="#141619" stroke="#9BA2AA" strokeWidth="1.2" />
      <text x="211" y="148" textAnchor="middle" fill="#DDE2E7" fontSize="8.5" fontFamily="monospace">PARALLEL_B</text>

      <rect x="294" y="75" width="50" height="40" fill="#141619" stroke="#FF641F" strokeWidth="1.4" />
      <text x="319" y="98" textAnchor="middle" fill="#FF641F" fontSize="8.5" fontFamily="monospace">SLA</text>
    </svg>
  );
}

function FintechSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <defs>
        <linearGradient id="finMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF641F" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#08090A" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[55, 85, 115, 145].map((y) => (
        <line key={y} x1="25" y1={y} x2="335" y2={y} stroke="#25292D" strokeWidth="0.7" />
      ))}
      <path d="M25 148 L78 122 L128 134 L184 78 L236 94 L290 42 L335 55 L335 162 L25 162 Z" fill="url(#finMetal)" />
      <path d="M25 148 L78 122 L128 134 L184 78 L236 94 L290 42 L335 55" fill="none" stroke="#F1F1EF" strokeWidth="2.2" />
      <circle cx="290" cy="42" r="5" fill="#FF641F" />
      <circle cx="184" cy="78" r="3.5" fill="#C6CBD1" />
      <rect x="25" y="20" width="112" height="22" fill="#141619" stroke="#363B43" />
      <text x="81" y="34" textAnchor="middle" fill="#F1F1EF" fontSize="8.5" fontFamily="monospace">JWT // REST API</text>
    </svg>
  );
}

function CyberSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <circle cx="180" cy="92" r="72" fill="none" stroke="#363B43" strokeDasharray="4 6" />
      <circle cx="180" cy="92" r="48" fill="none" stroke="#9BA2AA" strokeWidth="1.2" />
      <polygon points="180,30 236,62 236,122 180,154 124,122 124,62" fill="#141619" stroke="#DDE2E7" strokeWidth="1.6" />
      <circle cx="180" cy="92" r="14" fill="none" stroke="#FF641F" strokeWidth="2" />
      <circle cx="180" cy="92" r="4" fill="#FF641F" />
      <line x1="48" y1="92" x2="124" y2="92" stroke="#9BA2AA" strokeWidth="1.2" />
      <line x1="236" y1="92" x2="312" y2="92" stroke="#FF641F" strokeWidth="1.2" />
      <text x="180" y="177" textAnchor="middle" fill="#C6CBD1" fontSize="8.5" fontFamily="monospace">DEFENSE LAYER // NODE</text>
    </svg>
  );
}

function QuantumSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <path
        d="M20 110 L55 110 L68 55 L82 145 L96 42 L110 138 L125 110 L165 110 L180 35 L195 155 L210 68 L225 125 L245 110 L285 110 L298 60 L312 135 L325 110 L345 110"
        fill="none"
        stroke="#F1F1EF"
        strokeWidth="1.8"
      />
      <path
        d="M20 130 L70 130 L90 92 L110 150 L135 130 L195 130 L215 88 L235 144 L265 130 L345 130"
        fill="none"
        stroke="#FF641F"
        strokeWidth="1.5"
      />
      <text x="24" y="28" fill="#DDE2E7" fontSize="8.5" fontFamily="monospace">CRYSTALS-KYBER // 1D-CNN TRACE</text>
    </svg>
  );
}

function ProcurementSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <line x1="80" y1="55" x2="180" y2="95" stroke="#9BA2AA" strokeWidth="1.4" />
      <line x1="80" y1="135" x2="180" y2="95" stroke="#9BA2AA" strokeWidth="1.4" />
      <line x1="280" y1="55" x2="180" y2="95" stroke="#FF641F" strokeWidth="1.6" />
      <line x1="280" y1="135" x2="180" y2="95" stroke="#DDE2E7" strokeWidth="1.4" />
      <circle cx="180" cy="95" r="28" fill="#141619" stroke="#F1F1EF" strokeWidth="1.6" />
      <text x="180" y="98" textAnchor="middle" fill="#FF641F" fontSize="8.5" fontFamily="monospace">OFFER HUB</text>
      <rect x="38" y="42" width="58" height="26" fill="#141619" stroke="#686D73" />
      <rect x="38" y="122" width="58" height="26" fill="#141619" stroke="#686D73" />
      <rect x="264" y="42" width="58" height="26" fill="#141619" stroke="#FF641F" />
      <rect x="264" y="122" width="58" height="26" fill="#141619" stroke="#C6CBD1" />
    </svg>
  );
}

function TfdbSchematic() {
  return (
    <svg viewBox="0 0 360 190" className="h-full w-full max-w-[350px]" aria-hidden="true">
      <path d="M40 92 C80 38, 140 38, 180 92 C220 146, 280 146, 320 92" fill="none" stroke="#F1F1EF" strokeWidth="2" />
      <path d="M40 92 C80 146, 140 146, 180 92 C220 38, 280 38, 320 92" fill="none" stroke="#FF641F" strokeWidth="2" />
      <g stroke="#9BA2AA" strokeWidth="1.2">
        <line x1="80" y1="60" x2="80" y2="124" />
        <line x1="115" y1="51" x2="115" y2="133" />
        <line x1="150" y1="66" x2="150" y2="118" />
        <line x1="210" y1="66" x2="210" y2="118" />
        <line x1="245" y1="51" x2="245" y2="133" />
        <line x1="280" y1="60" x2="280" y2="124" />
      </g>
      <text x="180" y="176" textAnchor="middle" fill="#DDE2E7" fontSize="8.5" fontFamily="monospace">TÜBİTAK 1002 // PIPELINE</text>
    </svg>
  );
}
