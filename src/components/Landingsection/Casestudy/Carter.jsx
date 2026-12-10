import Navbar from "../../Navbar";
import SeoHead from "../../SeoHead";
import { Container } from "../pmUi";

import CarterAiSlider from "./CarterAiSlider";
import CarterGetStarted from "./CarterGetStarted";
import CarterMediaPlanDiagram from "./CarterMediaPlanDiagram";
import {
  Body,
  CaseFooter,
  CaseHeader,
  Claim,
  Evidence,
  Grid,
  InThirtySeconds,
  Kicker,
  MetricGrid,
  NextCase,
  Plate,
  Quote,
  Results,
  ScoreRow,
  Section,
  SubHead,
  Table,
} from "./pmCase";

import adItem from "../../../assets/cartercampigh/aditem.png";
import atlasThumb from "../../../assets/pm-v3/thumb-atlas.png";
import campaignFlow from "../../../assets/cartercampigh/campaign.png";
import crossNetwork from "../../../assets/dsp/campaigndetail.png";
import designSystem from "../../../assets/CarterRedesign/dsl.png";
import launcher from "../../../assets/dsp/campaign.png";
import platformOverview from "../../../assets/CarterRedesign/carter.png";

/**
 * Case 01 · Carter — Figma node 17:971.
 *
 * A decision memo, not a gallery: header and outcome strip, a 30-second
 * summary for anyone who reads nothing else, the product itself as a
 * carousel, then numbered sections that each make one call and show what it
 * cost.
 *
 * Every screenshot is a file already in the repo rather than a Figma export —
 * the design places the same screens, and the repo holds the originals rather
 * than a re-encode of a Figma render.
 */
const NAV_LINKS = [
  { label: "← All work", to: "/#work" },
  { label: "Atlas", to: "/atlas" },
  { label: "Poppins", to: "/poppins" },
  { label: "About", to: "/resume" },
];

const META = [
  {
    k: "My role",
    v: "Product Designer with design ownership: research, PRDs, IA, interaction, design system, QA",
  },
  { k: "Team", v: "1 of 2 designers · 12-person core team · 80+ person org" },
  { k: "Timeline", v: "12 months · 3 phases" },
  { k: "Stack", v: "Desktop web · 12 DSP integrations · Claude API" },
];

const RESULTS = [
  { value: "+20 pts", label: "Campaign launch rate, 61% → 81%" },
  { value: "3×", label: "Faster launch with the AI assistant, 1.5 h → 30 min" },
  { value: "−8%", label: "Draft abandonment after the guided-flow rebuild" },
  { value: "+30%", label: "Shipping velocity from the design system" },
  { value: "1 → 4", label: "Clients on the platform; 3 onboarded during the work" },
];

const SUMMARY = [
  {
    k: "Situation",
    v: "Carter had product–market fit and one client, but advertisers stalled in draft, and every network needed its own workflow.",
  },
  {
    k: "What I did",
    v: "Found why campaigns stalled, built the case to fix activation before new features, then designed the system, the guided flow, the cross-network launcher and the AI layer, prototyping each product direction before engineering committed.",
  },
  {
    k: "Who decided",
    accent: true,
    v: "Team decisions, my evidence. I brought the research and the proposal; the Product Head and leadership made the calls on priority and scope.",
  },
  {
    k: "Business outcome",
    v: "Clients grew from 1 to 4 during the work. Campaign creation got faster and simpler, and advertisers’ ROAS improved as AI-built campaigns optimised targeting (directional, not yet quantified).",
  },
];

