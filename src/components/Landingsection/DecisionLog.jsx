import { SectionHead } from "./pmUi";

/**
 * 04 — Decision log. Figma node 22:1393.
 *
 * The one inverse band on the page, full-bleed, with its own 1240 column
 * inside. Three columns of decision / rejected / outcome.
 *
 * Built as a real <table>: it is tabular data with a header row, and the
 * design literally draws it as one. A grid of divs would read to a screen
 * reader as eighteen unrelated fragments instead of six rows a listener can
 * navigate by column.
 *
 * Below sm the table switches to stacked blocks — three 15px columns in 390px
 * would be four words per line.
 */
const ROWS = [
  {
    n: "01",
    decision: "Fix activation before new features",
    who: "team call · my case",
    rejected: "Ship the roadmap for a named deal",
    outcome: "Launch rate 61% → 81%",
  },
  {
    n: "02",
    decision: "Build a design system, not screen fixes",
    who: "mine",
    rejected: "Redesign screen by screen",
    outcome: "+30% shipping velocity",
  },
  {
    n: "03",
    decision: "Expand Carter across every network",
    who: "team call · my case",
    rejected: "Keep polishing one network",
    outcome: "12 workflows → 1 form · 4.6/5 usability",
  },
  {
    n: "04",
    decision: "AI drafts; a human approves every section",
    who: "team call · my design",
    rejected: "Auto-fill budgets with AI",
    outcome: "Launch 1.5 h → 30 min",
  },
  {
    n: "05",
    decision: "Six templates on a relational CMS",
    who: "mine",
    rejected: "130 bespoke sites; buy a page CMS",
    outcome: "+16% bookings · +41% organic",
  },
  {
    n: "06",
    decision: "Stop Poppins at v1",
    who: "team call",
    rejected: "Fund engineering",
    outcome: "No engineering spent without a wedge",
  },
];

const DecisionLog = () => {
  return (
    <section
      id="decisions"
      aria-labelledby="decisions-heading"
      className="scroll-mt-[96px] bg-v3-inverse py-[64px] lg:py-[88px]"
    >
      <div className="mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0">
        <SectionHead
          index="04"
          label="Decision log"
          tone="inverse"
          title={<span id="decisions-heading">Decisions I drove or shaped, and what we said no to.</span>}
          aside="Strategy is mostly choosing what not to do. Each row links back to its case."
        />

        <table className="mt-[32px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#6e6f74]">
              <th scope="col" className="pb-[12px] pr-[24px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:w-[470px]">
                Decision
              </th>
              <th scope="col" className="hidden pb-[12px] pr-[24px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:table-cell sm:w-[310px]">
                Rejected
              </th>
              <th scope="col" className="hidden pb-[12px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:table-cell">
                Outcome
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(({ n, decision, who, rejected, outcome }) => (
              <tr key={n} className="border-b border-v3-border-inverse align-baseline">
                <td className="py-[18px] pr-[24px]">
                  <p className="flex gap-[12px]">
                    <span className="font-mono text-[12px] text-v3-redline-on-dark">{n}</span>
                    <span className="font-grotesk text-[16px] font-medium text-v3-on-inverse">
                      {decision}
                    </span>
                  </p>
                  <p className="pl-[24px] font-mono text-[11.5px] text-v3-on-inverse-muted">{who}</p>

                  {/* Stacked restatement for narrow screens, where the other
                      two columns are hidden rather than squeezed. */}
                  <dl className="mt-[10px] pl-[24px] sm:hidden">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.44px] text-v3-on-inverse-muted">Rejected</dt>
                    <dd className="font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse-muted">{rejected}</dd>
                    <dt className="mt-[8px] font-mono text-[11px] uppercase tracking-[0.44px] text-v3-on-inverse-muted">Outcome</dt>
                    <dd className="font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse">{outcome}</dd>
                  </dl>
                </td>
                <td className="hidden py-[18px] pr-[24px] font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse-muted sm:table-cell">
                  {rejected}
                </td>
                <td className="hidden py-[18px] font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse sm:table-cell">
                  {outcome}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DecisionLog;
