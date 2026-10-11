import React from 'react';

// Seamless infinite marquee: the content is rendered twice and translated by its own width.
const Marquee = ({ children, duration = 30, reverse = false, pauseOnHover = false, className = '' }) => (
  <div className={`marquee ${className}`} data-reverse={reverse} style={{ '--marquee-duration': `${duration}s` }}>
    {[0, 1].map((i) => (
      <div key={i} className="marquee-track" data-pause={pauseOnHover} aria-hidden={i === 1 ? 'true' : undefined}>
        {children}
      </div>
    ))}
  </div>
);

export default Marquee;
