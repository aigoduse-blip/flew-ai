
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string; // For internal scrolling on home page
}

export interface ServiceDetailContent {
  longDescription: string;
  salesPsychology?: string;
  features: string[];
  process: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  benefit: string;
  details?: ServiceDetailContent; // Added for detailed page
  isHighlight?: boolean; // Added for visually distinct cards
}

export interface Plan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string; // HTML or Markdown string
  author: string;
  date: string;
  image: string;
  readTime: string;
  category: string;
}

export interface Project {
  id: number;
  title: string;
  budget: string;
  employer: string;
  tags: string[];
  posted: string;
}