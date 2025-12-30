"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#insights', label: 'Insights' },
    { href: '#phases', label: 'THPC Playbook' },
    { href: '#services', label: 'Services' },
    { href: '#case-studies', label: 'Case Studies' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-3 ${
        scrolled 
          ? 'border-slate-800/50 bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-slate-900/50 py-3' 
          : 'border-transparent bg-slate-950/80 backdrop-blur-xl py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
    >
      <div className="container flex items-center justify-between">
        {/* Logo - Mobile friendly - Bisleri Green */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
          <motion.div 
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 shadow-2xl shadow-emerald-500/40 group-hover:scale-110 p-1"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-full w-full rounded-xl bg-slate-950" />
          </motion.div>
          <div className="hidden sm:block">
            <span className="block text-lg sm:text-xl font-bold bg-gradient-to-r from-slate-100 via-emerald-400 to-slate-100 bg-clip-text text-transparent tracking-tight">
              THPC
            </span>
            <span className="block text-xs font-medium text-slate-400 tracking-wide uppercase">
              Consulting
            </span>
          </div>
        </Link>

        {/* Desktop Nav - Bisleri Green hover */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium uppercase tracking-wider">
          {navItems.map(({ href, label }) => (
            <motion.a
              key={href}
              href={href}
              className="relative group text-slate-300 hover:text-emerald-400 py-2 transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              {label}
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-500 opacity-0 group-hover:opacity-100 w-4"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          className="lg:hidden p-2 rounded-xl bg-slate-900/50 hover:bg-slate-800/50 border border-slate-700/50 btn-touch"
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileOpen ? 'close' : 'menu'}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu - Bisleri Green hover */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden border-t border-slate-800/50 bg-slate-950/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="py-6 space-y-4">
              {navItems.map(({ href, label }) => (
                <motion.a
                  key={href}
                  href={href}
                  className="block px-6 py-3 text-base font-semibold text-slate-200 hover:text-emerald-400 hover:bg-slate-900/50 rounded-xl transition-all duration-300 btn-touch"
                  onClick={() => setMobileOpen(false)}
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ x: 8 }}
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
