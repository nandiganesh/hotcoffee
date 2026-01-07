import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollToTop from './components/layout/ScrollToTop.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Menu = lazy(() => import('./pages/Menu.jsx'));
const Reservations = lazy(() => import('./pages/Reservations.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-ink text-cream">
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <motion.main
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
              >
                <Home />
              </motion.main>
            }
          />
          <Route
            path="/menu"
            element={
              <motion.main
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
              >
                <Menu />
              </motion.main>
            }
          />
          <Route
            path="/reservations"
            element={
              <motion.main
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
              >
                <Reservations />
              </motion.main>
            }
          />
          <Route
            path="/blog"
            element={
              <motion.main
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
              >
                <Blog />
              </motion.main>
            }
          />
          <Route
            path="/contact"
            element={
              <motion.main
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 0.12, 0.18, 1] }}
              >
                <Contact />
              </motion.main>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ink">
          <div className="container-g flex flex-col items-center gap-4 text-center">
            <span className="pill">Brewing experience</span>
            <p className="heading-md">Preparing your visit to HotCoffee.</p>
          </div>
        </div>
      }
    >
      <AppShell />
    </Suspense>
  );
}
