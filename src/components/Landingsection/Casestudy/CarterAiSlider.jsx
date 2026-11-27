import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Play, Pause } from "lucide-react";

/**
 * Carter AI — agentic campaign-assistant flow.
 *
 * Auto-loads every image dropped into src/assets/carter-ai/ (sorted by
 * filename), so exporting frames named 01…19 (or 01-goal-typed.png, etc.)
 * is all that's needed — no per-file wiring.
 *
 * Autoplay is done accessibly: it pauses on hover/focus, has a visible
 * play/pause toggle, respects prefers-reduced-motion, and the whole thing
 * is keyboard-operable with prev/next + a live counter.
 */

// Eagerly import all exported frames. Vite resolves these at build time.
const modules = import.meta.glob(
  "../../../assets/carter-ai/*.{png,jpg,jpeg,webp}",
  { eager: true }
);

function captionFromPath(path) {
  const file = path.split("/").pop().replace(/\.[^.]+$/, "");
  // Strip a leading order prefix like "01-" / "01_" / "01 "
  const label = file.replace(/^\d+[\s._-]*/, "").replace(/[-_]+/g, " ").trim();
  return label ? label.charAt(0).toUpperCase() + label.slice(1) : null;
}

const AUTOPLAY_MS = 4000;

const CarterAiSlider = () => {
  const slides = useMemo(
    () =>
      Object.keys(modules)
        // Natural/numeric sort so 1,2,…,10,…,15 stay in order (not 1,10,11,2).
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((k) => ({ src: modules[k].default, caption: captionFromPath(k) })),
    []
  );

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!prefersReduced);
  const regionRef = useRef(null);

  const count = slides.length;
  const go = useCallback((n) => setIndex(((n % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  // Autoplay — only when playing, motion is allowed, and there's >1 slide.
  useEffect(() => {
    if (!playing || prefersReduced || count <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, prefersReduced, count]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };

  // Nothing exported yet → render nothing (keeps the case study clean).
  if (count === 0) return null;

  const active = slides[index];

  return (
    <div
      ref={regionRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Carter AI campaign assistant — screen flow"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPlaying(false)}
      onMouseLeave={() => setPlaying(!prefersReduced)}
      onFocus={() => setPlaying(false)}
      className="relative w-full overflow-hidden rounded-[4px] border border-v3-border bg-v3-sunk focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline"
    >
      {/* Stage — full frame visible, never cropped */}
      <div className="relative flex aspect-[1440/860] items-center justify-center bg-v3-sunk">
        {slides.map((s, i) => (
          <img
            key={i}
            src={s.src}
            alt={s.caption ? `Carter AI — ${s.caption}` : `Carter AI campaign assistant, screen ${i + 1} of ${count}`}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            aria-hidden={i !== index}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          />
        ))}
      </div>

      {/* Control bar */}
      <div className="flex items-center gap-[10px] border-t border-v3-border bg-v3-paper px-[14px] py-[10px]">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause autoplay" : "Play autoplay"}
          className="shrink-0 flex size-[36px] items-center justify-center border border-v3-border bg-v3-paper text-v3-text transition-colors hover:border-v3-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline"
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>

        {/* Caption + counter */}
        <div className="flex-1 min-w-0">
          <p className="truncate font-grotesk text-[14px] text-v3-text">
            {active.caption || "Guided campaign setup"}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[12px] tabular-nums text-v3-text-2">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous screen"
            className="flex size-[36px] items-center justify-center border border-v3-border bg-v3-paper text-v3-text transition-colors hover:border-v3-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline font-grotesk text-[18px] leading-none"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next screen"
            className="flex size-[36px] items-center justify-center border border-v3-border bg-v3-paper text-v3-text transition-colors hover:border-v3-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline font-grotesk text-[18px] leading-none"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Progress dots — the visual stays small, but each button carries vertical
          padding so the touch target clears the 24px minimum on mobile. */}
      <div className="flex flex-wrap justify-center gap-0.5 bg-v3-paper px-[14px] pb-[6px]">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to screen ${i + 1}`}
            aria-current={i === index}
            className="group/dot flex items-center justify-center py-3 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline rounded"
          >
            <span
              className={`block h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-v3-text" : "w-1.5 bg-v3-border group-hover/dot:bg-v3-text-3"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default CarterAiSlider;
