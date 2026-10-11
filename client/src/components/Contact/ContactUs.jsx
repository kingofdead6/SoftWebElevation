import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/useLang';
import { useIntro } from '../ui/Intro';
import PageHero from '../ui/PageHero';
import { EASE } from '../ui/motion';

const EMAIL = 'contact@softwebelevation.com';

const ContactUs = () => {
  const { t } = useLang();
  const { ready } = useIntro();
  const c = t.contactUs;

  return (
    <PageHero eyebrow={t.common.eyebrows.contact} title={c.title} highlight={c.titleHighlight} description={c.description}>
      <motion.a
        href={`mailto:${EMAIL}`}
        initial={{ opacity: 0, y: 30 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 1, ease: EASE }}
        className="group mt-14 inline-flex max-w-full items-center gap-4 border-b-2 border-ink pb-2 text-[clamp(1.25rem,4.2vw,3.5rem)] font-medium tracking-[-0.04em] transition-colors duration-500 hover:border-accent hover:text-accent"
      >
        <span className="truncate">{EMAIL}</span>
        <span className="text-[0.8em] transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
      </motion.a>
    </PageHero>
  );
};

export default ContactUs;
