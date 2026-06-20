import { X, Calendar, MapPin, Space as Sparkle, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Destination } from '../types';

interface DestinationModalProps {
  destination: Destination;
  onClose: () => void;
  onBook: (destinationName: string) => void;
}

export default function DestinationModal({ destination, onClose, onBook }: DestinationModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
      {/* Background overlay click to close */}
      <div className="absolute inset-0" onClick={onClose} />
      
      {/* Scrollable Slide-over Sheet */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className="relative z-10 flex h-full w-full flex-col bg-deep-navy text-white md:max-w-xl lg:max-w-2xl shadow-2xl overflow-y-auto"
        style={{ scrollbarWidth: 'thin' }}
      >
        {/* Header Hero Image */}
        <div className="relative h-72 w-full shrink-0 md:h-80">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/40 to-black/30" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-deep-navy/80 hover:bg-luxury-gold hover:text-deep-navy border border-luxury-gold/35 transition-all text-white cursor-pointer"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
          
          {/* Location & Name */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-1.5 text-luxury-gold text-xs font-semibold tracking-widest uppercase mb-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{destination.country}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight leading-tight">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4 border-y border-luxury-gold/20 py-4 text-xs tracking-wider uppercase">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-luxury-gold" />
              <div>
                <p className="text-luxury-gold/60">Duration</p>
                <p className="font-semibold text-white">{destination.duration}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-luxury-gold" />
              <div>
                <p className="text-luxury-gold/60">Pricing Structure</p>
                <p className="font-semibold text-white">{destination.price}</p>
              </div>
            </div>
          </div>

          {/* Core Story */}
          <div className="space-y-3">
            <h3 className="text-sm font-serif text-luxury-gold tracking-widest uppercase flex items-center gap-2">
              <Sparkle className="h-4 w-4 text-luxury-gold shrink-0 rotate-45 animate-pulse" />
              The Journey Story
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-gray-300 font-light">
              {destination.longDescription}
            </p>
          </div>

          {/* Bespoke Highlights */}
          <div className="space-y-4">
            <h3 className="text-sm font-serif text-luxury-gold tracking-widest uppercase">
              Bespoke Experience Highlights
            </h3>
            <div className="space-y-3">
              {destination.highlights.map((highlight, index) => (
                <div key={index} className="flex gap-3 text-sm font-light leading-relaxed text-gray-200">
                  <CheckCircle className="h-5 w-5 text-luxury-gold shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Daily Itinerary */}
          <div className="space-y-4">
            <h3 className="text-sm font-serif text-luxury-gold tracking-widest uppercase">
              Sample Curated Itinerary
            </h3>
            <div className="space-y-6 relative border-l border-luxury-gold/20 pl-4 ml-2">
              {destination.itinerary.map((it, idx) => (
                <div key={idx} className="relative space-y-1.5">
                  <span className="absolute -left-[21px] top-1.5 bg-luxury-gold text-deep-navy text-[10px] font-bold h-3.5 w-3.5 rounded-full flex items-center justify-center ring-4 ring-deep-navy">
                    {it.day}
                  </span>
                  <p className="text-xs text-luxury-gold tracking-wider font-semibold uppercase">
                    Day {it.day}: {it.title}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {it.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button Sticky Footer */}
        <div className="sticky bottom-0 bg-deep-navy/95 backdrop-blur-md border-t border-luxury-gold/20 p-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="text-center sm:text-left">
            <p className="text-[10px] uppercase text-luxury-gold/60 font-semibold tracking-wider">Estimated Premium Tariff</p>
            <p className="text-lg font-serif text-white font-medium">{destination.price}</p>
          </div>
          <button
            onClick={() => onBook(destination.name)}
            className="w-full sm:w-auto px-8 py-3.5 bg-luxury-gold hover:bg-white text-deep-navy rounded-sm font-semibold tracking-wider uppercase text-xs shadow-lg transition-all border border-luxury-gold cursor-pointer"
          >
            Inquire For Availability
          </button>
        </div>
      </motion.div>
    </div>
  );
}
