import React from 'react';
import { useLang } from '../context/useLang';
import PageHero from '../ui/PageHero';

const ServicesOverview = () => {
  const { t } = useLang();
  const s = t.servicesOverview;

  return (
    <PageHero
      eyebrow={t.navbar.services}
      title={s.title}
      highlight={s.titleHighlight}
      description={s.description}
      image="https://res.cloudinary.com/dtwa3lxdk/image/upload/v1750716837/ServicesBg_uroqxa.jpg"
    />
  );
};

export default ServicesOverview;
