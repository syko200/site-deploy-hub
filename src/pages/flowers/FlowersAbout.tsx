import { Link } from 'react-router-dom';
import { Award, Heart, Leaf, ArrowRight } from 'lucide-react';

// --- Page Hero ---
function AboutHero() {
  return (
    <section className="bg-floral-cream py-20 px-4 text-center" aria-label="About page hero">
      <div className="max-w-3xl mx-auto">
        <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-4">
          Our Story
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-floral-charcoal mb-6">
          Passion, Family & Beautiful Flowers
        </h1>
        <p className="font-sans text-base md:text-lg text-floral-gray leading-relaxed">
          Behind every stunning arrangement is a story of dedication, love for floristry, and a family
          who believes that flowers have the power to make any moment more beautiful.
        </p>
      </div>
    </section>
  );
}

// --- Story Section ---
function OurStory() {
  return (
    <section className="bg-white py-20 px-4" aria-label="Our story">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Shop image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="/images/shop-exterior.webp"
                alt="Sarah Tynan Flowers boutique on Portishead High Street"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl bg-floral-blush -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-floral-sage/20 -z-10" />
          </div>

          {/* Text */}
          <div>
            <Leaf size={28} className="text-floral-sage mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-6">
              A Journey Rooted in Love of Flowers
            </h2>
            <div className="space-y-4 font-sans text-floral-gray leading-relaxed">
              <p>
                Sarah Tynan has been creating beautiful floral arrangements for over two decades.
                Her passion for floristry began long before she opened the doors of her beloved
                boutique at <strong className="text-floral-charcoal">15 High Street, Portishead</strong> — and
                it shows in every single stem she touches.
              </p>
              <p>
                What started as a personal calling blossomed into one of Portishead's most cherished
                independent shops. The florist became a fixture on the High Street, known not just for
                its stunning displays but for the warmth and personal touch Sarah brings to every order.
              </p>
              <p>
                Today, Sarah is joined by her daughter <strong className="text-floral-charcoal">Lucy</strong>,
                making this a true family business — one where the love of flowers is passed down and
                shared with every customer who walks through the door.
              </p>
            </div>
            <Link
              to="/flowers/services"
              className="inline-flex items-center gap-2 mt-8 font-sans text-sm font-semibold text-floral-pink hover:text-floral-pink-light transition-colors duration-200"
            >
              Explore our services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Team Section ---
const teamMembers = [
  {
    name: 'Sarah Tynan',
    role: 'Owner & Lead Florist',
    bio: "Sarah's passion for floristry spans more than two decades. She founded Sarah Tynan Flowers with a vision of bringing truly bespoke, seasonal arrangements to the people of Portishead. Her keen eye for colour, texture, and the natural beauty of flowers makes every arrangement uniquely stunning.",
    initials: 'ST',
  },
  {
    name: 'Lucy Tynan',
    role: 'Florist',
    bio: "Growing up surrounded by flowers, Lucy developed a natural talent and deep love for the craft. She brings fresh creativity and enthusiasm to the studio, specialising in contemporary designs while honouring the timeless elegance that Sarah Tynan Flowers is known for.",
    initials: 'LT',
  },
];

function TeamSection() {
  return (
    <section className="bg-floral-ivory py-20 px-4" aria-label="Meet the team">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-3">
            The People Behind the Flowers
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal">
            Meet Sarah & Lucy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map(({ name, role, bio, initials }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Team photo placeholder */}
              <div className="w-28 h-28 rounded-full bg-floral-blush flex items-center justify-center mx-auto mb-6 overflow-hidden">
                <img
                  src="/images/team-photo.webp"
                  alt={`${name} - ${role} at Sarah Tynan Flowers`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-center mb-4">
                <h3 className="font-serif text-xl text-floral-charcoal mb-1">{name}</h3>
                <p className="font-sans text-sm text-floral-pink font-semibold tracking-wide">
                  {role}
                </p>
              </div>
              <p className="font-sans text-sm text-floral-gray leading-relaxed text-center">{bio}</p>
            </div>
          ))}
        </div>

        {/* Group team photo */}
        <div className="mt-14 rounded-2xl overflow-hidden max-w-2xl mx-auto">
          <img
            src="/images/team-photo.webp"
            alt="The Sarah Tynan Flowers team outside the shop"
            className="w-full h-72 object-cover object-top"
          />
          <div className="bg-floral-charcoal px-6 py-4 text-center">
            <p className="font-sans text-sm text-white/80 italic">
              "Flowers have the power to change any moment — that's why we put our hearts into every single one."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Good Florist Guide Feature ---
function GoodFloristGuide() {
  return (
    <section className="bg-floral-charcoal py-20 px-4" aria-label="Good Florist Guide recognition">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Icon */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full border-2 border-floral-apricot flex items-center justify-center">
              <Award size={40} className="text-floral-apricot" />
            </div>
            <p className="font-sans text-xs tracking-widest uppercase text-floral-apricot mt-3 text-center">
              Since 2021
            </p>
          </div>

          {/* Content */}
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-floral-apricot mb-3">
              Our Award
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-5">
              Recognised by the Good Florist Guide
            </h2>
            <div className="space-y-4 font-sans text-white/70 leading-relaxed text-sm">
              <p>
                In 2021, we were accepted into the exclusive{' '}
                <span className="text-floral-apricot font-semibold">Good Florist Guide</span> — an
                honour we are incredibly proud of. The Good Florist Guide is the floristry industry's
                equivalent of a Michelin star, recognising only those florists who consistently
                demonstrate exceptional quality, creativity, and customer service.
              </p>
              <p>
                To be listed, florists must pass a rigorous secret shopping inspection and maintain
                the highest standards across every aspect of their work — from the freshness of the
                blooms to the beauty of the design and the warmth of the service.
              </p>
              <p>
                Being part of this guide means you can trust that when you order from Sarah Tynan
                Flowers, you're receiving the very best — every single time.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14">
          {[
            { icon: Heart, label: 'Made with Love', desc: 'Every arrangement is crafted with genuine care and attention' },
            { icon: Leaf, label: 'Seasonal & Fresh', desc: 'We use the finest seasonal blooms sourced fresh daily' },
            { icon: Award, label: 'Award-Winning', desc: 'Recognised by the prestigious Good Florist Guide since 2021' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="text-center">
              <div className="w-10 h-10 rounded-full border border-floral-apricot/40 flex items-center justify-center mx-auto mb-3">
                <Icon size={18} className="text-floral-apricot" />
              </div>
              <h3 className="font-serif text-base text-white mb-2">{label}</h3>
              <p className="font-sans text-xs text-white/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- CTA Banner ---
function AboutCTA() {
  return (
    <section className="bg-floral-blush py-16 px-4 text-center" aria-label="Call to action">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-5">
          Ready to Order Something Beautiful?
        </h2>
        <p className="font-sans text-floral-gray mb-8 leading-relaxed">
          Whether it's a stunning wedding, a meaningful sympathy tribute, or a gorgeous everyday bouquet — we'd love to create something special for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/flowers/contact"
            className="px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
          >
            Get in Touch
          </Link>
          <Link
            to="/flowers/services"
            className="px-8 py-3.5 rounded border border-floral-charcoal/20 text-floral-charcoal font-sans font-semibold text-sm tracking-wide hover:border-floral-pink hover:text-floral-pink transition-colors duration-200"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function FlowersAbout() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <TeamSection />
      <GoodFloristGuide />
      <AboutCTA />
    </>
  );
}
