import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SeoHead from "../components/SeoHead";
import { Button, Container, SectionHead } from "../components/Landingsection/pmUi";
import portrait from "../assets/Img/suman.jpg";

/**
 * 05 · About — Figma node 14:544.
 *
 * Lives at /resume, which is where the nav's "About" link already pointed, so
 * the design lands without touching the route table.
 *
 * Four bands — the story, what I'm looking for, experience, toolkit — then the
 * shared contact footer, which is the same component the design draws at the
 * bottom of this page.
 *
 * The portrait is the local suman.jpg rather than the Figma export: same
 * photograph, but the repo file is the original rather than a re-encode of a
 * Figma render at 2×.
 */
const RESUME_PDF = "/Suman_Sourabh_PM_Resume.pdf";
const LINKEDIN = "https://www.linkedin.com/in/sumansourabh9155/";

const FACTS = [
  { k: "Experience", v: "2.5 years · retail media, healthcare, recruiting, fintech" },
  { k: "Education", v: "B.Tech CSE, Machine Learning · LPU, 2020–2024" },
  { k: "Looking for", v: "PM · APM · AI PM" },
  { k: "Work style", v: "Remote, hybrid or relocation · US/EU overlap fine" },
  { k: "Notice", v: "30 days" },
  { k: "Visa", v: "None needed in India; sponsorship for US, UK, EU" },
];

const PATH = [
  { year: "2022", name: "Teaching", body: "Figma Bootcamp and Bubble Boot workshops" },
  { year: "2023", name: "First teams", body: "Kraftbase design intern; led a 5-person team at Raikar" },
  { year: "2024", name: "Shyftlabs", body: "Product Designer: Atlas, then Carter, then both" },
  { year: "2025", name: "Consulting", body: "GoDiverse, a UK supplier-diversity platform" },
  { year: "2026", name: "Next", body: "Moving into product management", now: true },
];

const FIT = [
  {
    k: "The role",
    v: "PM, APM or AI PM in B2B SaaS. I’d judge it on scope, not title.",
  },
  {
    k: "The team",
    v: "PM sits close to design and engineering, and AI is part of the product rather than a bolt-on.",
  },
  {
    k: "The problems",
    v: "Activation, workflow and platform problems where research and data decide, not opinion.",
  },
];

const ROLES = [
  {
    company: "Shyftlabs",
    when: "Jan 2024 – Present · Noida",
    title: "Product Designer · product definition for Carter and Atlas",
    points: [
      "Carter: made the case to fix activation before a deal-driven feature and won two sprints; the guided flow lifted campaign launch rate 61% → 81% and cut setup time 42% (7.1 → 4.1 min). Carter grew from 1 to 4 clients over this work.",
      "Carter: scoped an agentic AI campaign assistant on the Claude API — drafts from a brief, CSV or Salesforce, flags every input deduced, confirmed or needs-you, and spec-checks each network. Launch went 1.5 h → 30 min.",
      "Atlas: sole designer with 2 PMs; took a 130-site clinic estate 0-to-1 onto a relational CMS and no-code builder. +16% bookings, +41% organic, +74% pages indexed; 100+ clinics live and another network won.",
      "Simfluent: defined the feature map and priority list with the Senior VP and an 8–10 person recruiting team, for a platform tracking 150–200 people in motion — aging alerts on stalled candidates, AI drafting behind a human-approval gate.",
      "Poppins: ranked 4 segments, owned feature mapping and built 3 working prototypes in ~3 months around one Safe to Spend number — then the team stopped at v1 before any engineering spend.",
      "Company-wide design system used by 5 products (+30% shipping velocity).",
    ],
  },
  {
    company: "GoDiverse",
    when: "Oct – Nov 2025 · UK, remote",
    title: "UI/UX Consultant",
    points: [
      "Designed the supplier profile builder for bidding on corporate and government tenders, with a website import that auto-fills the brochure.",
    ],
  },
  {
    company: "Raikar",
    when: "Aug 2023 – Feb 2024 · E-commerce",
    title: "Product Consultant",
    points: [
      "Led a 5-person team from brand identity to a live React storefront (React, PHP, Oracle SQL).",
    ],
  },
  {
    company: "Kraftbase",
    when: "Jun – Aug 2023 · Remote",
    title: "UI/UX Design Intern",
    points: [
      "Shipped 20+ designs across client projects: mobile apps, marketing sites, dev handoffs.",
    ],
  },
  {
    company: "Founder",
    when: "Side venture",
    title: "D2C bedsheet brand",
    points: ["Profitable from the start: ₹60,000 profit in the first month."],
  },
];

