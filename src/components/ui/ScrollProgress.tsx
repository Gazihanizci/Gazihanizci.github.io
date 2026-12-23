import { motion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left bg-gradient-to-r from-[#C84412] via-[#FF641F] to-[#F1F1EF]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
