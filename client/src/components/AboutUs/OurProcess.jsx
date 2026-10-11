import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { Search, PenTool, Code2, Gauge, Rocket } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import { EASE, pad } from '../ui/motion';

const icons = [Search, PenTool, Code2, Gauge, Rocket];

const OurProcess = () => {
  const { t } = useLang();
  const p = t.ourProcess;
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.6', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(p.steps.length - 1, Math.max(0, Math.floor(v * p.steps.length))));
  });

  return (
    <section className="relative mx-2 overflow-hidden rounded-[2rem] bg-ink py-24 text-paper sm:mx-4 sm:rounded-[3rem] sm:py-36">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_left,black,transparent_65%)]" />
      <div className="shell relative grid gap-16 lg:grid-cols-12">
        {/* Sticky heading with the current step number */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index={2} eyebrow={t.common.eyebrows.howWeWork} title={p.title} highlight={p.titleHighlight} dark />
            <div className="mt-12 hidden items-end gap-4 lg:flex" aria-hidden="true">
              <div className="relative h-[10rem] w-[15rem] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="absolute bottom-0 left-0 font-serif text-[10rem] italic leading-[0.85] text-lime"
                  >
                    {pad(active + 1)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="pb-4 font-mono text-sm text-paper/40">/ {pad(p.steps.length)}</span>
            </div>
          </div>
        </div>

        {/* Steps with a scroll-driven progress line */}
        <ol ref={listRef} className="relative lg:col-span-7">
          <span className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-paper/15" aria-hidden="true" />
          <motion.span
            className="absolute bottom-6 left-[1.6rem] top-6 w-px origin-top bg-lime"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />
          {p.steps.map((step, i) => {
            const Icon = icons[i % icons.length];
            const isActive = i <= active;
            return (
              <motion.li
                key={step.title}
                className="relative pb-16 pl-20 last:pb-0 sm:pl-24"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <span
                  className={`absolute left-0 top-0 grid size-[3.25rem] place-items-center rounded-full border transition-all duration-700 ease-expo ${
                    isActive ? 'border-lime bg-lime text-ink' : 'border-paper/20 bg-ink text-paper/60'
                  }`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-paper/40">
                  {t.common.step} {pad(i + 1)}
                </span>
                <h3 className="mt-3 text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-tight tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-paper/60">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default OurProcess;
