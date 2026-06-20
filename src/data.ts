import { Destination, Experience, Testimonial, TeamMember, FAQItem } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'maldives',
    name: 'The Maldives Private Atolls',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200',
    description: 'Ultra-exclusive private water villas, bespoke dining over azure lagoons, and personal butler service.',
    longDescription: 'Escape to an earthly paradise customized to your singular preferences. Our partnerships with the Maldives’ finest private atolls ensure complete anonymity, bespoke underwater dining experiences, and direct lagoon access from your private overwater sanctuary. Savor the ultimate expression of barefoot luxury.',
    price: 'From €18,500 / person',
    duration: '8 Days / 7 Nights',
    rating: 5.0,
    tags: ['Island', 'Privacy', 'Wellness', 'Exclusive'],
    highlights: [
      'Chartered yacht arrival and fast-track VIP customs assistance',
      'Overwater pool villa with private observatory and slide',
      'Michelin-standard private chef catering on a deserted sandbank',
      'Unrestricted deep-sea exploration via private charter submersibles'
    ],
    itinerary: [
      {
        day: 1,
        title: 'VIP Arrival & Sunset Serenade',
        description: 'Warm reception at Malé Airport before a private 45-minute seaplane flight to your exclusive islet. Settle in with a tailored sunset dinner curated by our award-winning resident culinary specialist.'
      },
      {
        day: 2,
        title: 'Bespoke Marine Safari',
        description: 'Explore vibrant reefs with a private qualified marine biologist. In the evening, submerge into an underwater glass wine cellar for a premium 7-course paired wine degustation.'
      },
      {
        day: 3,
        title: 'Holistic Sanctuary Day',
        description: 'Indulge in an exquisite 4-hour custom synchronized Ayurvedic body treatment at the overwater glass-paneled spa pavilion, followed by stargazing with an onboard astrophysicist.'
      }
    ]
  },
  {
    id: 'dubai',
    name: 'Dubai Royal Escapes',
    country: 'United Arab Emirates',
    image: '/src/assets/images/dubai_royale_escapes_1781980334795.jpg',
    description: 'Penthouse suites atop architectural marvels, private desert dune glamping, and curated hyper-luxury shopping.',
    longDescription: 'Experience the crown of futuristic luxury. From private helipads to royal palace residencies, our Dubai journeys weave traditional Arabian hospitality with modern engineering splendors. Gain closed-session access to the city’s most coveted haute couture ateliers and private collector showrooms.',
    price: 'From €16,200 / person',
    duration: '6 Days / 5 Nights',
    rating: 4.9,
    tags: ['Futuristic', 'Shopping', 'Adventure', 'Palace'],
    highlights: [
      'Helicopter airport transfer landing directly at the sail-shaped high-rise helipad',
      'Exclusive full-floor suite tenancy at a legendary 7-star palace hotel',
      'A private falconry masterclass and overnight stay at our private desert oasis encampment',
      'Closed-doors VIP preview of rare gemstone and antique markets'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Royal Skyline Arrival',
        description: 'Breeze through immigration with VIP fast-lane clearance. Your chauffeur drives you to the ultra-exclusive penthouse suite overlooking the glittering Persian Gulf.'
      },
      {
        day: 2,
        title: 'Desert Regal Safari',
        description: 'Journey via luxury off-road vehicles into the private desert conservation reserve. Conclude the day under the stars with live classical musicians and gourmet dining cooked in the sand.'
      },
      {
        day: 3,
        title: 'Curated Skyline & Ateliers',
        description: 'Private yacht charter along the Marina coast, followed by structured, after-hours private boutique appointments inside Dubai Mall with a renowned personal stylist.'
      }
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini Caldera Majesty',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1200',
    description: 'Cliffside boutique villas, dynamic sunset catamaran sails, and ancient vineyard wine tours.',
    longDescription: 'Perched high above the Aegean Sea, Santorini represents the height of romantic luxury. We secure cliffside cave suites that feature heated infinity pools blending into the horizon. Dine with the wind on private sailing charters away from the crowds and explore vineyards dating back to antiquity.',
    price: 'From €14,900 / person',
    duration: '7 Days / 6 Nights',
    rating: 5.0,
    tags: ['Romantic', 'Maritime', 'Gastronomy', 'Scenic'],
    highlights: [
      'Accommodation in an award-winning boutique cliffside suite, fully sequestered from public paths',
      'Full-day private catamaran sailing around active Caldera hot springs',
      'Exclusive vineyard tour and tasting of rare Assyrtiko vintages with a master sommelier',
      'Ancient Akrotiri excavations private access led by the site head archeologist'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Caldera Heights Welcome',
        description: 'Arrival on a private speed-cruiser. Check in to your pristine white cave estate. Toast your arrival with a complimentary vintage Champagne on your panorama balcony.'
      },
      {
        day: 2,
        title: 'Bespoke Maritime Sailing',
        description: 'Board our luxury catamaran for a curated cruise. Swim in hidden coves and enjoy an on-deck seafood barbecue paired with local estate white wines.'
      },
      {
        day: 3,
        title: 'Pre-historic Akrotiri & Sunset Dining',
        description: 'Private morning tour of the pre-historic Akrotiri ruins. Evening brings a private clifftop candle-lit dinner with unobstructed sunset vistas over Oia.'
      }
    ]
  },
  {
    id: 'bali',
    name: 'Bali Spiritual Sanctuaries',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
    description: 'Secluded rainforest temple retreats, ancient purification rituals, and premium wellness villas.',
    longDescription: 'Rediscover equilibrium amidst Ubud’s whispering canopies and Uluwatu’s dramatic cliff faces. Aurelia curates deeply immersive wellness rituals combined with contemporary architectural mastery. Bask in private infinity pools suspended over terraced emerald valleys and connect with local spiritual guides.',
    price: 'From €15,000 / person',
    duration: '9 Days / 8 Nights',
    rating: 4.8,
    tags: ['Wellness', 'Spiritual', 'Rainforest', 'Villas'],
    highlights: [
      'Architectural jungle estate with personal infinity pools hanging over deep ravines',
      'Private sunrise spiritual alignment ceremony led by a revered Balinese High Priest',
      'Bespoke culinary menu customized daily by an expert clinical nutritionist and master chef',
      'Helicopter flight options over active volcanoes and sacred island temples'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Jungle Canopy Immersion',
        description: 'Arrive via private luxury SUV in Ubud. Unwind in your architectural estate as the rainforest evening chorus begins. Experience a luxurious local foot reflexology ritual.'
      },
      {
        day: 2,
        title: 'Sacred Water Purification',
        description: 'Travel at sunrise to a secluded water temple for an exclusive water cleansing ritual, guided by an elite Bali traditional priest to renew spiritual clarity.'
      },
      {
        day: 3,
        title: 'Organic Epicurean Cooking',
        description: 'Harvest fresh volcanic soil ingredients from a local organic family farm, followed by a personalized modern Balinese gastronomy masterclass.'
      }
    ]
  },
  {
    id: 'paris',
    name: 'The Paris Editorial Suite',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200',
    description: 'Balcony vistas facing the Eiffel Tower, private Louvre walkthroughs, and Michelin-starred culinary craft.',
    longDescription: 'Paris, the capital of culture, fashion, and haute cuisine, experienced through a lens of absolute privilege. Our guests reside in sprawling classic suites with high ceilings, marble fireplaces, and sweeping views of the Seine. Every evening is an absolute masterpiece of gastronomy and timeless art.',
    price: 'From €22,000 / person',
    duration: '5 Days / 4 Nights',
    rating: 5.0,
    tags: ['Art', 'Culinary', 'Heritage', 'Chic'],
    highlights: [
      'After-hours private guided tour of the Louvre Museum with no other guests present',
      'Front-row VIP access invitations to major Paris Couture Week presentations',
      'Multi-course tasting menu inside the Eiffel Tower, cooked on-demand by a triple-starred chef',
      'Private day-trip to Versailles Palace with access to restricted secret chambers'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Gilded Boulevard Welcome',
        description: 'Elite VIP customs clearance at Charles de Gaulle. Chauffeur transfers you in a vintage Rolls-Royce to your historical suite overlooking Place Vendôme.'
      },
      {
        day: 2,
        title: 'Louvre After-Dark Walkthrough',
        description: 'Spend an unforgettable evening inside the Louvre. Wander the vast galleries in silence, standing feet away from the Mona Lisa under the guidance of a senior curator.'
      },
      {
        day: 3,
        title: 'Haute Couture & Versailles Palace',
        description: 'VIP personal stylist session at legendary designer ateliers. In the afternoon, helicopter to Versailles for a private explore of the Queen’s Hamlet.'
      }
    ]
  },
  {
    id: 'tokyo',
    name: 'Tokyo Neon & Kyoto Silence',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    description: 'Immersive Shinkansen cabins, ancient Zen temple retreats, and world-class Omakase bars.',
    longDescription: 'Witness the masterful convergence of futuristic technopolises and centuries-old tranquility. From Tokyo’s soaring penthouses to Kyoto’s preserved wooden machiya ryokans, our meticulously planned itinerary ensures access to exclusive tea houses, ancient temples list-restricted to locals, and legendary culinary spaces.',
    price: 'From €19,500 / person',
    duration: '10 Days / 9 Nights',
    rating: 4.9,
    tags: ['Culture', 'Contrast', 'Culinary', 'Zen'],
    highlights: [
      'Exclusive private reservation at a highly selective 3-Michelin-star Omakase dining counter',
      'Private bullet train car booking from Tokyo to beautiful Kyoto with panoramic Mt. Fuji views',
      'Traditional tea ceremony led by a legendary 15th-generation Grand Master',
      'VIP guided access to the restricted imperial gardens and temples of ancient Kyoto'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Soaring Skylines',
        description: 'Receive VIP transfer to your luxury suite perched high above the neon heartbeat of Shinjuku. Toast with rare single-barrel Japanese whiskey.'
      },
      {
        day: 2,
        title: 'Culinary Craft & Neon',
        description: 'Experience a tailored morning walk of the Tsukiji heritage area. Evening brings a sensory Omakase dinner experience hosted by a legendary master chef.'
      },
      {
        day: 3,
        title: 'Ancient Zen Transition',
        description: 'Transition smoothly to Kyoto via private Shinkansen first-class green car. Check in to an ultra-luxurious Zen temple ryokan bordered by bamboo groves.'
      }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'private-jets',
    name: 'Private Jets & Aviation',
    description: 'Avoid commercial hassles. Fly globally with complete security via custom-chartered, modern private aircraft tailored to your schedule.',
    longDescription: 'From mid-size corporate crafts to ultra-long-range luxury airliners, our private aviation booking division provides global sky coverage. Skip queues and experience customized catering, in-flight bed-conversions, and curated lounge relaxation.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800',
    iconName: 'Plane',
    features: ['Instant worldwide dispatch', 'Curated signature menus', 'Discrete private terminals', 'Pet-friendly luxury cabins']
  },
  {
    id: 'luxury-resorts',
    name: 'Luxury Resorts & Palaces',
    description: 'Settle into the world’s most renowned and tightly gated properties. Enjoy premier suite allocations, custom amenities, and full butler service.',
    longDescription: 'Through our exclusive relationships, enjoy preferred treatments, complimentary multi-category room upgrades, daily hotel credits, and guaranteed early check-in or late check-out at over 1,500 iconic five-star luxury resorts globally.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    iconName: 'Hotel',
    features: ['Elite status recognition', 'Exclusive estate villa access', 'Guaranteed best views', 'Dedicated 24/7 butler service']
  },
  {
    id: 'yacht-charters',
    name: 'Super Yacht Charters',
    description: 'Set sail across Mediterranean cliffs, Caribbean islands, or remote Pacific archipelagos on a state-of-the-art fully-staffed super yacht.',
    longDescription: 'Explore coastal towns and distant lagoons. Our fleet of chartered motor yachts and classical high-performance sailing vessels come with fully certified crews, custom speed-tenders, wave-runners, and top-tier marine chefs.',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=800',
    iconName: 'Ship',
    features: ['Fully-bespoke cruise routes', 'Dedicated onboard Michelin chef', 'State-of-the-art watersports', 'Ultimate security-gated cruises']
  },
  {
    id: 'fine-dining',
    name: 'Gastronomy & Fine Dining',
    description: 'Secure highly coveted tables at top Michelin-starred restaurants. Partake in custom winery cellars and private cooking sessions.',
    longDescription: 'Savor culinary heights. We bypass months-long waiting lists at globally legendary dining and cultural institutions, arranging private dining room access and custom collaborations with the world’s most celebrated chefs.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    iconName: 'Utensils',
    features: ['Bypassed restaurant waiting lists', 'Kitchen-table private viewings', 'Cellar tastings with winemakers', 'Tailored chef consultations']
  },
  {
    id: 'adventure-tours',
    name: 'Bespoke Adventure Tours',
    description: 'Embark on extreme expeditions without compromising on luxury. Settle into remote luxury glass igloos, or submerge in ice safaris.',
    longDescription: 'From high-altitude Himalayan base camps to helicopter glacier crossings and deep jungle expeditions, explore the raw forces of Mother Nature alongside world-class mountaineers, survivalists, and conservation experts.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800',
    iconName: 'Compass',
    features: ['Expert elite mountain guides', 'Luxury wilderness encampments', 'All-inclusive premium gear', 'Medical-team backup systems']
  },
  {
    id: 'vip-concierge',
    name: 'VIP Concierge & Security',
    description: 'Our world-renowned white-glove team works around the clock to organize any request, from secure escorts to private jet redirect requests.',
    longDescription: 'Whether sourcing a limited-edition mechanical watch, resolving an emergency transit rerouting, or providing discreet executive security, our luxury lifestyle division serves you flawlessly at a moment’s notice.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    iconName: 'ShieldCheck',
    features: ['Discreet executive security', '24/7 global support desk', 'Exclusive lifestyle sourcing', 'Immediate emergency adjustments']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alexandra Sterling-Vance',
    role: 'Managing Partner',
    location: 'London & New York',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'Aurelia transcends traditional travel agents. For our 15th anniversary in the Maldives, every single details—from our favorite champagne awaiting on the seaplane to our personal butler predicting our kids’ desires—was meticulously planned. A masterclass in luxury.',
    destination: 'The Maldives Atolls'
  },
  {
    id: '2',
    name: 'Sir Charles Sinclair',
    role: 'Venture Capitalist',
    location: 'Geneva',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'Our private expedition in Antarctica was simply spectacular. Sledge journeys, polar helicopters, and coming back to a heated luxury dome tent with a complete gourmet kitchen. I will never plan an expedition with any other group.',
    destination: 'Bespoke Antarctic Ice Safari'
  },
  {
    id: '3',
    name: 'Elena Rostova',
    role: 'Creative Director',
    location: 'Milan & Paris',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'The Paris editorial itinerary was an beautiful work of art. Private Louvre tour after dark, direct styling selections at Chanel, and a clifftop dinner that felt taken from a film. Their network of access is truly exceptional.',
    destination: 'The Paris Editorial Suite'
  },
  {
    id: '4',
    name: 'Dr. Kenji Takahashi',
    role: 'Neurosurgeon',
    location: 'Tokyo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'I require absolute confidentiality and seamless operations due to my hectic professional schedule. Aurelia scheduled a multi-city Euro trip via discrete private jets under incredibly tight timelines. Perfect execution with no errors.',
    destination: 'European Private Jet Multi-City'
  },
  {
    id: '5',
    name: 'Victoria Montgomery',
    role: 'Aesthetic Architect',
    location: 'Los Angeles',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'We expected Bali to be touristy, but Aurelia placed us in deep Ubud valleys inside a private bamboo architectural masterpiece, closed off to the public. The spiritual blessing ceremony changed our lives. True white-glove service.',
    destination: 'Bali Spiritual Sanctuaries'
  },
  {
    id: '6',
    name: 'Marcus Thorne',
    role: 'Technology Founder',
    location: 'San Francisco',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    content: 'Chartering the yacht along the Amalfi coast was our best family vacation ever. Sourcing reservation at Michelin restaurants, skipping all port queues, and having jet skis ready at every sunrise. Flawless hospitality.',
    destination: 'Amalfi Coast Super Yacht Charter'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Soraya Al-Maktoum',
    role: 'Founder & Chief Curator',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    bio: 'With over fifteen years orchestrating private expeditions for royal families and global leaders, Soraya founded Aurelia to deliver highly tailored, transformative journeys of absolute privacy.',
    specialty: 'Royal Protocol, Ultra-Luxe Escapes & Private Islands'
  },
  {
    id: 'member-2',
    name: 'Maximilian Vance',
    role: 'Director of Private Aviation & Maritime',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    bio: 'A former commercial airline executive and yacht captain, Maximilian handles all air, land and ocean transit logistics. He commands absolute perfection, ensuring seamless VIP border passages.',
    specialty: 'Jet Charters, Super Yacht Operations & Safety Logistics'
  },
  {
    id: 'member-3',
    name: 'Charlotte Dubois',
    role: 'VP of Bespoke Experiences & Culture',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    bio: 'Based in Paris, Charlotte maintains deep personal relationships with legendary Michelin-starred culinary chefs, Louvre curators, and private design ateliers across Europe and Asia.',
    specialty: 'Haute Gastronomy, Art Sourcing & Fashion Access'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is Aurelia’s minimum booking requirement or budget tier?',
    answer: 'Aurelia crafts exclusively ultra-luxury, custom-planned itineraries. Our bespoke journeys typically start at €15,005 per couple, which covers private hand-vetted villas, tailored local transit, curated experiences from our private catalog, and 24/7 client concierge support.',
    category: 'booking'
  },
  {
    id: 'faq-2',
    question: 'How do you guarantee client privacy and discreet coordination during travels?',
    answer: 'We operate under strict confidentiality agreements. All client datasets, flight plans, and hotel details are strictly guarded. Chauffeurs, guides, and resort staff are individually vetted to verify complete VIP discretion and prevent unauthorized photography or data leaks.',
    category: 'membership'
  },
  {
    id: 'faq-3',
    question: 'Can you organize fully chartered private jet or superyacht connections?',
    answer: 'Absolutely. We coordinate directly with premier aviation operators and yacht captains globally. This enables us to arrange bespoke seaplanes, mid-sized business jets, or state-of-the-art superyachts with vetted crews, fully customized dining menus, and premium safety standards.',
    category: 'experience'
  },
  {
    id: 'faq-4',
    question: 'What is your process for crafting a bespoke itinerary?',
    answer: 'Our journey begins with an elegant video consultation (or in-person discussion at our private offices). Our senior curation specialist learns your aesthetic goals, timing, and personal specifications. We then design an initial custom itinerary draft, fine-tuning every day until it aligns with your exact vision.',
    category: 'curation'
  },
  {
    id: 'faq-5',
    question: 'Are flight and airport fast-track coordination services included?',
    answer: 'Yes, every Aurelia journey includes complete airport VIP fast-track service. A private airport representative meets your car, handles high-priority passport controls, accesses premium private lounges, and escorts you directly to the aircraft gates.',
    category: 'booking'
  },
  {
    id: 'faq-6',
    question: 'How does your 24/7 remote white-glove concierge service operate?',
    answer: 'Every traveling guest is assigned a dedicated premium Lifestyle Manager. You receive an exclusive direct satellite phone line and encrypted chat link active 24/7. Whether requesting a midnight flight change or booking a last-minute luxury restaurant reservation, we respond instantly.',
    category: 'experience'
  },
  {
    id: 'faq-7',
    question: 'Do you offer exclusive membership packages for frequent high-end travelers?',
    answer: 'Yes, we offer our signature Club Aurelia tier. Membership grants priority bookings during high seasons, direct invitations to private launch events, and waived curation consulting fees for corporate group tours and private charters.',
    category: 'membership'
  },
  {
    id: 'faq-8',
    question: 'What is your cancellation and trip adjustment policy for emergency events?',
    answer: 'Because we book exclusive custom estates and private aircraft, cancellation rules depend on specific properties. However, our premium relationships allow us to negotiate extreme flexibility, providing priority trip credits or rescheduling permissions whenever possible.',
    category: 'booking'
  }
];
