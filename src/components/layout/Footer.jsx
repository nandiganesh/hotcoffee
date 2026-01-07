import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Coffee, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-white/5 bg-gradient-to-b from-transparent via-ink-soft to-black/95">
      <div className="container-g py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[2fr,1.1fr,1.1fr] md:gap-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.26em] text-cream/70">
              <Coffee className="h-4 w-4" />
              <span>HotCoffee Espresso Room</span>
            </div>
            <p className="heading-md max-w-xl text-cream">
              A quiet ritual in the middle of the city. Espresso, light, and sound tuned for unhurried conversations.
            </p>
            <p className="body-md max-w-md text-cream/70">
              Single-origin beans, seasonal ingredients, and a room designed to slow the pace of the street outside.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">Visit</h3>
            <div className="space-y-3 text-cream/80">
              <p className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cream/60" />
                <span>
                  12th Main Road, Indiranagar
                  <br />
                  Bengaluru, Karnataka 560038
                </span>
              </p>
              <p className="text-sm">Daily, 7:00am — 9:00pm</p>
              <p className="flex items-center gap-2 text-sm text-cream/70">
                <Phone className="h-4 w-4 text-cream/60" />
                <span>+91 80 5555 0194</span>
              </p>
              <p className="text-xs text-cream/60">Walk-in welcome. Reservations recommended for weekends and evenings.</p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">Explore</h3>
            <div className="flex flex-col gap-2 text-cream/80">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs font-medium uppercase tracking-[0.22em] text-cream/60 transition hover:text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/60">Connect</p>
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/80 transition hover:border-cream/70 hover:bg-cream/10"
                  aria-label="Visit our Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/80 transition hover:border-cream/70 hover:bg-cream/10"
                  aria-label="Visit our Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-[11px] text-cream/50 sm:flex-row sm:items-center">
          <p>© {year} HotCoffee. All rights reserved.</p>
          <p className="text-cream/40">Designed as a calm, editorial web experience for a modern café.</p>
        </div>
      </div>
    </footer>
  );
}
