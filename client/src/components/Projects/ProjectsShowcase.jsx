import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useApi, mapProject } from '../ui/useApi';
import { useLang } from '../context/useLang';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { lockScroll } from '../ui/smoothScroll';
import { EASE, pad } from '../ui/motion';

const ProjectCard = ({ project, index, onOpen, labels }) => (
  <motion.article
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 1.1, ease: EASE }}
    className={index % 2 === 1 ? 'md:mt-32' : ''}
  >
    <button
      type="button"
      onClick={() => onOpen(project)}
      data-cursor={labels.viewProject}
      className="group block w-full text-left"
    >
      <motion.div
        layoutId={`project-media-${project.id}`}
        className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-paper-2"
      >
        <motion.img
          src={project.image}
          alt={project.name}
          loading="lazy"
          initial={{ scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
          className="size-full object-cover object-top"
        />
        <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
        <span className="absolute bottom-5 left-5 flex translate-y-3 items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          {labels.viewProject}
          <ArrowUpRight className="size-4" />
        </span>
      </motion.div>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-muted">{pad(index + 1)}</span>
          <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-tight tracking-[-0.03em] transition-transform duration-500 ease-expo group-hover:translate-x-1">
            {project.name}
          </h3>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </button>
  </motion.article>
);

const ProjectModal = ({ project, onClose, labels, closeLabel }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-paper"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div layoutId={`project-media-${project.id}`} className="relative aspect-video overflow-hidden rounded-[2rem] bg-paper-2">
          <img src={project.image} alt={project.name} className="size-full object-cover object-top" />
        </motion.div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-paper text-ink shadow-lg transition-all duration-500 ease-expo hover:rotate-90 hover:bg-ink hover:text-paper"
        >
          <X className="size-5" />
        </button>

        <motion.div
          className="p-6 sm:p-10"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
        >
          {[
            <h2 key="t" id="project-modal-title" className="text-[clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-[-0.04em]">
              {project.name}
            </h2>,
            <p key="d" className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{project.description}</p>,
            <div key="s" className="mt-8">
              <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">{labels.technologies}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper">{tech}</span>
                ))}
              </div>
            </div>,
            project.liveLink && project.liveLink !== '#' && (
              <div key="l" className="mt-10">
                <Button href={project.liveLink} variant="accent">{labels.visitLiveSite}</Button>
              </div>
            ),
          ].map(
            (child, i) =>
              child && (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                >
                  {child}
                </motion.div>
              )
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const ProjectsShowcase = () => {
  const { t } = useLang();
  const p = t.projectsShowcase;
  const { data, loading, error } = useApi('projects');
  const projects = data.map(mapProject);
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);


  return (
    <section className="py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          index={1}
          eyebrow={t.common.eyebrows.portfolio}
          title={p.title}
          highlight={p.titleHighlight}
          subtitle={p.subtitle}
          layout="split"
        />

        <div className="mt-16 grid gap-x-6 gap-y-16 sm:mt-24 md:grid-cols-2 md:gap-y-10">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`aspect-[16/10] animate-pulse rounded-[2rem] bg-ink/[0.05] ${i % 2 ? 'md:mt-32' : ''}`} />
            ))
          ) : error ? (
            <p className="col-span-full text-lg text-muted">{p.errorMessage}</p>
          ) : projects.length === 0 ? (
            <p className="col-span-full text-lg text-muted">{p.noProjectsMessage}</p>
          ) : (
            projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject} labels={p} />
            ))
          )}
        </div>

        <Reveal className="mt-24 flex flex-col items-center gap-6 rounded-[2rem] border border-ink/10 p-10 text-center sm:mt-32 sm:p-14">
          <p className="max-w-xl text-[clamp(1.5rem,3vw,2.4rem)] font-medium leading-tight tracking-[-0.03em]">{p.ctaText}</p>
          <Button href="https://portfolio-six-pied-99.vercel.app/" size="lg">{p.ctaButton}</Button>
        </Reveal>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeModal}
            labels={p}
            closeLabel={t.common.close}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsShowcase;
