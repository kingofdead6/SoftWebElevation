import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntro } from './Intro';
import { lockScroll } from './smoothScroll';
import { EASE, EASE_QUART } from './motion';

const STORAGE_KEY = 'swe-intro-seen';
const DURATION = 1700;

const shouldShow = () => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
};

// Intro counter shown once per browser session before the first page animates in.
const Preloader = () => {
  const { setReady } = useIntro();
  const [show, setShow] = useState(shouldShow);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) {
      setReady(true);
      lockScroll(false);
      return;
    }
    lockScroll(true);
    const start = performance.now();
    let raf;
    let timeout;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        timeout = setTimeout(() => {
          try {
            sessionStorage.setItem(STORAGE_KEY, '1');
          } catch {
            /* storage unavailable */
          }
          setShow(false);
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [show, setReady]);

  const letters = 'SoftWebElevation'.split('');

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-paper sm:p-10"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: EASE_QUART }}
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-paper/50">
            <span>SoftWebElevation</span>
            <span>Digital Studio</span>
          </div>

          <div className="overflow-hidden">
            <h1 className="flex text-[clamp(2.5rem,10vw,9rem)] font-medium leading-none tracking-[-0.05em]">
              {letters.map((l, i) => (
                <motion.span
                  key={i}
                  className={i >= 7 ? 'font-serif italic font-normal text-lime' : ''}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.035, ease: EASE }}
                >
                  {l}
                </motion.span>
              ))}
            </h1>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-paper/15">
              <div className="h-px bg-lime" style={{ width: `${count}%` }} />
            </div>
            <span className="font-mono text-5xl tabular-nums tracking-tight sm:text-7xl">
              {String(count).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
