import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Smartphone, Palette, Sparkles, ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import { EASE, pad } from '../ui/motion';

const icons = [Globe, Smartphone, Palette, Sparkles];

const Services = () => {
  const { t } = useLang();
  const s = t.services;

  return (
    <section className="py-24 sm:py-36">
      <div className="shell">
        <SectionHeading
          index={1}
          eyebrow={t.common.eyebrows.whatWeDo}
          title={s.title}
          highlight={s.titleHighlight}
          subtitle={s.subtitle}
          layout="split"
        />

        <ul className="mt-16 border-t border-ink/15 sm:mt-24">
          {s.items.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.li
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1, delay: index * 0.08, ease: EASE }}
              >
                <Link
                  to="/services"
                  className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-3 overflow-hidden border-b border-ink/15 px-2 py-8 sm:px-6 sm:py-12"
                >
                  {/* Ink fill that rises on hover */}
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-expo group-hover:scale-y-100" />

                  <span className="relative col-span-2 font-mono text-sm text-muted transition-colors duration-500 group-hover:text-lime sm:col-span-1">
                    {pad(index + 1)}
                  </span>
                  <h3 className="relative col-span-10 text-[clamp(1.9rem,4.4vw,4rem)] font-medium leading-none tracking-[-0.04em] transition-all duration-700 ease-expo group-hover:translate-x-2 group-hover:text-paper sm:col-span-5">
                    {service.title}
                  </h3>
                  <p className="relative col-span-10 col-start-3 text-base leading-relaxed text-muted transition-colors duration-500 group-hover:text-paper/70 sm:col-span-4 sm:col-start-auto">
                    {service.description}
                  </p>
                  <span className="relative col-span-12 hidden justify-end sm:col-span-2 sm:flex">
                    <span className="relative grid size-16 place-items-center overflow-hidden rounded-full border border-ink/15 transition-all duration-700 ease-expo group-hover:rotate-[-45deg] group-hover:border-lime group-hover:bg-lime">
                      <Icon className="size-6 transition-all duration-500 group-hover:-translate-y-10 group-hover:opacity-0" />
                      <ArrowUpRight className="absolute size-6 translate-y-10 rotate-45 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                    </span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Services;
