import React from 'react';
import { motion } from 'framer-motion';
import { EASE } from './motion';

// Fades and lifts its children into place once they enter the viewport.
const Reveal = ({ children, as = 'div', delay = 0, y = 40, x = 0, duration = 1, className = '', ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
