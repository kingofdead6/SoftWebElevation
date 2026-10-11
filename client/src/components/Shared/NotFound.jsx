import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../context/useLang';
import { useIntro } from '../ui/Intro';
import { usePageTitle } from '../ui/usePageTitle';
import Button from '../ui/Button';
import { EASE } from '../ui/motion';

// Each digit drifts with the mouse at a different depth.
const Digit = ({ children, depth, mx, my, className = '', delay }) => {
  const x = useSpring(useTransform(mx, (v) => v * depth), { stiffness: 80, damping: 18 });
  const y = useSpring(useTransform(my, (v) => v * depth), { stiffness: 80, damping: 18 });
  return (
    <motion.span className={`inline-block ${className}`} style={{ x, y }}>
      <span className="-mx-[0.12em] inline-block overflow-hidden px-[0.12em] pb-[0.06em]">
        <motion.span
          className="inline-block"
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.1, delay, ease: EASE }}
        >
          {children}
        </motion.span>
      </span>
    </motion.span>
  );
};

const NotFound = () => {
  const { t } = useLang();
  const n = t.notFound;
  usePageTitle('404');
  const { ready } = useIntro();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [mx, my]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="shell relative flex flex-col items-center text-center">
        {ready && (
          <h1 className="flex text-[clamp(8rem,32vw,26rem)] font-medium leading-[0.85] tracking-[-0.07em]" aria-label="404">
            <Digit depth={30} mx={mx} my={my} delay={0.3}>4</Digit>
            <Digit depth={-50} mx={mx} my={my} delay={0.4} className="font-serif font-normal italic text-accent">0</Digit>
            <Digit depth={40} mx={mx} my={my} delay={0.5}>4</Digit>
          </h1>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.7, ease: EASE }}
          className="mt-6 flex flex-col items-center"
        >
          <h2 className="text-2xl font-medium tracking-[-0.03em] sm:text-4xl">{n.title}</h2>
          <p className="mt-4 max-w-md text-lg text-muted">{n.description}</p>
          <div className="mt-10">
            <Button to="/" icon={ArrowLeft}>{n.backButton}</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NotFound;
