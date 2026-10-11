import React, { useRef } from 'react';

// Card surface with a soft radial glow that follows the mouse.
const Spotlight = ({ children, className = '', color = 'rgba(45, 59, 255, 0.14)', as: Tag = 'div', ...rest }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag ref={ref} onPointerMove={handleMove} className={`group/spot relative overflow-hidden ${className}`} {...rest}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 45%)`,
        }}
      />
      {children}
    </Tag>
  );
};

export default Spotlight;
