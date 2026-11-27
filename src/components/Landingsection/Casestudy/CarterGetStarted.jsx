import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * Carter — the Get Started flow a new advertiser walks through.
 *
 * Figma node 17:1022, "Context carousel · Get Started": a mono label and a
 * 42px claim on the left, the counter and two square arrows on the right, then
 * a strip of screens that runs off the page edge.
 *
 * The stage is a fixed-height strip that scrolls sideways, so every frame
 * renders at the same height and keeps its own width — a tall screen is simply
 * narrow. Cross-fading inside a fixed 16:9 frame would letterboard a long
 * scrolling screen down to a sliver.
 *
 * Drop images into src/assets/carter-getstarted/ named 1, 2, 2.1 … and they
 * appear in order; see that folder's README.
 */

const modules = import.meta.glob(
    "../../../assets/carter-getstarted/*.{png,jpg,jpeg,webp}",
    { eager: true }
);

/**
 * Filenames carry the step, and steps have sub-steps: 1, 2, 2.1 … 2.8, 3, 4.1 …
 * A plain string sort (even a numeric-aware one) puts "2.png" after "2.8.png",
 * so the parts are parsed and compared as numbers.
 */
function stepParts(path) {
    const file = path.split("/").pop().replace(/\.[^.]+$/, "");
    const m = file.match(/^\d+(?:\.\d+)*/);
    return m ? m[0].split(".").map(Number) : [];
}

function compareSteps(a, b) {
    const A = stepParts(a);
    const B = stepParts(b);
    for (let i = 0; i < Math.max(A.length, B.length); i++) {
        // A missing segment sorts first, so step 2 precedes step 2.1.
        const x = A[i] ?? -1;
        const y = B[i] ?? -1;
        if (x !== y) return x - y;
    }
    return 0;
}

function stepLabel(path) {
    const parts = stepParts(path);
    return parts.length ? parts.join(".") : null;
}

function captionFromPath(path) {
    const file = path.split("/").pop().replace(/\.[^.]+$/, "");
    const label = file
        .replace(/^\d+(?:\.\d+)*[\s._-]*/, "")
        .replace(/[-_]+/g, " ")
        .trim();
    return label ? label.charAt(0).toUpperCase() + label.slice(1) : null;
}

/* The 44×44 squares the design draws, not circles with chevron glyphs — the
   arrow is set in the page's own type, so it matches the "→" used in the
   memo's links. */
function Arrow({ dir, onClick, disabled, label }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            className="flex size-[44px] items-center justify-center border border-v3-border font-grotesk text-[22px] leading-none text-v3-text transition-colors enabled:hover:border-v3-border-strong disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline"
        >
            <span aria-hidden="true">{dir === "prev" ? "←" : "→"}</span>
        </button>
    );
}

