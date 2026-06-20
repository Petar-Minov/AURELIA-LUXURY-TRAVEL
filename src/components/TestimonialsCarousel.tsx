import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function TestimonialsCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [activeIdx]);

  // Autoplay carousel every 8 seconds for a lively atmosphere
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const active = TESTIMONIALS[activeIdx];

  return (
    <div className="relative max-w-4xl mx-auto px-4 md:px-12 py-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 text-luxury-gold/10 pointer-events-none">
        <Quote className="h-28 w-28 scale-y-[-1] rotate-180" />
      </div>

      {/* Main Slide Container */}
      <div className="relative min-h-[300px] flex items-center justify-center pt-8">
        <div
          className={`w-full transition-all duration-500 ease-out space-y-6 text-center ${
            isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Star Ratings */}
          <div className="flex justify-center gap-1">
            {Array.from({ length: active.rating }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-luxury-gold text-luxury-gold" />
            ))}
          </div>

          {/* Review Quote Body */}
          <blockquote className="text-lg md:text-2xl font-serif text-white italic leading-relaxed max-w-3xl mx-auto px-4 font-light">
            "{active.content}"
          </blockquote>

          {/* User Bio */}
          <div className="flex flex-col items-center gap-3 pt-4">
            <img
              src={active.avatar}
              alt={active.name}
              className="h-14 w-14 rounded-full border border-luxury-gold/40 object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
            <div>
              <cite className="not-italic text-sm font-semibold tracking-wider text-white uppercase block">
                {active.name}
              </cite>
              <span className="text-xs text-luxury-gold tracking-widest uppercase font-light">
                {active.role} — {active.location}
              </span>
              <span className="block text-[11px] text-gray-400 mt-1 italic">
                Destination: {active.destination}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Sliding Chevrons */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-0 md:-px-4 pointer-events-none z-10">
        <button
          onClick={prevTestimonial}
          className="pointer-events-auto h-12 w-12 rounded-full bg-[#111827]/80 hover:bg-luxury-gold text-white hover:text-deep-navy border border-luxury-gold/20 flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextTestimonial}
          className="pointer-events-auto h-12 w-12 rounded-full bg-[#111827]/80 hover:bg-luxury-gold text-white hover:text-deep-navy border border-luxury-gold/20 flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination Indicators (Dotted) */}
      <div className="flex justify-center gap-2.5 pt-8">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (idx !== activeIdx && !isAnimating) {
                setIsAnimating(true);
                setActiveIdx(idx);
              }
            }}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeIdx ? 'w-8 bg-luxury-gold' : 'w-2 bg-gray-600 hover:bg-gray-400'
            }`}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
