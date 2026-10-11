import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const INTERACTIVE = 'a, button, [role="button"], label, summary';
const TEXT_INPUT = 'input, textarea, select';

// Soft cursor follower for mouse users. Grows over links and shows a label over [data-cursor] elements.
const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState({ mode: 'default', label: '' });
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const labelled = target.closest('[data-cursor]');
      if (labelled) return setState({ mode: 'label', label: labelled.getAttribute('data-cursor') });
      if (target.closest(TEXT_INPUT)) return setState({ mode: 'hidden', label: '' });
      if (target.closest(INTERACTIVE)) return setState({ mode: 'hover', label: '' });
      setState({ mode: 'default', label: '' });
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const sizes = { default: 12, hover: 56, label: 96, hidden: 0 };
  const isLabel = state.mode === 'label';

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[110] grid place-items-center rounded-full ${
        isLabel ? 'bg-accent' : 'bg-paper mix-blend-difference'
      }`}
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: sizes[state.mode],
        height: sizes[state.mode],
        opacity: visible && state.mode !== 'hidden' ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    >
      <AnimatePresence>
        {isLabel && (
          <motion.span
            key={state.label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-paper"
          >
            {state.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Cursor;
