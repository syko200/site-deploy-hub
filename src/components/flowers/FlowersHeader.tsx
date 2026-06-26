import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const navLinks = [
  { label: 'Home', to: '/flowers' },
  { label: 'About', to: '/flowers/about' },
  { label: 'Services', to: '/flowers/services' },
  { label: 'Gallery', to: '/flowers/gallery' },
  { label: 'Contact', to: '/flowers/contact' },
];

export default function FlowersHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) =>
    to === '/flowers'
      ? location.pathname === '/flowers'
      : location.pathname.startsWith(to);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-floral-warm-white shadow-sm'
          : 'bg-floral-warm-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/flowers" aria-label="Sarah Tynan Flowers — Home">
            <Logo size="md" variant="dark" />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`font-sans text-sm tracking-wide transition-colors duration-200 pb-0.5 ${
                  isActive(to)
                    ? 'text-floral-pink border-b border-floral-pink'
                    : 'text-floral-charcoal hover:text-floral-pink'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA button + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/flowers/contact"
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded bg-floral-pink text-white font-sans text-sm font-semibold tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
            >
              Order Flowers
            </Link>
            <button
              className="md:hidden p-2 text-floral-charcoal hover:text-floral-pink transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          className="md:hidden bg-floral-warm-white border-t border-floral-cream px-4 py-4"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`block py-3 px-2 font-sans text-sm tracking-wide border-b border-floral-cream/60 transition-colors duration-200 ${
                    isActive(to)
                      ? 'text-floral-pink font-semibold'
                      : 'text-floral-charcoal hover:text-floral-pink'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                to="/flowers/contact"
                className="block text-center py-3 rounded bg-floral-pink text-white font-sans text-sm font-semibold tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
              >
                Order Flowers
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
