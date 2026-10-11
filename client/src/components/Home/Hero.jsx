import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLang } from '../context/useLang';
import { useIntro } from '../ui/Intro';
import SplitText from '../ui/SplitText';
import Button from '../ui/Button';
import { Eyebrow } from '../ui/SectionHeading';
import { EASE } from '../ui/motion';

const VIDEO = 'https://res.cloudinary.com/dtwa3lxdk/video/upload/v1750708855/HomeBack_wpxftl.mp4';

const RotatingBadge = ({ text }) => (
  <a
    href="#showreel"
    aria-label={text}
    className="group relative grid size-32 place-items-center rounded-full sm:size-36"
  >
    <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
      <defs>
        <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="fill-ink font-mono text-[13px] uppercase">
        <textPath href="#badge-circle" textLength="486" lengthAdjust="spacing">{`${text} • ${text} • `}</textPath>
      </text>
    </svg>
    <span className="grid size-14 place-items-center rounded-full bg-ink text-paper transition-all duration-500 ease-expo group-hover:scale-110 group-hover:bg-accent">
      <ArrowDown className="size-5 transition-transform duration-500 group-hover:translate-y-0.5" />
    </span>
  </a>
);

const Hero = () => {
  const { t } = useLang();
  const h = t.hero;
  const { ready } = useIntro();

  // Accent glow that trails the mouse.
  const mx = useMotionValue(0.7);
  const my = useMotionValue(0.3);
  const glowX = useSpring(useTransform(mx, (v) => `${v * 100}%`), { stiffness: 60, damping: 20 });
  const glowY = useSpring(useTransform(my, (v) => `${v * 100}%`), { stiffness: 60, damping: 20 });

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [mx, my]);

  // Video panel grows to full width as it scrolls into view.
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: videoRef, offset: ['start end', 'start 0.15'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], ['4rem', '2rem']);
  const videoY = useTransform(scrollYProgress, [0, 1], ['-8%', '0%']);

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:min-h-[100svh] lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
          style={{ left: glowX, top: glowY }}
        />

        <div className="shell relative">
          <motion.div {...fadeUp(0.2)} className="mb-8 flex items-center justify-between gap-6 sm:mb-12">
            <Eyebrow>{t.common.studio}</Eyebrow>
          </motion.div>

          <h1 className="text-[clamp(2.9rem,9.6vw,10rem)] font-medium leading-[0.9] tracking-[-0.05em]">
            <SplitText text={h.title} play={ready} delay={0.25} />{' '}
            <SplitText
              text={h.titleHighlight}
              play={ready}
              delay={0.55}
              wordClassName="font-serif italic font-normal tracking-[-0.025em] text-accent"
            />
          </h1>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <motion.p {...fadeUp(0.8)} className="max-w-md text-lg leading-relaxed text-muted sm:text-xl lg:col-span-5">
              {h.subtitle}
            </motion.p>

            <motion.div {...fadeUp(0.95)} className="flex flex-wrap items-center gap-3 lg:col-span-5">
              <Button to="/contact-us" size="lg">{h.ctaPrimary}</Button>
              <Button to="/projects" size="lg" variant="outline">{h.ctaSecondary}</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
              animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 1.4, delay: 1, ease: EASE }}
              className="hidden justify-end lg:col-span-2 lg:flex"
            >
              <RotatingBadge text={t.common.scroll} />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="showreel" ref={videoRef} className="px-2 sm:px-4">
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative mx-auto aspect-[4/5] w-full overflow-hidden bg-ink will-change-transform sm:aspect-video"
        >
          <motion.video
            autoPlay
            loop
            muted
            playsInline
            style={{ y: videoY }}
            className="absolute inset-x-0 top-0 h-[110%] w-full object-cover"
          >
            <source src={VIDEO} type="video/mp4" />
          </motion.video>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-paper sm:p-10">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
              </span>
              {t.common.showreel}
            </div>
            <p className="hidden max-w-xs text-right text-sm text-paper/70 sm:block">{h.subtitle}</p>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
