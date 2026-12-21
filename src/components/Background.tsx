"use client"
import { memo } from 'react';

export const Background = memo(function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none bg-bg print:hidden"
      style={{
        backgroundImage: 'radial-gradient(var(--dot-grid-color) 1.25px, transparent 1.25px)',
        backgroundSize: '20px 20px',
      }}
    />
  );
});
