import { useEffect, useState, RefObject } from "react";

export function useScrollAnimation(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref: RefObject<any>,
  threshold = 0.15
): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [ref, threshold]);

  return isVisible;
}
