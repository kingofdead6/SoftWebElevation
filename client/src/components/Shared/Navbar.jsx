import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useLang } from '../context/useLang';
import Button from '../ui/Button';
import { lockScroll } from '../ui/smoothScroll';
import { EASE, EASE_QUART, pad } from '../ui/motion';

const LOGO = 'https://res.cloudinary.com/dtwa3lxdk/image/upload/v1755524404/swelogo-removebg-preview_ljtrkm.png';

const navItems = [
  { nameKey: 'aboutUs', path: '/about-us' },
  { nameKey: 'services', path: '/services' },
  { nameKey: 'projects', path: '/projects' },
  { nameKey: 'contactUs', path: '/contact-us' },
];

const LangToggle = ({ dark = false }) => {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={lang === 'en' ? t.general.switchToFrench : t.general.switchToEnglish}
      className={`relative flex rounded-full p-1 font-mono text-xs ${dark ? 'bg-paper/10' : 'bg-ink/[0.06]'}`}
    >
      {['en', 'fr'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`relative z-10 rounded-full px-3 py-1.5 uppercase transition-colors duration-300 ${
            lang === code ? (dark ? 'text-ink' : 'text-paper') : dark ? 'text-paper/60' : 'text-ink/60'
          }`}
        >
          {lang === code && (
            <motion.span
              layoutId={`lang-thumb-${dark ? 'd' : 'l'}`}
              className={`absolute inset-0 -z-10 rounded-full ${dark ? 'bg-lime' : 'bg-ink'}`}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          {code}
        </button>
      ))}
    </div>
  );
};

const Logo = ({ dark = false, onClick }) => (
  <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="SoftWebElevation — Home">
    <img
      src={LOGO}
      alt=""
      className="size-10 object-contain transition-transform duration-700 ease-expo group-hover:rotate-[360deg]"
    />
    <span className={`text-lg font-semibold tracking-[-0.03em] ${dark ? 'text-paper' : 'text-ink'}`}>
      SoftWeb<span className="font-serif text-xl font-normal italic">Elevation</span>
    </span>
  </Link>
);

const Navbar = () => {
  const { t } = useLang();
  const nav = t.navbar;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 40);
    setHidden(current > 400 && current > previous);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        animate={{ y: hidden && !open ? '-130%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="shell relative z-20 pt-3 sm:pt-4"
      >
        <nav
          className={`relative z-10 flex items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ease-expo sm:px-4 ${
            scrolled && !open ? 'border border-ink/10 bg-paper/75 shadow-[0_8px_30px_rgba(13,13,15,0.06)] backdrop-blur-xl' : 'border border-transparent'
          }`}
        >
          <Logo dark={open} onClick={() => setOpen(false)} />

          {/* Desktop links */}
          <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            {navItems.map((item) => (
              <li key={item.nameKey} onMouseEnter={() => setHovered(item.path)}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative block rounded-full px-4 py-2 text-[0.95rem] transition-colors duration-300 ${
                      hovered === item.path ? 'text-paper' : isActive ? 'text-ink' : 'text-ink/70'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {hovered === item.path && (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 -z-10 rounded-full bg-ink"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative">{nav[item.nameKey]}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <LangToggle dark={open} />
            </div>
            <div className="hidden lg:block">
              <Button to="/consultation" size="sm">{t.common.startProject}</Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`flex h-11 items-center gap-3 rounded-full pl-4 pr-1.5 text-sm font-medium transition-colors duration-500 lg:hidden ${
                open ? 'bg-lime text-ink' : 'bg-ink text-paper'
              }`}
            >
              <span>{open ? t.common.close : t.common.menu}</span>
              <span className={`relative grid size-8 place-items-center rounded-full ${open ? 'bg-ink' : 'bg-paper'}`}>
                <motion.span
                  className={`absolute h-[1.5px] w-3.5 rounded ${open ? 'bg-lime' : 'bg-ink'}`}
                  animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
                <motion.span
                  className={`absolute h-[1.5px] w-3.5 rounded ${open ? 'bg-lime' : 'bg-ink'}`}
                  animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 flex flex-col bg-ink px-4 pb-8 pt-28 text-paper sm:px-6 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.4rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.4rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.4rem)' }}
            transition={{ duration: 0.8, ease: EASE_QUART }}
          >
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
            <ul className="relative flex flex-1 flex-col justify-center gap-1">
              {[{ nameKey: 'home', path: '/' }, ...navItems].map((item, i) => (
                <li key={item.path} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    <NavLink
                      to={item.path}
                      end
                      className={({ isActive }) =>
                        `group flex items-baseline gap-4 py-1 text-[clamp(2.5rem,11vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.04em] ${
                          isActive ? 'text-lime' : 'text-paper'
                        }`
                      }
                    >
                      <span className="font-mono text-xs tracking-normal text-paper/40">{pad(i + 1)}</span>
                      <span className="transition-transform duration-500 ease-expo group-hover:translate-x-3 group-hover:font-serif group-hover:italic">
                        {nav[item.nameKey]}
                      </span>
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>

            <motion.div
              className="relative flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
            >
              <div className="space-y-3">
                <a href="mailto:contact@softwebelevation.com" className="link-underline block text-lg">
                  contact@softwebelevation.com
                </a>
                <div className="flex gap-3 text-paper/70">
                  <a href="https://wa.me/213553670046" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-paper/20 transition hover:bg-paper hover:text-ink">
                    <FaWhatsapp />
                  </a>
                  <a href="https://www.instagram.com/softwebelevation/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-paper/20 transition hover:bg-paper hover:text-ink">
                    <FaInstagram />
                  </a>
                </div>
              </div>
              <LangToggle dark />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
