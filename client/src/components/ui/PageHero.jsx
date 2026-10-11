import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from './SplitText';
import { Eyebrow } from './SectionHeading';
import { useIntro } from './Intro';
import { EASE } from './motion';

// Shared hero for inner pages: huge split-text title, optional lead text and a parallax image panel.
const PageHero = ({ eyebrow, title, highlight, description, image, children }) => {
  const { ready } = useIntro();
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section className="relative overflow-hidden pb-12 pt-36 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />

      <div className="shell relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
        </motion.div>

        <h1 className="max-w-[16ch] text-[clamp(2.75rem,8.5vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
          <SplitText text={title} play={ready} delay={0.35} />{' '}
          <SplitText
            text={highlight}
            play={ready}
            delay={0.6}
            wordClassName="font-serif italic font-normal tracking-[-0.02em] text-accent"
          />
        </h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.85, ease: EASE }}
            className="mt-10 max-w-2xl text-lg leading-relaxed text-muted sm:ml-auto sm:text-xl"
          >
            {description}
          </motion.p>
        )}

        {children}
      </div>

      {image && (
        <div className="shell mt-14 sm:mt-20">
          <motion.div
            ref={imageRef}
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 2rem)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 2rem)' } : {}}
            transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
            className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink sm:aspect-[21/9]"
          >
            <motion.img
              src={image}
              alt=""
              style={{ y: imgY }}
              className="absolute inset-x-0 top-[-15%] h-[130%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default PageHero;
