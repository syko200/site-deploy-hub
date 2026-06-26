import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Had the flowers for our wedding last weekend and they were stunning! We had so many comments on our beautiful flowers.',
    author: 'Claire-Louise L.',
    occasion: 'Wedding',
  },
  {
    quote:
      'Absolutely gorgeous, so big and such a lovely mix of flowers. As an ex-florist I am blown away.',
    author: 'Jane H.',
    occasion: 'Bouquet',
  },
  {
    quote:
      'Beautiful deep pink and apricot mix, so big I had to divide into two. The choices show real skill as a florist.',
    author: 'Lorna H.',
    occasion: 'Bouquet',
  },
  {
    quote:
      "Sarah created the most breathtaking arrangement for my mother's funeral. Thoughtful, compassionate, and truly beautiful.",
    author: 'Rebecca M.',
    occasion: 'Sympathy',
  },
  {
    quote:
      'Every week I treat myself to a fresh bouquet from Sarah Tynan Flowers. The quality and creativity never disappoint.',
    author: 'Amanda T.',
    occasion: 'Regular Customer',
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent((index + testimonials.length) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 400);
    },
    [isAnimating]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-floral-ivory py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-3">
          What Our Customers Say
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-floral-charcoal mb-12">
          Loved by Portishead
        </h2>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} className="text-floral-apricot fill-floral-apricot" />
          ))}
        </div>

        {/* Quote */}
        <div
          className="transition-opacity duration-300"
          style={{ opacity: isAnimating ? 0 : 1 }}
        >
          <blockquote className="font-serif text-xl md:text-2xl italic text-floral-charcoal leading-relaxed mb-8 px-4">
            "{testimonials[current].quote}"
          </blockquote>
          <div>
            <p className="font-sans font-semibold text-floral-charcoal text-sm tracking-wide">
              {testimonials[current].author}
            </p>
            <p className="font-sans text-sm text-floral-pink mt-1">
              {testimonials[current].occasion}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-floral-charcoal/20 flex items-center justify-center text-floral-charcoal hover:border-floral-pink hover:text-floral-pink transition-colors duration-200"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-6 h-2.5 bg-floral-pink'
                    : 'w-2.5 h-2.5 bg-floral-charcoal/20 hover:bg-floral-charcoal/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-floral-charcoal/20 flex items-center justify-center text-floral-charcoal hover:border-floral-pink hover:text-floral-pink transition-colors duration-200"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
