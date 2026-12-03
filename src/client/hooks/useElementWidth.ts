import { useEffect, useRef, useState } from "react";

// Tracks the rendered width of an element so SVG charts can lay out in
// real pixels (text never gets stretched by a viewBox).
function useElementWidth<T extends HTMLElement>(initialWidth = 720) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(initialWidth);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    setWidth(Math.floor(element.getBoundingClientRect().width));

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, width };
}

export { useElementWidth };
