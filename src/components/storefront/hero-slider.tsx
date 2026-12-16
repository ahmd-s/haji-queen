"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  src: string;
  href: string;
  name: string;
  note?: string;
  colour?: string;
  /** Swatch of the garment on show; tints the campaign panel. */
  hex?: string;
  position?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Campaign spread: the brand copy, the look on show, and a glimpse of the next
 * one. The panel takes its colour from the garment. Auto-advance is driven by
 * the progress bar's own animation, so pausing it pauses the slider, and reduced
 * motion (no animation) means no auto-advance.
 */
export function HeroSlider({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [{ active, previous }, setFrame] = useState({ active: 0, previous: -1 });
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const total = slides.length;
  const go = (next: number) =>
    setFrame((f) => ({ active: (next + total) % total, previous: f.active }));

  const slide = slides[active];
  const upcoming = slides[(active + 1) % total];
  const tone = slide?.hex ? `color-mix(in oklab, ${slide.hex} 36%, #1a120d)` : "#2a201a";

  return (
    <div
      className="hero"
      style={{ "--tone": tone } as CSSProperties}
      data-paused={held || stopped}
    >
      <div className="hero-panel">
        <div className="hero-copy">{children}</div>

        {slide && (
          <div
            className="hero-foot intro-enter"
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocusCapture={() => setHeld(true)}
            onBlurCapture={() => setHeld(false)}
          >
            <Link href={slide.href} className="hero-caption" key={active}>
              <span className="hero-caption-name">{slide.name}</span>
              <span className="price hero-caption-note">
                {[slide.colour, slide.note].filter(Boolean).join(" · ")}
              </span>
              <span className="hero-caption-shop">
                Shop this look <ArrowRight className="size-3.5" strokeWidth={1.6} />
              </span>
            </Link>

            {total > 1 && (
              <div className="hero-controls">
                <span className="price hero-count">
                  {pad(active + 1)} / {pad(total)}
                </span>
                <div className="hero-bars" role="group" aria-label="Choose a look">
                  {slides.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      className="hero-bar"
                      onClick={() => go(i)}
                      aria-label={`Show look ${i + 1}: ${s.name}`}
                      aria-current={i === active ? "true" : undefined}
                      data-done={i < active}
                    >
                      <span
                        onAnimationEnd={i === active ? () => go(active + 1) : undefined}
                      />
                    </button>
                  ))}
                </div>
                <button type="button" className="hero-btn" onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Play slideshow" : "Pause slideshow"}>
                  {stopped ? <Play className="size-3.5" strokeWidth={1.5} /> : <Pause className="size-3.5" strokeWidth={1.5} />}
                </button>
                <button type="button" className="hero-btn" onClick={() => go(active - 1)} aria-label="Previous look">
                  <ArrowLeft className="size-4" strokeWidth={1.5} />
                </button>
                <button type="button" className="hero-btn" onClick={() => go(active + 1)} aria-label="Next look">
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {slide && (
        <div
          className="hero-stage intro-photos"
          role="group"
          aria-roledescription="carousel"
          aria-label="Featured looks"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onPointerDown={(e) => {
            startX.current = e.clientX;
            swiped.current = false;
          }}
          onPointerUp={(e) => {
            const dx = startX.current === null ? 0 : e.clientX - startX.current;
            startX.current = null;
            if (total < 2 || Math.abs(dx) < 40) return;
            swiped.current = true;
            go(active + (dx < 0 ? 1 : -1));
          }}
          onClickCapture={(e) => {
            if (swiped.current) e.preventDefault();
            swiped.current = false;
          }}
        >
          {slides.map((s, i) => (
            <Link
              key={s.src}
              href={s.href}
              className="hero-slide"
              data-state={i === active ? "active" : i === previous ? "previous" : "idle"}
              aria-label={`${s.name}${s.colour ? ` in ${s.colour}` : ""}`}
              aria-hidden={i !== active}
              tabIndex={i === active ? 0 : -1}
              draggable={false}
            >
              <Image
                src={s.src}
                alt=""
                fill
                quality={85}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(max-width: 899px) 100vw, 40vw"
                className={cn(i === 0 && "hero-in")}
                style={{ objectPosition: s.position }}
                draggable={false}
              />
            </Link>
          ))}
        </div>
      )}

      {total > 1 && (
        <button type="button" className="hero-next intro-photos" onClick={() => go(active + 1)} aria-label={`Next look: ${upcoming.name}`}>
          <Image
            key={upcoming.src}
            src={upcoming.src}
            alt=""
            fill
            sizes="(max-width: 899px) 1px, 18vw"
            className="fade-in"
            style={{ objectPosition: upcoming.position ?? "50% 20%" }}
          />
          <span>Next</span>
        </button>
      )}
    </div>
  );
}