const CarterGetStarted = () => {
    const slides = useMemo(
        () =>
            Object.keys(modules)
                .sort(compareSteps)
                .map((k) => ({
                    src: modules[k].default,
                    step: stepLabel(k),
                    caption: captionFromPath(k),
                })),
        []
    );

    const trackRef = useRef(null);
    const [index, setIndex] = useState(0);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const count = slides.length;
    const active = slides[index] || {};

    /**
     * Recomputes the active frame and the edge states. Also runs on image load:
     * each frame is zero-width until it decodes, so measuring only on mount
     * would leave the arrows disabled and the counter stuck on 1.
     */
    const sync = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        const start = el.scrollLeft <= 1;
        const end = el.scrollLeft >= max - 1;
        setAtStart(start);
        setAtEnd(end);

        // At max scroll the last frame can never reach the left edge, so
        // nearest-edge matching would stick one short of the end.
        if (end) {
            setIndex(el.children.length - 1);
            return;
        }

        // Measure against the track's own box. offsetLeft is relative to the
        // positioned shell, not the scroller, so it reads ~14px off and the
        // active frame never changes.
        const trackLeft = el.getBoundingClientRect().left;
        let best = 0;
        let bestDist = Infinity;
        [...el.children].forEach((f, i) => {
            const d = Math.abs(f.getBoundingClientRect().left - trackLeft);
            if (d < bestDist) {
                bestDist = d;
                best = i;
            }
        });
        setIndex(best);
    }, []);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        sync();
        el.addEventListener("scroll", sync, { passive: true });
        window.addEventListener("resize", sync);
        return () => {
            el.removeEventListener("scroll", sync);
            window.removeEventListener("resize", sync);
        };
    }, [sync, count]);

    /**
     * Let the browser do the positioning. Computing a scroll offset by hand and
     * then letting scroll-snap correct it races badly — the first click lands
     * nowhere and prev can travel forwards. scrollIntoView lands on the snap
     * point directly; block:"nearest" keeps it from scrolling the page.
     */
    const go = useCallback((i) => {
        const el = trackRef.current;
        if (!el) return;
        const target = el.children[Math.min(count - 1, Math.max(0, i))];
        if (!target) return;
        target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            inline: "start",
            block: "nearest",
        });
    }, [count]);

    if (count === 0) return null;

    return (
        <section aria-labelledby="carter-getstarted-heading" className="pt-[48px] lg:pt-[72px]">
            <div className="mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0">
                <div className="flex flex-col items-start justify-between gap-[20px] lg:flex-row lg:items-end">
                    <div className="flex max-w-[760px] flex-col gap-[10px]">
                        <p className="font-mono text-v3-label uppercase text-v3-text-2">
                            The product, first
                        </p>
                        <h2
                            id="carter-getstarted-heading"
                            className="font-grotesk text-[30px] font-medium leading-[1.08] tracking-[-0.75px] text-v3-text sm:text-v3-h2"
                        >
                            What a new advertiser sees on the way to a first live campaign.
                        </h2>
                    </div>

                    <div className="flex shrink-0 items-center gap-[8px]">
                        <span className="mr-[8px] font-mono text-[12px] tabular-nums text-v3-text-2">
                            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                        </span>
                        <Arrow dir="prev" onClick={() => go(index - 1)} disabled={atStart} label="Previous screen" />
                        <Arrow dir="next" onClick={() => go(index + 1)} disabled={atEnd} label="Next screen" />
                    </div>
                </div>
            </div>

            {/* The track starts on the page column and runs off the right edge,
                exactly as drawn — the strip reads as continuing rather than
                ending at a border. */}
            <div className="mt-[20px] pl-[20px] md:pl-[32px] lg:pl-[max(0px,calc((100vw-1240px)/2))]">
                <div
                    ref={trackRef}
                    role="group"
                    aria-label="Carter Get Started flow — scroll sideways to see each screen"
                    tabIndex={0}
                    className="carter-gs-track flex snap-x snap-mandatory gap-[16px] overflow-x-auto overflow-y-hidden pb-[16px] pr-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline focus-visible:ring-inset"
                >
                    {slides.map((s, i) => (
                        <div
                            key={s.src}
                            className="h-[clamp(280px,46vh,410px)] shrink-0 snap-start overflow-hidden rounded-[4px] border border-v3-border bg-v3-sunk"
                        >
                            <img
                                src={s.src}
                                alt={
                                    s.caption
                                        ? `Carter Get Started — ${s.caption}`
                                        : `Carter Get Started, step ${s.step || i + 1} of ${count}`
                                }
                                // Every frame loads up front, deliberately. Frames are
                                // sized by their image, so a late-loading one shifts
                                // everything to its right — which breaks an in-flight
                                // scroll and sends the arrows and counter to the wrong
                                // slide. The whole optimized set is ~1.5MB, so the
                                // stable layout is worth more than the deferral.
                                loading="eager"
                                decoding="async"
                                onLoad={sync}
                                className="h-full w-auto max-w-none object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0">
                <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
                    {active.step ? `Step ${active.step}. ` : ""}
                    {count} screens in the full flow; the strip scrolls sideways through all of them.
                </p>
            </div>

            <style>{`
                .carter-gs-track { scrollbar-width: thin; scrollbar-color: rgba(14,14,16,0.2) transparent; }
                .carter-gs-track::-webkit-scrollbar { height: 8px; }
                .carter-gs-track::-webkit-scrollbar-track { background: transparent; }
                .carter-gs-track::-webkit-scrollbar-thumb {
                    background-color: rgba(14,14,16,0.2);
                    border-radius: 999px;
                }
                .carter-gs-track::-webkit-scrollbar-thumb:hover { background-color: rgba(255,77,0,0.45); }
            `}</style>
        </section>
    );
};

export default CarterGetStarted;
