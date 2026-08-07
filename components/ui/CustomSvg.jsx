import React from 'react';

export function CurvyCheck({ className, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5" // Slightly thicker looks better on curves
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* This path creates the smooth, organic curve */}
      <path d="M5 13c2.5 2 4.5 5 5 7 3-6.5 8-12 12-15" />
    </svg>
  );
}

// Matches Lucide's aesthetic perfectly
export function Icon01({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* The Zero with Inner Dot */}
      <rect x="2" y="5" width="8" height="14" rx="2.5" />
      <circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none" />
      
      {/* The One (With base serif) */}
      <path d="M15 19h6" />
      <path d="M18 19V5" />
      <path d="M15 8l3-3" />
    </svg>
  );
}

export function Icon02({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* The Zero with Inner Dot */}
      <rect x="2" y="5" width="8" height="14" rx="2.5" />
      <circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none" />
      
      {/* The Two */}
      <path d="M14 8a3 3 0 0 1 6 0c0 4-6 7-6 11h6" />
    </svg>
  );
}

export function Icon03({ className }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* The Zero with the Tech Dot */}
      <rect x="2" y="5" width="8" height="14" rx="2.5" />
      <circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none" />
      
      {/* The Masterpiece '3'
        - Uses organic, continuous sweeping arcs.
        - Bottom bowl is mathematically scaled to carry the visual weight.
      */}
      <path d="M 13.5 7.5 a 3.5 3.5 0 0 1 6.5 1 c 0 2.5 -3 4 -3 4 s 3.5 1.5 3.5 4.5 a 4 4 0 0 1 -6.5 2" />
    </svg>
  );
}