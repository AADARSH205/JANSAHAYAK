import React from 'react';
import {
  Briefcase,
  Flame,
  GraduationCap,
  HeartPulse,
  Home,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react';
import { SchemeCategory } from '../../types/app';

export const CategoryIcon: React.FC<{
  category: SchemeCategory;
  className?: string;
}> = ({ category, className = 'w-4 h-4' }) => {
  switch (category) {
    case 'education':
      return <GraduationCap className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'agriculture':
      return <Sprout className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'women_child':
      return <Flame className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'health':
      return <HeartPulse className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'employment':
      return <Users className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'housing':
      return <Home className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'pension':
      return <ShieldCheck className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'business':
      return <Briefcase className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
};
