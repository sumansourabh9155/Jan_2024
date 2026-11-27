import { Container } from "../pmUi";

/**
 * Carter — the media-plan pipeline, Figma node 30:990.
 *
 * Built as real boxes rather than exported as a picture: the diagram is text
 * with rules around it, so as markup it stays searchable, selectable, legible
 * at any zoom, and readable by a screen reader in order. An export would be a
 * 1240px raster of the same words.
 *
 * Stage 2 is the inverted card on purpose — it is the argument of the whole
 * section (the agent shows its working), and the design cuts it out of the row
 * so the eye lands there first.
 */
const WAYS_IN = [
  { k: "Build with agent", v: "Describe the plan in plain language" },
  { k: "Upload a file", v: "CSV or XLSX, then confirm the structure" },
  { k: "Import", v: "Salesforce or Monday.com" },
];

const STAGES = [
  {
    n: "1",
    k: "Describe",
    v: "Objective, budget, timing, channels and audience, from the brief.",
  },
  {
    n: "2",
    k: "Validate",
    v: "Carter shows what it understood. Each input is Deduced, Confirmed or Needs you.",
    inverse: true,
    states: [
      { label: "Deduced", dot: "#4d8dff" },
      { label: "Confirmed", dot: "#1fa971" },
      { label: "Needs you", dot: "#ff6a2b" },
    ],
  },
  {
    n: "3",
    k: "Build",
    v: "Unified campaigns and ad items, with the budget split across channels.",
  },
  {
    n: "4",
    k: "Review & publish",
    v: "Approve campaigns and ad items, then send for approval.",
  },
];

const CarterMediaPlanDiagram = () => (
  <Container className="pb-[24px]">
    <figure className="flex flex-col gap-[12px]">
      <div className="flex w-full flex-col items-stretch gap-[20px] bg-v3-sunk p-[20px] lg:flex-row lg:items-center lg:p-[32px]">
        <div className="flex flex-col gap-[10px] lg:w-[240px] lg:shrink-0">
          <p className="font-mono text-v3-label uppercase text-v3-text-3">Three ways in</p>
          {WAYS_IN.map(({ k, v }) => (
            <div
              key={k}
              className="flex flex-col gap-[4px] rounded-[4px] border border-v3-border bg-v3-paper px-[14px] py-[12px]"
            >
              <p className="font-grotesk text-[15px] font-semibold text-v3-text">{k}</p>
              <p className="font-grotesk text-v3-body-s text-v3-text-2">{v}</p>
            </div>
          ))}
        </div>

        {/* Points down when the diagram stacks, across when it is a row. */}
        <p
          aria-hidden="true"
          className="shrink-0 text-center font-grotesk text-[28px] leading-none text-v3-redline"
        >
          <span className="lg:hidden">↓</span>
          <span className="hidden lg:inline">→</span>
        </p>

        <ol className="flex min-w-px flex-1 flex-col gap-[10px] sm:grid sm:grid-cols-2 lg:flex lg:flex-row">
          {STAGES.map(({ n, k, v, inverse, states }) => (
            <li
              key={k}
              className={`flex min-w-px flex-1 flex-col gap-[8px] rounded-[4px] border px-[14px] py-[16px] ${
                inverse
                  ? "border-v3-inverse bg-v3-inverse"
                  : "border-v3-border bg-v3-paper"
              }`}
            >
              <p
                className={`font-mono text-[13px] font-semibold ${
                  inverse ? "text-v3-redline-on-dark" : "text-v3-redline-text"
                }`}
              >
                {n}
              </p>
              <p
                className={`font-grotesk text-[17px] font-semibold ${
                  inverse ? "text-v3-on-inverse" : "text-v3-text"
                }`}
              >
                {k}
              </p>
              <p
                className={`font-grotesk text-[13.5px] leading-[1.45] ${
                  inverse ? "text-v3-on-inverse-muted" : "text-v3-text-2"
                }`}
              >
                {v}
              </p>
              {states && (
                <ul className="mt-[2px] flex flex-col gap-[6px]">
                  {states.map(({ label, dot }) => (
                    <li key={label} className="flex items-center gap-[8px]">
                      <span
                        aria-hidden="true"
                        className="size-[8px] shrink-0 rounded-full"
                        style={{ backgroundColor: dot }}
                      />
                      <span className="font-mono text-[12px] text-v3-on-inverse">{label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
        The media plan flow, redrawn as a diagram. Stage 2 is the trust layer: the planner
        reviews the gaps, not every field.
      </figcaption>
    </figure>
  </Container>
);

export default CarterMediaPlanDiagram;
