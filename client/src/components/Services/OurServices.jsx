import React from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCw } from 'lucide-react';
import { useApi } from '../ui/useApi';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Spotlight from '../ui/Spotlight';
import Button from '../ui/Button';
import { EASE, pad } from '../ui/motion';

const ServiceCard = ({ service, index, labels }) => {
  const dark = index % 3 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, delay: (index % 3) * 0.12, ease: EASE }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Spotlight
        color={dark ? 'rgba(212, 255, 58, 0.12)' : 'rgba(45, 59, 255, 0.12)'}
        className={`flex h-full flex-col rounded-[2rem] border p-8 transition-shadow duration-700 hover:shadow-[0_30px_80px_-30px_rgba(13,13,15,0.35)] sm:p-10 ${
          dark ? 'border-ink bg-ink text-paper' : 'border-ink/10 bg-paper-2/60'
        }`}
      >
        <div className="relative flex items-start justify-between">
          <span className={`grid size-16 place-items-center rounded-2xl text-3xl ${dark ? 'bg-paper/10' : 'bg-paper'}`}>
            {service.emoji}
          </span>
          <span className={`font-mono text-sm ${dark ? 'text-paper/40' : 'text-muted'}`}>{pad(index + 1)}</span>
        </div>

        <h3 className="relative mt-10 text-[clamp(1.7rem,2.4vw,2.2rem)] font-medium leading-tight tracking-[-0.03em]">{service.title}</h3>
        {service.price && (
          <p className={`relative mt-3 text-3xl font-medium tracking-[-0.03em] ${dark ? 'text-lime' : 'text-accent'}`}>{service.price}</p>
        )}

        <p className={`relative mt-6 text-base leading-relaxed ${dark ? 'text-paper/60' : 'text-muted'}`}>
          <span className={`font-mono text-[0.7rem] uppercase tracking-[0.2em] ${dark ? 'text-paper/80' : 'text-ink'}`}>
            {labels.idealForLabel} —{' '}
          </span>
          {service.idealFor}
        </p>

        <ul className={`relative mt-8 flex-1 space-y-3 border-t pt-8 ${dark ? 'border-paper/15' : 'border-ink/10'}`}>
          {service.properties.map((feature, i) => (
            <motion.li
              key={i}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.06, ease: EASE }}
            >
              <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${dark ? 'bg-lime text-ink' : 'bg-ink text-paper'}`}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className={dark ? 'text-paper/85' : 'text-ink/85'}>{feature}</span>
            </motion.li>
          ))}
        </ul>

        <div className="relative mt-10">
          <Button to="/contact-us" variant={dark ? 'lime' : 'dark'} className="w-full" magnetic={false}>
            {labels.getStarted}
          </Button>
        </div>
      </Spotlight>
    </motion.div>
  );
};

const SkeletonCard = () => (
  <div className="h-[34rem] animate-pulse rounded-[2rem] border border-ink/5 bg-ink/[0.05]" />
);

const OurServices = () => {
  const { data: services, loading, error, reload } = useApi('services');
  const { t } = useLang();
  const s = t.ourServices;


  return (
    <section className="py-24 sm:py-32">
      <div className="shell">
        <SectionHeading index={1} eyebrow={t.common.eyebrows.packages} title={s.title} highlight={s.titleHighlight} />

        <div className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : error ? (
            <div className="col-span-full flex flex-col items-start gap-5 rounded-[2rem] border border-ink/10 p-10">
              <p className="text-lg text-muted">{s.errorMessage}</p>
              <button
                type="button"
                onClick={reload}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-paper transition hover:bg-accent"
              >
                <RotateCw className="size-4" />
                {t.common.retry}
              </button>
            </div>
          ) : services.length === 0 ? (
            <p className="col-span-full text-lg text-muted">{s.noServicesMessage}</p>
          ) : (
            services.map((service, index) => (
              <ServiceCard key={service._id} service={service} index={index} labels={s} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
