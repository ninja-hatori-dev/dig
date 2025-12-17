import { LucideIcon } from 'lucide-react';

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  badge?: string;
  fit: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface CaseStudy {
  company: string;
  metric: string;
  quote: string;
  author: string;
  logo?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatCard {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
}

export type TabType = 'analysis' | 'platforms' | 'monitoring';
