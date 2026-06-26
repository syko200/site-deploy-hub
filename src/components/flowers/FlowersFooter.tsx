import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', to: '/flowers' },
  { label: 'About Us', to: '/flowers/about' },
  { label: 'Services', to: '/flowers/services' },
  { label: 'Gallery', to: '/flowers/gallery' },
  { label: 'Contact', to: '/flowers/contact' },
];

export default function FlowersFooter() {
  return (
    <footer className="bg-floral-charcoal text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Logo size="md" variant="light" className="mb-4 items-start" />
            <p className="font-sans text-sm text-white/70 leading-relaxed mt-4">
              Award-winning, family-run floristry in the heart of Portishead, Bristol. Recognised by the prestigious Good Florist Guide.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.instagram.com/sarahtynanflowers"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/30 text-white/70 hover:text-white hover:border-white transition-colors duration-200"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/sarahtynanflowers"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/30 text-white/70 hover:text-white hover:border-white transition-colors duration-200"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-floral-apricot mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-sans text-sm text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-floral-apricot mb-5">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-white/70">
                <MapPin size={15} className="mt-0.5 shrink-0 text-floral-apricot" />
                <span className="font-sans text-sm leading-snug">
                  15 High Street, Portishead<br />Bristol, BS20 6AB
                </span>
              </li>
              <li>
                <a
                  href="tel:01275397007"
                  className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors duration-200"
                >
                  <Phone size={15} className="shrink-0 text-floral-apricot" />
                  <span className="font-sans text-sm">01275 397 007</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sarah@sarahtynanflowers.co.uk"
                  className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors duration-200"
                >
                  <Mail size={15} className="shrink-0 text-floral-apricot" />
                  <span className="font-sans text-sm">sarah@sarahtynanflowers.co.uk</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Opening hours */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-floral-apricot mb-5">
              Opening Hours
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { days: 'Monday – Friday', hours: '9:00am – 5:00pm' },
                { days: 'Saturday', hours: '9:00am – 4:00pm' },
                { days: 'Sunday', hours: 'Closed' },
              ].map(({ days, hours }) => (
                <li key={days} className="flex items-start gap-2 text-white/70">
                  <Clock size={14} className="mt-0.5 shrink-0 text-floral-apricot" />
                  <div>
                    <span className="font-sans text-sm font-semibold text-white/80">{days}</span>
                    <br />
                    <span className="font-sans text-sm">{hours}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/50">
            © {new Date().getFullYear()} Sarah Tynan Flowers. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/50 text-center">
            Proud members of the{' '}
            <span className="text-floral-apricot font-semibold">Good Florist Guide</span>
            {' '}— the Michelin star of floristry
          </p>
        </div>
      </div>
    </footer>
  );
}
