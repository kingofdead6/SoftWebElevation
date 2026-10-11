import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import { EASE, pad } from '../ui/motion';

const AUTOPLAY_MS = 6500;

const Testimonials = () => {
  const { t } = useLang();
  const items = t.testimonials.items;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setActive((i) => (i + 1) % items.length), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [active, items.length]);

  const go = (dir) => setActive((i) => (i + dir + items.length) % items.length);
  const current = items[active];

  return (
    <section className="relative mx-2 overflow-hidden rounded-[2rem] bg-ink py-24 text-paper sm:mx-4 sm:rounded-[3rem] sm:py-36">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" />
      <div className="shell relative">
        <SectionHeading
          index={4}
          eyebrow={t.common.eyebrows.kindWords}
          title={t.testimonials.title}
          highlight={t.testimonials.titleHighlight}
          subtitle={t.testimonials.subtitle}
          layout="split"
          dark
        />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          {/* Active quote */}
          <div className="lg:col-span-8">
            <span aria-hidden="true" className="block h-16 font-serif text-[9rem] leading-none text-lime sm:h-20 sm:text-[11rem]">
              “
            </span>
            <div className="min-h-[15rem] sm:min-h-[17rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={`${active}-${current.name}`}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  variants={{ show: { transition: { staggerChildren: 0.025 } } }}
                >
                  <blockquote className="text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1.15] tracking-[-0.025em]">
                    {current.quote.split(' ').map((w, i) => (
                      <React.Fragment key={i}>
                        <motion.span
                          className="inline-block"
                          variants={{
                            hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
                            show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
                            exit: { opacity: 0, y: -12, filter: 'blur(6px)', transition: { duration: 0.3 } },
                          }}
                        >
                          {w}
                        </motion.span>{' '}
                      </React.Fragment>
                    ))}
                  </blockquote>
                  <motion.figcaption
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3, ease: EASE } },
                      exit: { opacity: 0 },
                    }}
                    className="mt-10 flex items-center gap-4"
                  >
                    <img src={current.image} alt="" className="size-14 rounded-full object-cover ring-2 ring-lime/60" />
                    <div>
                      <p className="text-lg font-medium">{current.name}</p>
                      <p className="text-sm text-paper/55">
                        {current.role}, {current.company}
                      </p>
                    </div>
                  </motion.figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {[
                { dir: -1, Icon: ArrowLeft, label: t.common.prev },
                { dir: 1, Icon: ArrowRight, label: t.common.next },
              ].map(({ dir, Icon, label }) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir)}
                  aria-label={label}
                  className="grid size-14 place-items-center rounded-full border border-paper/20 transition-all duration-500 ease-expo hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <Icon className="size-5" />
                </button>
              ))}
              <span className="ml-3 font-mono text-sm text-paper/50">
                {pad(active + 1)} / {pad(items.length)}
              </span>
            </div>
          </div>

          {/* Selector list with autoplay progress */}
          <ul className="space-y-2 lg:col-span-4 lg:pt-20">
            {items.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl p-3 text-left transition-colors duration-500 ${
                    i === active ? 'bg-paper/10' : 'hover:bg-paper/5'
                  }`}
                >
                  <img
                    src={item.image}
                    alt=""
                    className={`size-12 rounded-full object-cover transition-all duration-500 ${i === active ? '' : 'opacity-50 grayscale'}`}
                  />
                  <span className="min-w-0">
                    <span className={`block truncate font-medium ${i === active ? 'text-paper' : 'text-paper/60'}`}>{item.name}</span>
                    <span className="block truncate text-sm text-paper/40">{item.company}</span>
                  </span>
                  {i === active && (
                    <motion.span
                      key={`progress-${active}`}
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-lime"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
