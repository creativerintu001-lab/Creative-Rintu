import { LayoutDashboard, PenTool, LayoutGrid, FileText, Package, Printer, MonitorPlay } from 'lucide-react';
import type { Service, PortfolioItem, Testimonial, Step } from './types';

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Brand Identity",
  "Logo Design",
  "Social Media Design",
  "Brochure Design",
  "Packaging Design",
  "Print Design",
  "YouTube Thumbnails"
];

export const SERVICES: Service[] = [
  { id: 1, title: 'Brand Identity', icon: LayoutDashboard, description: 'Creating a cohesive and memorable visual system for your brand that builds trust and recognition.' },
  { id: 2, title: 'Logo Design', icon: PenTool, description: 'Crafting unique, versatile, and timeless logos that perfectly represent your core values.' },
  { id: 3, title: 'Social Media', icon: LayoutGrid, description: 'Engaging, scroll-stopping visual content tailored for your social platforms.' },
  { id: 4, title: 'Brochures', icon: FileText, description: 'Professional layout design for marketing materials, annual reports, and informational brochures.' },
  { id: 5, title: 'Packaging', icon: Package, description: 'Eye-catching, functional packaging design that stands out on the shelves.' },
  { id: 6, title: 'Print Design', icon: Printer, description: 'High-quality visual graphics for business cards, flyers, posters, and billboards.' },
  { id: 7, title: 'Thumbnails', icon: MonitorPlay, description: 'Click-worthy, optimized YouTube thumbnails crafted to boost your video engagement.' }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // To use your newly uploaded images, upload them to the "public" folder
  // and change the "image" path to match the filename (e.g., "/flame.jpg")
  { 
    id: 1, 
    title: 'The Flame Bar & Grill', 
    category: 'Brand Identity', 
    image: '/flame-bar-main.jpg', // The thumbnail image
    client: 'The Flame Bar & Grill',
    year: '2023',
    description: 'A complete brand identity redesign...',
    // Add all your new gallery images here:
    fullImages: [
      '/flame-bar-1.jpg', 
      '/flame-bar-2.jpg', 
      '/flame-bar-3.jpg',
      '/flame-bar-4.jpg',
      '/flame-bar-5.jpg',
      '/flame-bar-6.jpg',
      '/flame-bar-7.jpg',
      '/flame-bar-8.jpg'
    ]
  },
  { 
    id: 2, 
    title: 'Bakers Kitchen', 
    category: 'Logo Design', 
    image: '/bakers.jpg',
    client: 'Bakers Kitchen Bakery',
    year: '2024',
    description: 'A warm and inviting brand identity for an artisan bakery. The goal was to emphasize tradition and quality ingredients. We designed the logo, store signage, and custom bread packaging.',
    fullImages: ['/bakers.jpg']
  },
  { 
    id: 3, 
    title: 'The Flask Bottle', 
    category: 'Packaging Design', 
    image: '/flask.jpg',
    client: 'HydraFlask',
    year: '2023',
    description: 'Premium packaging design for an insulated water bottle company. The design focuses on sustainability and sleek aesthetics, utilizing eco-friendly materials and minimalist graphics.',
    fullImages: ['/flask.jpg']
  },
  { 
    id: 4, 
    title: 'eSports Mostviertel', 
    category: 'Brand Identity', 
    image: '/esports.jpg',
    client: 'Mostviertel Gaming',
    year: '2022',
    description: 'A dynamic and modern visual identity for a regional eSports organization. Includes a bold mascot logo, team jersey designs, and energetic social media templates.',
    fullImages: ['/esports.jpg']
  },
  { 
    id: 5, 
    title: 'Glow Skincare', 
    category: 'Packaging Design', 
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    client: 'Glow Cosmetics',
    year: '2024',
    description: 'Clean, elegant product packaging for a luxury skincare line. The design uses muted pastel colors and delicate typography to reflect the purity of the products.',
    fullImages: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800']
  },
  { 
    id: 6, 
    title: 'Local Sound Fest', 
    category: 'Print Design', 
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    client: 'City Arts Council',
    year: '2023',
    description: 'Vibrant poster and flyer designs to promote an outdoor summer music festival. The visual language captures the excitement and diversity of the musical lineup.',
    fullImages: ['https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800']
  },
];

export const PROCESS_STEPS: Step[] = [
  { id: 1, title: 'Discovery', description: 'Deep dive into your brand goals, target audience, and project requirements to set exactly what is needed.' },
  { id: 2, title: 'Strategy', description: 'Developing a blueprint and creative direction that aligns with your market position and vision.' },
  { id: 3, title: 'Design', description: 'Executing the visual concepts with precision, bringing the strategy to life through high-quality assets.' },
  { id: 4, title: 'Delivery', description: 'Finalizing the designs, providing all necessary files, and ensuring you are ready to launch.' }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Sarah Jenkins', role: 'Founder', company: 'Nova Tech', content: 'CreativeRintu transformed our brand entirely. The visual identity gives us exactly the premium feel we were lacking.' },
  { id: 2, name: 'David Chen', role: 'Marketing Director', company: 'Vertex Group', content: 'Incredible eye for detail. The packaging design elevated our product and increased shelf engagement by 40%.' },
  { id: 3, name: 'Elena Rosas', role: 'Content Creator', company: 'YouTube', content: 'My click-through rates skyrocketed after hiring Rintu for thumbnail designs. Always on time and highly creative.' },
];
