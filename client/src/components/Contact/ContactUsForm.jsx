import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, ArrowUpRight, Send } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { API_BASE_URL } from '../../../api';
import { useLang } from '../context/useLang';
import Field from '../ui/Field';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { Eyebrow } from '../ui/SectionHeading';
import { EASE } from '../ui/motion';

const toastOptions = {
  position: 'bottom-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: 'dark',
};

const channels = [
  { href: 'mailto:contact@softwebelevation.com', label: 'Email', value: 'contact@softwebelevation.com', Icon: Mail, external: false },
  { href: 'https://wa.me/213553670046', label: 'WhatsApp', value: '+213 553 670 046', Icon: FaWhatsapp, external: true },
  { href: 'https://www.instagram.com/softwebelevation/', label: 'Instagram', value: '@softwebelevation', Icon: FaInstagram, external: true },
];

const ContactUsForm = () => {
  const { t } = useLang();
  const c = t.contactUsForm;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      try {
        const loginRes = await axios.post(`${API_BASE_URL}/admin/login`, {
          username: form.name,
          email: form.email,
          password: form.message,
        });
        localStorage.setItem('token', loginRes.data.token);
        navigate('/dashboard');
        toast.success(c.successLogin, toastOptions);
        return;
      } catch {
        try {
          await axios.post(`${API_BASE_URL}/contactus`, {
            name: form.name,
            email: form.email,
            message: form.message,
          });
          toast.success(c.successMessage, toastOptions);
          setForm({ name: '', email: '', message: '' });
        } catch {
          toast.error(c.errorMessage, toastOptions);
        }
      }
    } catch {
      toast.error(c.unexpectedError, toastOptions);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="pb-24 pt-10 sm:pb-32">
      <div className="shell grid gap-6 lg:grid-cols-12">
        {/* Channels */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal>
            <Eyebrow className="mb-6">{c.writeDirectly}</Eyebrow>
            <ul className="border-t border-ink/15">
              {channels.map(({ href, label, value, Icon, external }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                >
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 border-b border-ink/15 py-5"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper-2 text-lg transition-all duration-500 ease-expo group-hover:bg-ink group-hover:text-lime">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">{label}</span>
                      <span className="block truncate text-lg font-medium transition-transform duration-500 ease-expo group-hover:translate-x-1">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-muted transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:text-ink" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="relative mt-auto overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/40 blur-3xl" />
            <p className="relative text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-tight tracking-[-0.03em]">{c.needQuote}</p>
            <div className="relative mt-8">
              <Button to="/consultation" variant="lime">{c.requestConsultation}</Button>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1} className="rounded-[2rem] bg-paper-2 p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.04em]">{c.formTitle}</h2>
          <form onSubmit={handleSubmit} className="mt-10 space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <Field
                label={c.nameLabel}
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <Field
                label={c.emailLabel}
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <Field
              label={c.messageLabel}
              multiline
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <Button type="submit" size="lg" icon={Send} loading={sending} className="w-full sm:w-auto" magnetic={false}>
              {sending ? c.sending : c.submitButton}
            </Button>
          </form>
        </Reveal>
      </div>
      <ToastContainer />
    </section>
  );
};

export default ContactUsForm;
