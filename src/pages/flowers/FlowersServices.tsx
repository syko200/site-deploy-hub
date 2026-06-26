import { Link } from 'react-router-dom';
import { Heart, Leaf, ShoppingBag, Check, Truck, ArrowRight } from 'lucide-react';

// --- Page Hero ---
function ServicesHero() {
  return (
    <section className="bg-floral-cream py-20 px-4 text-center" aria-label="Services hero">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-4">
          What We Offer
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-floral-charcoal mb-6">
          Flowers for Every Occasion
        </h1>
        <p className="font-sans text-base md:text-lg text-floral-gray leading-relaxed">
          From your most important day to a simple 'thinking of you' gesture — we pour our hearts
          into every arrangement we create.
        </p>
      </div>
    </section>
  );
}

// --- Weddings ---
const weddingServices = [
  'Bridal bouquets',
  'Bridesmaid bouquets',
  'Flower girl posies',
  'Buttonholes & corsages',
  'Table centrepieces',
  'Venue decoration',
  'Church flowers',
];

function WeddingSection() {
  return (
    <section id="weddings" className="bg-white py-20 px-4 scroll-mt-24" aria-label="Wedding flowers">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full bg-floral-blush">
              <Heart size={14} className="text-floral-pink" />
              <span className="font-sans text-xs font-semibold text-floral-pink tracking-wide uppercase">
                Weddings
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-5">
              Your Perfect Wedding Flowers
            </h2>
            <p className="font-sans text-floral-gray leading-relaxed mb-8">
              From bridal bouquets to full venue dressing, we create bespoke wedding flowers
              tailored to your vision. We offer personal consultations to discuss colour schemes,
              flower preferences, and styling — so that your flowers tell your love story beautifully.
            </p>

            {/* Services list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {weddingServices.map((service) => (
                <li key={service} className="flex items-center gap-2.5">
                  <Check size={14} className="text-floral-pink shrink-0" />
                  <span className="font-sans text-sm text-floral-gray">{service}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/flowers/contact?occasion=Wedding"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
            >
              Book a Wedding Consultation <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image placeholder */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-floral-blush via-floral-peach/40 to-floral-pink/20 flex items-center justify-center">
              <div className="text-center p-8">
                <Heart size={48} className="text-floral-pink/40 mx-auto mb-4" />
                <p className="font-serif text-lg text-floral-charcoal/40 italic">Wedding Gallery</p>
                <p className="font-sans text-xs text-floral-gray/60 mt-2">
                  Photo placeholder — replace with your wedding portfolio images
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-floral-blush -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Sympathy & Funerals ---
const sympathyServices = [
  'Traditional wreaths',
  'Custom tributes',
  'Casket sprays',
  'Urn wreaths',
  'Standing arrangements',
];

function SympathySection() {
  return (
    <section
      id="sympathy"
      className="bg-floral-ivory py-20 px-4 scroll-mt-24"
      aria-label="Sympathy and funeral flowers"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Image placeholder (left on this section) */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-floral-sage/20 via-floral-cream to-floral-sage-light/20 flex items-center justify-center">
              <div className="text-center p-8">
                <Leaf size={48} className="text-floral-sage/40 mx-auto mb-4" />
                <p className="font-serif text-lg text-floral-charcoal/40 italic">Sympathy Gallery</p>
                <p className="font-sans text-xs text-floral-gray/60 mt-2">
                  Photo placeholder — replace with your sympathy arrangement images
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-xl bg-floral-sage/10 -z-10" />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full bg-floral-sage/10">
              <Leaf size={14} className="text-floral-sage" />
              <span className="font-sans text-xs font-semibold text-floral-sage tracking-wide uppercase">
                Sympathy & Funerals
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-5">
              Thoughtful Tributes, Made with Care
            </h2>
            <p className="font-sans text-floral-gray leading-relaxed mb-8">
              We create heartfelt sympathy arrangements with care and compassion. From traditional
              wreaths to deeply personalised tributes, we're here to help you find the right way to
              express your love and respect during the most difficult of times.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {sympathyServices.map((service) => (
                <li key={service} className="flex items-center gap-2.5">
                  <Check size={14} className="text-floral-sage shrink-0" />
                  <span className="font-sans text-sm text-floral-gray">{service}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/flowers/contact?occasion=Funeral"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-floral-charcoal text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-charcoal/80 transition-colors duration-200"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Everyday & Gift Bouquets ---
const everydayServices = [
  'Hand-tied bouquets',
  'Luxury arrangements',
  'Seasonal flowers',
  'Pot plants',
  'Silk & artificial flowers',
];

function EverydaySection() {
  return (
    <section
      id="everyday"
      className="bg-white py-20 px-4 scroll-mt-24"
      aria-label="Everyday and gift bouquets"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full bg-floral-cream">
              <ShoppingBag size={14} className="text-floral-apricot" />
              <span className="font-sans text-xs font-semibold text-floral-apricot tracking-wide uppercase">
                Everyday & Gift Bouquets
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-5">
              Fresh Blooms for Every Reason
            </h2>
            <p className="font-sans text-floral-gray leading-relaxed mb-4">
              Whether it's a birthday, anniversary, a new baby, or just because — our hand-tied
              bouquets are made fresh daily with the most beautiful seasonal blooms available.
              Each one is a little work of art, full of colour, texture, and natural beauty.
            </p>

            {/* Same-day delivery note */}
            <div className="flex items-center gap-2.5 bg-floral-cream rounded-lg px-4 py-3 mb-8">
              <Truck size={16} className="text-floral-apricot shrink-0" />
              <p className="font-sans text-sm text-floral-charcoal font-semibold">
                Same-day local delivery available
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {everydayServices.map((service) => (
                <li key={service} className="flex items-center gap-2.5">
                  <Check size={14} className="text-floral-apricot shrink-0" />
                  <span className="font-sans text-sm text-floral-gray">{service}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/flowers/contact?occasion=Gift"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-floral-apricot text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-apricot/80 transition-colors duration-200"
            >
              Order Now <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image placeholder */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-floral-cream via-floral-apricot/20 to-floral-peach/40 flex items-center justify-center">
              <div className="text-center p-8">
                <ShoppingBag size={48} className="text-floral-apricot/40 mx-auto mb-4" />
                <p className="font-serif text-lg text-floral-charcoal/40 italic">Bouquet Gallery</p>
                <p className="font-sans text-xs text-floral-gray/60 mt-2">
                  Photo placeholder — replace with your bouquet images
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-floral-cream -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

// --- CTA Section ---
function ServicesCTA() {
  return (
    <section className="bg-floral-charcoal py-16 px-4 text-center" aria-label="Services CTA">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-5">
          Not Sure What You Need?
        </h2>
        <p className="font-sans text-white/70 leading-relaxed mb-8">
          Give us a call or send a message — we love chatting about flowers and are always happy to
          help you find the perfect arrangement for any occasion.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/flowers/contact"
            className="px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
          >
            Get in Touch
          </Link>
          <a
            href="tel:01275397007"
            className="px-8 py-3.5 rounded border border-white/30 text-white font-sans font-semibold text-sm tracking-wide hover:bg-white/10 transition-colors duration-200"
          >
            Call 01275 397 007
          </a>
        </div>
      </div>
    </section>
  );
}

export default function FlowersServices() {
  return (
    <>
      <ServicesHero />
      <WeddingSection />
      <SympathySection />
      <EverydaySection />
      <ServicesCTA />
    </>
  );
}
