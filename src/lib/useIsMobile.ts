'use client';
import { useState, useEffect } from 'react';

/**
 * Returns true when viewport width is ≤ 480px (mobile breakpoint per spec).
 * SSR-safe: defaults to false on server.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 480px)');
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return isMobile;
}
