import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send, CheckCircle } from 'lucide-react';

// --- Contact form ---
type OccasionType = '' | 'Wedding' | 'Funeral' | 'Gift' | 'Other';

interface FormState {
  name: string;
  email: string;
  phone: string;
  occasion: OccasionType;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    occasion: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) newErrors.message = 'Please write a message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulate form submission (replace with real API / EmailJS / Formspree etc.)
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const field = (
    key: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle size={52} className="text-floral-sage mb-5" />
        <h3 className="font-serif text-2xl text-floral-charcoal mb-3">Thank You!</h3>
        <p className="font-sans text-floral-gray leading-relaxed max-w-md">
          We've received your message and will be in touch very soon. In the meantime, feel free
          to call us on <a href="tel:01275397007" className="text-floral-pink font-semibold">01275 397 007</a>.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', occasion: '', message: '' }); }}
          className="mt-8 font-sans text-sm text-floral-pink hover:text-floral-pink-light transition-colors underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass = (error?: string) =>
    `w-full px-4 py-3 rounded-lg border font-sans text-sm text-floral-charcoal placeholder:text-floral-gray/50 outline-none transition-colors duration-200 focus:ring-2 focus:ring-floral-pink/30 ${
      error
        ? 'border-red-400 bg-red-50'
        : 'border-floral-cream bg-white focus:border-floral-pink'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block font-sans text-xs font-semibold text-floral-charcoal uppercase tracking-wide mb-1.5">
            Name <span className="text-floral-pink">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => field('name', e.target.value)}
            className={inputClass(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="mt-1 font-sans text-xs text-red-500">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block font-sans text-xs font-semibold text-floral-charcoal uppercase tracking-wide mb-1.5">
            Email <span className="text-floral-pink">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => field('email', e.target.value)}
            className={inputClass(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="mt-1 font-sans text-xs text-red-500">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block font-sans text-xs font-semibold text-floral-charcoal uppercase tracking-wide mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="01275 000 000"
            value={form.phone}
            onChange={(e) => field('phone', e.target.value)}
            className={inputClass()}
          />
        </div>

        {/* Occasion */}
        <div>
          <label htmlFor="occasion" className="block font-sans text-xs font-semibold text-floral-charcoal uppercase tracking-wide mb-1.5">
            Occasion
          </label>
          <select
            id="occasion"
            value={form.occasion}
            onChange={(e) => field('occasion', e.target.value as OccasionType)}
            className={`${inputClass()} appearance-none`}
          >
            <option value="">Select an occasion…</option>
            <option value="Wedding">Wedding</option>
            <option value="Funeral">Funeral / Sympathy</option>
            <option value="Gift">Gift Bouquet</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block font-sans text-xs font-semibold text-floral-charcoal uppercase tracking-wide mb-1.5">
          Message <span className="text-floral-pink">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about what you're looking for — dates, colour preferences, budget, or anything else…"
          value={form.message}
          onChange={(e) => field('message', e.target.value)}
          className={`${inputClass(errors.message)} resize-none`}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p id="message-error" className="mt-1 font-sans text-xs text-red-500">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-floral-pink text-white font-sans font-semibold text-sm tracking-wide hover:bg-floral-pink-light transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}

// --- Info cards ---
const openingHours = [
  { days: 'Monday – Friday', hours: '9:00am – 5:00pm', closed: false },
  { days: 'Saturday', hours: '9:00am – 4:00pm', closed: false },
  { days: 'Sunday', hours: 'Closed', closed: true },
];

export default function FlowersContact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-floral-cream py-20 px-4 text-center" aria-label="Contact page hero">
        <div className="max-w-3xl mx-auto">
          <p className="font-sans text-xs tracking-widest uppercase text-floral-pink mb-4">
            We'd Love to Hear From You
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-floral-charcoal mb-6">
            Get in Touch
          </h1>
          <p className="font-sans text-base md:text-lg text-floral-gray leading-relaxed">
            Whether you're planning a wedding, need a beautiful bouquet, or would like to discuss a
            sympathy tribute — we're here to help. Pop in, call, or send us a message below.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-white py-20 px-4" aria-label="Contact information and form">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact info — left column */}
            <div className="lg:col-span-2 space-y-8">

              {/* Address */}
              <div>
                <h2 className="font-serif text-xl text-floral-charcoal mb-4">Find Us</h2>
                <div className="space-y-3">
                  <a
                    href="https://maps.google.com/?q=15+High+Street+Portishead+Bristol+BS20+6AB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-floral-blush flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={14} className="text-floral-pink" />
                    </div>
                    <div>
                      <p className="font-sans text-sm text-floral-charcoal font-semibold group-hover:text-floral-pink transition-colors">
                        15 High Street
                      </p>
                      <p className="font-sans text-sm text-floral-gray">Portishead, Bristol, BS20 6AB</p>
                    </div>
                  </a>

                  <a
                    href="tel:01275397007"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-floral-blush flex items-center justify-center shrink-0">
                      <Phone size={14} className="text-floral-pink" />
                    </div>
                    <span className="font-sans text-sm text-floral-charcoal font-semibold group-hover:text-floral-pink transition-colors">
                      01275 397 007
                    </span>
                  </a>

                  <a
                    href="mailto:sarah@sarahtynanflowers.co.uk"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-floral-blush flex items-center justify-center shrink-0">
                      <Mail size={14} className="text-floral-pink" />
                    </div>
                    <span className="font-sans text-sm text-floral-charcoal font-semibold group-hover:text-floral-pink transition-colors break-all">
                      sarah@sarahtynanflowers.co.uk
                    </span>
                  </a>
                </div>
              </div>

              {/* Opening hours */}
              <div>
                <h2 className="font-serif text-xl text-floral-charcoal mb-4">Opening Hours</h2>
                <ul className="space-y-2.5">
                  {openingHours.map(({ days, hours, closed }) => (
                    <li key={days} className="flex items-start gap-2.5">
                      <Clock size={14} className="text-floral-apricot mt-0.5 shrink-0" />
                      <div>
                        <span className="font-sans text-sm font-semibold text-floral-charcoal">
                          {days}
                        </span>
                        <span className={`block font-sans text-sm ${closed ? 'text-floral-gray/60' : 'text-floral-gray'}`}>
                          {hours}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div>
                <h2 className="font-serif text-xl text-floral-charcoal mb-4">Follow Us</h2>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/sarahtynanflowers"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-floral-cream text-floral-gray hover:text-floral-pink hover:border-floral-pink transition-colors duration-200"
                  >
                    <Instagram size={16} />
                    <span className="font-sans text-sm font-semibold">Instagram</span>
                  </a>
                  <a
                    href="https://www.facebook.com/sarahtynanflowers"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-floral-cream text-floral-gray hover:text-floral-pink hover:border-floral-pink transition-colors duration-200"
                  >
                    <Facebook size={16} />
                    <span className="font-sans text-sm font-semibold">Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form — right column */}
            <div className="lg:col-span-3 bg-floral-ivory rounded-2xl p-8">
              <h2 className="font-serif text-2xl text-floral-charcoal mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="bg-floral-cream" aria-label="Shop location map">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h2 className="font-serif text-xl text-floral-charcoal mb-4 text-center">Find Us on the Map</h2>
        </div>
        <div className="h-80 md:h-96">
          <iframe
            title="Sarah Tynan Flowers location — 15 High Street, Portishead, Bristol"
            src="https://maps.google.com/maps?q=15+High+Street+Portishead+Bristol+BS20+6AB&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0 w-full h-full"
            aria-label="Google Map showing 15 High Street, Portishead, Bristol"
          />
        </div>
      </section>
    </>
  );
}
