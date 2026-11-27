import { Link } from "react-router-dom";

import { Container } from "../pmUi";

/**
 * Shared atoms for the rebuilt case studies — Carter, Atlas, Poppins.
 *
 * The three pages are the same document with different content: a header and
 * a results strip, a 30-second summary, then a memo of rail-and-content
 * sections carrying tables, quotes, metric grids and wide figures.
 *
 * Kept apart from CaseStudyUI.jsx on purpose. That file still dresses
 * Simfluent and GoDiverse, which stay on the old design, so the two sets must
 * not share a definition that one page's redesign could move under the other.
 *
 * Sized in px throughout: the design is specified in px and this project sets
 * `font-size: 14px` on the root, so Tailwind's rem scale is 0.875× here.
 */

/* ── Chrome ─────────────────────────────────────────────────────────── */

/* The memo's own footer. The case studies end on a hairline and two mono
   lines, not the landing page's contact band — the next-case card above it is
   already the call to action. */
export function CaseFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-v3-border">
      <Container className="flex flex-col gap-[8px] py-[24px] font-mono text-[12px] leading-[1.5] text-v3-text-2 sm:flex-row sm:justify-between">
        <p>© {year} Suman Sourabh · sumansourabh9155@gmail.com</p>
        <p>Remote or relocation · 30-day notice</p>
      </Container>
    </footer>
  );
}

/* ── Header ─────────────────────────────────────────────────────────── */

export function CaseHeader({ eyebrow, title, intro, meta }) {
  return (
    <Container className="flex flex-col items-start gap-[24px] pt-[40px] lg:pt-[72px]">
      <p className="font-mono text-v3-label uppercase text-v3-redline-text">{eyebrow}</p>
      {/* 72px is the design's display size; it would be nine words a line on a
          phone, so it steps down rather than reflowing into a wall. */}
      <h1 className="max-w-[960px] font-grotesk text-[38px] font-medium leading-[1.02] tracking-[-1.33px] text-v3-text sm:text-[56px] sm:tracking-[-1.96px] lg:text-v3-display">
        {title}
      </h1>
      <p className="max-w-[820px] font-grotesk text-v3-body-l text-v3-text-2">{intro}</p>
      <ColumnRow items={meta} />
    </Container>
  );
}

/**
 * The hairline-divided column row the design uses for the header meta and the
 * toolkit-style blocks: one strong rule across the top, a hairline between
 * each column, and the first column flush left.
 */
export function ColumnRow({ items, pad = 20, className = "" }) {
  return (
    <div className={`flex w-full flex-col border-t border-v3-border-strong sm:flex-row ${className}`}>
      {items.map(({ k, v }, i) => (
        <div
          key={k}
          className={`flex min-w-px flex-1 flex-col gap-[6px] pb-[18px] pt-[18px] ${
            i === 0 ? "" : "border-t border-v3-border sm:border-l sm:border-t-0"
          }`}
          style={
            i === 0
              ? { paddingRight: pad }
              : { paddingLeft: pad, paddingRight: pad }
          }
        >
          <p className="font-mono text-v3-label uppercase text-v3-text-3">{k}</p>
          <p className="font-grotesk text-v3-body-s text-v3-text">{v}</p>
        </div>
      ))}
    </div>
  );
}

/* ── Results ────────────────────────────────────────────────────────── */

/**
 * The outcome strip: big figures between two strong rules, with the
 * definitions line under it. `definitions` is not decoration — a number
 * without its denominator is a claim, and the design prints the denominators.
 */
export function Results({ items, definitions }) {
  return (
    <Container className="flex flex-col items-start gap-[10px] pt-[36px] lg:pt-[48px]">
      <div className="flex w-full flex-col border-y border-v3-border-strong sm:flex-row">
        {items.map(({ value, label }, i) => (
          <div
            key={label}
            className={`flex min-w-px flex-1 flex-col gap-[6px] py-[22px] ${
              i === 0
                ? "pr-[20px]"
                : "border-t border-v3-border sm:border-l sm:border-t-0 sm:px-[20px]"
            }`}
          >
            <p className="font-grotesk text-v3-metric text-v3-text whitespace-nowrap tabular">
              {value}
            </p>
            <p className="font-grotesk text-v3-body-s text-v3-text-2">{label}</p>
          </div>
        ))}
      </div>
      {definitions && (
        <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">{definitions}</p>
      )}
    </Container>
  );
}

