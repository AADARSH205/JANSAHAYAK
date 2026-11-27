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
}> = ({ category, className = 'w-5 h-5' }) => {
  switch (category) {
    case 'education':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'agriculture':
      return <Sprout className={className} aria-hidden="true" />;
    case 'women_child':
      return <Flame className={className} aria-hidden="true" />;
    case 'health':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'employment':
      return <Users className={className} aria-hidden="true" />;
    case 'housing':
      return <Home className={className} aria-hidden="true" />;
    case 'pension':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'business':
      return <Briefcase className={className} aria-hidden="true" />;
  }
};
