"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  src: string;
  href: string;
  name: string;
  note?: string;
  position?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Clean editorial carousel: no text baked into, or laid over, the photography. */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next: number) => {
      if (slides.length === 0) return;
      setActive((next + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 5200);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;
  const total = slides.length;

  return (
    <div
      className="home-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured looks"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="home-slider-frame">
        {slides.map((slide, i) => (
          <Link
            key={`${slide.src}-${i}`}
            href={slide.href}
            className={cn("home-slide", i === active && "home-slide-active")}
            aria-label={slide.name}
            aria-hidden={i !== active}
            tabIndex={i === active ? 0 : -1}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              quality={85}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              sizes="(max-width: 899px) 92vw, 42vw"
              className="hero-in"
              style={{ objectPosition: slide.position }}
            />
          </Link>
        ))}
      </div>

      <div className="home-slider-controls">
        <div className="home-slider-meta">
          <span className="home-slider-count">
            {pad(active + 1)} <span>/ {pad(total)}</span>
          </span>
          <span className="home-slider-progress" aria-hidden="true">
            <span
              key={active}
              className="home-slider-progress-fill"
              style={{ animationPlayState: paused ? "paused" : "running" }}
            />
          </span>
        </div>

        <div className="home-slider-actions">
          <button
            type="button"
            className="home-slider-arrow"
            onClick={() => go(active - 1)}
            aria-label="Previous look"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <div className="home-slider-dots" role="group" aria-label="Choose a look">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={cn("home-slider-dot", i === active && "home-slider-dot-active")}
                onClick={() => go(i)}
                aria-label={`Show look ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="home-slider-arrow"
            onClick={() => go(active + 1)}
            aria-label="Next look"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
