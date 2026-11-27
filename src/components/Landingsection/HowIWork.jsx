import { SectionHead } from "./pmUi";

/**
 * 02 — How I work. Figma node 21:1427.
 *
 * Four columns under one strong rule, each divided by a hairline. The numeral
 * and the arrow sit on a shared baseline above the move's name; the last one
 * swaps the arrow for a green tick, because step four is where the loop closes
 * rather than hands on.
 */
const MOVES = [
  {
    n: "01",
    mark: "→",
    name: "Diagnose",
    body: "Interviews, session recordings and SQL funnels before any proposal. Find where it breaks and why.",
    proof: "13 interviews · 200+ recordings",
  },
  {
    n: "02",
    mark: "→",
    name: "Decide",
    body: "RICE the backlog, write the trade-off down, and cut in the PRD with a trigger to revisit.",
    proof: "2-sprint pause over a named deal ask",
  },
  {
    n: "03",
    mark: "→",
    name: "Design",
    body: "Map the flow, cut the choices, prototype until the answer is obvious to the team.",
    proof: "12 → 3 choices per step",
  },
  {
    n: "04",
    mark: "✓",
    done: true,
    name: "Deliver",
    body: "PRDs, acceptance criteria and design QA on every ticket, on a system engineers build from.",
    proof: "+30% shipping velocity",
  },
];

const HowIWork = () => {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="scroll-mt-[96px] pt-[64px] lg:pt-[112px]"
    >
      <SectionHead
        index="02"
        label="How I work"
        title={<span id="how-i-work-heading">From a vague problem to a shipped answer, in four moves.</span>}
        aside="The same loop runs through every case. Design is one of the moves, not the whole job."
      />

      <ol className="mt-[36px] flex flex-col border-t border-v3-border-strong sm:flex-row">
        {MOVES.map(({ n, mark, done, name, body, proof }, i) => (
          <li
            key={name}
            className={`flex min-w-px flex-1 flex-col gap-[10px] pb-[24px] pt-[22px] ${
              i === 0
                ? "pr-[22px]"
                : "border-t border-v3-border px-0 sm:border-l sm:border-t-0 sm:px-[22px]"
            }`}
          >
            <p className="flex items-baseline gap-[10px] font-mono text-[13px] whitespace-nowrap">
              <span className="font-medium text-v3-redline-text">{n}</span>
              <span className={done ? "text-[#0f7b4f]" : "text-v3-text-3"}>{mark}</span>
            </p>
            <h3 className="font-grotesk text-v3-h3 text-v3-text">{name}</h3>
            <p className="font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
            <p className="font-mono text-[12.5px] font-medium text-v3-redline-text">{proof}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowIWork;
