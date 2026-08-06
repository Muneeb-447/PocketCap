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