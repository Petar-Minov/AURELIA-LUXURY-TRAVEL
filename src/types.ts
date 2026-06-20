export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  longDescription: string;
  price: string;
  duration: string;
  rating: number;
  tags: string[];
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
}

export interface Experience {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  iconName: string; // Dynamic icon rendering maps to lucide icons
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  content: string;
  destination: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialty: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'experience' | 'membership' | 'curation';
}
