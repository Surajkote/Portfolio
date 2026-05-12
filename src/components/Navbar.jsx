import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Chat', path: '/chat' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-2 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
      >
        <nav
          className={`mx-4 md:mx-auto md:max-w-5xl rounded-2xl px-6 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'backdrop-blur-md bg-neutral-900/60 border border-white/5 shadow-lg shadow-black/30 py-3'
              : 'bg-transparent py-4'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobile}
            className="font-heading font-bold text-xl tracking-tight relative group flex items-center gap-2"
            aria-label="Suraj S Kote - Home"
          >
            <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black text-sm">
              SK
            </div>
            <span className="hidden sm:inline-block font-semibold tracking-tight text-white">
              Suraj S Kote
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5 ${
                      isActive ? 'text-amber-400' : 'text-gray-400 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Suraj_Kote_Resume.pdf"
              className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors px-2"
            >
              Resume
            </a>
            <Link to="/contact" className="btn-primary text-sm px-5 py-2">
              Hire Me
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(23, 23, 23, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <ul className="p-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      `block w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-amber-400/10 text-amber-400'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
                className="mt-2"
              >
                <div className="flex flex-col gap-2">
                  <a
                    href="/resume.pdf"
                    download="Suraj_Kote_Resume.pdf"
                    onClick={closeMobile}
                    className="block w-full text-center text-sm py-3 rounded-xl border border-amber-500/30 text-amber-400 font-medium hover:bg-amber-500/10 transition-all"
                  >
                    Download Resume
                  </a>
                  <Link
                    to="/contact"
                    onClick={closeMobile}
                    className="btn-primary block w-full text-center text-sm py-3"
                  >
                    Hire Me
                  </Link>
                </div>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
