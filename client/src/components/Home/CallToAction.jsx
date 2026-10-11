import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';
import Reveal from '../ui/Reveal';

// Closing call-to-action with a magnetic, rotating-text consultation button.
const CallToAction = ({ index }) => {
  const { t } = useLang();
  const c = t.callToAction;

  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[140px]" />

      <div className="shell relative flex flex-col items-center text-center">
        <SectionHeading
          index={index}
          eyebrow={t.common.eyebrows.letsTalk}
          title={c.title}
          highlight={c.titleHighlight}
          subtitle={c.subtitle}
          align="center"
        />

        <Reveal delay={0.25} className="mt-14">
          <Magnetic strength={0.35}>
            <Link
              to="/consultation"
              aria-label={c.ctaButton}
              className="group relative grid size-44 place-items-center rounded-full bg-accent text-paper transition-colors duration-700 ease-expo hover:bg-ink sm:size-52"
            >
              <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full p-1" aria-hidden="true">
                <defs>
                  <path id="cta-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text className="fill-paper font-mono text-[12px] uppercase">
                  <textPath href="#cta-circle" textLength="500" lengthAdjust="spacing">
                    {`${c.ctaButton} • `}
                  </textPath>
                </text>
              </svg>
              <span className="grid size-16 place-items-center rounded-full bg-lime text-ink transition-transform duration-700 ease-expo group-hover:scale-125 group-hover:rotate-45">
                <ArrowUpRight className="size-7" />
              </span>
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};

export default CallToAction;
