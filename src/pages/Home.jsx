import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES, menuItems } from '../data/menu.js';
import { testimonials } from '../data/testimonials.js';
import { fadeInUp, fadeInScale, staggerContainer, hoverLift, slideInX } from '../lib/motion.js';
import { Sparkles, Quote, ArrowRight, Clock, Star } from 'lucide-react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=1600&q=80';

const GALLERY_IMAGES = [
  {
    id: 'espresso-bar',
    title: 'The bar',
    subtitle: 'Where every shot starts the same way: with a quiet check of the details.',
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80',
    alt: 'Barista pouring latte art behind a softly lit espresso bar',
  },
  {
    id: 'seating',
    title: 'Seating',
    subtitle: 'Low light, soft upholstery, and tables spaced for unhurried conversations.',
    src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Cozy café seating with small tables and warm lighting',
  },
  {
    id: 'details',
    title: 'Details',
    subtitle: 'Ceramics, coasters, and records chosen like ingredients on the menu.',
    src: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1400&q=80',
    alt: 'Close-up of a coffee cup and small design objects on a wooden table',
  },
];

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-hero-texture pt-24 sm:pt-28 md:pt-32 pb-20">
      <motion.img
        aria-hidden
        src={HERO_IMAGE}
        alt="Softly lit coffee bar with a cup of espresso on a marble counter"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1.12, opacity: 1 }}
        transition={{ duration: 25, ease: 'linear', repeat: Infinity, repeatType: 'mirror' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.1),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(0,0,0,0.85),_black)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink via-transparent" />

      <motion.div
        className="relative z-10 container-g grid items-center gap-12 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)]"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-8">
          <motion.div variants={fadeInUp} className="space-y-4 max-w-xl">
            <span className="pill">Indiranagar · Bengaluru</span>
            <h1 className="heading-xl">
              Where the
              <span className="mx-2 inline-block bg-gradient-to-r from-cream to-coffee-200 bg-clip-text text-transparent">
                city slows
              </span>
              down.
            </h1>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="body-md max-w-lg text-cream/80"
          >
            HotCoffee is a quiet espresso room designed around light, sound, and unhurried conversation. Step inside from the street; everything softens.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => navigate('/reservations')}
              className="btn-primary w-full sm:w-auto"
            >
              Reserve a Table
            </button>
            <Link to="/menu" className="btn-secondary w-full sm:w-auto">
              View Menu
            </Link>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col gap-4 text-xs text-cream/60 sm:flex-row sm:items-center sm:gap-6"
          >
            <div className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="uppercase tracking-[0.26em]">Single-origin espresso · Seasonal menu</span>
            </div>
            <div className="flex gap-6">
              <span>Daily · 7:00am — 9:00pm</span>
              <span>12th Main Road, Indiranagar</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeInScale}
          className="card-surface relative mx-auto flex w-full max-w-sm flex-col gap-6 p-5 sm:p-6 md:max-w-md"
        >
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-coffee-900 via-coffee-700 to-ink-soft">
            <div className="flex h-full flex-col justify-between p-4">
              <div className="space-y-2 text-xs text-cream/70">
                <p className="uppercase tracking-[0.26em]">Today at the bar</p>
                <p className="text-sm font-medium text-cream">
                  Single-origin espresso from Yirgacheffe, with bergamot and cocoa.
                </p>
              </div>
              <div className="space-y-2 text-xs text-cream/60">
                <p>Roasted in small batches less than 14 days ago.</p>
                <p className="text-[11px] text-cream/50">
                  Ask for it neat or as a cortado. We&apos;ll pull it short either way.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-cream/70">
            <div>
              <p className="uppercase tracking-[0.26em]">First visit?</p>
              <p className="mt-1 text-cream/80">Arrive five minutes early; the room is part of the ritual.</p>
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="text-[11px] uppercase tracking-[0.26em] text-cream/50">Average stay</span>
              <span className="mt-1 flex items-center gap-1 text-sm">
                <Clock className="h-3.5 w-3.5" /> 47 minutes
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ImageGallerySection() {
  return (
    <section className="bg-ink py-14 sm:py-16">
      <div className="container-g space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="eyebrow">A room in three frames</p>
            <h2 className="heading-md max-w-xl">A quick look around HotCoffee before you step inside.</h2>
          </div>
          <p className="body-md max-w-sm text-cream/70">
            The bar, the room, and the small objects that hold the ritual together.
          </p>
        </div>

        <motion.div
          className="grid gap-4 md:grid-cols-3 md:auto-rows-[220px]"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {GALLERY_IMAGES.map((item, index) => (
            <motion.article
              key={item.id}
              className={
                index === 0
                  ? 'card-surface relative overflow-hidden md:row-span-2'
                  : 'card-surface relative overflow-hidden'
              }
              variants={hoverLift}
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 space-y-1 text-cream">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/70">
                  {item.title}
                </p>
                <p className="text-xs text-cream/80">{item.subtitle}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedMenuSection() {
  const [category, setCategory] = useState('Espresso');

  const filteredItems = useMemo(
    () =>
      menuItems.filter((item) =>
        category === 'All' ? true : item.category === category,
      ),
    [category],
  );

  return (
    <section className="bg-ink pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="container-g space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="eyebrow">Menu, distilled</p>
            <h2 className="heading-md">A small menu, built around a few thoughtful decisions.</h2>
            <p className="body-md max-w-xl">
              We edit often and keep the list short. What remains on the board has earned its place.
            </p>
          </div>
          <div className="space-y-3 text-sm text-cream/60">
            <p>All coffee is served within 60 seconds of pulling the shot.</p>
            <p>Oat, almond, and dairy options are available at no extra cost.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.22em]">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`relative rounded-full border px-4 py-1.5 transition-colors ${
                category === cat
                  ? 'border-cream bg-cream text-ink shadow-soft'
                  : 'border-white/10 bg-white/5 text-cream/70 hover:border-white/40 hover:text-cream'
              }`}
            >
              {category === cat && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-cream"
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                />
              )}
              <span className={category === cat ? 'relative text-[11px]' : 'relative text-[11px]'}>{cat}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              className="card-surface flex flex-col justify-between p-4 sm:p-5"
              variants={hoverLift}
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg text-cream">{item.name}</h3>
                  <p className="text-sm text-cream/80">₹{item.price}</p>
                </div>
                <p className="body-md text-sm text-cream/70">{item.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-cream/60">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.22em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-[11px]">
                  <Star className="h-3 w-3 text-cream/70" />
                  Bar pick
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStorySection() {
  return (
    <section className="bg-ink-soft py-16 sm:py-20">
      <div className="container-g grid gap-10 md:grid-cols-[minmax(0,1.3fr),minmax(0,1fr)] md:items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-5"
        >
          <motion.p variants={fadeInUp} className="eyebrow">
            The room, before the coffee
          </motion.p>
          <motion.h2 variants={fadeInUp} className="heading-md">
            We designed HotCoffee around how it should feel to cross the threshold.
          </motion.h2>
          <motion.p variants={fadeInUp} className="body-md max-w-xl text-cream/80">
            The menu is simple. The design is not. Every choice — from the grain of the tables to the temperature of the light — is tuned to create a pocket of stillness just off the street.
          </motion.p>
          <motion.p variants={fadeInUp} className="body-md max-w-xl text-cream/70">
            We think of it less as a café and more as a daily ritual: a place where the first sip, the first sentence, and the first quiet moment of the day happen on purpose.
          </motion.p>
        </motion.div>

        <motion.div
          variants={slideInX(1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="card-surface relative overflow-hidden p-5 sm:p-6"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_60%)]" />
          <div className="relative space-y-4 text-sm text-cream/80">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">
              Inside the room
            </p>
            <p>
              The chairs are fractionally lower than standard height. The soundtrack is slightly warmer than neutral. The espresso bar is lit like a stage, but the tables are pools of soft light.
            </p>
            <p>
              You may not notice each of these choices. You&apos;re not meant to. You&apos;re meant to feel the sum of them — a calmer, quieter version of the city outside.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(id);
  }, []);

  const current = testimonials[index];

  const goNext = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const goPrev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="container-g space-y-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="eyebrow">Conversations at the bar</p>
            <h2 className="heading-md max-w-xl">The city has opinions. We asked a few of them.</h2>
          </div>
          <p className="body-md max-w-sm text-cream/70">
            Our favorite feedback is quiet: people staying for one more coffee than they planned.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr),minmax(0,1fr)] md:items-center">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
                className="card-surface relative overflow-hidden p-6 sm:p-8"
              >
                <Quote className="absolute -top-6 -left-2 h-16 w-16 text-cream/5" />
                <div className="relative space-y-5">
                  <p className="text-lg leading-relaxed text-cream">
                    “{current.quote}”
                  </p>
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-cream">{current.name}</p>
                    <p className="text-cream/60">{current.role}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="space-y-4 text-sm text-cream/70">
            <p>
              Some guests arrive with laptops. Others with books. A few just bring enough time for a short espresso and a long breath.
            </p>
            <p>
              We built HotCoffee to hold all of those visits equally — the quick ones, the lingering ones, and the ones that become a weekly ritual.
            </p>
            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-cream/70 transition hover:text-cream"
              >
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.22em] text-cream/70 transition hover:text-cream"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallToActionSection() {
  return (
    <section className="bg-cream text-ink">
      <div className="container-g py-14 sm:py-16">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.7fr),minmax(0,1fr)] md:items-center">
          <div className="space-y-4">
            <p className="eyebrow text-ink/60">Reservations</p>
            <h2 className="heading-md">A table, held just long enough for the conversation to finish.</h2>
            <p className="body-md max-w-xl text-ink/70">
              Reserve a table for a slow morning, a mid-day reset, or an unhurried evening. We hold reservations with a few minutes of grace — we know the traffic doesn&apos;t always cooperate.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
            <Link to="/reservations" className="btn-primary bg-ink text-cream hover:bg-black">
              Reserve a Table
            </Link>
            <p className="text-xs text-ink/60">
              Same-day reservations are welcome.
              <br />
              Walk-ins are kept for the bar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedMenuSection />
      <BrandStorySection />
      <ImageGallerySection />
      <TestimonialsSection />
      <CallToActionSection />
    </>
  );
}
