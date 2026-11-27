import { Fragment } from "react";

import Navbar from "../../Navbar";
import SeoHead from "../../SeoHead";
import { Container } from "../pmUi";

import {
  Body,
  CaseFooter,
  CaseHeader,
  Callout,
  Claim,
  DeviceCard,
  FigureGrid,
  Grid,
  InThirtySeconds,
  Kicker,
  MetricGrid,
  NextCase,
  Plate,
  Quote,
  Results,
  Section,
  Table,
} from "./pmCase";

import board1 from "../../../assets/poppins/01-discovery/1-Screen-skeletons-and-goal-structure.png";
import board2 from "../../../assets/poppins/01-discovery/2-Working-the-chat-to-goal-path.png";
import board3 from "../../../assets/poppins/01-discovery/3-Mapping-the-question-flow.png";
import board4 from "../../../assets/poppins/01-discovery/4-Deciding-the-first-screen.png";
import board5 from "../../../assets/poppins/01-discovery/5-Plan-and-projection-logic.png";
import board6 from "../../../assets/poppins/01-discovery/6-Vault-and-document-thinking.png";
import board7 from "../../../assets/poppins/01-discovery/7-Categories-dates-and-sorting.png";
import board8 from "../../../assets/poppins/01-discovery/8-Multiple-people-one-shared-goal.png";
import carterThumb from "../../../assets/pm-v3/thumb-carter.png";
import chatToGoal from "../../../assets/poppins/02-flows/2-Chat-to-goal-context-mapping.png";
import coreLoop from "../../../assets/poppins/02-flows/1-Core-value-loop-chat-to-calendar.png";
import designLanguage from "../../../assets/pm-v3/poppins-design-language.png";
import heroShot from "../../../assets/pm-v3/poppins-hero.png";
import onboardingStrip from "../../../assets/pm-v3/poppins-onboarding-strip.png";
import shotBankAsk from "../../../assets/poppins/04-onboarding/3-The-bank-ask.png";
import shotPlan from "../../../assets/poppins/05-core-screens/11-Planning-a-trip.png";
import shotSafeToSpend from "../../../assets/poppins/05-core-screens/02-Safe-to-spend-explained.png";
import shotWaSunday from "../../../assets/poppins/03-whatsapp/1-Sunday-summary.png";

/**
 * Case 03 · Poppins — Figma node 13:497.
 *
 * The case that ends in a stop. The memo therefore spends its weight on how
 * the decision was reached — market teardown, segments, archetypes, the
 * permission ladder, the instrumentation — and closes on the five rules that
 * carried forward, because those are the only thing that shipped.
 */
const NAV_LINKS = [
  { label: "← All work", to: "/#work" },
  { label: "Carter", to: "/carter" },
  { label: "Atlas", to: "/atlas" },
];

const META = [
  { k: "My role", v: "Solo: research, segments, conversation design, iOS hi-fi, marketing site" },
  { k: "Worked with", v: "A product lead who ran the user interviews" },
  { k: "Timeline", v: "~3 months" },
  { k: "Outcome", v: "Stopped at v1 scope, before engineering investment" },
];

const RESULTS = [
  { value: "4", label: "Segments ranked; 2 deferred on purpose" },
  { value: "3", label: "Working prototypes, not static frames" },
  { value: "6", label: "Success signals, each with a target and a diagnosis" },
  { value: "1", label: "Team call to stop, before engineering spend" },
];

const SUMMARY = [
  {
    k: "Situation",
    v: "A conversational finance app built on one idea: one number you can trust, instead of a dashboard.",
  },
  {
    k: "What I did",
    v: "Owned feature mapping and product planning: ranked four segments, chose the three product bets, defined six success signals with diagnoses, and built three working prototypes.",
  },
  {
    k: "Who decided",
    accent: true,
    v: "Feature mapping and product planning were my calls. Stopping the product was a team decision, made when the wedge didn’t hold.",
  },
  {
    k: "Business outcome",
    v: "Nothing shipped, by choice: the team stopped before any engineering spend. What carried forward is five working rules, at the end of this page.",
  },
];

