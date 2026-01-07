import React from 'react';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/blog.js';
import { fadeInUp, staggerContainer } from '../lib/motion.js';

const JOURNAL_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80';

export default function Blog() {
  return (
    <main className="bg-ink pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20">
      <div className="container-g space-y-10">
        <motion.header
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          <motion.p variants={fadeInUp} className="eyebrow">
            Journal
          </motion.p>
          <motion.div variants={fadeInUp} className="space-y-4">
            <h1 className="heading-md max-w-2xl">Notes from inside the room.</h1>
            <p className="body-md max-w-2xl text-cream/80">
              Essays, field notes, and small observations about coffee, space, and the rituals that hold our days together.
            </p>
          </motion.div>
        </motion.header>

        <motion.section
          variants={fadeInUp}
          className="grid gap-6 md:grid-cols-[minmax(0,1.6fr),minmax(0,1.1fr)] md:items-center"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">
              Field notes
            </p>
            <p className="body-md max-w-xl text-cream/80">
              The Journal is where we collect the small details that rarely fit on a menu: how a song sounds at 7:15am, or what happens when we move a table two inches.
            </p>
            <p className="body-md max-w-xl text-cream/70">
              Some entries are technical, others are almost completely about feeling. Together they map how the room slowly evolves.
            </p>
          </div>
          <div className="card-surface relative overflow-hidden">
            <img
              src={JOURNAL_IMAGE}
              alt="Guests seated in a café, quietly talking over coffee at a long table"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-cream/80">
              <p className="uppercase tracking-[0.26em]">In the room</p>
              <p>Journal entries · Updated weekly</p>
            </div>
          </div>
        </motion.section>

        <section className="grid gap-6 md:grid-cols-3 md:auto-rows-[minmax(0,_1fr)]">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className={`card-surface flex flex-col justify-between p-4 sm:p-5 ${
                index % 3 === 0 ? 'md:row-span-2' : 'md:row-span-1'
              }`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
            >
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.26em] text-cream/60">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="font-display text-xl text-cream">{post.title}</h2>
                <p className="text-sm text-cream/75">{post.excerpt}</p>
              </div>
              <p className="mt-4 text-xs text-cream/50">{post.date}</p>
            </motion.article>
          ))}
        </section>
      </div>
    </main>
  );
}
