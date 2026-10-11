import React from 'react';
import { Sparkle } from 'lucide-react';
import { useLang } from '../context/useLang';
import VelocityMarquee from '../ui/VelocityMarquee';

const Band = ({ items, velocity, className, iconClass }) => (
  <div className={`py-5 sm:py-6 ${className}`}>
    <VelocityMarquee baseVelocity={velocity}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-3xl font-medium tracking-[-0.03em] sm:px-10 sm:text-5xl">
            {i % 2 === 0 ? item : <span className="font-serif font-normal italic">{item}</span>}
          </span>
          <Sparkle className={`size-6 shrink-0 sm:size-8 ${iconClass}`} />
        </span>
      ))}
    </VelocityMarquee>
  </div>
);

// Two crossing bands listing the core services; they react to scroll speed and direction.
const ServicesTicker = () => {
  const { t } = useLang();
  const items = t.services.items.map((s) => s.title);
  const doubled = [...items, ...items];

  return (
    <section aria-label={t.services.titleHighlight} className="relative overflow-hidden py-20 sm:py-28">
      <Band items={doubled} velocity={-2.5} className="rotate-[2deg] scale-105 bg-accent text-paper" iconClass="text-lime" />
      <Band items={doubled} velocity={2.5} className="-mt-6 -rotate-[2deg] scale-105 bg-ink text-paper sm:-mt-10" iconClass="text-lime" />
    </section>
  );
};

export default ServicesTicker;
