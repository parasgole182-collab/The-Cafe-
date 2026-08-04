export interface ServiceItem {
  id: string;
  title: string;
  category: 'website' | 'ai' | 'ugc' | 'design' | 'app' | 'motion';
  description: string;
  features: string[];
  ctaText: string;
  iconName: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Websites' | 'AI Systems' | 'UGC Ads' | 'Thumbnails' | 'Apps' | 'Motion Graphics' | 'Digital Products' | 'E-commerce';
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  metrics?: string;
  imageBg: string;
  featured?: boolean;
}

export interface DigitalProduct {
  id: string;
  title: string;
  description: string;
  pricePlaceholder: string;
  badge: string;
  features: string[];
  coverGradient: string;
  iconName: string;
}

export interface BusinessVenture {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName: string;
  visualBg: string;
}

export interface EcosystemNode {
  id: string;
  label: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export interface FeatureCard {
  title: string;
  description: string;
  iconName: string;
}