const SKILLS = [
  {
    k: "Product",
    v: "Problem definition · PRDs · RICE prioritisation · roadmapping · build-vs-buy · success metrics · funnel analytics (SQL) · user interviews",
  },
  {
    k: "AI",
    v: "Agentic & conversational design · human-AI patterns: clarification, confirmation, recovery, approval gates · Claude API",
  },
  {
    k: "Engineering",
    v: "React · Tailwind · Python & SQL · REST APIs · ships with Claude Code, Cursor and Lovable",
  },
  {
    k: "Design",
    v: "Interaction design · information architecture · design systems · prototyping · WCAG 2.1 AA",
  },
];

const TOOLS = ["Figma", "Claude Code", "Cursor", "Lovable", "Jira", "Linear", "Miro", "Hotjar"];

// The résumé download is the highest-intent action on the site. Guarded so it
// is a no-op in dev, where GA never loads.
const trackDownload = () => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "resume_download", {
      file_name: "Suman_Sourabh_PM_Resume.pdf",
    });
  }
};

const Resume = () => {
  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="About Suman Sourabh — Product Manager, B2B SaaS & AI"
        description="From computer-science engineer, to product designer, to product management. 2.5 years across B2B SaaS, agentic AI and a healthcare CMS — the decisions, the outcomes, and what I'm looking for next."
        keywords="product manager, APM, AI product manager, B2B SaaS, product designer, shyftlabs, resume, about"
        canonicalUrl="/resume"
      />
      <Navbar />

      <main id="main">
        {/* Hero · story — node 23:1364 */}
        <Container className="pt-[48px] lg:pt-[72px]">
          <div className="flex flex-col items-start justify-between gap-[36px] lg:flex-row lg:gap-[40px]">
            {/* Story */}
            <div className="flex max-w-[740px] flex-col items-start gap-[22px]">
              <p className="font-mono text-v3-label uppercase text-v3-redline-text">About</p>
              <h1 className="max-w-[720px] font-grotesk text-[36px] font-medium leading-[1.04] tracking-[-1.08px] text-v3-text sm:text-v3-h1">
                From engineer, to designer, to product manager.
              </h1>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text-2">
                I trained as a computer science engineer with a machine-learning
                specialisation. I moved into design because I kept watching teams build the
                wrong thing well: nobody had checked the problem first.
              </p>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text-2">
                At Shyftlabs I own design for the retail-media and platforms portfolio. The
                work that moved the numbers was product work: finding why people stalled,
                deciding what not to build, getting leadership to agree, and measuring
                whether it worked.
              </p>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text">
                I want that to be the job. I&rsquo;m looking for a product role in B2B SaaS
                or AI, close to design and engineering.
              </p>
              <div className="flex flex-wrap items-start gap-[12px]">
                <Button href={RESUME_PDF} download onClick={trackDownload}>
                  Résumé (PDF)
                </Button>
                <Button
                  variant="secondary"
                  href={LINKEDIN}
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  LinkedIn ↗
                </Button>
              </div>
            </div>

            {/* At a glance — node 23:1377 */}
            <aside className="flex w-full flex-col gap-[18px] rounded-[4px] bg-v3-sunk p-[22px] sm:p-[28px] lg:w-[400px] lg:shrink-0">
              <div className="flex items-end gap-[16px]">
                <img
                  src={portrait}
                  alt="Suman Sourabh"
                  width="96"
                  height="128"
                  /* In the first viewport at 1440 — lazy here would only delay
                     the largest paint on the page. */
                  loading="eager"
                  decoding="async"
                  className="h-[128px] w-[96px] shrink-0 object-cover"
                />
                <div className="flex flex-col gap-[4px]">
                  <p className="font-grotesk text-[20px] font-semibold text-v3-text">
                    Suman Sourabh
                  </p>
                  <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
                    Noida, India
                  </p>
                </div>
              </div>

              {/* A description list, not a grid of divs: every row is a
                  label/value pair and a screen reader should hear it as one. */}
              <dl className="border-t border-v3-border-strong">
                {FACTS.map(({ k, v }) => (
                  <div
                    key={k}
                    className="flex flex-col gap-[2px] border-b border-v3-border py-[11px] sm:flex-row sm:gap-[16px]"
                  >
                    <dt className="font-mono text-v3-label uppercase text-v3-text-3 sm:w-[100px] sm:shrink-0">
                      {k}
                    </dt>
                    <dd className="min-w-px flex-1 font-grotesk text-v3-body-s text-v3-text">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* The path so far — node 23:1402 */}
          <div className="mt-[48px] flex flex-col gap-[16px] lg:mt-[56px]">
            <p className="font-mono text-v3-label uppercase text-v3-text-3">The path so far</p>
            <ol className="grid grid-cols-2 gap-x-[16px] border-t border-v3-border-strong sm:grid-cols-3 lg:grid-cols-5">
              {PATH.map(({ year, name, body, now }) => (
                <li key={year} className="flex flex-col gap-[6px] pb-[18px] pr-[16px] pt-[16px]">
                  <span
                    aria-hidden="true"
                    className={`size-[9px] ${now ? "bg-v3-redline" : "bg-v3-border-strong"}`}
                  />
                  <p
                    className={`font-mono text-[13px] ${
                      now ? "font-medium text-v3-redline-text" : "text-v3-text-2"
                    }`}
                  >
                    {year}
                  </p>
                  <p className="font-grotesk text-v3-h4 text-v3-text">{name}</p>
                  <p className="font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>

        {/* 01 — What I'm looking for — node 23:1430 */}
        <Container className="pt-[64px] lg:pt-[104px]">
          <SectionHead
            index="01"
            label="What I’m looking for"
            title={
              <span id="looking-for-heading">
                A product role where the hard part is deciding what to build.
              </span>
            }
            className="max-w-[820px]"
          />
          <div className="mt-[36px] flex flex-col border-t border-v3-border-strong sm:flex-row">
            {FIT.map(({ k, v }, i) => (
              <div
                key={k}
                className={`flex min-w-px flex-1 flex-col gap-[8px] pb-[24px] pt-[20px] ${
                  i === 0
                    ? "sm:pr-[24px]"
                    : "border-t border-v3-border sm:border-l sm:border-t-0 sm:px-[24px]"
                }`}
              >
                <h3 className="font-grotesk text-v3-h3 text-v3-text">{k}</h3>
                <p className="font-grotesk text-[16px] leading-[1.55] text-v3-text-2">{v}</p>
              </div>
            ))}
          </div>
        </Container>

        {/* 02 — Experience — node 14:608 */}
        <Container className="pt-[64px] lg:pt-[104px]">
          <SectionHead
            index="02"
            label="Experience"
            title={<span id="experience-heading">Where the calls were made.</span>}
            aside="Full detail is in the résumé. Each line here is an outcome, not a duty."
          />
          <div className="mt-[36px] border-t border-v3-border-strong">
            {ROLES.map(({ company, when, title, points }) => (
              <article
                key={company}
                className="flex flex-col gap-[10px] border-b border-v3-border py-[24px] sm:flex-row sm:gap-[40px]"
              >
                <div className="flex flex-col gap-[6px] sm:w-[220px] sm:shrink-0 lg:w-[300px]">
                  <h3 className="font-grotesk text-v3-h4 text-v3-text">{company}</h3>
                  <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">{when}</p>
                </div>
                <div className="flex min-w-px flex-1 flex-col gap-[8px]">
                  <p className="font-grotesk text-v3-h4 text-v3-text">{title}</p>
                  <ul className="flex flex-col gap-[8px]">
                    {points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-[10px] font-grotesk text-v3-body-s text-v3-text-2"
                      >
                        <span aria-hidden="true" className="shrink-0 text-v3-text-3">
                          —
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>

        {/* 03 — Toolkit — node 14:655 */}
        <Container className="py-[64px] lg:py-[104px]">
          <SectionHead
            index="03"
            label="Toolkit"
            title={
              <span id="toolkit-heading">
                Product judgement, with the skills to test it myself.
              </span>
            }
          />
          <div className="mt-[36px] flex flex-col border-t border-v3-border-strong lg:flex-row">
            {SKILLS.map(({ k, v }, i) => (
              <div
                key={k}
                className={`flex min-w-px flex-1 flex-col gap-[8px] pb-[20px] pt-[20px] ${
                  i === 0
                    ? "lg:pr-[20px]"
                    : "border-t border-v3-border lg:border-l lg:border-t-0 lg:px-[20px]"
                }`}
              >
                <p className="font-mono text-v3-label uppercase text-v3-redline-text">{k}</p>
                <p className="font-grotesk text-v3-body-s text-v3-text">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-[28px] flex flex-wrap items-center gap-[8px]">
            <p className="font-mono text-v3-label uppercase text-v3-text-2">Tools</p>
            {TOOLS.map((t) => (
              <span
                key={t}
                className="border border-v3-border px-[9px] py-[5px] font-mono text-[12.5px] text-v3-text-2"
              >
                {t}
              </span>
            ))}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
