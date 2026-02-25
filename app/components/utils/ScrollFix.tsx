'use client';

import { useEffect } from 'react';

const ScrollFix = () => {
  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }

    // Re-enable it when leaving
    return () => {
      if (typeof window !== 'undefined') {
        window.history.scrollRestoration = 'auto';
      }
    };
  }, []);

  return null; // This component renders nothing visually
};

export default ScrollFix;