import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

type Category = 'All' | 'Weddings' | 'Bouquets' | 'Sympathy' | 'Shop';

interface GalleryItem {
  id: number;
  category: Exclude<Category, 'All'>;
  title: string;
  gradient: string;
  description: string;
}

// Placeholder gallery items — replace `gradient` with `src` image URLs when ready
const galleryItems: GalleryItem[] = [
  { id: 1, category: 'Weddings', title: 'Bridal Bouquet', gradient: 'from-floral-blush via-floral-peach/40 to-floral-pink/20', description: 'Romantic bridal bouquet in soft pinks and cream' },
  { id: 2, category: 'Weddings', title: 'Table Centrepiece', gradient: 'from-floral-cream via-floral-apricot/30 to-floral-blush', description: 'Lush table centrepiece with seasonal blooms' },
  { id: 3, category: 'Weddings', title: 'Bridesmaid Bouquets', gradient: 'from-floral-blush via-floral-pink/20 to-floral-peach/50', description: 'Coordinated bridesmaid bouquets in peach tones' },
  { id: 4, category: 'Weddings', title: 'Venue Decoration', gradient: 'from-floral-ivory via-floral-cream to-floral-blush/50', description: 'Full venue dressing with garlands and centrepieces' },
  { id: 5, category: 'Bouquets', title: 'Deep Pink & Apricot Mix', gradient: 'from-floral-blush via-floral-apricot/40 to-floral-pink/30', description: 'Stunning deep pink and apricot hand-tied bouquet' },
  { id: 6, category: 'Bouquets', title: 'Seasonal Spring Bouquet', gradient: 'from-floral-cream via-floral-peach/30 to-floral-apricot/40', description: 'Fresh seasonal blooms in warm apricot and peach' },
  { id: 7, category: 'Bouquets', title: 'Luxury Arrangement', gradient: 'from-floral-ivory via-floral-blush to-floral-pink/30', description: 'Large luxury arrangement packed with premium blooms' },
  { id: 8, category: 'Bouquets', title: 'Gift Bouquet', gradient: 'from-floral-blush via-floral-peach/50 to-floral-apricot/30', description: 'Perfect gift bouquet with a beautiful colour mix' },
  { id: 9, category: 'Sympathy', title: 'Traditional Wreath', gradient: 'from-floral-sage/20 via-floral-cream to-floral-sage-light/20', description: 'Classic circular wreath in white and green' },
  { id: 10, category: 'Sympathy', title: 'Personalised Tribute', gradient: 'from-floral-ivory via-floral-sage/10 to-floral-cream', description: 'Bespoke personalised floral tribute' },
  { id: 11, category: 'Sympathy', title: 'Casket Spray', gradient: 'from-floral-cream via-floral-sage/15 to-floral-ivory', description: 'Elegant casket spray in white and sage green' },
  { id: 12, category: 'Shop', title: 'The Shop Front', gradient: 'from-floral-charcoal/80 via-floral-charcoal/60 to-floral-charcoal/40', description: 'Sarah Tynan Flowers on Portishead High Street' },
  { id: 13, category: 'Shop', title: 'Behind the Scenes', gradient: 'from-floral-charcoal/70 via-floral-charcoal/50 to-floral-apricot/20', description: 'Creating magic in the studio' },
  { id: 14, category: 'Bouquets', title: 'Autumn Arrangement', gradient: 'from-floral-apricot/40 via-floral-peach/50 to-floral-cream', description: 'Rich autumnal colours in seasonal blooms' },
  { id: 15, category: 'Weddings', title: 'Buttonholes', gradient: 'from-floral-blush via-floral-cream to-floral-peach/30', description: 'Delicate buttonholes for the wedding party' },
  { id: 16, category: 'Sympathy', title: 'Standing Arrangement', gradient: 'from-floral-sage/25 via-floral-ivory to-floral-sage/10', description: 'Tall standing tribute arrangement' },
];

const categories: Category[] = ['All', 'Weddings', 'Bouquets', 'Sympathy', 'Shop'];

// --- Lightbox ---
interface LightboxProps {
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

function Lightbox({ items, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const item = items[index];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-floral-charcoal/95 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo lightbox: ${item.title}`}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Close lightbox"
      >
        <X size={20} />
      </button>

      {/* Prev */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Image */}
      <div className="max-w-3xl w-full">
        <div
          className={`rounded-xl aspect-[4/3] bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
        >
          <div className="text-center p-8">
            <p className="font-sans text-xs tracking-widest uppercase text-white/50 mb-3">
              {item.category}
            </p>
            <p className="font-serif text-2xl text-white/70 italic">{item.title}</p>
            <p className="font-sans text-sm text-white/50 mt-2">{item.description}</p>
          </div>
        </div>
        {/* Caption */}
        <div className="mt-4 text-center">
          <p className="font-sans text-xs text-white/40 tracking-wide">
            {index + 1} / {items.length}
          </p>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Next image"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

// --- Gallery Page ---
export default function FlowersGallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (itemId: number) => {
    const idx = filtered.findIndex((item) => item.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-floral-cream py-20 px-4 text-center" aria-label="Gallery hero">
        <div className="max-w-3xl mx-auto">
          <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-4">
            Our Work
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-floral-charcoal mb-6">
            A Glimpse of Our Floristry
          </h1>
          <p className="font-sans text-base md:text-lg text-floral-gray leading-relaxed">
            From breathtaking wedding flowers to everyday bouquets bursting with colour — browse a
            selection of our hand-crafted arrangements.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="bg-white border-b border-floral-cream sticky top-20 z-30 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none" role="tablist" aria-label="Filter gallery by category">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-5 py-2 rounded-full font-sans text-sm font-semibold tracking-wide transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-floral-pink text-white'
                    : 'text-floral-gray hover:text-floral-charcoal hover:bg-floral-cream'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="bg-white py-12 px-4 min-h-[60vh]" aria-label={`Gallery: ${activeCategory}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="group relative aspect-square rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-floral-pink focus:ring-offset-2"
                aria-label={`Open: ${item.title}`}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-end p-3 transition-transform duration-300 group-hover:scale-105`}
                >
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-floral-charcoal/0 group-hover:bg-floral-charcoal/30 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn
                      size={24}
                      className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  {/* Label */}
                  <div className="relative z-10 w-full">
                    <span className="block font-sans text-[10px] font-semibold uppercase tracking-widest text-white/60 mb-0.5">
                      {item.category}
                    </span>
                    <span className="block font-serif text-sm text-white/80 leading-tight">
                      {item.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center font-sans text-floral-gray py-20">No items in this category.</p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-floral-blush py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl text-floral-charcoal mb-4">
            Inspired by What You See?
          </h2>
          <p className="font-sans text-floral-gray leading-relaxed mb-8">
            We'd love to create something beautiful for you. Get in touch to discuss your needs.
          </p>
          <a
            href="/flowers/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200"
          >
            Order Flowers
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
