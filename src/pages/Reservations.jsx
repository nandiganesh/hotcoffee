import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/motion.js';

const timeSlots = ['7:00am', '8:30am', '10:00am', '12:30pm', '3:00pm', '5:30pm', '7:00pm'];
const guests = [1, 2, 3, 4, 5, 6];

const ROOM_IMAGE =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80';

export default function Reservations() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time || !guestCount) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <div className="bg-ink-soft pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20">
      <div className="container-g grid gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] md:items-start">
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.header variants={fadeInUp} className="space-y-4">
            <p className="eyebrow">Reservations</p>
            <h1 className="heading-md max-w-xl">Hold a table for a quiet hour off the street.</h1>
            <p className="body-md max-w-xl text-cream/80">
              We keep the room small on purpose. Reserving a table guarantees a seat in the calmest part of the café.
            </p>
          </motion.header>

          <motion.form
            variants={fadeInUp}
            onSubmit={handleSubmit}
            className="card-surface space-y-6 p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="date" className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60">
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-cream outline-none transition focus:border-cream/70 focus:bg-black/40"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60">Time</p>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        time === slot
                          ? 'border-cream bg-cream text-ink shadow-soft'
                          : 'border-white/10 bg-white/5 text-cream/70 hover:border-white/40'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60">Guests</p>
                <div className="flex flex-wrap gap-2">
                  {guests.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuestCount(g)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        guestCount === g
                          ? 'border-cream bg-cream text-ink shadow-soft'
                          : 'border-white/10 bg-white/5 text-cream/70 hover:border-white/40'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="note" className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60">
                  Notes
                </label>
                <input
                  id="note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Accessibility, celebrations, or requests"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-cream outline-none transition placeholder:text-cream/40 focus:border-cream/70 focus:bg-black/40"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full sm:w-auto">
              Request Reservation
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
                  Please choose a date, time, and guest count so we can hold the right table.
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
                  Your request has been noted. A member of the team will confirm shortly — until then, your table is softly held.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </motion.section>

        <section className="space-y-6 text-sm text-cream/80">
          <div className="card-surface overflow-hidden">
            <div className="relative h-52 sm:h-64">
              <img
                src={ROOM_IMAGE}
                alt="Warm interior of a quiet café with low lighting and a long communal table"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-cream/80">
                <p className="uppercase tracking-[0.26em]">Evening service</p>
                <p>Most reservations · 6:00pm – 8:00pm</p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">How we host</p>
            <p>
              Reservations are held for 15 minutes. Most visits last around 45–60 minutes; if you need longer, let us know in the notes.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">Groups</p>
            <p>
              For groups larger than six, we open the back of the room and adjust the soundtrack. Email us for anything beyond the form.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">Walk-ins</p>
            <p>
              We always keep a portion of the room unreserved for walk-ins. If you're nearby, step in — we'll do our best to seat you.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
