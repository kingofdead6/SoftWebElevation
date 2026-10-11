import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/useLang';
import { useApi, mapProject } from '../ui/useApi';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Tilt from '../ui/Tilt';
import { pad } from '../ui/motion';

const MAX_PROJECTS = 6;

// Pin the section and scroll horizontally only on wide screens without reduced motion.
const usePinned = () => {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return pinned;
};

const WorkCard = ({ project, index, label }) => (
  <Link
    to="/projects"
    data-cursor={label}
    className="group block w-[78vw] shrink-0 snap-start sm:w-[60vw] md:w-[42vw] lg:w-[36vw]"
  >
    <Tilt innerClassName="overflow-hidden rounded-[1.75rem]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-ink-3">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="size-full object-cover object-top transition-transform duration-[1.2s] ease-expo group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-paper backdrop-blur">
          {pad(index + 1)}
        </span>
      </div>
    </Tilt>
    <div className="mt-5 flex items-start justify-between gap-4">
      <h3 className="text-[clamp(1.4rem,2.2vw,2.1rem)] font-medium leading-tight tracking-[-0.03em] transition-colors duration-500 group-hover:text-lime">
        {project.name}
      </h3>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/20 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
        <ArrowUpRight className="size-4" />
      </span>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {project.technologies.slice(0, 4).map((tech) => (
        <span key={tech} className="rounded-full border border-paper/15 px-3 py-1 text-xs text-paper/60">
          {tech}
        </span>
      ))}
    </div>
  </Link>
);

const WorkScroll = () => {
  const { t } = useLang();
  const { data, loading } = useApi('projects');
  const projects = data.slice(0, MAX_PROJECTS).map(mapProject);
  const pinned = usePinned();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [projects.length, loading, pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  if (!loading && !projects.length) return null;

  const track = (
    <motion.div
      ref={trackRef}
      style={pinned ? { x } : undefined}
      className="flex w-max items-center gap-5 px-4 sm:gap-8 sm:px-6 lg:px-10"
    >
      {/* Intro card */}
      <div className="w-[78vw] shrink-0 snap-start sm:w-[60vw] md:w-[34vw] lg:w-[28vw]">
        <SectionHeading
          index={2}
          eyebrow={t.common.eyebrows.selectedWork}
          title={t.projectsShowcase.title}
          highlight={t.projectsShowcase.titleHighlight}
          dark
        />
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/60">{t.common.workIntro}</p>
        <div className="mt-8">
          <Button to="/projects" variant="lime">{t.common.allProjects}</Button>
        </div>
      </div>

      {loading
        ? Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="aspect-[16/10] w-[78vw] shrink-0 animate-pulse rounded-[1.75rem] bg-paper/[0.06] sm:w-[60vw] md:w-[42vw] lg:w-[36vw]" />
          ))
        : projects.map((project, i) => (
            <WorkCard key={project.id} project={project} index={i} label={t.projectsShowcase.viewProject} />
          ))}

      {/* Outro card */}
      <Link
        to="/projects"
        className="group grid size-56 shrink-0 snap-start place-items-center rounded-full border border-paper/20 text-center transition-colors duration-700 ease-expo hover:border-lime hover:bg-lime hover:text-ink sm:size-72"
      >
        <span>
          <ArrowUpRight className="mx-auto size-8 transition-transform duration-700 ease-expo group-hover:rotate-45" />
          <span className="mt-3 block text-xl font-medium tracking-[-0.02em]">{t.common.allProjects}</span>
        </span>
      </Link>
    </motion.div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative mx-2 rounded-[2rem] bg-ink text-paper sm:mx-4 sm:rounded-[3rem]"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {pinned ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {track}
          <div className="shell mt-12 flex items-center gap-6">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">{t.common.keepScrolling}</span>
            <div className="h-px flex-1 bg-paper/15">
              <motion.div className="h-px origin-left bg-lime" style={{ scaleX: scrollYProgress }} />
            </div>
            <span className="font-mono text-xs text-paper/40">{pad(projects.length)}</span>
          </div>
        </div>
      ) : (
        <div className="snap-x snap-mandatory scroll-px-4 overflow-x-auto py-20 [scrollbar-width:none] sm:scroll-px-6 [&::-webkit-scrollbar]:hidden">
          {track}
        </div>
      )}
    </section>
  );
};

export default WorkScroll;
