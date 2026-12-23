import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  number: string;
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ number, tag, title, subtitle }: Props) {
  const reduced = useReducedMotion();

  return (
    <div className="relative mb-12 border-b border-[#25292D] pb-8 md:mb-16">
      <div className="inline-flex flex-col justify-between gap-6 md:flex-row md:w-full md:items-end">
        <div className="rounded-none bg-[#050505]/55 pr-4 backdrop-blur-[4px]">
          <motion.div
            initial={reduced ? {} : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-3 flex items-center gap-3"
          >
            <span className="inline-block h-2 w-2 bg-[#FF641F]" />
            <span className="font-mono text-xs tracking-[0.24em] text-[#DDE2E7] uppercase">
              {number} — {tag}
            </span>
          </motion.div>

          <motion.h2
            initial={reduced ? {} : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-[clamp(2.1rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F1F1EF] [text-shadow:0_4px_24px_rgba(5,5,5,0.9)]"
          >
            {title}
          </motion.h2>
        </div>

        <div className="flex items-end justify-between gap-6 md:flex-col md:items-end">
          <span
            className="font-display text-5xl font-bold leading-none tracking-tighter text-[#25292D]/90 select-none sm:text-7xl"
            aria-hidden="true"
          >
            {number}
          </span>
          {subtitle && (
            <p className="max-w-xs bg-[#050505]/60 px-2.5 py-1 text-right font-mono text-xs leading-relaxed text-[#C6CBD1] backdrop-blur-sm">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