const ARCHETYPES = [
  {
    name: "Sara, 31",
    role: "Marketing manager · three bank apps",
    quote: "“I never know what’s due until it’s almost late”",
    feeling: "Relieved someone asked the right question",
    converts: "Moment 4: a bill due in two days she hadn’t checked",
  },
  {
    name: "Marcus, 27",
    role: "Engineer · good income, no idea where it goes",
    quote: "“Where does all my money go every month”",
    feeling: "Curious: nobody has answered him specifically",
    converts: "Moment 2: a savings-rate benchmark with his real numbers",
  },
  {
    name: "Diane, 44",
    role: "Nurse, two kids · avoids thinking about money",
    quote: "Taps “Where does my money go?”",
    feeling: "Defensive: expects a lecture or a scary number",
    converts: "Moment 2: the feeling is validated before anything is fixed",
  },
  {
    name: "James, 38",
    role: "Business owner · quit four finance apps",
    quote: "“Show me something the other apps can’t”",
    feeling: "Testing: looking for a reason to leave",
    converts: "Moment 2: a specific, non-generic answer",
  },
];

const BOARDS = [
  { src: board1, caption: "Screens, by hand" },
  { src: board2, caption: "Chat to goal" },
  { src: board3, caption: "How surfaces connect" },
  { src: board4, caption: "What earns the first screen" },
  { src: board5, caption: "Plan and projection logic" },
  { src: board6, caption: "Vault and profile" },
  { src: board7, caption: "Filtering and sorting" },
  { src: board8, caption: "Shared household goals?" },
];

const LADDER = [
  "Phone number",
  "Free Q&A",
  "Email → bills",
  "Reminders",
  "Bank",
  "Vault",
];

const ASKS = [
  { lever: "Curiosity gap", name: "The One Number Promise", trigger: "Never saving enough" },
  { lever: "Incompleteness aversion", name: "The Gap You Can Feel", trigger: "Bills piling up" },
  {
    lever: "Low-commitment framing",
    name: "The Free Snapshot",
    trigger: "Cautious or typed reply · default",
  },
  { lever: "Prediction instinct", name: "The Guess and Reveal", trigger: "Where does my money go?" },
  { lever: "Relief seeking", name: "The Worry Remover", trigger: "Debt costing me" },
];

const VOICES = [
  {
    name: "The Steady Hand",
    quote:
      "“Your grocery spend has crept up about $90 a month since September. Worth a look when you have a moment.”",
    note: "Default. Reports what it noticed and stops. Never congratulates, scolds or manufactures urgency.",
  },
  {
    name: "The Spotter",
    quote:
      "“Yes, you can afford it. On a $4,500 estimate you’d set aside about $620 a month from December.”",
    note: "When the user leans in. Leads with the answer, shows the trade-off, hands back once they decide.",
  },
];

const CARRIED = [
  "Never show a number you can’t explain.",
  "Write prohibitions, not just principles. They survive deadline pressure.",
  "Put every permission downstream of something the user already wants.",
  "Pair every target with its diagnosis.",
  "Specify the failure state alongside the feature.",
];

