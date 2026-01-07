import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/motion.js';
import { MapPin, Phone, Clock } from 'lucide-react';

const MAP_IMAGE =
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80';

export default function Contact() {
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <div className="bg-ink pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20">
      <div className="container-g grid gap-10 md:grid-cols-[minmax(0,1.1fr),minmax(0,1.1fr)] md:items-start">
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.header variants={fadeInUp} className="space-y-4">
            <p className="eyebrow">Contact</p>
            <h1 className="heading-md max-w-xl">A quiet room, open to the city.</h1>
            <p className="body-md max-w-xl text-cream/80">
              Whether you&apos;re planning a visit, a small gathering, or a collaboration, we&apos;d love to hear from you.
            </p>
          </motion.header>

          <motion.div
            variants={fadeInUp}
            className="grid gap-4 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 via-white/[0.02] to-black/30 p-5 sm:p-6"
          >
            <div className="flex items-start gap-3 text-sm text-cream/80">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cream/60" />
              <div>
                <p>12th Main Road, Indiranagar</p>
                <p>Bengaluru, Karnataka 560038</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-cream/80">
              <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-cream/60" />
              <div>
                <p>Daily, 7:00am — 9:00pm</p>
                <p className="text-cream/60">Weekend evenings tend to fill first.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-cream/80">
              <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-cream/60" />
              <div>
                <p>+91 80 5555 0194</p>
                <p className="text-cream/60">For time-sensitive changes, call the bar directly.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="card-surface relative overflow-hidden"
            aria-label="Map placeholder"
          >
            <div className="relative h-52 sm:h-64">
              <img
                src={MAP_IMAGE}
                alt="Street corner in Bengaluru with a small café on the ground floor"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-cream/80">
                <p className="uppercase tracking-[0.26em]">Indiranagar</p>
                <p>Indiranagar Metro · CMH Road</p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="card-surface p-5 sm:p-6"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-cream outline-none transition focus:border-cream/70 focus:bg-black/40"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-cream outline-none transition focus:border-cream/70 focus:bg-black/40"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-cream outline-none transition focus:border-cream/70 focus:bg-black/40"
              />
            </div>

            <button type="submit" className="btn-primary w-full sm:w-auto">
              Send message
            </button>

            <AnimatePresence initial={false}>
              {status === 'error' && (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs text-red-300"
                >
                  Please fill in your name, email, and a short message so we know how to respond.
                </motion.p>
              )}
              {status === 'success' && (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs text-emerald-300"
                >
                  Thank you for reaching out. Your note has been received — expect a reply within one business day.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.section>
      </div>
    </div>
  );
}
