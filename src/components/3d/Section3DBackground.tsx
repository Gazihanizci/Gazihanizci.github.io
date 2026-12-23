import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { scrollState } from './scrollState';

/**
 * Provides a zero-re-render mutable ref tracking the currently active section's
 * normalized scroll progress (0..1) inside the persistent WebGL stage.
 */
export function useSectionScroll() {
  const ref = useRef(scrollState.activeSectionProgress);
  useFrame(() => {
    ref.current = scrollState.activeSectionProgress;
  });
  return ref;
}

export default function Section3DBackground() {
  return null;
}
