import { Fragment } from "react";

/**
 * Atlas — the four-level content taxonomy, Figma node 69:9351.
 *
 * Built as markup rather than exported as a picture. The diagram is a worked
 * example of the data model, so as text it stays selectable, searchable, and
 * readable at any zoom — and a screen reader hears four labelled lists in
 * order instead of one alt attribute standing in for the whole argument.
 *
 * The first cell of each level is the highlighted path the caption traces:
 * General practice → Wellness & preventive → Vaccinations → Preventive.
 */
const LEVELS = [
  {
    level: "Level 1 · Category",
    items: [
      "General practice",
      "Speciality",
      "Emergency",
      "Additional services",
      "Multi-location",
    ],
  },
  {
    level: "Level 2 · Service type",
    items: ["Wellness & preventive care", "Diagnostics & lab testing", "Dental health"],
  },
  {
    level: "Level 3 · Offering",
    items: ["Vaccinations", "Parasite prevention", "Nutritional advice"],
  },
  {
    level: "Level 4 · Attributes",
    items: ["Preventive · Diagnostic · Treatment", "Dogs · Cats · Exotic", "Routine · Advanced"],
  },
];

const AtlasTaxonomy = () => (
  <figure className="flex w-full flex-col gap-[14px] py-[20px]">
    <figcaption className="font-mono text-v3-label uppercase text-v3-text-3">
      The four-level taxonomy
    </figcaption>

    <div className="flex flex-col items-stretch gap-[10px] sm:flex-row sm:items-start">
      {LEVELS.map(({ level, items }, li) => (
        <Fragment key={level}>
          {/* The arrow between levels: across on a row, down when stacked. */}
          {li > 0 && (
            <p
              aria-hidden="true"
              className="self-center font-grotesk text-[18px] leading-[1.45] text-v3-text-3 sm:self-start sm:pt-[1px]"
            >
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </p>
          )}
          <div className="flex min-w-px flex-col gap-[6px] sm:flex-1">
            <p className="font-mono text-v3-label uppercase text-v3-redline-text">{level}</p>
            <ol className="flex flex-col gap-[6px]">
              {items.map((item, i) => (
                <li
                  key={item}
                  className={`border border-v3-border px-[10px] py-[8px] font-grotesk text-[13px] font-medium leading-[1.3] ${
                    // The highlighted path, cut out of the row.
                    i === 0 ? "bg-v3-inverse text-v3-on-inverse" : "bg-v3-sunk text-v3-text"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </Fragment>
      ))}
    </div>

    <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
      Highlighted path: General practice → Wellness &amp; preventive → Vaccinations →
      Preventive. A search for &ldquo;oncology&rdquo; surfaces the right specialists, their
      certifications and the clinics equipped for chemotherapy, with no manual linking.
    </p>
  </figure>
);

export default AtlasTaxonomy;
