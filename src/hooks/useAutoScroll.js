import { useEffect, useRef, useState } from "react";

export function useAutoScroll(speed, frameMs) {
  const scrollRef = useRef(null);
  const positionRef = useRef(0);
  const [tooltip, setTooltip] = useState(null);
  const isPaused = tooltip !== null;

  useEffect(() => {
    if (isPaused) return;

    const id = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;

      positionRef.current += speed;
      if (positionRef.current >= el.scrollWidth / 2) positionRef.current = 0;
      el.scrollLeft = positionRef.current;
    }, frameMs);

    return () => clearInterval(id);
  }, [isPaused, speed, frameMs]);

  const showTooltip = (event, text, placement) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const above = placement === "top";

    setTooltip({
        text,
        top: window.scrollY + (above ? rect.top - 5 : rect.bottom + 5),
        left: window.scrollX + rect.left,
        transform: above ? "translateY(-100%)" : "none",
    });
  };

  const hideTooltip = () => setTooltip(null);

  return { scrollRef, tooltip, showTooltip, hideTooltip };
}