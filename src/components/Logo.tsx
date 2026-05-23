import React from 'react';
import { getResolvedImageUrl } from '../utils/imageResolver';

export default function Logo({ className = "h-12 w-auto", variant = "light" }: { className?: string; variant?: 'light' | 'dark' }) {
  const isDark = variant === 'dark';

  return (
    <img
      src={getResolvedImageUrl("/src/assets/images/regenerated_image_1779357475375.png")}
      alt="Ayushman Hospital Begusarai Logo"
      className={`${className} object-contain ${isDark ? 'bg-white px-2.5 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-all' : ''}`}
      referrerPolicy="no-referrer"
    />
  );
}

