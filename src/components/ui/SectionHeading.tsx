import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  tag: string;
  title: string;
}

export default function SectionHeading({ tag, title }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="mb-10 text-center md:mb-16"
    >
      <span className="mb-3 inline-block font-mono text-[11px] tracking-[0.25em] text-electric-cyan uppercase sm:mb-4 sm:text-xs sm:tracking-[0.3em]">
        {'// '}{tag}
      </span>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-soft-white sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-electric-cyan to-transparent" />
    </motion.div>
  );
}

