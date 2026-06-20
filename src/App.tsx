import { useState, useEffect, ComponentType, FormEvent } from 'react';
import {
  Plane,
  Hotel,
  Ship,
  Utensils,
  Compass,
  ShieldCheck,
  MapPin,
  ChevronDown,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Clock,
  Calendar,
  Sparkles,
  ArrowRight,
  Check,
  Star,
  Users,
  Award,
  Globe,
  Heart
} from 'lucide-react';

// Custom components and data
import { DESTINATIONS, EXPERIENCES, TEAM, FAQS } from './data';
import AnimatedCounter from './components/AnimatedCounter';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import DestinationModal from './components/DestinationModal';
import ConsultationModal from './components/ConsultationModal';
import { Destination } from './types';

// Map experience icon strings to actual Lucide component instances
const IconMap: Record<string, ComponentType<{ className?: string }>> = {
  Plane,
  Hotel,
  Ship,
  Utensils,
  Compass,
  ShieldCheck
};

export default function App() {
  // Navigation states
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Modals state
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [consultationPreload, setConsultationPreload] = useState('');

  // Contact Form states
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: 'maldives',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);

  // Active FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Sticky header trigger
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active link tracker on scroll
      const sections = ['home', 'destinations', 'experiences', 'about', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const handleScrollTo = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Launch prefilled booking
  const handleOpenConsultation = (destinationName?: string) => {
    if (destinationName) {
      setConsultationPreload(destinationName);
    } else {
      setConsultationPreload('');
    }
    // Dismiss destination modal if open
    setSelectedDest(null);
    setIsConsultOpen(true);
  };

  // Contact form handler in sidebar / bottom
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    setTimeout(() => {
      setContactLoading(false);
      setContactSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] antialiased selection:bg-luxury-gold selection:text-deep-navy relative md:border-[12px] border-[#C8A96B]/10 overflow-hidden">
      {/* 1. STICKY NAV REVOLVING HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-md py-4 border-b border-[#C8A96B]/20'
            : 'bg-transparent py-6 border-b border-white/5'
        }`}
      >
        <div id="app-nav" className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <div
            onClick={() => handleScrollTo('home')}
            className="flex flex-col items-start cursor-pointer group"
          >
            <span className="font-serif text-[18px] md:text-2xl font-bold tracking-[0.2em] text-white uppercase transition-colors group-hover:text-[#C8A96B] leading-none">
              AURELIA
            </span>
            <span className="text-[7.5px] md:text-[9.5px] tracking-[0.4em] text-[#C8A96B] uppercase font-light font-sans mt-1">
              LUXURY TRAVEL
            </span>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12" aria-label="Main navigation">
            {['Home', 'Destinations', 'Experiences', 'About', 'Contact'].map((section) => {
              const secId = section.toLowerCase();
              return (
                <button
                  key={section}
                  onClick={() => handleScrollTo(secId)}
                  className={`text-xs uppercase tracking-[0.18em] font-medium transition-colors hover:text-luxury-gold cursor-pointer ${
                    activeSection === secId ? 'text-luxury-gold' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              );
            })}
          </nav>

          {/* Header Action Button */}
          <div>
            <button
              onClick={() => handleOpenConsultation()}
              className="px-5 py-2.5 md:px-6 md:py-3 bg-[#C8A96B] hover:bg-[#E5D3A3] text-[#0F172A] font-semibold text-[10px] tracking-widest uppercase rounded-none border border-[#C8A96B] transition-all duration-300 shadow-md cursor-pointer inline-block"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </header>

      {/* 2. FULLSCREEN IMMERSIVE HERO SECTION */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0F172A]"
      >
        {/* Extreme High-Res Luxury Yacht / Oasis Backdrop */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000"
            alt="Extravagant luxury beach resort twilight"
            className="w-full h-full object-cover opacity-50 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
          {/* Sinks content into gorgeous dark navy mist */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-[#0F172A]/70 to-[#0F172A]" />
        </div>

        {/* Ambient lighting bubble */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#C8A96B]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Decorative Elements */}
        <div className="absolute top-28 right-0 p-4 z-10 hidden lg:block">
          <div className="text-[8px] text-[#C8A96B]/30 tracking-[0.8em] rotate-90 origin-right select-none">PREMIUM. BESPOKE. ELITE.</div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 mt-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8A96B]/15 border border-[#C8A96B]/30 text-[#C8A96B] text-[10px] tracking-widest uppercase font-semibold mx-auto backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 animate-spin-slow text-[#C8A96B]" />
            <span>Curated Sovereign Private Expeditions</span>
          </div>

          {/* Large display headliner */}
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-light text-white tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Experience Travel <br />
            <span className="italic font-normal text-[#E5D3A3]">Beyond Luxury</span>
          </h1>

          {/* High luxury subheadline */}
          <p className="text-sm sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
            Bespoke luxury travel experiences designed around your lifestyle. We unlock gated paths, manage flight corridors, and engineer lifelong memories with meticulous precision.
          </p>

          {/* Dual landing action calls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => handleScrollTo('destinations')}
              className="w-full sm:w-auto px-8 py-4 bg-[#C8A96B] hover:bg-[#E5D3A3] text-[#0F172A] font-bold text-xs tracking-widest uppercase rounded-none border border-[#C8A96B] hover:border-[#E5D3A3] transition-all duration-300 cursor-pointer shadow-lg font-sans"
            >
              Explore Destinations
            </button>
            <button
              onClick={() => handleOpenConsultation()}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-[#C8A96B]/10 text-white hover:text-white font-semibold text-xs tracking-widest uppercase rounded-none border border-[#C8A96B]/30 hover:border-[#C8A96B] transition-all duration-300 cursor-pointer font-sans"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Gentle bouncing indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-center flex flex-col items-center gap-1">
          <span className="text-[9px] uppercase tracking-widest font-light text-luxury-gold/60">Discover</span>
          <ChevronDown className="h-4 w-4 text-luxury-gold animate-bounce" />
        </div>
      </section>

      {/* 3. TRUST SECTION (ANIMATED COUNTERS & ACCREDITATIONS) */}
      <section className="bg-[#0F172A] py-16 border-y border-[#C8A96B]/20 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="border border-[#C8A96B]/20 bg-[#111827] p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-8 divide-y divide-x-0 md:divide-y-0 md:divide-x divide-[#C8A96B]/15 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-[#C8A96B]/3 rounded-full blur-2xl pointer-events-none"></div>
            
            {/* Counter 1 */}
            <div className="text-center pt-6 md:pt-2 first:pt-2">
              <p className="text-3xl md:text-5xl text-[#C8A96B] font-serif font-bold leading-none mb-3">
                <AnimatedCounter target={10} suffix="+" />
              </p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.2em] font-medium font-sans">
                Years Experience
              </p>
            </div>

            {/* Counter 2 */}
            <div className="text-center pt-6 md:pt-2">
              <p className="text-3xl md:text-5xl text-[#C8A96B] font-serif font-bold leading-none mb-3">
                <AnimatedCounter target={500} suffix="+" />
              </p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.2em] font-medium font-sans">
                Luxury Trips Planned
              </p>
            </div>

            {/* Counter 3 */}
            <div className="text-center pt-6 md:pt-2">
              <p className="text-3xl md:text-5xl text-[#C8A96B] font-serif font-bold leading-none mb-3">
                <AnimatedCounter target={50} suffix="+" />
              </p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.2em] font-medium font-sans">
                Countries Curated
              </p>
            </div>

            {/* Counter 4 */}
            <div className="text-center pt-6 md:pt-2">
              <p className="text-3xl md:text-5xl text-[#C8A96B] font-serif font-bold leading-none mb-3">
                <AnimatedCounter target={98} suffix="%" />
              </p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.2em] font-medium font-sans">
                Client Satisfaction
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DESTINATIONS SECTION (EDITORIAL BENTO GRID) */}
      <section id="destinations" className="py-24 bg-[#0F172A] relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(#c8a96b_1.5px,transparent_1.5px)] [background-size:32px_32px]" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          {/* Header Description */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
              The Sovereign Collection
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-tight tracking-tight">
              Bespoke Sanctuaries Prepared <br />For Private Tenure
            </h2>
            <div className="h-[1px] w-16 bg-[#C8A96B] mx-auto my-4" />
            <p className="text-sm text-slate-400 font-light max-w-xl mx-auto leading-relaxed">
              We maintain direct master-level access covenants with private coral atolls, historical imperial palaces, and pristine cliff estates worldwide. Explore our signature escapes below.
            </p>
          </div>

          {/* Bento-styled Asymmetric Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {DESTINATIONS.map((dest, index) => {
              // Asymmetric col spans to form a true Bento grid
              const gridSpans = [
                'lg:col-span-7',
                'lg:col-span-5',
                'lg:col-span-4',
                'lg:col-span-8',
                'lg:col-span-8',
                'lg:col-span-4'
              ];
              const span = gridSpans[index % gridSpans.length];

              return (
                <article
                  key={dest.id}
                  className={`group relative flex flex-col bg-[#111827] border border-[#C8A96B]/15 hover:border-[#C8A96B]/50 overflow-hidden shadow-2xl transition-all duration-500 rounded-none ${span}`}
                >
                  <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#C8A96B]/3 rounded-full blur-3xl pointer-events-none" />

                  {/* Image Wrapper */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    
                    {/* Overlay shadow tags */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-95" />
                    
                    {/* Tag category */}
                    <span className="absolute top-4 left-4 bg-[#0F172A]/90 backdrop-blur-md px-3 py-1 border border-[#C8A96B]/25 text-[#C8A96B] font-sans font-medium text-[9px] tracking-widest uppercase">
                      {dest.tags[0]}
                    </span>

                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                      <MapPin className="h-3.5 w-3.5 text-[#C8A96B]" />
                      <span className="tracking-wide">{dest.country}</span>
                    </div>
                  </div>

                  {/* Info Deck */}
                  <div className="p-6 md:p-8 space-y-4 flex-1 flex flex-col justify-between relative z-10 bg-[#111827]">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-serif text-white group-hover:text-[#C8A96B] transition-colors font-medium">
                        {dest.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-light">
                        {dest.description}
                      </p>
                    </div>

                    {/* Highlights Bullet lines */}
                    <div className="pt-3 border-t border-[#C8A96B]/10 pb-1 flex justify-between items-center text-xs text-slate-400 font-light">
                      <span className="text-[#C8A96B] uppercase font-semibold text-[10px] tracking-widest">
                        {dest.duration}
                      </span>
                      <span className="text-[11px] italic font-serif text-white">
                        {dest.price}
                      </span>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => setSelectedDest(dest)}
                        className="w-full py-3 bg-[#0F172A] hover:bg-[#C8A96B] text-[#C8A96B] hover:text-[#0F172A] border border-[#C8A96B]/25 hover:border-[#C8A96B] font-bold text-[10px] tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer"
                      >
                        Explore Journey Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. EXPERIENCES SECTION (LUXURY CORRIDORS BENTO GRID) */}
      <section id="experiences" className="py-24 bg-[#0F172A] border-y border-[#C8A96B]/20 text-white relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#c8a96b_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
              Global Privileges
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-tight tracking-tight">
              Bespoke Sovereign Concierge Options
            </h2>
            <div className="h-[1px] w-16 bg-[#C8A96B] mx-auto my-4" />
            <p className="text-sm text-slate-400 font-light max-w-xl mx-auto leading-relaxed">
              Every detail is mapped perfectly. We own, maintain, and partner directly with select operators worldwide to support private air lanes, oceanic charters, and secure logistics.
            </p>
          </div>

          {/* Asymmetric Experiences Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {EXPERIENCES.map((exp, index) => {
              const DynamicIcon = IconMap[exp.iconName] || Compass;

              // Asymmetric col spans for experiences bento layout
              const gridSpans = [
                'lg:col-span-4',
                'lg:col-span-8',
                'lg:col-span-6',
                'lg:col-span-6',
                'lg:col-span-8',
                'lg:col-span-4'
              ];
              const span = gridSpans[index % gridSpans.length];

              return (
                <div
                  key={exp.id}
                  className={`group bg-[#111827] border border-[#C8A96B]/15 p-8 flex flex-col justify-between hover:border-[#C8A96B]/50 transition-all duration-500 rounded-none relative overflow-hidden ${span}`}
                >
                  <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-[#C8A96B]/2 rounded-full blur-3xl pointer-events-none" />

                  <div className="space-y-5 relative z-10">
                    {/* Header sharp-bordered icon box */}
                    <div className="w-12 h-12 flex items-center justify-center border border-[#C8A96B]/30 bg-[#0F172A] text-[#C8A96B] rounded-none group-hover:bg-[#C8A96B] group-hover:text-[#0F172A] group-hover:border-[#C8A96B] transition-all duration-300">
                      <DynamicIcon className="h-5 w-5" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-serif uppercase tracking-wider text-white group-hover:text-[#C8A96B] transition-colors font-semibold">
                        {exp.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-light">
                        {exp.description}
                      </p>
                    </div>

                    {/* Feature lines list */}
                    <ul className="space-y-2 pt-2" aria-label={`Key features of ${exp.name}`}>
                      {exp.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 font-light">
                          <Check className="h-3 w-3 text-[#C8A96B] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 relative z-10">
                    <button
                      onClick={() => handleOpenConsultation(exp.name)}
                      className="text-xs font-semibold tracking-widest uppercase text-[#E5D3A3] hover:text-[#C8A96B] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span className="underline underline-offset-4 decoration-[#C8A96B]/40 group-hover:decoration-[#C8A96B] transition-all">Inquire Reservation</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION (ELITE BENTO CARD ACCREDITATION) */}
      <section className="py-24 bg-[#0F172A] relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.01] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
              Our Sovereign Promise
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-none tracking-tight">
              Bespoke Access Crafted Around You
            </h2>
            <div className="h-[1px] w-16 bg-[#C8A96B] mx-auto my-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#111827] border border-[#C8A96B]/15 p-8 rounded-none space-y-5 hover:border-[#C8A96B]/40 transition-all duration-300 relative overflow-hidden shadow-2xl">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#C8A96B]/2 rounded-full blur-2xl pointer-events-none" />
              <div className="h-10 w-10 bg-[#0F172A] flex items-center justify-center text-[#C8A96B] border border-[#C8A96B]/25 rounded-none">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-serif text-white font-medium">Personalized Worldwide Planning</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                We custom-build journeys tailored exclusively to your physical health, biological cycle, lifestyle timings, and dietary directives. Your itinerary begins with clean templates, curated from scratch by true international master-design planners. No presets.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#111827] border border-[#C8A96B]/15 p-8 rounded-none space-y-5 hover:border-[#C8A96B]/40 transition-all duration-300 relative overflow-hidden shadow-2xl">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#C8A96B]/2 rounded-full blur-2xl pointer-events-none" />
              <div className="h-10 w-10 bg-[#0F172A] flex items-center justify-center text-[#C8A96B] border border-[#C8A96B]/25 rounded-none">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-serif text-white font-medium">Unrestricted Corporate Access</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Settle into tight-gated historical monuments, list-restricted heritage estates, private high-fashion ateliers, and sacred religious shrines closed to standard tourism. Our relationships bypass corporate tiers directly to the source curators.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#111827] border border-[#C8A96B]/15 p-8 rounded-none space-y-5 hover:border-[#C8A96B]/40 transition-all duration-300 relative overflow-hidden shadow-2xl">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#C8A96B]/2 rounded-full blur-2xl pointer-events-none" />
              <div className="h-10 w-10 bg-[#0F172A] flex items-center justify-center text-[#C8A96B] border border-[#C8A96B]/25 rounded-none">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-serif text-white font-medium">White-Glove Private Service</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Enjoy complete protection through highly encrypted satellite channels, discrete vetted guides, security escorts, private-jet custom routes, and round-the-clock remote butler support. We address immediate travel events seamlessly.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION (SILK SLIDERS) */}
      <section className="py-24 bg-gradient-to-b from-[#111827] to-deep-navy text-white relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[radial-gradient(#c8a96b_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-luxury-gold font-bold uppercase block">
              Accredited Reviews
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light tracking-tight leading-none">
              Client Chronicles
            </h2>
            <div className="h-0.5 w-16 bg-luxury-gold mx-auto my-4" />
            <p className="text-xs text-gray-400 font-light max-w-sm mx-auto">
              Our clients demand absolute excellence. Hear how our dedicated curators execute these timelines flawlessly.
            </p>
          </div>

          {/* Testimonial Active Slider Component */}
          <TestimonialsCarousel />

        </div>
      </section>

      {/* 8. ABOUT STORY PAGE / SECTION (BENTO STYLED STORY) */}
      <section id="about" className="py-24 bg-[#0F172A] relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.01] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Story text */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
                  Curation Story
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-tight">
                  Timeless Journeys, <br />
                  <span className="italic text-[#C8A96B]">Perfected Over Generations</span>
                </h2>
              </div>

              <div className="h-[1px] w-16 bg-[#C8A96B]" />

              <div className="space-y-4 text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                <p>
                  Aurelia Luxury Travel was established under a singular sovereign objective: to elevate global travel into an absolute, high-fidelity experience of pure sanctuary and bespoke discovery.
                </p>
                <p>
                  Founded by international high-society travel planners, we bypass conventional online logistics platforms. Instead, we invest directly into face-to-face curations with private estate owners, high-authority museum directors, transport captains, and security executives globally.
                </p>
                <p>
                  Today, our offices in London, Monaco, Dubai, and Singapore operate on a tight boutique model. We limit active client relationships globally to coordinate only with families, sovereign offices, and collectors who value absolute privacy and seamless operations.
                </p>
              </div>

              {/* Accolades grid nested bento style */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#C8A96B]/15">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider">Monaco</p>
                  <p className="text-[10px] text-slate-400">Yacht Dispatch HQ</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider">London</p>
                  <p className="text-[10px] text-slate-400">Head Curatorship</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider">Dubai</p>
                  <p className="text-[10px] text-slate-400">VIP Desert Oasis Hub</p>
                </div>
              </div>
            </div>

            {/* Immersive Photo Overlay */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1200"
                alt="Aurelia luxury travel executive aviation lounge"
                className="w-full aspect-[4/3] object-cover shadow-2xl rounded-none border border-[#C8A96B]/10"
                referrerPolicy="no-referrer"
              />
              {/* Back card overlay floating widget */}
              <div className="absolute -bottom-6 -left-6 bg-[#0F172A] border border-[#C8A96B] p-6 text-white max-w-xs space-y-1 block shadow-2xl rounded-none">
                <p className="text-xs text-[#C8A96B] font-serif uppercase tracking-widest">Our Promise</p>
                <p className="text-sm font-serif leading-relaxed text-white font-light">
                  "We craft complete sanctuaries of rest, security, and inspiration."
                </p>
              </div>
            </div>
          </div>

          {/* Core Specialists Team Section */}
          <div className="mt-32 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
                The Architects of Access
              </span>
              <h2 className="text-2xl md:text-4xl font-serif text-white font-light leading-none">
                Bespoke Travel Specialists
              </h2>
              <div className="h-[1px] w-16 bg-[#C8A96B] mx-auto" />
            </div>

            {/* Team Bento grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TEAM.map((member) => (
                <div
                  key={member.id}
                  className="group flex flex-col bg-[#111827] border border-[#C8A96B]/15 shadow-2xl hover:border-[#C8A96B]/40 hover:-translate-y-1 transition-all duration-300 rounded-none overflow-hidden"
                >
                  {/* Avatar portrait card */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#0F172A]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-[15%] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-90" />
                    
                    {/* Specialty overlay label */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[10px] text-[#C8A96B] uppercase tracking-widest font-semibold">Specialty</p>
                      <p className="text-xs text-white font-light font-sans truncate">{member.specialty}</p>
                    </div>
                  </div>

                  {/* Profile data context */}
                  <div className="p-6 space-y-3 bg-[#111827]">
                    <div>
                      <h3 className="text-lg font-serif text-white font-bold">{member.name}</h3>
                      <p className="text-xs text-[#C8A96B] tracking-wider uppercase font-medium">{member.role}</p>
                    </div>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. PREMIUM CONTACT FORM PAGE & MAP */}
      <section id="contact" className="py-24 bg-[#0F172A] text-white border-t border-[#C8A96B]/20 relative scroll-mt-12">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
            {/* Consultation and Address Panel */}
            <div className="flex flex-col justify-between space-y-10">
              <div className="space-y-5">
                <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
                  Private Office Direct Intake
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-tight">
                  Initiate Your <br />
                  <span className="italic text-[#E5D3A3]">Consultation</span>
                </h2>
                <div className="h-[1px] w-16 bg-[#C8A96B]" />
                <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed max-w-md">
                  We invite you to reach out directly through our encrypted digital intake. You may also schedule a physical meeting at our secure private lounge offices by choosing a channel below.
                </p>
              </div>

              {/* Contact parameters lists */}
              <div className="space-y-6">
                
                {/* Email Direct */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-none border border-[#C8A96B]/30 bg-white/5 flex items-center justify-center text-[#C8A96B]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold tracking-wider text-[#C8A96B] uppercase">Secure Client Mailbox</h4>
                    <p className="text-xs text-white hover:text-[#C8A96B] transition-colors font-mono mt-1">
                      concierge@aurelia.travel
                    </p>
                  </div>
                </div>

                {/* Secure Line Direct */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-none border border-[#C8A96B]/30 bg-white/5 flex items-center justify-center text-[#C8A96B]">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold tracking-wider text-[#C8A96B] uppercase">Direct Desk Encrypted Line</h4>
                    <p className="text-xs text-white hover:text-[#C8A96B] transition-colors font-mono mt-1">
                      +41 22 908 0900 (Switzerland Desk)
                    </p>
                    <p className="text-xs text-white hover:text-[#C8A96B] transition-colors font-mono mt-0.5">
                      +971 4 800 5500 (UAE Royal Intake)
                    </p>
                  </div>
                </div>

                {/* Office address */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-none border border-[#C8A96B]/30 bg-white/5 flex items-center justify-center text-[#C8A96B]">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold tracking-wider text-[#C8A96B] uppercase">Monaco Headquarters</h4>
                    <p className="text-xs text-slate-300 font-light mt-1">
                      7 Avenue des Papalins, Ward 4, Monte Carlo, 98000 Monaco
                    </p>
                  </div>
                </div>

              </div>

              {/* Google Maps Styled Map Embed iframe mockup */}
              <div className="w-full h-48 border border-[#C8A96B]/30 rounded-none overflow-hidden relative shadow-inner">
                {/* Stylized Google Map Frame focused on Monaco luxury district */}
                <iframe
                  title="Aurelia Headquarters Map Monaco"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.2599786482126!2d7.4208365111425175!3d43.7259163479634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c12912440f1a91%3A0xe5ebd1cd1ef1f074!2sAvenue%20des%20Papalins%2C%2098000%20Monaco!5e0!3m2!1sen!2sfr!4v1718884931024!5m2!1sen!2sfr"
                  className="w-full h-full border-none grayscale contrast-[1.1] invert-[0.9]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Floating Map Label badge for ultimate styling */}
                <div className="absolute bottom-3 left-3 bg-[#0F172A]/90 border border-[#C8A96B]/30 py-1 px-3 text-[9px] tracking-widest text-[#C8A96B] uppercase rounded-none backdrop-blur-sm shadow-md">
                  Active Location Monaco
                </div>
              </div>
            </div>

            {/* Embedded Active Intake Console Sheet */}
            <div className="bg-[#111827] border border-[#C8A96B]/20 p-8 md:p-10 rounded-none relative flex flex-col justify-center">
              {contactSubmitted ? (
                <div className="text-center py-12 space-y-6">
                  <div className="mx-auto h-16 w-16 bg-[#C8A96B]/10 border border-[#C8A96B]/35 rounded-none flex items-center justify-center text-[#C8A96B]">
                    <Check className="h-8 w-8 text-[#C8A96B]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif text-white">Consul Intake Complete</h3>
                    <p className="text-xs text-slate-300 font-light leading-relaxed max-w-sm mx-auto">
                      Thank you. Your details have been securely routed to Soraya Al-Maktoum's dispatch curatorship. A lead travel host will reach out in less than 12 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setContactSubmitted(false)}
                    className="px-6 py-2 border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#0F172A] transition-all uppercase tracking-widest text-[9px] font-semibold cursor-pointer rounded-none"
                  >
                    Submit Unrelated Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-[10px] text-[#C8A96B] tracking-widest uppercase font-semibold">Web Secure Intake Terminal</p>
                    <h3 className="text-2xl font-serif tracking-wide text-white">Bespoke Inquiries</h3>
                  </div>

                  <div className="space-y-4 pt-3">
                    
                    {/* Full Name field */}
                    <div className="space-y-1">
                      <label htmlFor="contact-fullname" className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Full Name & Salute *
                      </label>
                      <input
                        id="contact-fullname"
                        type="text"
                        required
                        placeholder="e.g. Richard Thornton III"
                        value={contactForm.fullName}
                        onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                        className="w-full bg-[#0F172A] border border-[#C8A96B]/25 rounded-none px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C8A96B] font-light placeholder:text-slate-700"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Email Field */}
                      <div className="space-y-1">
                        <label htmlFor="contact-email" className="block text-[10px] uppercase tracking-wider text-slate-400">
                          Secure Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="e.g. richard@thorntoncorp.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-[#0F172A] border border-[#C8A96B]/25 rounded-none px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C8A96B] font-light placeholder:text-slate-700"
                        />
                      </div>

                      {/* Phone Field */}
                      <div className="space-y-1">
                        <label htmlFor="contact-phone" className="block text-[10px] uppercase tracking-wider text-slate-400">
                          Direct Telephone *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="e.g. +44 20 7946 0958"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          className="w-full bg-[#0F172A] border border-[#C8A96B]/25 rounded-none px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C8A96B] font-light placeholder:text-slate-700"
                        />
                      </div>

                    </div>

                    {/* Destination dropdown */}
                    <div className="space-y-1">
                      <label htmlFor="contact-destination" className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Primary Sanctuary of Interest
                      </label>
                      <select
                        id="contact-destination"
                        value={contactForm.destination}
                        onChange={(e) => setContactForm({ ...contactForm, destination: e.target.value })}
                        className="w-full bg-[#0F172A] border border-[#C8A96B]/25 rounded-none px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C8A96B] font-light"
                      >
                        <option value="maldives">The Maldives Private Atolls</option>
                        <option value="dubai">Dubai Royal Escapes</option>
                        <option value="santorini">Santorini Caldera Majesty</option>
                        <option value="bali">Bali Spiritual Sanctuaries</option>
                        <option value="paris">The Paris Editorial Suite</option>
                        <option value="tokyo">Tokyo Neon & Kyoto Silence</option>
                        <option value="multiple">Multi-Destination Custom Air-Charter</option>
                      </select>
                    </div>

                    {/* Messages */}
                    <div className="space-y-1">
                      <label htmlFor="contact-message" className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Private Specifications & Access Directives
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Detail any dates, special transit steps, medical alignment parameters, security, or custom yacht dimensions..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-[#0F172A] border border-[#C8A96B]/25 rounded-none px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C8A96B] font-light placeholder:text-slate-700 resize-none"
                      />
                    </div>

                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={contactLoading}
                      className="w-full py-4 bg-[#C8A96B] hover:bg-[#E5D3A3] text-[#0F172A] font-bold text-[10px] tracking-[0.2em] uppercase rounded-none border border-[#C8A96B] hover:border-[#E5D3A3] transition-all cursor-pointer flex items-center justify-center gap-2 font-sans"
                    >
                      {contactLoading ? (
                        <div className="h-4.5 w-4.5 border-2 border-[#0F172A] border-t-transparent animate-spin rounded-full" />
                      ) : (
                        'Request Royal Portfolio Prospectus'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. PREMIUM FAQ ACCORDION SECTION */}
      <section className="py-24 bg-[#0F172A] border-t border-[#C8A96B]/15">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-[#C8A96B] font-bold uppercase block">
              Inquiry Clarifications
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-none">
              Frequently Answered
            </h2>
            <div className="h-[1px] w-16 bg-[#C8A96B] mx-auto my-4" />
            <p className="text-xs text-slate-400 font-light max-w-sm mx-auto">
              Our structures are completely transparent. Read our comprehensive security and fee layouts below.
            </p>
          </div>

          {/* Double Accordion Structure */}
          <div className="space-y-4" aria-label="Frequently Asked Questions">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-[#C8A96B]/15 hover:border-[#C8A96B]/40 transition-colors bg-[#111827]"
                >
                  {/* Button Click Header */}
                  <button
                    onClick={() => {
                      setOpenFaqId(isOpen ? null : faq.id);
                    }}
                    className="w-full text-left px-5 py-5 flex items-center justify-between gap-4 select-none cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-sm md:text-base font-semibold text-white tracking-wide">
                      {faq.question}
                    </span>
                    <span
                      className={`h-7 w-7 rounded-none bg-[#0F172A] border border-[#C8A96B]/20 flex items-center justify-center text-[#C8A96B] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#C8A96B] text-[#0F172A]' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Collapsible Answer Body */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-[300px] border-t border-[#C8A96B]/15 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-5 text-xs text-slate-400 font-light leading-relaxed space-y-2 bg-[#0F172A]">
                      <p>{faq.answer}</p>
                      
                      {/* Custom visual tags for premium layout */}
                      <div className="flex items-center gap-1 text-[10px] text-[#C8A96B] font-semibold uppercase tracking-wider pt-2">
                        <Check className="h-3 w-3" />
                        <span>Category: Vetted {faq.category} Policy</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. LUXURY MODERN FOOTER */}
      <footer className="bg-[#0b101c] pt-20 pb-8 text-gray-400 border-t border-[#C8A96B]/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-gray-800">
          
          {/* Brand Info */}
          <div className="space-y-5">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">AURELIA</span>
              <span className="text-[9px] tracking-[0.45em] text-[#C8A96B] uppercase font-light">LUXURY TRAVEL</span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Timeless private sanctuaries and bespoke expeditions curated for global sovereign citizens, royals, and collectors seeking flawless execution and absolute confidentiality.
            </p>
            {/* Social handles list */}
            <div className="flex items-center gap-4 text-white">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8A96B] transition-colors" aria-label="Facebook">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8A96B] transition-colors" aria-label="Instagram">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8A96B] transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Destinations links */}
          <div className="space-y-4">
            <h4 className="text-xs font-serif text-white tracking-[0.2em] uppercase font-bold">Destinations</h4>
            <ul className="space-y-2.5 text-xs font-light" aria-label="Destinations quick links">
              {['Maldives Private Atolls', 'Dubai Royal Escapes', 'Santorini Caldera Majesty', 'Bali Spiritual Sanctuaries', 'The Paris Editorial Suite', 'Tokyo Neon & Kyoto Silence'].map((d) => (
                <li key={d}>
                  <button onClick={() => handleScrollTo('destinations')} className="hover:text-[#C8A96B] transition-colors text-left cursor-pointer">
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-serif text-white tracking-[0.2em] uppercase font-bold">Experiences</h4>
            <ul className="space-y-2.5 text-xs font-light" aria-label="Experiences quick links">
              {['Private Jet Flights', 'Superyacht Catamaran Sailing', 'Secluded Forest Sacred Temples', 'After-Hours Private Art Louvre', 'Double-Starred Dining Counters', 'Discreet Security Escorts'].map((e) => (
                <li key={e}>
                  <button onClick={() => handleScrollTo('experiences')} className="hover:text-[#C8A96B] transition-colors text-left cursor-pointer">
                    {e}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Contact Desk info */}
          <div className="space-y-4">
            <h4 className="text-xs font-serif text-white tracking-[0.2em] uppercase font-bold">Direct Channels</h4>
            <div className="space-y-3 text-xs font-light">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#C8A96B]" />
                <span>concierge@aurelia.travel</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#C8A96B] animate-pulse" />
                <span>+41 22 908 0900 (Geneva Desk)</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C8A96B]" />
                <span>24/7 Encrypted Client Dispatch</span>
              </p>
            </div>
          </div>

        </div>

        {/* 12. BOTTOM FOOTER */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>© {new Date().getFullYear()} Aurelia Luxury Travel. All Rights Secured.</p>
          <div className="flex items-center gap-1.5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all">
            <span className="text-gray-400">Proudly curated by</span>
            <span className="font-serif text-white font-semibold">Petar Minov</span>
          </div>
        </div>
      </footer>

      {/* 13. DYNAMIC DRAWER MODALS */}
      {selectedDest && (
        <DestinationModal
          destination={selectedDest}
          onClose={() => setSelectedDest(null)}
          onBook={handleOpenConsultation}
        />
      )}

      {isConsultOpen && (
        <ConsultationModal
          initialDestination={consultationPreload}
          onClose={() => setIsConsultOpen(false)}
        />
      )}

    </div>
  );
}
