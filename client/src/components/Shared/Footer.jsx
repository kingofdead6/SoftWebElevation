import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { ArrowUp, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { useLang } from '../context/useLang';
import { scrollToTop } from '../ui/smoothScroll';
import { EASE } from '../ui/motion';

const LOGO = 'https://res.cloudinary.com/dtwa3lxdk/image/upload/v1755524404/swelogo-removebg-preview_ljtrkm.png';
const WORDMARK = 'SoftWebElevation'.split('');

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Algiers' });

// Live studio clock (Algeria, GMT+1) with a blinking separator.
const LocalTime = ({ label }) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const [hours, minutes] = timeFormat.format(now).split(':');

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
      <span className="size-1.5 animate-pulse rounded-full bg-lime" />
      <span>
        {label} (DZ) {hours}
        <span className={now.getSeconds() % 2 ? 'opacity-30' : ''}>:</span>
        {minutes}
      </span>
    </span>
  );
};

const Footer = () => {
  const { t } = useLang();
  const f = t.footer;
  const [email, setEmail] = useState('');
  const [currentActionIndex, setCurrentActionIndex] = useState(0);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActionIndex((prevIndex) => (prevIndex + 1) % f.actionTexts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [f.actionTexts]);

  useEffect(() => {
    if (!status.message) return;
    const timer = setTimeout(() => setStatus({ type: '', message: '' }), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus({ type: 'error', message: f.errorEmptyEmail });
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/newsletters`, { email });
      setStatus({ type: 'success', message: f.successMessage });
      setEmail('');
    } catch (error) {
      console.error('Error subscribing:', error);
      setStatus({ type: 'error', message: error.response?.data?.message || f.errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const actionText = f.actionTexts[currentActionIndex].newsletter;
  const links = [
    { to: '/', label: f.navLinks.home },
    { to: '/about-us', label: f.navLinks.aboutUs },
    { to: '/services', label: f.navLinks.services },
    { to: '/projects', label: f.navLinks.projects },
    { to: '/contact-us', label: f.navLinks.contactUs },
  ];

  return (
    <footer className="relative mx-2 mb-2 overflow-hidden rounded-[2rem] bg-ink text-paper sm:mx-4 sm:mb-4 sm:rounded-[3rem]">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent/30 blur-[120px]" />

      <div className="shell relative pt-20 sm:pt-28">
        {/* Newsletter */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="min-h-[8rem] lg:col-span-7 sm:min-h-[9.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={actionText}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
                transition={{ duration: 0.7, ease: EASE }}
                className="max-w-[22ch] text-[clamp(1.9rem,4vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]"
              >
                {actionText.trim()}
                {currentActionIndex === 0 && (
                  <>
                    {' '}
                    <span className="font-serif font-normal italic text-lime">SoftWebElevation</span>
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubscribe}
              className="group flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 p-1.5 transition-colors focus-within:border-lime"
            >
              <label htmlFor="newsletter-email" className="sr-only">{f.emailLabel}</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder={f.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-paper placeholder:text-paper/40 focus:outline-none"
                required
              />
              <button
                type="submit"
                disabled={!email.trim() || loading}
                className="group/btn flex h-12 items-center gap-2 rounded-full bg-lime px-5 text-sm font-medium text-ink transition-all duration-500 ease-expo hover:bg-paper disabled:opacity-60"
              >
                {f.subscribeButton}
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover/btn:translate-x-1" />
                )}
              </button>
            </form>
            <div className="h-8 pt-3" aria-live="polite">
              <AnimatePresence>
                {status.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`px-4 text-sm ${status.type === 'success' ? 'text-lime' : 'text-red-400'}`}
                  >
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-paper/10 pt-14 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={LOGO} alt="" className="size-12 object-contain" />
              <span className="text-xl font-semibold tracking-[-0.03em]">
                SoftWeb<span className="font-serif text-2xl font-normal italic">Elevation</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-paper/55">{f.tagline}</p>
          </div>

          <div className="md:col-span-2">
            <p className="mb-5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">{f.navTitle}</p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-paper/80 transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">{f.contactTitle}</p>
            <ul className="space-y-2.5 text-paper/80">
              <li>
                <a href="mailto:contact@softwebelevation.com" className="link-underline break-all hover:text-paper">
                  contact@softwebelevation.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/213553670046" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-paper">
                  +213 553 670 046
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">{f.socialTitle}</p>
            <div className="flex gap-2.5">
              {[
                { href: 'https://wa.me/213553670046', label: 'WhatsApp', Icon: FaWhatsapp },
                { href: 'https://www.instagram.com/softwebelevation/', label: 'Instagram', Icon: FaInstagram },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-full border border-paper/15 text-lg transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-16 overflow-hidden sm:mt-24" aria-hidden="true">
          <motion.div
            className="flex justify-between text-[12.2vw] font-semibold leading-[0.8] tracking-[-0.06em] xl:text-[11.5rem]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -5% 0px' }}
            variants={{ show: { transition: { staggerChildren: 0.035 } } }}
          >
            {WORDMARK.map((l, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { y: '100%' }, show: { y: '0%', transition: { duration: 1, ease: EASE } } }}
                className={`inline-block pb-[0.1em] ${i >= 7 ? 'font-serif font-normal italic text-lime' : ''}`}
              >
                {l}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-paper/10 py-6 text-sm text-paper/50 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <a href="https://www.softwebelevation.com" target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              © {new Date().getFullYear()} SoftWebElevation — {f.copyright}
            </a>
            <LocalTime label={t.common.localTime} />
          </div>
          <button
            type="button"
            onClick={() => scrollToTop(false)}
            className="group flex items-center gap-3 text-paper/70 hover:text-paper"
          >
            {f.backToTop}
            <span className="grid size-9 place-items-center rounded-full border border-paper/20 transition-all duration-500 ease-expo group-hover:-translate-y-1 group-hover:bg-paper group-hover:text-ink">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
