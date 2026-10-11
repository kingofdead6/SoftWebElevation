import React from 'react';
import { useLang } from '../context/useLang';
import ScrollText from '../ui/ScrollText';
import { Eyebrow } from '../ui/SectionHeading';

// Mission statement whose words light up as the reader scrolls.
const AboutUs = () => {
  const { t } = useLang();

  return (
    <section className="py-24 sm:py-36">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow index={1} className="lg:sticky lg:top-32">{t.common.eyebrows.mission}</Eyebrow>
        </div>
        <ScrollText
          text={t.aboutUs.description}
          className="text-[clamp(1.6rem,3.4vw,3.1rem)] font-medium leading-[1.18] tracking-[-0.03em] lg:col-span-9"
        />
      </div>
    </section>
  );
};

export default AboutUs;
