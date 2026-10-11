import React from 'react';
import { useLang } from '../context/useLang';
import PageHero from '../ui/PageHero';

const ProjectsOverview = () => {
  const { t } = useLang();
  const p = t.projectsOverview;

  return (
    <PageHero
      eyebrow={t.common.eyebrows.portfolio}
      title={p.title}
      highlight={p.titleHighlight}
      description={p.description}
      image="https://res.cloudinary.com/dtwa3lxdk/image/upload/v1750716785/ProjectsBg_cgfowd.jpg"
    />
  );
};

export default ProjectsOverview;
