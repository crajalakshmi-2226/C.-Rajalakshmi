import { useEffect, useRef, useState } from 'react';

export function useSectionInView<T extends HTMLElement = HTMLElement>(threshold = 0.12) {
  const sectionRef = useRef<T | null>(null);
  const [inView, setInView] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (inView) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return { sectionRef, inView };
}
