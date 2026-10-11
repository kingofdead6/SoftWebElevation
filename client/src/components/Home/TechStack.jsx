import React from 'react';
import { useApi } from '../ui/useApi';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Marquee from '../ui/Marquee';

const TechPill = ({ tech }) => (
  <div className="mx-2 flex items-center gap-3 rounded-full border border-ink/10 bg-paper py-2.5 pl-2.5 pr-6 shadow-[0_1px_0_rgba(13,13,15,0.04)] transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-ink/30 sm:mx-3">
    <span className="grid size-11 place-items-center rounded-full bg-paper-2">
      <img
        src={tech.picture}
        alt=""
        loading="lazy"
        className="size-7 object-contain"
        onError={(e) => {
          e.currentTarget.style.visibility = 'hidden';
        }}
      />
    </span>
    <span className="whitespace-nowrap text-lg font-medium tracking-[-0.02em]">{tech.name}</span>
  </div>
);

const SkeletonRow = () => (
  <div className="flex justify-center gap-4 overflow-hidden">
    {Array.from({ length: 7 }).map((_, i) => (
      <div key={i} className="h-16 w-44 shrink-0 animate-pulse rounded-full bg-ink/[0.06]" />
    ))}
  </div>
);

const TechStack = () => {
  const { data: techStack, loading } = useApi('techstack');
  const { t } = useLang();

  // Repeat short lists so the marquee track always overflows the viewport.
  const filled = techStack.length
    ? Array.from({ length: Math.max(1, Math.ceil(8 / techStack.length)) }, () => techStack).flat()
    : [];
  const reversed = [...filled].reverse();

  if (!loading && !techStack.length) return null;

  return (
    <section className="mx-2 overflow-hidden rounded-[2rem] bg-paper-2 py-24 sm:mx-4 sm:rounded-[3rem] sm:py-32">
      <div className="shell">
        <SectionHeading index={3} eyebrow={t.common.eyebrows.tools} title={t.techStack.title} highlight={t.techStack.titleHighlight} align="center" />
      </div>

      <div className="mt-14 space-y-4 sm:mt-20">
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <>
            <Marquee duration={Math.max(25, filled.length * 4)} pauseOnHover>
              {filled.map((tech, i) => <TechPill key={`${tech._id}-${i}`} tech={tech} />)}
            </Marquee>
            <Marquee duration={Math.max(25, filled.length * 4)} reverse pauseOnHover>
              {reversed.map((tech, i) => <TechPill key={`${tech._id}-r${i}`} tech={tech} />)}
            </Marquee>
          </>
        )}
      </div>
    </section>
  );
};

export default TechStack;
