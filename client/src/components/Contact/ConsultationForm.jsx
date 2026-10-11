import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { CalendarCheck, Home } from 'lucide-react';
import { API_BASE_URL } from '../../../api';
import { useLang } from '../context/useLang';
import { useIntro } from '../ui/Intro';
import { usePageTitle } from '../ui/usePageTitle';
import SplitText from '../ui/SplitText';
import Field from '../ui/Field';
import Button from '../ui/Button';
import { Eyebrow } from '../ui/SectionHeading';
import { EASE, pad } from '../ui/motion';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  otherProjectType: '',
  timeline: '',
  description: '',
};

// Radio group rendered as selectable pills.
const ChipGroup = ({ legend, name, options, value, onChange, error }) => (
  <fieldset>
    <legend className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
      {legend} <span className="text-accent">*</span>
    </legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const checked = value === option.value;
        return (
          <label key={option.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              onChange={onChange}
              className="peer sr-only"
            />
            <motion.span
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 ${
                checked ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-paper hover:border-ink'
              }`}
            >
              {option.label}
            </motion.span>
          </label>
        );
      })}
    </div>
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-3 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </fieldset>
);

const SuccessState = ({ t }) => (
  <motion.div
    key="success"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: EASE }}
    className="flex flex-col items-start py-10"
  >
    <svg viewBox="0 0 80 80" className="size-24" aria-hidden="true">
      <motion.circle
        cx="40"
        cy="40"
        r="36"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.path
        d="M25 41 L35 51 L56 30"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
      />
    </svg>
    <h2 className="mt-8 text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.04em]">{t.successTitle}</h2>
    <p className="mt-4 max-w-md text-lg text-muted">{t.successMessage}</p>
    <div className="mt-10">
      <Button to="/" icon={Home}>{t.backButton}</Button>
    </div>
  </motion.div>
);

const ConsultationForm = () => {
  const { t: all } = useLang();
  const t = all.consultationForm;
  usePageTitle(all.common.eyebrows.consultation);
  const { ready } = useIntro();
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      projectType: formData.projectType ? '' : t.projectTypes[0].label,
      timeline: formData.timeline ? '' : t.timelines[0].label,
    };
    setErrors(nextErrors);
    if (nextErrors.projectType || nextErrors.timeline) return;

    setSubmitting(true);
    setSubmitError(false);
    try {
      await axios.post(`${API_BASE_URL}/consultations`, formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  // The first entry of each list is the "Select…" placeholder.
  const projectTypeOptions = t.projectTypes.slice(1);
  const timelineOptions = t.timelines.slice(1);

  return (
    <section className="relative pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[40rem] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />

      <div className="shell relative grid gap-14 lg:grid-cols-12">
        {/* Intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            >
              <Eyebrow className="mb-8">{all.common.eyebrows.consultation}</Eyebrow>
            </motion.div>
            <h1 className="text-[clamp(2.75rem,6vw,5.75rem)] font-medium leading-[0.92] tracking-[-0.045em]">
              <SplitText text={t.title} play={ready} delay={0.35} />{' '}
              <SplitText
                text={t.titleHighlight}
                play={ready}
                delay={0.55}
                wordClassName="font-serif italic font-normal tracking-[-0.02em] text-accent"
              />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.7, ease: EASE }}
              className="mt-8 max-w-md text-lg leading-relaxed text-muted"
            >
              {t.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.85, ease: EASE }}
              className="mt-12 rounded-[1.75rem] bg-ink p-7 text-paper sm:p-8"
            >
              <p className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/50">
                <CalendarCheck className="size-4 text-lime" />
                {t.nextTitle}
              </p>
              <ol className="mt-6 space-y-5">
                {t.nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper/20 font-mono text-xs text-lime">
                      {pad(i + 1)}
                    </span>
                    <span className="pt-1 text-paper/80">{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
          className="rounded-[2rem] bg-paper-2 p-6 sm:p-10 lg:col-span-7 lg:p-14"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <SuccessState t={t} />
            ) : (
              <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0, y: -20 }} className="space-y-14">
                <fieldset className="space-y-8">
                  <legend className="mb-8 text-2xl font-medium tracking-[-0.03em]">
                    <span className="mr-3 font-mono text-xs text-muted">01</span>
                    {t.aboutYou}
                  </legend>
                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field label={t.fullNameLabel} name="fullName" autoComplete="name" value={formData.fullName} onChange={handleChange} required />
                    <Field label={t.emailLabel} name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
                    <Field label={t.phoneLabel} name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                    <Field label={t.companyLabel} name="company" autoComplete="organization" value={formData.company} onChange={handleChange} />
                  </div>
                </fieldset>

                <fieldset className="space-y-10">
                  <legend className="mb-8 text-2xl font-medium tracking-[-0.03em]">
                    <span className="mr-3 font-mono text-xs text-muted">02</span>
                    {t.aboutProject}
                  </legend>
                  <ChipGroup
                    legend={t.projectTypeLabel}
                    name="projectType"
                    options={projectTypeOptions}
                    value={formData.projectType}
                    onChange={handleChange}
                    error={errors.projectType}
                  />
                  <AnimatePresence initial={false}>
                    {formData.projectType === 'Other' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <Field
                          label={t.otherProjectTypeLabel}
                          name="otherProjectType"
                          value={formData.otherProjectType}
                          onChange={handleChange}
                          required
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <ChipGroup
                    legend={t.timelineLabel}
                    name="timeline"
                    options={timelineOptions}
                    value={formData.timeline}
                    onChange={handleChange}
                    error={errors.timeline}
                  />
                  <Field
                    label={t.descriptionLabel}
                    name="description"
                    multiline
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                  />
                </fieldset>

                <div className="space-y-4">
                  <Button type="submit" size="lg" loading={submitting} className="w-full sm:w-auto" magnetic={false}>
                    {submitting ? t.submitting : t.submitButton}
                  </Button>
                  <AnimatePresence>
                    {submitError && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-red-600" role="alert">
                        {t.errorMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultationForm;
