import { Link } from 'react-router-dom';
import { Award, Heart, ShoppingBag, ArrowRight, Instagram, Leaf } from 'lucide-react';
import TestimonialCarousel from '@/components/flowers/TestimonialCarousel';

// --- Hero Section ---
function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background: shop exterior photo with warm dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/shop-exterior.webp')" }}
        role="img"
        aria-label="Sarah Tynan Flowers shop exterior"
      />
      {/* Gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-floral-charcoal/70 via-floral-charcoal/55 to-floral-charcoal/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="font-sans text-xs tracking-[0.35em] uppercase text-floral-apricot mb-6 animate-fade-in">
          Portishead · Bristol
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-6">
          Award-Winning Floristry<br />
          <em className="not-italic text-floral-peach">in the Heart of Portishead</em>
        </h1>
        <p className="font-sans text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-xl mx-auto">
          Hand-crafted bouquets, bespoke wedding flowers, and heartfelt sympathy arrangements — made with seasonal blooms and genuine care.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/flowers/services"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
          >
            Browse Our Services
          </Link>
          <Link
            to="/flowers/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded border border-white text-white font-sans font-semibold text-sm tracking-wide hover:bg-white/10 transition-colors duration-200"
          >
            Order Flowers
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/50">
        <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}

// --- Good Florist Guide Banner ---
function GoodFloristBadge() {
  return (
    <section className="bg-floral-charcoal py-8 px-4" aria-label="Award recognition">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
        <div className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-floral-apricot shrink-0">
          <Award size={24} className="text-floral-apricot" />
        </div>
        <div>
          <p className="font-sans text-xs tracking-widest uppercase text-floral-apricot mb-1">
            Proud Members of the
          </p>
          <h2 className="font-serif text-xl md:text-2xl text-white">
            Good Florist Guide —{' '}
            <span className="text-floral-peach italic">the Michelin star of floristry</span>
          </h2>
        </div>
      </div>
    </section>
  );
}

// --- Quick Intro ---
function QuickIntro() {
  return (
    <section className="bg-floral-cream py-20 px-4" aria-label="About us">
      <div className="max-w-3xl mx-auto text-center">
        <Leaf size={28} className="text-floral-sage mx-auto mb-5" />
        <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-6">
          A Family of Florists
        </h2>
        <p className="font-sans text-base md:text-lg text-floral-gray leading-relaxed mb-8">
          We're Sarah and Lucy — a mother and daughter team running a beautiful boutique flower shop at{' '}
          <strong className="font-semibold text-floral-charcoal">15 High Street, Portishead</strong>.
          From the freshest hand-tied bouquets to breathtaking wedding arrangements and compassionate
          sympathy tributes, every stem we touch is crafted with genuine love and an eye for beauty.
        </p>
        <Link
          to="/flowers/about"
          className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-floral-pink hover:text-floral-pink-light transition-colors duration-200 tracking-wide"
        >
          Meet the team <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

// --- Services Overview Cards ---
const serviceCards = [
  {
    icon: Heart,
    iconColor: 'text-floral-pink',
    bgColor: 'bg-floral-blush',
    title: 'Weddings',
    description:
      'From delicate bridal bouquets to full venue dressing, we bring your wedding vision to life with bespoke floral designs.',
    to: '/flowers/services#weddings',
    cta: 'Wedding Flowers',
  },
  {
    icon: Leaf,
    iconColor: 'text-floral-sage',
    bgColor: 'bg-floral-ivory',
    title: 'Sympathy & Funerals',
    description:
      "Heartfelt tributes crafted with care and compassion. We're here to help you express love during life's most difficult moments.",
    to: '/flowers/services#sympathy',
    cta: 'Sympathy Flowers',
  },
  {
    icon: ShoppingBag,
    iconColor: 'text-floral-apricot',
    bgColor: 'bg-floral-cream',
    title: 'Everyday & Gift Bouquets',
    description:
      'Fresh, seasonal hand-tied bouquets for every occasion — birthdays, anniversaries, or simply because you want to make someone smile.',
    to: '/flowers/services#everyday',
    cta: 'Shop Bouquets',
  },
];

function ServicesOverview() {
  return (
    <section className="bg-white py-20 px-4" aria-label="Our services">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-3">
            What We Do
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal">
            Beautiful Flowers for Every Occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceCards.map(({ icon: Icon, iconColor, bgColor, title, description, to, cta }) => (
            <Link
              key={title}
              to={to}
              className="group flex flex-col rounded-xl p-8 bg-white border border-floral-cream hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center mb-6`}>
                <Icon size={22} className={iconColor} />
              </div>
              <h3 className="font-serif text-xl text-floral-charcoal mb-3">{title}</h3>
              <p className="font-sans text-sm text-floral-gray leading-relaxed flex-1 mb-6">
                {description}
              </p>
              <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-floral-pink group-hover:gap-3 transition-all duration-200">
                {cta} <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Instagram Feed Placeholder ---
const instagramPosts = [
  { gradient: 'from-floral-blush to-floral-pink/40', label: 'Wedding bouquet' },
  { gradient: 'from-floral-cream to-floral-apricot/40', label: 'Seasonal arrangement' },
  { gradient: 'from-floral-ivory to-floral-sage/30', label: 'Shop display' },
  { gradient: 'from-floral-blush to-floral-peach/50', label: 'Hand-tied bouquet' },
  { gradient: 'from-floral-cream to-floral-pink/30', label: 'Sympathy wreath' },
  { gradient: 'from-floral-ivory to-floral-apricot/40', label: 'Bridal flowers' },
];

function InstagramSection() {
  return (
    <section className="bg-floral-warm-white py-20 px-4" aria-label="Instagram feed">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-3">
            Follow Along
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-4">
            Fresh From the Shop
          </h2>
          <a
            href="https://www.instagram.com/sarahtynanflowers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-sm text-floral-pink hover:text-floral-pink-light transition-colors duration-200"
          >
            <Instagram size={16} />
            @sarahtynanflowers
          </a>
        </div>

        {/* Placeholder Instagram grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
          {instagramPosts.map(({ gradient, label }, i) => (
            <a
              key={i}
              href="https://www.instagram.com/sarahtynanflowers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram post: ${label}`}
              className={`aspect-square rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center group overflow-hidden relative`}
            >
              <div className="absolute inset-0 bg-floral-charcoal/0 group-hover:bg-floral-charcoal/20 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/sarahtynanflowers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-floral-charcoal/20 rounded font-sans text-sm text-floral-charcoal hover:border-floral-pink hover:text-floral-pink transition-colors duration-200"
          >
            <Instagram size={16} />
            View on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Home Page ---
export default function FlowersHome() {
  return (
    <>
      <Hero />
      <GoodFloristBadge />
      <QuickIntro />
      <ServicesOverview />
      <TestimonialCarousel />
      <InstagramSection />
    </>
  );
}