/* ── In 30 seconds ──────────────────────────────────────────────────── */

/**
 * The recruiter's read: four labelled lines in a sunk panel. A description
 * list, because that is exactly what it is — and a screen reader then
 * announces each label with its line instead of eight loose paragraphs.
 *
 * The row whose `accent` is set is "Who decided", which the design cuts in
 * redline: on a product page, who made the call is the point.
 */
export function InThirtySeconds({ rows }) {
  return (
    <Container className="pt-[32px]">
      <dl className="w-full bg-v3-sunk px-[20px] py-[8px] sm:px-[28px]">
        {rows.map(({ k, v, accent }, i) => (
          <div
            key={k}
            className={`flex flex-col gap-[4px] py-[16px] sm:flex-row sm:gap-[24px] ${
              i === rows.length - 1 ? "" : "border-b border-v3-border"
            }`}
          >
            <dt
              className={`font-mono text-v3-label uppercase sm:w-[160px] sm:shrink-0 ${
                accent ? "text-v3-redline-text" : "text-v3-text-3"
              }`}
            >
              {k}
            </dt>
            <dd className="min-w-px flex-1 font-grotesk text-[16px] leading-[1.55] text-v3-text">
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}

/* ── Memo sections ──────────────────────────────────────────────────── */

/**
 * A memo section: the numbered rail on the left, the argument on the right.
 *
 * Below lg the rail sits above the content rather than beside it — a 300px
 * rail plus 900px of content does not fit a phone, and a label that reads
 * "01 — Discovery" belongs with what it labels either way.
 */
export function Section({ index, label, id, children, bare = false }) {
  return (
    <section
      id={id}
      className={`flex scroll-mt-[96px] flex-col gap-[20px] pb-[24px] lg:flex-row lg:gap-[40px] ${
        bare ? "pt-[8px]" : "border-t border-v3-border pt-[32px] lg:pt-[44px]"
      }`}
    >
      <p className="font-mono text-v3-label uppercase text-v3-text-2 lg:w-[300px] lg:shrink-0">
        <span className="text-v3-redline-text">{index}</span>
        {` — ${label}`}
      </p>
      <div className="flex min-w-px flex-1 flex-col items-start gap-[20px]">{children}</div>
    </section>
  );
}

/* The 24px line that opens a sub-decision inside a section. */
export function SubHead({ children }) {
  return (
    <p className="max-w-[840px] font-grotesk text-[21px] font-semibold leading-[1.25] tracking-[-0.21px] text-v3-text sm:text-v3-h3">
      {children}
    </p>
  );
}

/* The 42px statement that opens most memo sections. */
export function Claim({ children, as: As = "h2" }) {
  return (
    <As className="font-grotesk text-[30px] font-medium leading-[1.08] tracking-[-0.75px] text-v3-text sm:text-v3-h2">
      {children}
    </As>
  );
}

export function Body({ children, wide = false }) {
  return (
    <p className={`font-grotesk text-[16px] leading-[1.55] text-v3-text-2 ${wide ? "" : "max-w-[840px]"}`}>
      {children}
    </p>
  );
}

/* A label above a block, in the same mono register as the rail. */
export function Kicker({ children, tone = "default" }) {
  return (
    <p
      className={`font-mono text-v3-label uppercase ${
        tone === "redline" ? "text-v3-redline-text" : "text-v3-text-2"
      }`}
    >
      {children}
    </p>
  );
}

/* "Evidence · 8 advertisers + 5 internal ops · 2 weeks · …" — the provenance
   of the section's claims, as bordered mono chips. */
export function Evidence({ label = "Evidence", items }) {
  return (
    <div className="flex flex-wrap items-center gap-[8px]">
      <p className="font-mono text-v3-label uppercase text-v3-text-2">{label}</p>
      {items.map((c) => (
        <span
          key={c}
          className="border border-v3-border px-[9px] py-[5px] font-mono text-[12.5px] text-v3-text-2"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

/**
 * The memo's tables. A real <table> with a <caption> and scoped headers when
 * `head` is given: these are tabular arguments (option/upside/cost,
 * metric/before/after/change) and a screen-reader user should be able to move
 * through them by column rather than hear a stream of fragments.
 *
 * Below sm the header row is hidden and each row becomes a stacked block with
 * its own labels — three or four 15px columns in 390px would be two words a
 * line.
 */
export function Table({ caption, head, rows, firstWidth = 250 }) {
  return (
    <table className="w-full border-collapse border-t border-v3-border-strong text-left">
      {caption && <caption className="sr-only">{caption}</caption>}
      {head && (
        <thead className="hidden sm:table-header-group">
          <tr className="border-b border-v3-border">
            {head.map((h, i) => (
              <th
                key={h}
                scope="col"
                className="py-[12px] pr-[24px] font-mono text-v3-label uppercase text-v3-text-3"
                style={i === 0 ? { width: firstWidth } : undefined}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map((cells) => (
          <tr
            key={String(cells[0])}
            className="block border-b border-v3-border py-[15px] align-baseline sm:table-row sm:py-0"
          >
            {cells.map((cell, i) => (
              <td
                key={i}
                data-label={head?.[i]}
                className={
                  i === 0
                    ? "block font-grotesk text-[16px] font-semibold leading-[1.4] text-v3-text sm:table-cell sm:py-[15px] sm:pr-[24px]"
                    : "block font-grotesk text-[15px] leading-[1.5] text-v3-text-2 sm:table-cell sm:py-[15px] sm:pr-[24px] " +
                      // On a phone the hidden header has to come back, or the
                      // second and third values read as unlabelled sentences.
                      (head
                        ? "before:mt-[8px] before:block before:font-mono before:text-[11px] before:uppercase before:tracking-[0.44px] before:text-v3-text-3 before:content-[attr(data-label)] sm:before:hidden"
                        : "mt-[4px] sm:mt-0")
                }
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* The redline-ruled pull quote. `who` prints the attribution when the line is
   someone else's words rather than the memo's own conclusion. */
export function Quote({ children, who }) {
  return (
    <figure className="w-full border-l-2 border-v3-redline py-[4px] pl-[20px]">
      <blockquote className="font-grotesk text-[20px] font-semibold leading-[1.25] tracking-[-0.2px] text-v3-text sm:text-v3-h3">
        {children}
      </blockquote>
      {who && (
        <figcaption className="mt-[8px] font-mono text-[12px] text-v3-text-2">{who}</figcaption>
      )}
    </figure>
  );
}

/**
 * The hairline grid of small claims: a bold line, a body, and sometimes a
 * third line carrying the proof. Three or four across at lg, stacked below.
 */
export function Grid({ items, className = "" }) {
  return (
    <div className={`flex w-full flex-col border-t border-v3-border-strong sm:flex-row ${className}`}>
      {items.map(({ n, k, v, note }, i) => (
        <div
          key={k}
          className={`flex min-w-px flex-1 flex-col gap-[6px] pb-[16px] pt-[16px] ${
            i === 0
              ? "sm:pr-[17px]"
              : "border-t border-v3-border sm:border-l sm:border-t-0 sm:px-[17px]"
          }`}
        >
          {n && <p className="font-mono text-v3-label uppercase text-v3-redline-text">{n}</p>}
          <p className="font-grotesk text-v3-h3 text-v3-text">{k}</p>
          <p className="font-grotesk text-v3-body-s text-v3-text-2">{v}</p>
          {note && (
            <p className="font-mono text-[12px] leading-[1.45] text-v3-redline-text">{note}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/* The same grid with the figure at metric size — "12 → 1", "4.6/5". */
export function MetricGrid({ items }) {
  return (
    <div className="flex w-full flex-col border-t border-v3-border-strong sm:flex-row">
      {items.map(({ value, label }, i) => (
        <div
          key={label}
          className={`flex min-w-px flex-1 flex-col gap-[6px] pb-[16px] pt-[14px] ${
            i === 0
              ? "sm:pr-[17px]"
              : "border-t border-v3-border sm:border-l sm:border-t-0 sm:px-[17px]"
          }`}
        >
          <p className="font-grotesk text-[34px] font-medium leading-[1.05] tracking-[-1.19px] text-v3-text whitespace-nowrap tabular">
            {value}
          </p>
          <p className="font-grotesk text-v3-body-s text-v3-text-2">{label}</p>
        </div>
      ))}
    </div>
  );
}

/* RICE, drawn as four letter-and-value cells. */
export function ScoreRow({ items }) {
  return (
    <div className="flex w-full flex-col border border-v3-border sm:flex-row">
      {items.map(({ letter, k, v }, i) => (
        <div
          key={k}
          className={`flex min-w-px flex-1 flex-col gap-[8px] p-[20px] ${
            i === 0 ? "" : "border-t border-v3-border sm:border-l sm:border-t-0"
          }`}
        >
          <p className="flex items-baseline gap-[10px]">
            <span className="font-grotesk text-[26px] font-medium leading-none text-v3-redline-text">
              {letter}
            </span>
            <span className="font-mono text-v3-label uppercase text-v3-text-2">{k}</span>
          </p>
          <p className="font-grotesk text-[22px] font-medium leading-[1.2] tracking-[-0.22px] text-v3-text">
            {v}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ── Figures ────────────────────────────────────────────────────────── */

/* A full-width plate with its caption under it. `label` prints a mono kicker
   above, which the before/after plates use. */
export function Plate({ src, alt, caption, label, width, height, className = "", eager = false }) {
  return (
    <Container className={className}>
      {label && <p className="mb-[10px] font-mono text-v3-label uppercase text-v3-text-2">{label}</p>}
      <figure className="flex flex-col gap-[10px]">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="w-full rounded-[4px] border border-v3-border bg-v3-sunk object-cover"
        />
        {caption && (
          <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
            {caption}
          </figcaption>
        )}
      </figure>
    </Container>
  );
}

/* The same plate inside a memo section, where it is already in the content
   column and must not re-open its own container. */
export function InlinePlate({ src, alt, caption, width, height, className = "" }) {
  return (
    <figure className={`flex w-full flex-col gap-[10px] ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="w-full rounded-[4px] border border-v3-border bg-v3-sunk object-cover"
      />
      {caption && (
        <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * The sunk panel that carries a single finding — the insight a section turns
 * on, set apart from the argument around it.
 */
export function Callout({ label, children }) {
  return (
    <div className="flex w-full flex-col gap-[6px] bg-v3-sunk px-[20px] py-[16px]">
      <p className="font-mono text-v3-label uppercase text-v3-text-3">{label}</p>
      <p className="font-grotesk text-[16px] leading-[1.55] text-v3-text">{children}</p>
    </div>
  );
}

/* Two plates side by side, each with its own title, caption and mono note. */
export function PairRow({ items }) {
  return (
    <div className="flex w-full flex-col gap-[24px] sm:flex-row sm:gap-[24px]">
      {items.map(({ src, alt, k, v, note }) => (
        <figure key={k} className="flex min-w-px flex-1 flex-col gap-[10px]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[4px] border border-v3-border bg-v3-sunk object-cover"
          />
          <figcaption className="flex flex-col gap-[6px]">
            <span className="font-grotesk text-v3-h3 text-v3-text">{k}</span>
            <span className="font-grotesk text-v3-body-s text-v3-text-2">{v}</span>
            {note && (
              <span className="font-mono text-[12px] leading-[1.45] text-v3-redline-text">
                {note}
              </span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * A message quoted from Slack, drawn as Slack draws it.
 *
 * The chrome is the point: a screenshot of praise is unverifiable either way,
 * but rebuilding it as text keeps it selectable, searchable and legible at any
 * zoom, and lets the caption say plainly who said it and who else was tagged.
 */
export function SlackQuote({ who, via = "via Slack", tags = [], note, children }) {
  return (
    <figure className="flex w-full flex-col gap-[10px]">
      <blockquote className="flex flex-col gap-[14px] rounded-[8px] bg-[#1a1d21] px-[20px] py-[20px] sm:px-[28px] sm:py-[24px]">
        <div className="flex flex-wrap items-center gap-[10px]">
          <span aria-hidden="true" className="size-[28px] shrink-0 rounded-full bg-[#5b2a63]" />
          <span className="font-grotesk text-[15px] font-semibold text-[#e8e8e8]">{who}</span>
          <span className="font-mono text-[12px] text-[#9a9b9e]">{via}</span>
        </div>
        <p className="font-grotesk text-[17px] leading-[1.5] text-[#d1d2d3] sm:text-[19px]">
          {children}
        </p>
        {tags.length > 0 && (
          <p className="flex flex-wrap items-center gap-[8px]">
            {tags.map(({ label, fg, bg }) => (
              <span
                key={label}
                className="rounded-[4px] px-[6px] py-[2px] font-grotesk text-[15px] font-medium sm:text-[17px]"
                style={{ color: fg, backgroundColor: bg }}
              >
                {label}
              </span>
            ))}
          </p>
        )}
      </blockquote>
      {note && (
        <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
          {note}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * A phone screen on a sunk plate, with the decision it illustrates underneath.
 *
 * The phone keeps its own aspect ratio rather than being boxed to a fixed
 * height: these are real screenshots at device resolution, and letterboxing
 * them to the design's 400px frame would crop the bottom of the flow.
 */
export function DeviceCard({ src, alt, k, v, note }) {
  return (
    <figure className="flex min-w-px flex-1 flex-col gap-[14px]">
      <div className="flex justify-center rounded-[4px] bg-v3-sunk px-[20px] pt-[16px]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-[178px] max-w-full rounded-t-[14px] border border-v3-border border-b-0 object-cover object-top"
          style={{ aspectRatio: "178 / 386" }}
        />
      </div>
      <figcaption className="flex flex-col gap-[6px]">
        <span className="font-grotesk text-v3-h3 text-v3-text">{k}</span>
        <span className="font-grotesk text-v3-body-s text-v3-text-2">{v}</span>
        {note && (
          <span className="font-mono text-[12px] leading-[1.45] text-v3-redline-text">{note}</span>
        )}
      </figcaption>
    </figure>
  );
}

/* A grid of plates with mono captions — whiteboards, flow diagrams, anything
   where the picture is the content and the caption only names it. */
export function FigureGrid({ items, cols = 4, className = "" }) {
  const grid =
    cols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  return (
    <div className={`grid w-full gap-[12px] ${grid} ${className}`}>
      {items.map(({ src, alt, caption }) => (
        <figure key={caption} className="flex flex-col gap-[8px]">
          <img
            src={src}
            alt={alt || caption}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[4px] border border-v3-border bg-v3-sunk object-cover"
          />
          <figcaption className="font-mono text-[12px] leading-[1.45] text-v3-text-2">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── Next case ──────────────────────────────────────────────────────── */

export function NextCase({ eyebrow, title, to, thumb, thumbAlt }) {
  return (
    <Container className="pt-[56px] lg:pt-[72px]">
      <Link
        to={to}
        className="group flex flex-col items-start gap-[24px] border-t border-v3-border-strong pt-[32px] lg:flex-row lg:items-center lg:gap-[120px]"
      >
        <div className="flex max-w-[640px] flex-col gap-[14px]">
          <p className="font-mono text-v3-label uppercase text-v3-text-2">{eyebrow}</p>
          <p className="font-grotesk text-[30px] font-medium leading-[1.08] tracking-[-0.75px] text-v3-text sm:text-v3-h2">
            {title}
          </p>
          <p className="font-grotesk text-[16px] font-medium text-v3-text underline decoration-from-font underline-offset-4 group-hover:decoration-v3-redline">
            Read the decision memo →
          </p>
        </div>
        <img
          src={thumb}
          alt={thumbAlt}
          loading="lazy"
          decoding="async"
          className="w-full rounded-[4px] border border-v3-border object-cover lg:w-[480px] lg:shrink-0"
          style={{ aspectRatio: "480 / 300" }}
        />
      </Link>
    </Container>
  );
}
