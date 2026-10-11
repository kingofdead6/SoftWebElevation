import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Wrench, ShieldCheck } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Spotlight from '../ui/Spotlight';
import { EASE, pad } from '../ui/motion';

const icons = [Lightbulb, Users, Wrench, ShieldCheck];

const WhyChooseUs = () => {
  const { t } = useLang();
  const w = t.whyChooseUs;

  return (
    <section className="py-24 sm:py-36">
      <div className="shell">
        <SectionHeading index={3} eyebrow={t.common.eyebrows.whyUs} title={w.title} highlight={w.titleHighlight} />

        <div className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-2">
          {w.reasons.map((reason, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1, delay: (i % 2) * 0.12, ease: EASE }}
              >
                <Spotlight className="flex h-full min-h-[19rem] flex-col justify-between rounded-[2rem] border border-ink/10 bg-paper-2/60 p-8 transition-colors duration-500 hover:border-ink/25 sm:p-10">
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-16 place-items-center rounded-2xl bg-ink text-lime transition-transform duration-700 ease-expo group-hover/spot:-rotate-12 group-hover/spot:scale-110">
                      <Icon className="size-7" />
                    </span>
                    <span className="font-mono text-sm text-muted">{pad(i + 1)}</span>
                  </div>
                  <div className="relative mt-12">
                    <h3 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-tight tracking-[-0.03em]">{reason.title}</h3>
                    <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">{reason.description}</p>
                  </div>
                </Spotlight>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
