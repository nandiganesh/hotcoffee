import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MENU_CATEGORIES, menuItems } from '../data/menu.js';
import { fadeInUp, staggerContainer } from '../lib/motion.js';

const MENU_IMAGE =
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80';

export default function Menu() {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      menuItems.filter((item) =>
        category === 'All' ? true : item.category === category,
      ),
    [category],
  );

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 bg-ink">
      <div className="container-g space-y-10">
        <motion.header
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.p variants={fadeInUp} className="eyebrow">
            The menu
          </motion.p>
          <motion.div variants={fadeInUp} className="space-y-4">
            <h1 className="heading-md max-w-2xl">A short list, edited often.</h1>
            <p className="body-md max-w-2xl text-cream/80">
              We design our menu for clarity: a few espresso-forward drinks, a handful of seasonal signatures, and room for you to make them your own.
            </p>
          </motion.div>
        </motion.header>

        <motion.section
          variants={fadeInUp}
          className="grid gap-6 md:grid-cols-[minmax(0,1.5fr),minmax(0,1.1fr)] md:items-center"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">
              At the bar
            </p>
            <p className="body-md max-w-xl text-cream/80">
              Every drink starts with the same question: how do we want you to feel when you take the first sip? From there, we tune temperature, texture, and strength.
            </p>
            <p className="body-md max-w-xl text-cream/70">
              The list below changes with the seasons, but the structure stays the same: espresso forward, milk drinks, and a small set of signatures.
            </p>
          </div>
          <div className="card-surface relative overflow-hidden">
            <img
              src={MENU_IMAGE}
              alt="Latte art being poured into a ceramic cup on a dark counter"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-cream/80">
              <p className="uppercase tracking-[0.26em]">Mercer Cappuccino</p>
              <p>Served at 58°C · 200ml</p>
            </div>
          </div>
        </motion.section>

        <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.22em]">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 transition-colors ${
                category === cat
                  ? 'border-cream bg-cream text-ink shadow-soft'
                  : 'border-white/10 bg-white/5 text-cream/70 hover:border-white/40 hover:text-cream'
              }`}
            >
              <span className="text-[11px]">{cat}</span>
            </button>
          ))}
        </div>

        <section className="grid gap-8 md:grid-cols-2">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.12, 0.18, 1] }}
              className="border-b border-white/8 pb-5 last:border-b-0"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-lg text-cream">{item.name}</h2>
                <p className="text-sm text-cream/80">₹{item.price}</p>
              </div>
              <p className="mt-2 text-sm text-cream/70">{item.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-cream/60">
                <span className="uppercase tracking-[0.22em]">{item.category}</span>
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 px-3 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  );
}
