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
  { id: 1, title: 'Nova Tech Branding', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Aura Minimalist Logo', category: 'Logo Design', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Urban Brew Campaign', category: 'Social Media Design', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Luxe Real Estate', category: 'Brochure Design', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Glow Skincare', category: 'Packaging Design', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Local Sound Fest', category: 'Print Design', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800' },
  { id: 7, title: 'NextGen Tech Review', category: 'YouTube Thumbnails', image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&q=80&w=800' },
  { id: 8, title: 'Zenithi Brand System', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800' },
  { id: 9, title: 'Vertex Monogram', category: 'Logo Design', image: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=800' },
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
