import { useState, FormEvent } from 'react';
import { X, Check, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ConsultationModalProps {
  initialDestination?: string;
  onClose: () => void;
}

export default function ConsultationModal({ initialDestination = '', onClose }: ConsultationModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: initialDestination || 'maldives',
    travelClass: 'private-jet',
    accommodation: 'private-villa',
    budget: 'luxury',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate luxury API response perfectly
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const destinationsList = [
    { value: 'maldives', label: 'The Maldives Atolls' },
    { value: 'dubai', label: 'Dubai Royal Escapes' },
    { value: 'santorini', label: 'Santorini Caldera Majesty' },
    { value: 'bali', label: 'Bali Spiritual Sanctuaries' },
    { value: 'paris', label: 'The Paris Editorial Suite' },
    { value: 'tokyo', label: 'Tokyo & Kyoto contrasts' },
    { value: 'unlisted', label: 'Other Global Charter (Unlisted)' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      {/* Absolute Backdrop close */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl bg-gradient-to-b from-deep-navy to-[#111c33] border border-luxury-gold/30 rounded-lg p-6 md:p-10 shadow-2xl text-white max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#111827]/80 hover:bg-luxury-gold border border-luxury-gold/25 text-white hover:text-deep-navy transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[10px] tracking-[0.25em] text-luxury-gold font-bold uppercase block">
                Bespoke Design Inquiry
              </span>
              <h2 className="text-2xl md:text-3xl font-serif text-white tracking-wide">
                Plan Your Tailor-Made Journey
              </h2>
              <p className="text-xs text-gray-400 font-light max-w-md mx-auto">
                Enter your desired travel blueprints below. Our Private Experience Curators will draft a preliminary proposal within 12 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
              {/* Personal details */}
              <div className="space-y-4">
                <h3 className="text-[11px] font-semibold text-luxury-gold tracking-widest uppercase border-b border-luxury-gold/15 pb-1">
                  01. Personal Identity
                </h3>
                
                <div className="space-y-1.5">
                  <label htmlFor="modal-fullname" className="block text-[10px] uppercase tracking-wider text-gray-400">
                    Full Name & Title *
                  </label>
                  <input
                    id="modal-fullname"
                    type="text"
                    required
                    placeholder="e.g. Alexandra Vance, Esq."
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-deep-navy/50 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none transition-all placeholder:text-gray-600 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-email" className="block text-[10px] uppercase tracking-wider text-gray-400">
                    Private Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="e.g. alexandra@sterlingcorp.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-deep-navy/50 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none transition-all placeholder:text-gray-600 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-phone" className="block text-[10px] uppercase tracking-wider text-gray-400">
                    Encrypted Contact No. *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="e.g. +33 6 4539 0929"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-deep-navy/50 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none transition-all placeholder:text-gray-600 text-white"
                  />
                </div>
              </div>

              {/* Destination & Specifications */}
              <div className="space-y-4">
                <h3 className="text-[11px] font-semibold text-luxury-gold tracking-widest uppercase border-b border-luxury-gold/15 pb-1">
                  02. Journey Blueprint
                </h3>

                <div className="space-y-1.5">
                  <label htmlFor="modal-destination" className="block text-[10px] uppercase tracking-wider text-gray-400">
                    Destination Region
                  </label>
                  <select
                    id="modal-destination"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-deep-navy/80 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none text-white cursor-pointer"
                  >
                    {destinationsList.map((d) => (
                      <option key={d.value} value={d.value} className="bg-deep-navy py-1.5">
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="modal-transit" className="block text-[10px] uppercase tracking-wider text-gray-400">
                      Primary Transit
                    </label>
                    <select
                      id="modal-transit"
                      value={formData.travelClass}
                      onChange={(e) => setFormData({ ...formData, travelClass: e.target.value })}
                      className="w-full bg-deep-navy/80 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none text-white cursor-pointer"
                    >
                      <option value="private-jet">Private Jet</option>
                      <option value="first-commercial">First Commercial</option>
                      <option value="superyacht">Charter Super Yacht</option>
                      <option value="none">Self-Arranged Air</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="modal-accommodation" className="block text-[10px] uppercase tracking-wider text-gray-400">
                      Estate Type
                    </label>
                    <select
                      id="modal-accommodation"
                      value={formData.accommodation}
                      onChange={(e) => setFormData({ ...formData, accommodation: e.target.value })}
                      className="w-full bg-deep-navy/80 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none text-white cursor-pointer"
                    >
                      <option value="private-villa">Private Overwater Villa</option>
                      <option value="penthouse">Sky Penthouse Suite</option>
                      <option value="ryokan">Heritage Ryokan / Palace</option>
                      <option value="charter-suite">Yacht Cabin-Suite</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-budget" className="block text-[10px] uppercase tracking-wider text-gray-400">
                    Expected Experience Budget (Per Couple)
                  </label>
                  <select
                    id="modal-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-deep-navy/80 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none text-white cursor-pointer"
                  >
                    <option value="luxury">€15,000 - €30,000</option>
                    <option value="ultra-luxury">€30,000 - €75,000</option>
                    <option value="pinnacle">€75,000 - €150,000</option>
                    <option value="sovereign">Uncapped Sovereign Premium</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Custom Consultation Notes */}
            <div className="space-y-1.5 pt-1">
              <label htmlFor="modal-message" className="block text-[10px] uppercase tracking-wider text-gray-400">
                Curation Custom Specifications (e.g., dietary alignments, private airport routing, medical backup)
              </label>
              <textarea
                id="modal-message"
                rows={3}
                placeholder="Share any structural requests, specific milestones, or security requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-deep-navy/50 border border-luxury-gold/20 rounded-sm px-3 py-2 text-xs focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold outline-none transition-all placeholder:text-gray-600 text-white resize-none"
              />
            </div>

            <div className="flex items-center gap-3 text-[10px] text-gray-400 bg-[#0c1322]/55 p-3.5 border border-luxury-gold/15 rounded-sm">
              <ShieldCheck className="h-4 w-4 text-luxury-gold shrink-0" />
              <span>We adhere strictly to secure VIP practices. Your coordinates, flight details, and contact numbers remain sequestered and fully confidential. No public sharing.</span>
            </div>

            {/* Form Submit Button */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 bg-luxury-gold hover:bg-white text-deep-navy font-bold tracking-widest uppercase text-xs rounded-sm transition-all focus:ring-2 focus:ring-luxury-gold outline-none cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="h-4.5 w-4.5 border-2 border-deep-navy border-t-transparent animate-spin rounded-full" />
                ) : (
                  'Transmit Request'
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Step 2 Success State */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-6"
          >
            <div className="mx-auto h-20 w-20 bg-luxury-gold/10 border border-luxury-gold/45 rounded-full flex items-center justify-center">
              <Star className="h-10 w-10 text-luxury-gold animate-pulse" />
            </div>

            <div className="space-y-3">
              <p className="text-luxury-gold text-xs font-semibold tracking-[0.25em] uppercase">
                Transmission Success
              </p>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                VIP Request Confirmed
              </h2>
              <div className="max-w-md mx-auto space-y-3 text-sm text-gray-300 font-light leading-relaxed">
                <p>
                  Thank you, <strong className="text-luxury-gold font-normal">{formData.fullName}</strong>.
                </p>
                <p>
                  Your curated blueprint request has been encrypted and successfully routed of our lead travel specialists. A dedicated consultant will contact you via private channel at{' '}
                  <span className="text-luxury-gold font-medium">{formData.email}</span> within 12 hours.
                </p>
              </div>
            </div>

            <div className="border-t border-luxury-gold/15 pt-6 max-w-sm mx-auto flex justify-center gap-2 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-luxury-gold" /> Fast customs pre-cleared
              </span>
              <span className="text-luxury-gold">•</span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-luxury-gold" /> Exclusive room rates locked
              </span>
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-transparent hover:bg-luxury-gold border border-luxury-gold border-solid text-luxury-gold hover:text-deep-navy rounded-sm font-semibold tracking-wider uppercase text-xs transition-all cursor-pointer"
              >
                Return to Experiences
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
