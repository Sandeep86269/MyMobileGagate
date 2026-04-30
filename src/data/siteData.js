import { BatteryCharging, Cpu, Droplets, PlugZap, ShieldCheck, Smartphone, Speaker, Camera, Clock3, BadgeCheck, Truck, IndianRupee, Star, Wrench } from 'lucide-react';

export const brand = {
  name: 'PhoneFix Pro',
  phone: '+91 8629860324',
  phoneHref: '+918629860324',
  whatsapp: 'https://wa.me/918629860324?text=Hi%2C%20I%20want%20to%20book%20a%20mobile%20repair%20service',
  address: 'Main Market, Sunder Nagar, India',
};

export const heroImages = {
  main: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1500&q=85',
  chip: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  phone: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
};

export const services = [
  {
    icon: Smartphone,
    title: 'Display & Screen Replacement',
    category: 'Most booked',
    time: '45–90 min',
    price: 'From ₹899',
    description: 'Cracked glass, touch issues, dead pixels, lines on screen and premium display replacement with quality testing.',
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Replacement',
    category: 'Same day',
    time: '30–60 min',
    price: 'From ₹699',
    description: 'Fast-draining battery, overheating, swollen battery and charging backup issues fixed with battery health checks.',
    image: 'https://images.unsplash.com/photo-1603539444875-76e7684265f6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: PlugZap,
    title: 'Charging Port Repair',
    category: 'Quick fix',
    time: '30–75 min',
    price: 'From ₹499',
    description: 'Loose charging port, slow charging, cable detection issues, connector cleaning and port replacement.',
    image: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: Cpu,
    title: 'Motherboard / IC Repair',
    category: 'Advanced',
    time: '1–3 days',
    price: 'After diagnosis',
    description: 'Chip-level troubleshooting, no-power faults, network issues, shorting and micro-soldering by trained technicians.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: Droplets,
    title: 'Water Damage Recovery',
    category: 'Urgent',
    time: 'Same day',
    price: 'From ₹799',
    description: 'Moisture cleaning, corrosion treatment, ultrasonic board cleaning and detailed health report.',
    image: 'https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&w=1000&q=80',
  },
  {
    icon: Camera,
    title: 'Camera, Speaker & Mic',
    category: 'Quality test',
    time: '45–90 min',
    price: 'From ₹599',
    description: 'Camera focus, speaker crackling, low mic voice and sensor problems repaired with final QC testing.',
    image: 'https://images.unsplash.com/photo-1581993192008-63e896f4f744?auto=format&fit=crop&w=1000&q=80',
  },
];

export const trust = [
  { icon: ShieldCheck, title: 'Repair Warranty', text: 'Written warranty on eligible parts and services.' },
  { icon: BadgeCheck, title: 'Certified Experts', text: 'Experienced technicians trained for major brands.' },
  { icon: Truck, title: 'Doorstep Pickup', text: 'Book online and get service at home or office.' },
  { icon: IndianRupee, title: 'Upfront Pricing', text: 'Clear estimate before work starts. No surprises.' },
];

export const reviews = [
  { name: 'Aarav Sharma', area: 'Dwarka', text: 'My iPhone screen was replaced at home in under an hour. Clean work and very professional.', rating: 5 },
  { name: 'Neha Kapoor', area: 'Noida', text: 'They explained the battery issue clearly and gave a proper warranty. Phone backup is excellent now.', rating: 5 },
  { name: 'Rohan Mehta', area: 'Gurugram', text: 'Booked through WhatsApp. Technician arrived same day and fixed charging port without hassle.', rating: 5 },
  { name: 'Simran Kaur', area: 'South Delhi', text: 'Premium experience from booking to delivery. Pricing was transparent and service was fast.', rating: 5 },
];

export const process = [
  { step: '01', title: 'Book in 30 seconds', text: 'Call, WhatsApp, or send the short repair form.' },
  { step: '02', title: 'Free diagnosis', text: 'We inspect the device and share the best repair option.' },
  { step: '03', title: 'Expert repair', text: 'Certified technician repairs using tested parts and tools.' },
  { step: '04', title: 'Quality check', text: 'Final testing, warranty details, and safe handover.' },
];

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];
