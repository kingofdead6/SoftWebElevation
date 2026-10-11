import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { EASE, pad } from '../ui/motion';

const FAQ = () => {
  const { t } = useLang();
  const f = t.faq;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="pb-24 sm:pb-36">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index={4} eyebrow={t.common.eyebrows.faq} title={f.title} highlight={f.titleHighlight} />
            <Reveal delay={0.2} className="mt-10 max-w-sm rounded-[1.75rem] bg-ink p-7 text-paper">
              <p className="text-xl font-medium tracking-[-0.02em]">{t.common.stillQuestions}</p>
              <p className="mt-2 text-paper/60">{t.common.stillQuestionsText}</p>
              <div className="mt-6">
                <Button to="/contact-us" variant="lime" size="sm">{t.common.talkToUs}</Button>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-ink/15 lg:col-span-7">
          {f.items.map((faq, index) => {
            const open = openIndex === index;
            const id = `faq-panel-${index}`;
            return (
              <motion.li
                key={faq.question}
                className="border-b border-ink/15"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.05, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  aria-controls={id}
                  className="group flex w-full items-center gap-5 py-6 text-left sm:py-8"
                >
                  <span className="font-mono text-xs text-muted">{pad(index + 1)}</span>
                  <span className="flex-1 text-lg font-medium tracking-[-0.02em] transition-transform duration-500 ease-expo group-hover:translate-x-1 sm:text-2xl">
                    {faq.question}
                  </span>
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo ${
                      open ? 'rotate-45 border-ink bg-ink text-paper' : 'border-ink/20 group-hover:border-ink'
                    }`}
                  >
                    <Plus className="size-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={id}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-9 text-lg leading-relaxed text-muted">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
