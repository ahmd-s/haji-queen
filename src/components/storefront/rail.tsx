"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useRef, type ReactNode } from "react";

/** A swipeable shelf of products: native scroll-snap, with arrows for mouse users. */
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="rail">
      <ul ref={track} className="rail-track" aria-label={label}>
        {Children.map(children, (child) => (
          <li className="rail-item">{child}</li>
        ))}
      </ul>
      <div className="wrap rail-arrows">
        <button type="button" onClick={() => move(-1)} aria-label={`Scroll ${label} back`}>
          <ArrowLeft className="size-4" strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={`Scroll ${label} forward`}>
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