const Poppins = () => {
  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Poppins — deciding not to build | Suman Sourabh"
        description="A conversational finance app: one number you can trust, and every permission earned before it is asked for. Three months solo from whiteboard to high fidelity, then the team's call to stop before engineering spent anything."
        keywords="product manager case study, consumer fintech, conversation design, onboarding, permission ladder, instrumentation, kill decision"
        canonicalUrl="/poppins"
      />
      <Navbar links={NAV_LINKS} />

      <main id="main">
        <CaseHeader
          eyebrow="Case 03 · Poppins · Consumer fintech · iOS · Concluded, not shipped"
          title="Deciding not to build."
          intro="A conversational finance app built on one idea: replace the dashboard with one number you can trust, and earn every permission before asking for it. Three months solo, whiteboard to high fidelity. Then the team’s call to stop before engineering spent anything."
          meta={META}
        />

        <Results items={RESULTS} />

        <InThirtySeconds rows={SUMMARY} />

        <Plate
          className="pt-[48px]"
          eager
          src={heroShot}
          alt="Poppins v1 — chat that turns into a plan, a Home built around Safe to Spend, and the Sunday summary delivered in WhatsApp"
          caption="The redesigned v1: chat that turns into a plan, Home built around Safe to Spend, and the Sunday summary delivered in WhatsApp."
        />

        {/* ── The memo ───────────────────────────────────────────────── */}

        <Container className="pt-[40px]">
          <Section index="01" label="Problem" id="problem">
            <Claim>Nobody wants a dashboard. They want to stop worrying.</Claim>
            <Body>
              Money is spread across six places: bank apps, cards, loans, brokerages, bills in
              the inbox. Existing tools are either passive dashboards or trackers that need
              manual entry nobody keeps up. Both answer “what happened?” People are actually
              asking “am I okay, and can I afford this?”
            </Body>
            <Table
              caption="Who this was for, and what they needed"
              rows={[
                [
                  "Who",
                  "The organised-but-stretched professional: steady income, a loan or two, no time for a spreadsheet.",
                ],
                [
                  "Jobs to be done",
                  "Tell me if I can afford this. Warn me before something lapses. Tell me if my goal is realistic.",
                ],
                [
                  "Hard constraint",
                  "Every screen had to survive “why should I believe this number?”",
                ],
              ]}
            />
          </Section>

          <Section index="02" label="Research · Market" id="market">
            <Claim>We started by trying to prove we weren’t needed.</Claim>
            <Body>
              Personal finance is one of the most crowded categories in consumer software, so
              the first work was a competitor teardown, not design. The question wasn’t “what
              should we build?” but “what does nobody already do?” One condition made it worth
              asking: Mint’s shutdown had left a large base of users shopping for a replacement.
            </Body>
            <Table
              caption="Competitor teardown"
              firstWidth={160}
              head={["Product", "Strength", "The gap we saw"]}
              rows={[
                [
                  "Monarch",
                  "Beautiful dashboard, strong net-worth tracking",
                  "Everything lives inside the app. No proactive delivery, no document layer.",
                ],
                [
                  "Cleo",
                  "Personality-led chat, strong with under-25s",
                  "Locked in its own app. No vault, no calendar, no reasoning across domains.",
                ],
                [
                  "Mint / YNAB",
                  "Budgeting discipline",
                  "Budget-first. Nothing proactive, nothing for life admin.",
                ],
                ["Bank apps", "Authoritative balances", "Built to serve the bank. History, not guidance."],
                [
                  "Poppins",
                  "Proactive, cross-domain, delivered where people already are",
                  "Connects bills, documents, balance and calendar, and reasons across all four.",
                ],
              ]}
            />
            <Kicker>The behavioural finding: the product isn’t the app</Kicker>
            <Body>
              Every competitor assumed the job is getting people back into the app. But push
              notifications get dismissed or switched off; messaging apps don’t. That made the
              delivery channel a product decision, not a notification setting.
            </Body>
            <MetricGrid
              items={[
                { value: "~98%", label: "Reported open rate, WhatsApp business messages" },
                { value: "7–9%", label: "Push-notification open rate in financial services" },
                { value: "<60s", label: "To the first useful message, no install" },
              ]}
            />
            <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
              Published industry benchmarks used to frame the decision, not our measurements.
              The product never shipped.
            </p>
          </Section>

          <Section index="03" label="Research · People" id="people">
            <Claim>Four segments, ranked. Then four people, written against by name.</Claim>
            <Table
              caption="The four segments and how they were prioritised"
              firstWidth={230}
              head={["Segment", "Age", "Priority and why"]}
              rows={[
                [
                  "Everyday Spenders",
                  "22–30",
                  "v1 focus. Largest pool, most messaging-native; Safe to Spend fits how they think.",
                ],
                [
                  "Life Admin Overwhelmed",
                  "28–40",
                  "v1. Vault and proactive alerts hit their biggest pain; highest willingness to pay.",
                ],
                ["Coupled Up", "25–45", "Later. The incumbent’s strongest segment: hardest to win."],
                [
                  "Side Hustlers",
                  "22–40",
                  "Deferred. Irregular income adds complexity v1 didn’t need.",
                ],
              ]}
            />
            <Body>
              Segments help prioritise but are useless for writing copy. So the opening
              conversation was designed against four archetypes from our product lead’s
              interviews: what each one types, how they feel arriving, and the exact moment each
              one decides to stay. I worked from the transcripts. If a moment converts nobody,
              it has no reason to exist.
            </Body>

            <div className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2">
              {ARCHETYPES.map(({ name, role, quote, feeling, converts }) => (
                <article
                  key={name}
                  className="flex flex-col gap-[10px] border border-v3-border p-[16px]"
                >
                  <div className="flex flex-col gap-[2px]">
                    <h3 className="font-grotesk text-[17px] font-semibold text-v3-text">{name}</h3>
                    <p className="font-mono text-[12px] leading-[1.45] text-v3-text-2">{role}</p>
                  </div>
                  <p className="font-grotesk text-[15px] italic text-v3-text">{quote}</p>
                  <dl className="flex flex-col gap-[8px] border-t border-v3-border pt-[10px]">
                    <div className="flex flex-col gap-[2px]">
                      <dt className="font-mono text-v3-label uppercase text-v3-text-3">
                        Arrives feeling
                      </dt>
                      <dd className="font-grotesk text-v3-body-s text-v3-text-2">{feeling}</dd>
                    </div>
                    <div className="flex flex-col gap-[2px]">
                      <dt className="font-mono text-v3-label uppercase text-v3-text-3">
                        What converts them
                      </dt>
                      <dd className="font-grotesk text-v3-body-s text-v3-text-2">{converts}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <Callout label="The rule James produced">
              If the second message says “connect your account to find out”, James leaves. One
              sceptical archetype turned “be useful early” into a hard, checkable constraint on
              a specific screen.
            </Callout>
            <Body>People arrive anxious, confused, behind or overwhelmed. None want to be labelled.</Body>
            <Grid
              items={[
                {
                  n: "01",
                  k: "Acknowledge",
                  v: "Reflect the situation without naming it. “Most people find the same thing” normalises without labelling.",
                },
                {
                  n: "02",
                  k: "Give a real fact",
                  v: "A number, a named pattern, a comparison with their own history. Specific beats sympathetic.",
                },
                {
                  n: "03",
                  k: "Offer one option",
                  v: "“Worth a look”, never “you need to”. The decision stays with the user.",
                },
              ]}
            />
            <Body>
              A fixed three-part response, so every line of copy could be checked before it
              shipped. Example: “$3,000 at 20% APR is about $600 a year going to the lender.”
              $600 a year is felt; 20% APR isn’t.
            </Body>
          </Section>

          <Section index="04" label="Discovery" id="discovery">
            <Claim>It started on a wall, not in Figma.</Claim>
            <Body>
              Before any screen existed, I mapped the product by hand: what a person asks, in
              what order, and what the system needs to know to answer honestly. Working on a
              wall kept the arguments about structure, not layout, which is why the
              high-fidelity pass moved quickly.
            </Body>
          </Section>
        </Container>

        <Container className="pb-[24px]">
          <FigureGrid items={BOARDS} />
          <p className="mt-[12px] font-mono text-[12px] leading-[1.5] text-v3-text-2">
            Eight boards. Nearly every structural decision was settled at this fidelity,
            including one question deliberately left open: shared household goals.
          </p>
        </Container>

        <Container>
          <Section index="04" label="Discovery" bare>
            <Claim>Two findings that shaped the interface.</Claim>
            <Grid
              items={[
                {
                  n: "Finding 01",
                  k: "A blank prompt box intimidates people.",
                  v: "“What would you like to ask?” is a failure disguised as flexibility. The rule: chat always offers starter pills based on current state.",
                  note: "→ Contextual starter pills",
                },
                {
                  n: "Finding 02",
                  k: "Chat must be everywhere and know where you are.",
                  v: "Viewing a health policy in the Vault and tapping chat? It should already know. Context carries into the conversation.",
                  note: "→ Context persists across sessions",
                },
              ]}
            />
          </Section>

          <Section index="05" label="Architecture" id="architecture">
            <Claim>One loop the whole product hangs off.</Claim>
            <Body>
              Everything resolves to Chat → Plan → Goal → Calendar. Drawing it as logic, not a
              happy path, surfaced the decisions that mattered: committing to a goal must feel
              like a decision, and competing goals must warn before confirming instead of
              quietly creating both.
            </Body>
          </Section>
        </Container>

        <Container className="pb-[24px]">
          <FigureGrid
            cols={2}
            items={[
              {
                src: coreLoop,
                caption: "The core value loop, with branch conditions on the diagram.",
              },
              {
                src: chatToGoal,
                caption: "Five conversations, two goals: one shared financial context.",
              },
            ]}
          />
        </Container>

        <Container>
          <Section index="06" label="Onboarding" id="onboarding">
            <Claim>Earn every permission before asking for it.</Claim>
            <Body>
              Most finance apps open with a bank login. I designed onboarding as a ladder: show
              the value, ask one question, and only then ask for the bank, tied to the goal the
              user just named. Declining isn’t a dead end. Email finds their bills, and the bank
              comes back as the way to check they’re covered.
            </Body>
            <Table
              caption="The two onboarding models"
              head={["Model", "Structure", "Effect"]}
              rows={[
                [
                  "v1 · wizard",
                  "Step-based, linear, permission-first",
                  "Logical but cold. Drop-off concentrated at step 2. No first value moment.",
                ],
                [
                  "v2 · conversation",
                  "Chat opens immediately; every ask follows a real answer",
                  "Trust built before anything is requested.",
                ],
              ]}
            />
            <Kicker>The six-rung ladder · each rung paid for by the one before</Kicker>
            <ol className="flex flex-wrap items-center gap-[8px]">
              {LADDER.map((rung, i) => (
                <Fragment key={rung}>
                  {i > 0 && (
                    <span aria-hidden="true" className="font-grotesk text-[14px] text-v3-text-3">
                      →
                    </span>
                  )}
                  <li className="border border-v3-border px-[10px] py-[7px] font-grotesk text-[14px] font-medium text-v3-text">
                    {rung}
                  </li>
                </Fragment>
              ))}
            </ol>
            <Body>
              The vault is held back to day three or four: in the first session it tips the
              experience from “this is useful” to “this is a lot”. The calendar is never offered
              before reminders have actually landed.
            </Body>
          </Section>
        </Container>

        <Plate
          src={onboardingStrip}
          alt="Poppins onboarding — the five-step permission ladder, from the opening question to the bank ask"
          caption="The five-step permission ladder. Bank connection rate and the email-to-bank re-offer were the two targets this flow was designed against."
        />

        <Container className="pt-[32px]">
          <Section index="06" label="Onboarding" bare>
            <Claim>Five different bank asks, one per worry the user arrived with.</Claim>
            <Body>
              Every product like this dies at “connect your bank”. The usual move is one
              persuasive version and an A/B-tested button. The user had already told us what
              worried them, so each ask answers that worry, using a named psychological lever.
            </Body>
            <div className="grid w-full grid-cols-1 gap-[10px] sm:grid-cols-3 lg:grid-cols-5">
              {ASKS.map(({ lever, name, trigger }) => (
                <div
                  key={name}
                  className="flex flex-col gap-[8px] border-t border-v3-border-strong pt-[12px]"
                >
                  <p className="font-mono text-v3-label uppercase text-v3-redline-text">{lever}</p>
                  <p className="font-grotesk text-[16px] font-semibold leading-[1.3] text-v3-text">
                    {name}
                  </p>
                  <p className="font-mono text-[12px] leading-[1.45] text-v3-text-2">
                    Triggered by: {trigger}
                  </p>
                </div>
              ))}
            </div>
            <Callout label="The line all five share">
              “I connect read-only through Plaid. I can see your balance and transactions. I can
              never move money or make changes. Ever.” The limit leads, not the benefit. A
              decline that feels punished is a decline you only get once.
            </Callout>
          </Section>

          <Section index="07" label="Design decisions" id="decisions">
            <Claim>Seven design decisions. Four shown as screens, three as rules.</Claim>
            <div className="flex w-full flex-col gap-[24px] sm:flex-row">
              <DeviceCard
                src={shotSafeToSpend}
                alt="Poppins — Safe to Spend with the full subtraction shown"
                k="One number, with its arithmetic"
                v="Lead with Safe to Spend, not net worth. Tap it and you see the full subtraction, plus last week and last month."
                note="Never show a number you can’t explain"
              />
              <DeviceCard
                src={shotWaSunday}
                alt="Poppins — the Sunday summary delivered as a WhatsApp message"
                k="Deliver it where people read"
                v="A scheduled Sunday summary and urgent bill alerts in WhatsApp. The whole product, reduced to one paragraph of plain text."
                note="Channel as a product decision"
              />
            </div>
            <div className="flex w-full flex-col gap-[24px] sm:flex-row">
              <DeviceCard
                src={shotBankAsk}
                alt="Poppins onboarding — the bank ask, arriving after a value moment"
                k="Permission after value"
                v="Every bank ask follows something the user already said they want. Decline is a route to an email bridge, not a dead end."
                note="Permission downstream of desire"
              />
              <DeviceCard
                src={shotPlan}
                alt="Poppins — a trip described in chat, costed as a plan"
                k="One loop: chat → plan → goal → calendar"
                v="Describe a goal, see it costed against everything else, commit, and it lands in the calendar you already check."
                note="Conflicting goals warn before confirming"
              />
            </div>
            <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
              Screens shown are my 2026 visual redesign of the prototypes we tested. The
              decisions and flows are unchanged; the visual layer is new.
            </p>
          </Section>

          <Section index="07" label="The bets" bare>
            <Claim>
              One voice, two depths: reassurance and opportunity can’t sound the same.
            </Claim>
            <Body>
              Character brief: a navigator reading a map, not a teacher marking homework. There
              is no personality setting; the depth adapts to the moment.
            </Body>
            <div className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2">
              {VOICES.map(({ name, quote, note }) => (
                <figure key={name} className="flex flex-col gap-[10px] border border-v3-border p-[16px]">
                  <figcaption className="font-grotesk text-[17px] font-semibold text-v3-text">
                    {name}
                  </figcaption>
                  <blockquote className="font-grotesk text-[16px] leading-[1.5] text-v3-text">
                    {quote}
                  </blockquote>
                  <p className="font-grotesk text-v3-body-s text-v3-text-2">{note}</p>
                </figure>
              ))}
            </div>
            <Body>
              Rules written as prohibitions, because those hold under deadline pressure.
            </Body>
            <Table
              caption="The five prohibitions"
              firstWidth={300}
              rows={[
                ["Never show a progress bar", "It’s a conversation. “Step 3 of 5” breaks the illusion."],
                [
                  "Never ask two permissions at once",
                  "One moment, one ask. Parallel asks destroy trust.",
                ],
                [
                  "Never repeat a declined ask",
                  "Offer email instead, then let the empty Safe to Spend card do the asking.",
                ],
                [
                  "Never say “connect to find out more”",
                  "A deflection dressed as a next step. Message two delivers value with zero asks.",
                ],
                [
                  "Never frame a decline as a loss",
                  "Every decline uses the same three words: “Not right now.”",
                ],
              ]}
            />
            <Body>Empty and broken states were designed first.</Body>
            <Grid
              items={[
                {
                  k: "Missing is never zero",
                  v: "Unreadable debts show as unknown, flagged. A confident wrong number is harmful.",
                },
                {
                  k: "Low confidence asks",
                  v: "Ambiguous extraction is surfaced for confirmation, never saved as a guess.",
                },
                {
                  k: "No dead ends",
                  v: "Calendar declined? Goals still work; reminders fall back to messaging.",
                },
                {
                  k: "Empty says what’s next",
                  v: "No zero balance: what it can still do, and exactly two next steps.",
                },
              ]}
            />
          </Section>
        </Container>

        <Plate
          src={designLanguage}
          alt="Poppins design language — a serif for money, a sans for interface, and colour that never signals alarm"
          caption="Design language for the redesign: one serif for money, one sans for interface, and colour that never signals alarm."
        />

        <Container className="pt-[32px]">
          <Section index="08" label="Instrumentation" id="instrumentation">
            <Claim>Every target came with a diagnosis for missing it.</Claim>
            <Table
              caption="The six success signals, their targets and their diagnoses"
              firstWidth={300}
              head={["Signal", "Target", "If it came in low"]}
              rows={[
                [
                  "Opening question answered",
                  ">90%",
                  "The question is wrong, or the chips aren’t landing.",
                ],
                ["Bank connected, session 1", ">45%", "The second message isn’t specific enough."],
                [
                  "Email connected after bank decline",
                  ">55%",
                  "The pivot reads as a consolation prize.",
                ],
                [
                  "Bank re-offer after bills found",
                  ">70%",
                  "The bills list isn’t raising “am I covered?”",
                ],
                ["Reminder opt-in", ">65%", "The offer arrives at the wrong moment."],
                [
                  "Reached Safe to Spend, session 1",
                  ">45%",
                  "The north star. Reaching the payoff in session 1 was expected to be worth about triple the 60-day retention.",
                ],
              ]}
            />
            <Grid
              items={[
                {
                  k: "The canary: bank connection at day 7",
                  v: "Not day one, because it captures people who connect immediately and those who come back through the email bridge. Day one alone would make a working two-path design look broken.",
                },
                {
                  k: "Two paths, two funnels",
                  v: "A decline was designed as a route, so each path got its own funnel. A blended number would hide which was weak.",
                },
              ]}
            />
            <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
              Design targets, never measured: the product was not released. They shaped what was
              designed.
            </p>
          </Section>

          <Section index="09" label="The call" id="the-call">
            <Claim>We had a product. We didn’t have a wedge.</Claim>
            <Table
              caption="The two options, and what each one cost"
              head={["Option", "Upside", "Cost"]}
              rows={[
                [
                  "Fund engineering for v1",
                  "Learn from real users.",
                  "A delivery channel is a feature, not a moat: cheap for an incumbent to copy once proven.",
                ],
                [
                  "✓ Stop at the end of v1 scope",
                  "Budget kept for a bet with a real wedge.",
                  "Three months of design not shipped.",
                ],
              ]}
            />
            <Body>
              What differentiated Poppins lived in voice, sequencing and interaction quality:
              real design value, but a fragile business defence. Meanwhile, the thing we’d
              compete on hardest, breadth of account coverage, was the part we controlled least.
            </Body>
          </Section>

          <Section index="10" label="What I got wrong" id="wrong">
            <Claim>We validated the experience exhaustively and the wedge late.</Claim>
            <Body>
              Testing the differentiator in two weeks, before three months of design, would have
              reached the same answer far cheaper. The stop was right; it should have come
              sooner.
            </Body>
            <Quote>Find the assumption that kills the project. Test that one first.</Quote>
            <Kicker>What carried forward</Kicker>
            <Table
              caption="The five rules that carried forward"
              firstWidth={60}
              rows={CARRIED.map((rule, i) => [String(i + 1).padStart(2, "0"), rule])}
            />
          </Section>
        </Container>

        <NextCase
          eyebrow="Back to — Case 01"
          title="Carter: fix activation before shipping features."
          to="/carter"
          thumb={carterThumb}
          thumbAlt="Carter — a retail-media DSP"
        />
      </main>

      <CaseFooter />
    </div>
  );
};

export default Poppins;
