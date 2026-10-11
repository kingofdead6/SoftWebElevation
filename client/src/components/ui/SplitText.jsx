import React from 'react';
import { motion } from 'framer-motion';
import { EASE } from './motion';

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const word = {
  hidden: { y: '115%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease: EASE } },
};

// Masked word-by-word reveal. Plays when scrolled into view, or when `play` becomes true.
const SplitText = ({ text = '', className = '', wordClassName = '', delay = 0, stagger = 0.07, play }) => {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
      : { animate: play ? 'show' : 'hidden' };

  return (
    <motion.span className={className} initial="hidden" variants={container(stagger, delay)} {...trigger}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span aria-hidden="true" className="-mx-[0.08em] -mb-[0.12em] inline-block overflow-hidden px-[0.08em] pb-[0.12em] align-bottom">
            <motion.span variants={word} className={`inline-block origin-bottom-left ${wordClassName}`}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </motion.span>
  );
};

export default SplitText;
