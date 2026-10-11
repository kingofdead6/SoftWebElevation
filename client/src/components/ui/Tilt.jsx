import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Subtle 3D tilt toward the mouse, with a moving sheen highlight.
const Tilt = ({ children, max = 6, className = '', innerClassName = '' }) => {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const sheen = useTransform(
    [px, py],
    ([x, y]) => `radial-gradient(500px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.22), transparent 45%)`
  );

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group/tilt relative h-full ${innerClassName}`}
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ backgroundImage: sheen }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        />
      </motion.div>
    </div>
  );
};

export default Tilt;
