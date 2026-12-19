"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

interface UseRevealOptions {
  /** Portion of the element that must be visible, 0–1. */
  threshold?: number;
  rootMargin?: string;
}

/** Reports `true` once the element scrolls into view (fires only once). */
export function useReveal<T extends Element>({
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
}: UseRevealOptions = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      // Very old browsers: show everything immediately.
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, visible];
}
