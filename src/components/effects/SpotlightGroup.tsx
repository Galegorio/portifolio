"use client";

import { useRef, type ReactNode } from "react";

type SpotlightGroupProps = { children: ReactNode; className?: string };

/**
 * One pointer listener for a group of `.spotlight-card` elements. Writes the cursor
 * position as CSS variables on the hovered card — no React re-renders.
 */
export function SpotlightGroup({ children, className }: SpotlightGroupProps) {
  const active = useRef<HTMLElement | null>(null);
  const frame = useRef<number | null>(null);

  function clear() {
    active.current?.removeAttribute("data-spot-active");
    active.current = null;
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const card = (event.target as HTMLElement).closest<HTMLElement>(".spotlight-card");
    const { clientX, clientY } = event;

    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (card !== active.current) clear();
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${clientY - rect.top}px`);
      card.setAttribute("data-spot-active", "");
      active.current = card;
    });
  }

  return (
    <div className={className} onPointerMove={onPointerMove} onPointerLeave={clear}>
      {children}
    </div>
  );
}
