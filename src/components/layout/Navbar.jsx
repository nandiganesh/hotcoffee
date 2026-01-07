import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-gradient-to-b from-ink/80 via-ink/40 to-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-g flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 shadow-soft">
            <span className="font-display text-xl tracking-tight">Hc</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg leading-tight">HotCoffee</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-cream/60">
              Espresso Room
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <div className="flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative pb-1.5 text-xs font-medium uppercase tracking-[0.22em] transition-colors ${
                    isActive ? 'text-cream' : 'text-cream/60 hover:text-cream/90'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-cream transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>
          <Link to="/reservations" className="btn-primary">
            Reserve a Table
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-cream transition hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink md:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 10 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 10 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -10 }}
                transition={{ duration: 0.18 }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 0.12, 0.18, 1] }}
            className="border-t border-white/5 bg-ink-soft/98 backdrop-blur-xl md:hidden"
          >
            <div className="container-g flex flex-col gap-6 py-6">
              <div className="flex flex-col gap-3 text-sm">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-2 text-xs font-medium uppercase tracking-[0.22em] ${
                        isActive ? 'text-cream' : 'text-cream/60'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="h-px w-10 bg-white/20" />
                  </NavLink>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <Link to="/reservations" className="btn-primary w-full">
                  Reserve a Table
                </Link>
                <p className="text-[11px] text-cream/50">
                  Open daily — 7am to late evening. Walk-in welcome, reservations recommended.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
