import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../ui/useApi';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import { EASE, pad } from '../ui/motion';

// Extras rendered as an editorial price list.
const AdditionalServices = () => {
  const { data: services, loading, error } = useApi('additionalservices');
  const { t } = useLang();
  const a = t.additionalServices;

  return (
    <section className="mx-2 rounded-[2rem] bg-paper-2 py-24 sm:mx-4 sm:rounded-[3rem] sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index={2} eyebrow={t.common.eyebrows.extras} title={a.title} highlight={a.titleHighlight} />
          </div>
        </div>

        <div className="lg:col-span-8">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-20 animate-pulse rounded-2xl bg-ink/[0.05]" />
              ))}
            </div>
          ) : error ? (
            <p className="text-lg text-muted">{a.errorMessage}</p>
          ) : services.length === 0 ? (
            <p className="text-lg text-muted">{a.noServicesMessage}</p>
          ) : (
            <ul className="border-t border-ink/15">
              {services.map((service, index) => (
                <motion.li
                  key={service._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.05, ease: EASE }}
                >
                  <Link
                    to="/contact-us"
                    className="group flex items-center gap-4 border-b border-ink/15 py-6 sm:gap-6 sm:py-7"
                  >
                    <span className="font-mono text-xs text-muted">{pad(index + 1)}</span>
                    <span className="text-xl font-medium tracking-[-0.02em] transition-transform duration-500 ease-expo group-hover:translate-x-2 sm:text-2xl">
                      {service.name}
                    </span>
                    <span className="hidden flex-1 translate-y-1.5 border-b border-dashed border-ink/20 sm:block" />
                    <span className="ml-auto whitespace-nowrap text-lg font-medium text-accent sm:ml-0 sm:text-xl">
                      <span className="sr-only">{a.priceLabel}: </span>
                      {service.price}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdditionalServices;
