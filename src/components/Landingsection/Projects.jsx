import { Link } from "react-router-dom";

import thumbAtlas from "../../assets/pm-v3/thumb-atlas.png";
import thumbCarter from "../../assets/pm-v3/thumb-carter.png";
import thumbPoppins from "../../assets/pm-v3/thumb-poppins.png";
import { SectionHead } from "./pmUi";

/**
 * 01 — Work. Figma node 21:1188.
 *
 * The three posters are exported flat from Figma rather than rebuilt in the
 * DOM. Each is a piece of graphic design — a struck-through "1.5 hrs", a
 * 130-square grid collapsing into six template tiles, a rotated "stopped at
 * v1" stamp — assembled from hundreds of absolutely-positioned rectangles.
 * Rebuilding that would be several hundred lines per card that could only ever
 * be a worse copy, and the text inside them is decorative: every claim is
 * repeated in the real markup underneath, so search and screen readers lose
 * nothing.
 *
 * Exporting costs no quality here. Unlike the product screenshots, these are
 * artwork with no higher-resolution source anywhere else. Exported at 2×.
 */
const CASES = [
  {
    thumb: thumbCarter,
    alt: "Carter — 1.5 hrs struck through and replaced by 30 min; 3× faster to launch a campaign",
    meta: "Carter · B2B SaaS · Agentic AI",
    title: "Fix activation before shipping features",
    result: "1 → 4 clients · launch rate 61% → 81% · 3× faster setup",
    to: "/carter",
  },
  {
    thumb: thumbAtlas,
    alt: "Atlas — 130 bespoke site requests resolved into 6 template archetypes",
    meta: "Atlas · Healthcare · CMS 0→1",
    title: "Six templates, not 130 custom sites",
    result: "+16% bookings · +41% organic · +1 client network",
    to: "/atlas",
  },
  {
    thumb: thumbPoppins,
    alt: "Poppins — a $320 Safe to Spend figure stamped “stopped at v1 · no wedge”",
    meta: "Poppins · Fintech · iOS",
    title: "Deciding not to build",
    result: "Team call to stop at v1, before eng. spend · 3 live prototypes",
    to: "/poppins",
  },
];

const Projects = () => {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      data-testid="projects-section"
      className="scroll-mt-[96px] pt-[64px] lg:pt-[104px]"
    >
      <SectionHead
        index="01"
        label="Work"
        title={<span id="work-heading">Three products, three hard calls.</span>}
        aside="Each case reads as a decision memo: the problem, the call, the trade-off, what moved."
      />

      <div className="mt-[36px] grid gap-[28px] md:grid-cols-2 lg:grid-cols-3">
        {CASES.map(({ thumb, alt, meta, title, result, to }) => (
          <article key={title}>
            {/* The whole card is one link. The design shows the underlined
                "Read the decision memo →" as the affordance, so that stays
                visible — but a reader who clicks the poster should get there
                too, and a single <a> keeps it to one tab stop. */}
            <Link to={to} className="group flex flex-col gap-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline">
              <img
                src={thumb}
                alt={alt}
                width="1200"
                height="750"
                loading="lazy"
                decoding="async"
                className="aspect-[1200/750] w-full object-cover"
              />
              <p className="font-mono text-v3-label uppercase text-v3-text-3">{meta}</p>
              <h3 className="font-grotesk text-v3-h3 text-v3-text">{title}</h3>
              <p className="font-grotesk text-v3-body-s text-v3-text-2">{result}</p>
              <span className="font-grotesk text-[15px] font-medium text-v3-text underline decoration-from-font underline-offset-2 group-hover:decoration-v3-redline">
                Read the decision memo →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
