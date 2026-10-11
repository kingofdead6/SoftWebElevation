import React from 'react';
import SplitText from './SplitText';
import Reveal from './Reveal';
import Scramble from './Scramble';
import { pad } from './motion';

export const Eyebrow = ({ children, index, dark = false, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] ${
      dark ? 'text-paper/60' : 'text-muted'
    } ${className}`}
  >
    <span className={`size-1.5 rounded-full ${dark ? 'bg-lime' : 'bg-accent'}`} />
    {index !== undefined && <span>({pad(index)})</span>}
    {typeof children === 'string' ? <Scramble text={children} /> : children}
  </span>
);

/**
 * Title with a serif-italic highlight, an eyebrow label and an optional subtitle.
 * layout="split" puts the subtitle to the right of the title on large screens.
 */
const SectionHeading = ({
  eyebrow,
  index,
  title,
  highlight,
  subtitle,
  dark = false,
  align = 'left',
  layout = 'stack',
  as: Tag = 'h2',
  className = '',
}) => {
  const centered = align === 'center';
  const heading = (
    <Tag
      className={`text-[clamp(2.4rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.04em] ${
        dark ? 'text-paper' : 'text-ink'
      } ${centered ? 'mx-auto' : ''}`}
    >
      <SplitText text={title} />{' '}
      <SplitText
        text={highlight}
        delay={0.15}
        wordClassName={`font-serif italic font-normal tracking-[-0.02em] ${dark ? 'text-lime' : 'text-accent'}`}
      />
    </Tag>
  );

  const sub = subtitle && (
    <Reveal delay={0.2}>
      <p
        className={`text-lg leading-relaxed sm:text-xl ${dark ? 'text-paper/65' : 'text-muted'} ${
          centered ? 'mx-auto max-w-2xl' : 'max-w-xl'
        }`}
      >
        {subtitle}
      </p>
    </Reveal>
  );

  if (layout === 'split') {
    return (
      <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
        <div className="lg:col-span-7">
          {eyebrow && <Eyebrow index={index} dark={dark} className="mb-6">{eyebrow}</Eyebrow>}
          {heading}
        </div>
        <div className="lg:col-span-5 lg:pb-3">{sub}</div>
      </div>
    );
  }

  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow index={index} dark={dark} className="mb-6">{eyebrow}</Eyebrow>}
      {heading}
      {sub && <div className="mt-6">{sub}</div>}
    </div>
  );
};

export default SectionHeading;
