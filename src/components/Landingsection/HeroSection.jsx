import portrait from "../../assets/Img/suman-hero.jpg";
import { Button, Eyebrow } from "./pmUi";

/**
 * Home hero — Figma 21:1143 (desktop), 48:3215 (390).
 *
 * The portrait is drawn as a Figma selection box: a 1px redline rule around
 * the image, four 7×7 white handles on its corners, two redline tags. It is
 * the design's central joke — a designer's canvas furniture framing the
 * person — so the handles are real elements rather than a baked-in image, and
 * stay crisp at any zoom.
 *
 * The photo is the one already in the repo, not the Figma export: same crop,
 * but the local file is the full-resolution original rather than a re-encode
 * of a Figma render.
 */
const CREDENTIALS = [
  { label: "Now", value: "Product Designer, Shyftlabs" },
  { label: "Before", value: "Raikar · GoDiverse · Kraftbase" },
  { label: "Founder", value: "D2C brand, profitable month 1" },
  { label: "B.Tech", value: "CSE, Machine Learning" },
];

const PROOF = [
  {
    value: "61→81%",
    name: "Campaign launch rate",
    note: "Paused the roadmap two sprints to fix activation first.",
  },
  {
    value: "3×",
    name: "Faster campaign setup",
    note: "AI drafts the campaign; a human approves every section.",
  },
  {
    value: "12 → 1",
    name: "Workflows unified",
    note: "Made the case to expand Carter across every network.",
  },
  {
    value: "1 → 4",
    name: "Carter clients",
    note: "The platform grew from 1 client to 4 across the redesign and expansion.",
  },
];

/* Offsets are -4px so a 7px square straddles the 1px rule, which is how Figma
   draws a selection handle. */
function Handles() {
  const handle = "absolute size-[7px] border border-v3-redline bg-v3-paper";
  return (
    <>
      <span aria-hidden="true" className={`${handle} -left-[4px] -top-[4px]`} />
      <span aria-hidden="true" className={`${handle} -right-[4px] -top-[4px]`} />
      <span aria-hidden="true" className={`${handle} -bottom-[4px] -left-[4px]`} />
      <span aria-hidden="true" className={`${handle} -bottom-[4px] -right-[4px]`} />
    </>
  );
}

const HeroSection = () => {
  return (
    <section
      aria-label="Introduction"
      data-testid="hero-section"
      className="flex flex-col gap-[40px] pt-[48px] lg:gap-[56px] lg:pt-[72px]"
    >
      <div className="flex flex-col items-start justify-between gap-[48px] lg:flex-row lg:items-center lg:gap-[40px]">

        <div className="flex w-full flex-col items-start gap-[24px] lg:w-[820px]">
          <Eyebrow>Open to Product Manager roles — B2B SaaS · AI</Eyebrow>

          {/* 72px at 1440, stepped down for the narrower artboards. The design
              caps the measure at 800px so the breaks land where drawn. */}
          <h1 className="max-w-[800px] font-grotesk text-[40px] font-medium leading-[1.02] tracking-[-1.4px] text-v3-text sm:text-[56px] sm:tracking-[-1.96px] lg:text-v3-display">
            I decide what&rsquo;s worth building &mdash; and I can design it, too.
          </h1>

          <p className="max-w-[680px] font-grotesk text-[17px] leading-[1.5] text-v3-text-2 lg:text-v3-body-l">
            2.5 years making product calls from the design seat at Shyftlabs: I
            paused a roadmap to fix activation, expanded a DSP across 12
            networks, shipped an agentic AI assistant, and took a 130-clinic CMS
            from 0 to 1. CS + ML engineer by training.
          </p>

          <div className="flex flex-wrap items-start gap-[12px]">
            <Button href="#work">See the work ↓</Button>
            <Button
              variant="secondary"
              href="/Suman_Sourabh_Product_Designer_Resume.pdf"
              download
            >
              Résumé (PDF)
            </Button>
          </div>

          {/* Mono credential strip: label in the Medium cut a tone lighter,
              value in Regular, so each pair reads as one line not two columns. */}
          <dl className="flex w-full flex-wrap gap-x-[22px] gap-y-[6px] font-mono text-[12.5px] text-v3-text-2">
            {CREDENTIALS.map(({ label, value }) => (
              <div key={label} className="flex gap-[8px] whitespace-nowrap">
                <dt className="font-medium text-v3-text-3">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-[280px] shrink-0 pb-[20px] pt-[28px] sm:w-[340px] lg:mx-0">
          <div className="relative border border-v3-redline">
            <img
              src={portrait}
              width="1275"
              height="1400"
              alt="Suman Sourabh"
              className="block aspect-[340/373] w-full object-cover"
            />
            <Handles />

            <span className="absolute -top-[28px] left-0 bg-v3-redline px-[7px] py-[3px] font-mono text-[11px] text-v3-paper">
              suman.sourabh
            </span>
            <span className="absolute -bottom-[20px] left-[110px] whitespace-nowrap bg-v3-redline px-[7px] py-[3px] font-mono text-[11px] text-v3-paper">
              Design → Product
            </span>
          </div>
        </div>
      </div>

      {/* Proof strip. Rules top and bottom are the strong ink; the dividers
          between cells are the hairline — two different borders, as drawn. */}
      <div className="flex flex-col border-y border-v3-border-strong sm:flex-row">
        {PROOF.map(({ value, name, note }, i) => (
          <div
            key={name}
            className={`flex min-w-px flex-1 flex-col gap-[6px] ${
              i === 0
                ? "py-[24px] pr-[24px]"
                : "border-t border-v3-border py-[24px] pr-[24px] sm:border-l sm:border-t-0 sm:pl-[24px]"
            }`}
          >
            <p className="font-grotesk text-v3-metric text-v3-text tabular">{value}</p>
            <p className="font-grotesk text-v3-h4 text-v3-text">{name}</p>
            <p className="font-grotesk text-v3-body-s text-v3-text-2">{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