const Carter = () => {
  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Carter — fix activation before shipping features | Suman Sourabh"
        description="Carter is a retail-media DSP. Advertisers stalled in draft, so I made the case to pause the roadmap and fix the launch path: launch rate 61% → 81%, then 12 networks in one form, then an agentic campaign assistant on the Claude API."
        keywords="product manager case study, retail media DSP, activation, RICE, design system, agentic AI, Claude API, B2B SaaS"
        canonicalUrl="/carter"
      />
      <Navbar links={NAV_LINKS} />

      <main id="main">
        <CaseHeader
          eyebrow="Case 01 · Carter · Retail-media DSP · B2B SaaS · Agentic AI"
          title="Fix activation before shipping features."
          intro="Carter is a unified operating system for commerce media: advertisers plan, launch and measure campaigns across retail-media networks. It had product–market fit, but advertisers stalled in draft. I made the case to stop building and fix the launch path, used that trust to expand the platform across 12 networks, then moved AI from filling in forms to planning the media."
          meta={META}
        />

        <Results
          items={RESULTS}
          definitions="Definitions · Launch rate: campaigns launched ÷ campaigns started. Setup: average time from opening the builder to submitting. AI-assisted launch: time from handing the assistant a brief to a campaign submitted for approval, with a person reviewing every section — the 1.5 h → 30 min figure. Draft abandonment: campaigns left in draft and never launched. Shipping velocity: design-to-production time for new screens once the system existed. Each measured over its phase window, internal data."
        />

        <InThirtySeconds rows={SUMMARY} />

        <Plate
          className="pt-[40px]"
          eager
          src={platformOverview}
          alt="Carter platform overview — brand tokens and component specs beside the retail-media dashboard built from them"
          caption="The system and the product it produced: brand tokens and component specs on the left, the RMN dashboard built from them on the right."
        />

        <CarterGetStarted />

        {/* ── The memo ───────────────────────────────────────────────── */}

        <Container className="pt-[48px]">
          <Section index="01" label="Discovery" id="discovery">
            <Claim>
              People weren’t confused by complexity. They had no confidence signals.
            </Claim>
            <Evidence
              items={[
                "8 advertisers + 5 internal ops",
                "2 weeks",
                "200+ Hotjar recordings",
                "SQL funnel analysis",
              ]}
            />
            <Table
              caption="What the discovery found"
              rows={[
                [
                  "Stalled drafts",
                  "Advertisers dropped at the same step of the campaign builder and left the draft sitting. Time to value never arrived.",
                ],
                [
                  "0 actionable insights",
                  "Ad management was a legacy table. CTR down 40%? No guidance on what to do next. A retention killer.",
                ],
                [
                  "12 teams, zero consistency",
                  "Every team built UI independently. Engineering velocity bled out on rework.",
                ],
              ]}
            />
            <Quote>
              The reframe: not “simplify the UI”, but “add feedback at every decision point”.
            </Quote>
          </Section>

          <Section index="02" label="The call" id="the-call">
            <Claim>The team wanted features. I pushed to fix activation first.</Claim>
            <ScoreRow
              items={[
                { letter: "R", k: "Reach", v: "High" },
                { letter: "I", k: "Impact", v: "Activation" },
                { letter: "C", k: "Confidence", v: "90%" },
                { letter: "E", k: "Effort", v: "2 sprints" },
              ]}
            />
            <Body>
              I RICE-scored the backlog. The biggest win available wasn’t a new feature; it was
              the campaigns already being started and never finished.
            </Body>
            <Quote who="VP of Sales, pushing back">
              “We need feature X for a large grocery deal.”
            </Quote>
            <Body>
              I walked leadership through what the interviews, recordings and funnel query
              showed: advertisers stalling in draft, repeatedly, at the same step. The fix was
              prioritised ahead of the roadmap.
            </Body>
            <Table
              caption="The two options, and what each one cost"
              head={["Option", "Upside", "Cost"]}
              rows={[
                [
                  "Ship the feature roadmap",
                  "Unblocks a named enterprise deal.",
                  "New features land on a funnel that leaks before launch.",
                ],
                [
                  "✓ Fix activation first (2 sprints)",
                  "Every later feature reaches more live campaigns.",
                  "Two sprints of roadmap delay, argued in the open.",
                ],
              ]}
            />
          </Section>

          <Section index="03" label="Phase 1 · System" id="system">
            <Claim>Three decisions, in the order they unblocked each other.</Claim>
            <Kicker>Decision 1 · Design system</Kicker>
            <SubHead>
              The UI looked like a wireframe. So I built the system underneath it.
            </SubHead>
            <Body>
              Spacing, colour and components drifted screen to screen, and every team re-solved
              the same problems. Redesigning screen by screen wouldn’t hold. So the first call
              was the layer underneath: tokens, an 8pt grid, documented states, WCAG 2.1 AA, and
              Storybook parity, so every new screen inherited consistency by default.
            </Body>
            <Grid
              items={[
                {
                  k: "1 library",
                  v: "Tokens, components and documented states, adopted across the platform.",
                },
                {
                  k: "+30%",
                  v: "Faster shipping once engineering built from shared components.",
                },
                {
                  k: "Storybook parity",
                  v: "The same component in Figma and in production.",
                },
              ]}
            />
          </Section>
        </Container>

        <Plate
          src={designSystem}
          alt="Carter design system — colour, type, form controls, tables and documented states"
          caption="The library: colour, type, form controls, tables and states, documented once and reused by every team."
        />

        <Container className="pt-[32px]">
          <Section index="03" label="Phase 1 · Flow" id="flow">
            <Claim>From a form dump to a guided 5-stage flow.</Claim>
            <Body>
              I wrote the PRD and mapped every drop-off from the session recordings. Hick’s Law
              did the rest: choices per step cut from 12 to 3, and each stage gives live
              validation, so people know they’re on track before they move on.
            </Body>
            <Grid
              items={[
                {
                  k: "Persistent progress",
                  v: "Jump between steps without losing data.",
                  note: "Time to value dropped immediately",
                },
                {
                  k: "Inline validation",
                  v: "Errors per field, not a wall after submit.",
                  note: "Removed the #1 support ticket",
                },
                {
                  k: "AI budget nudges",
                  v: "Historical-spend suggestions inside the flow, not in a modal.",
                  note: "v2, after v1 failed (see 06)",
                },
                {
                  k: "Pre-launch forecast",
                  v: "Projected impressions, clicks and ROI before you commit.",
                  note: "The confidence signal that moved launch rate",
                },
              ]}
            />
            <Table
              caption="Before and after the guided flow"
              firstWidth={300}
              head={["Metric", "Before", "After", "Change"]}
              rows={[
                ["Campaign launch rate", "61%", "81%", "+20 pts"],
                ["Average setup time", "7.1 min", "4.1 min", "−42%"],
                ["Review time per item", "6.4 min", "3.1 min", "−52%"],
                ["Creative swap rate", "14%", "47%", "+33 pts"],
              ]}
            />
          </Section>
        </Container>

        <Plate
          src={campaignFlow}
          alt="Carter guided campaign flow — ad format, budget, spend forecast and geo targeting, beside the ad item with insights and bid recommendations"
          caption="Left: the flow’s building blocks (ad format, budget, spend forecast, geo targeting). Right: the ad item with insights, optimisation suggestions and bid recommendations."
        />

        <Container className="pt-[32px]">
          <Section index="03" label="Phase 1 · Retention" id="retention">
            <Claim>From a reporting table to an optimisation engine.</Claim>
            <Body>
              The legacy ads table told you CTR fell 40% and stopped there. I bet on moving from
              passive reporting to active guidance: a card layout with pacing charts, proactive
              alerts and one-click actions.
            </Body>
          </Section>
        </Container>

        <Plate
          label="After · guided optimisation view"
          src={adItem}
          alt="Carter ad item — pacing charts, proactive alerts and one-click optimisation actions"
        />

        <Container className="pt-[32px]">
          <Section index="04" label="Phase 2 · Scale" id="scale">
            <Claim>Phase 1 earned trust. I used it to expand the platform.</Claim>
            <Body>
              Enterprise clients started asking for cross-network campaign management. My
              competitive analysis found no unified DSP for retail media at this scale. I built
              the case for leadership: where the gap was, what closing it would take, and a
              phased roadmap. The argument that landed: the advertisers already running on
              several networks were the ones asking, and they were the accounts worth keeping.
            </Body>
            <Quote who="Enterprise advertiser, user research">
              “I spend 4 hours every Monday just pulling reports. I still don’t know which
              channel is working.”
            </Quote>
            <Table
              caption="The market gap and the north star set against it"
              firstWidth={420}
              head={["The market gap", "The north star I set against it"]}
              rows={[
                [
                  "No unified performance view across networks",
                  "One KPI standard: a single source of truth",
                ],
                [
                  "Creative uploaded per network: massive duplication",
                  "Creative compliance through per-network spec validation",
                ],
                [
                  "Budget splits done by hand; overspend on saturated segments",
                  "A cross-network launch should cost one campaign’s time",
                ],
              ]}
            />
            <MetricGrid
              items={[
                { value: "12 → 1", label: "Workflows unified into one form" },
                { value: "1 creative", label: "Master asset auto-adapted per network" },
                { value: "4.6/5", label: "Usability, task-based sessions with alpha clients" },
              ]}
            />
          </Section>
        </Container>

        <Plate
          src={crossNetwork}
          alt="Carter cross-network performance — revenue and delivery per channel with keyword, geo, language and device breakdowns, and an optimisation panel"
          caption="Cross-network performance: revenue and delivery per channel, with keyword, geo, language and device breakdowns, and an optimisation panel where the advertiser accepts or rejects each change."
        />

        <Plate
          className="pt-[32px]"
          src={launcher}
          alt="Carter multi-DSP launcher — objective, creative, budget and pacing, targeting and placements in one form"
          caption="Multi-DSP launcher: objective, creative, budget and pacing, targeting, placements. Each step asks once and fans out to every network’s spec."
        />

        <Container className="pt-[32px]">
          <Section index="05" label="Phase 3 · Agentic" id="agentic">
            <Claim>Then I moved AI from filling in the form to planning the media.</Claim>
            <Body>
              Phase 2 gave advertisers one form for every network. The next bottleneck was the
              thinking before the form. I took it in two steps, keeping the rule Phase 1 had
              taught us: AI proposes, people decide.
            </Body>
            <Kicker>Step 1 · Campaign assistant (Claude API)</Kicker>
            <SubHead>
              Draft, don’t decide: campaign launch 1.5 hours → 30 minutes.
            </SubHead>
            <Body>
              The assistant turns a brief into the full campaign, section by section. The
              advertiser reviews and edits every section, and drafts are spec-checked per
              network before anything goes live.
            </Body>
            <CarterAiSlider />
          </Section>

          <Section index="05" label="Phase 3 · Media plan" id="media-plan">
            <Claim>
              Step 2: a brief in, a cross-network plan out, with every assumption visible.
            </Claim>
            <Body>
              Media planning was the biggest manual job left, and the one clients cared about
              most. Plans already lived in briefs, spreadsheets and CRMs, so the agent had to
              start where planners already worked, not ask them to move.
            </Body>
            <Body>
              From one prompt, Carter now builds the campaign, optimises it, and designs the
              creatives for it. There are no hard numbers yet; what changed is that creating a
              campaign got visibly faster and simpler for advertisers.
            </Body>
          </Section>
        </Container>

        <CarterMediaPlanDiagram />

        <Container>
          <Section index="05" label="Phase 3 · Media plan" bare>
            <Grid
              items={[
                {
                  k: "Show the working",
                  v: "Every input is tagged Deduced, Confirmed or Needs your input, with an overall understanding score. The planner fixes gaps instead of re-checking everything.",
                },
                {
                  k: "Meet plans where they live",
                  v: "Build from a brief, upload a spreadsheet, or import from Salesforce or Monday.com. Adoption doesn’t depend on changing how teams plan.",
                },
                {
                  k: "Unified first, per network second",
                  v: "One plan becomes unified campaigns with the split visible per channel; budget, targeting, brand safety and measurement stay editable underneath.",
                },
              ]}
            />
            <Quote>
              An agent earns trust by showing what it assumed, not just what it decided.
            </Quote>
            <Kicker>How I applied AI judgement</Kicker>
            <Grid
              items={[
                {
                  k: "Prototype the direction first",
                  v: "I built working prototypes of new features and product directions, so stakeholders reacted to something real before engineering committed.",
                },
                {
                  k: "Keep money and launch human",
                  v: "The agent drafts, deduces and optimises. Budget approval and publishing stay with a person.",
                },
                {
                  k: "Judge it by campaign quality",
                  v: "The signal we watched was better-optimised targeting and rising ROAS, not how often people used the AI.",
                },
              ]}
            />
          </Section>

          <Section index="06" label="Cuts &amp; mistakes" id="cuts">
            <Claim>What I cut, and what I got wrong.</Claim>
            <Table
              caption="What was cut from scope, and why"
              head={["Cut", "Why"]}
              rows={[
                ["Real-time bidding", "No data to bid on yet."],
                ["Custom attribution", "A 3-month build with unclear ROI."],
                ["White-label theming", "A sales request, not a user need."],
              ]}
            />
            <Body>Each cut is in the PRD with the trigger condition for revisiting it.</Body>
            <Body>
              The first AI budget nudges auto-filled spend amounts. Advertisers didn’t trust
              automated inputs on day one and mostly left them alone. I reworked them into
              suggestions beside the manual controls: the model proposes, the advertiser still
              decides. That lesson became the rule for the assistant.
            </Body>
            <Quote>In money tools, AI should propose and people should decide.</Quote>
          </Section>
        </Container>

        <NextCase
          eyebrow="Next — Case 02"
          title="Atlas: six templates, not 130 custom sites."
          to="/atlas"
          thumb={atlasThumb}
          thumbAlt="Atlas — a relational healthcare CMS and booking platform"
        />
      </main>

      <CaseFooter />
    </div>
  );
};

export default Carter;
