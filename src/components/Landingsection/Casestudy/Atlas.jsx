import Navbar from "../../Navbar";
import SeoHead from "../../SeoHead";
import { Container } from "../pmUi";

import AtlasTaxonomy from "./AtlasTaxonomy";
import {
  Body,
  CaseFooter,
  CaseHeader,
  Callout,
  Claim,
  Evidence,
  Grid,
  InlinePlate,
  InThirtySeconds,
  Kicker,
  MetricGrid,
  NextCase,
  PairRow,
  Plate,
  Quote,
  Results,
  Section,
  SlackQuote,
  Table,
} from "./pmCase";

import banner from "../../../assets/atlas/Banner.png";
import contentArchitecture from "../../../assets/atlas/charcount.png";
import mobileTemplate from "../../../assets/atlas/Mobile.png";
import poppinsThumb from "../../../assets/pm-v3/thumb-poppins.png";
import siteBuilder from "../../../assets/atlas/Sitebuilder.png";
import templateManager from "../../../assets/atlas/Templatemanager.png";

/**
 * Case 02 · Atlas — Figma node 12:484.
 *
 * The argument of this one is that the layout was never the decision: the
 * data model was. So the memo spends its middle on the taxonomy and the
 * relational CMS, and the templates are one row of two plates rather than a
 * gallery of five.
 */
const NAV_LINKS = [
  { label: "← All work", to: "/#work" },
  { label: "Carter", to: "/carter" },
  { label: "Poppins", to: "/poppins" },
];

const META = [
  { k: "My role", v: "Sole designer: specs, acceptance criteria, phased rollout" },
  { k: "Team", v: "8 people · 2 PMs · 2-week sprints" },
  { k: "Timeline", v: "3 phases, two stints" },
  { k: "Surface", v: "Clinic sites · relational CMS · no-code builder" },
];

const RESULTS = [
  { value: "+41%", label: "Organic traffic, within 6 months" },
  { value: "+16%", label: "Booking conversion" },
  { value: "+74%", label: "Pages indexed by Google" },
  { value: "100+", label: "Clinics live on the new architecture" },
  { value: "+1", label: "Client network won on the same system" },
];

const SUMMARY = [
  {
    k: "Situation",
    v: "A veterinary network acquiring clinics faster than it could bring them online: 130 sites, duplicate content, and every edit an IT ticket.",
  },
  {
    k: "What I did",
    v: "Defined the six archetypes, designed the relational content model and the no-code builder, ran template revisions live with clients, and proposed the AI model behind the reviews feature.",
  },
  {
    k: "Who decided",
    accent: true,
    v: "Mostly my calls: the archetypes, the content model, the builder’s structure, the accessibility baseline and the reviews model. Phase scope and sign-off were shared with the two PMs and client stakeholders.",
  },
  {
    k: "Business outcome",
    v: "Delivered on time. Organic traffic +41% and bookings +16%. Revenue grew, and the same system won one more client network.",
  },
];

const Atlas = () => {
  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Atlas — six templates, not 130 custom sites | Suman Sourabh"
        description="A veterinary network was acquiring clinics faster than it could bring them online. I mapped 130 sites to six archetypes, designed the relational content model underneath them, and shipped a no-code builder: +41% organic traffic, +16% bookings."
        keywords="product manager case study, healthcare CMS, information architecture, taxonomy, design system, WCAG 2.1 AA, SEO, no-code builder"
        canonicalUrl="/atlas"
      />
      <Navbar links={NAV_LINKS} />

      <main id="main">
        <CaseHeader
          eyebrow="Case 02 · Atlas · Veterinary network · Healthcare CMS 0→1"
          title="Six templates, not 130 custom sites."
          intro="Atlas was acquiring clinics faster than it could bring them online: 130 sites with no shared architecture, duplicate content, and every edit stuck behind an IT ticket. I standardised the network, designed the data model underneath it, then shipped a no-code builder so clinics stopped needing engineering."
          meta={META}
        />

        <Results
          items={RESULTS}
          definitions="Definitions · Organic traffic: Google organic sessions, 6 months after launch vs before. Booking conversion: site visits ending in a completed booking. Pages indexed: clinic pages in Google’s index. Internal and Search Console data."
        />

        <InThirtySeconds rows={SUMMARY} />

        <Plate
          className="pt-[48px]"
          eager
          src={banner}
          alt="Atlas — the clinic network as one ecosystem of shared templates and a single content model"
          caption="One ecosystem: shared templates, one content model, local control where it’s safe."
        />

        {/* ── The memo ───────────────────────────────────────────────── */}

        <Container className="pt-[40px]">
          <Section index="01" label="Problem" id="problem">
            <Claim>130 sites, three failures, one growth bottleneck.</Claim>
            <Quote>
              “We’re acquiring clinics faster than we can bring them into the network
              properly.” — Atlas leadership
            </Quote>
            <Table
              caption="The three failures behind the bottleneck"
              rows={[
                [
                  "SEO governance",
                  "Duplicate content across sister clinics. Google penalised the same doctor bios on 40+ pages.",
                ],
                [
                  "Emergency abandonment",
                  "Pet owners in crisis couldn’t find hours, address or a phone number.",
                ],
                [
                  "IT as gatekeeper",
                  "Changing clinic hours meant an IT ticket and days of waiting.",
                ],
              ]}
            />
          </Section>

          <Section index="02" label="Discovery" id="discovery">
            <Claim>Weeks of auditing before a single template.</Claim>
            <Body>
              I categorised every clinic by type, mapped the journeys pet owners actually take,
              and ran heuristic evaluations on the worst-performing sites. The audit is what
              turned “130 sites need a redesign” into three specific, fixable failures.
            </Body>
            <Evidence
              label="Methods"
              items={[
                "Clinic audit",
                "Journey mapping",
                "Heuristic eval",
                "SEO analysis",
                "Stakeholder interviews",
                "Content audit",
              ]}
            />
            <Callout label="The insight that set the bar">
              The most engaged emergency visitors were elderly pet owners. A 70-year-old whose
              dog collapses at 2 a.m. can’t parse cluttered navigation. So WCAG 2.1 AA became a
              non-negotiable baseline: high contrast, generous type, and time-critical info
              above the fold on every template.
            </Callout>
            <Kicker>What I owned</Kicker>
            <Grid
              items={[
                {
                  k: "Specs & phased rollout",
                  v: "Design specs for each phase: scope, acceptance criteria and rollout strategy for every location.",
                },
                {
                  k: "Data architecture",
                  v: "The relational taxonomy: services, specialists and locations as connected records, not static pages.",
                },
                {
                  k: "0-to-1 product",
                  v: "Scoped, specced and shipped the no-code site builder from scratch.",
                },
              ]}
            />
            <Body wide>
              Timeline: I led the first phase for about six months, moved to Carter while
              supporting Atlas part-time, then returned full-time as the later phases ramped up.
            </Body>
          </Section>

          <Section index="03" label="Phase 1 · Standardise" id="standardise">
            <Claim>Map every clinic to one of six archetypes.</Claim>
            <Table
              caption="The three options, and what each one cost"
              head={["Option", "Upside", "Cost"]}
              rows={[
                [
                  "One template",
                  "Cheapest to build and run.",
                  "Ignores real differences between GP, ER and specialty care.",
                ],
                [
                  "130 bespoke sites",
                  "Every clinic gets what it asks for.",
                  "Unsustainable, duplicate content, months to onboard a clinic.",
                ],
                [
                  "✓ 5 archetypes + 1 brand site",
                  "A new clinic maps to a template in its first week.",
                  "Needs deliberate flex points for local needs.",
                ],
              ]}
            />
            <PairRow
              items={[
                {
                  src: mobileTemplate,
                  alt: "Atlas multi-location clinic template on mobile — click-to-call, directions and hours above the fold",
                  k: "Multi-location template",
                  v: "Mobile-first: click-to-call, directions and hours first.",
                  note: "GP · ER · SPEC · SPEC+ER · MULTI · BRAND",
                },
                {
                  src: templateManager,
                  alt: "Atlas template manager — shared skeleton with local flex points and a live clinic preview",
                  k: "Template manager",
                  v: "Shared skeleton, local flex points, live clinic preview.",
                  note: "Hours, not months, to integrate a clinic",
                },
              ]}
            />
          </Section>

          <Section index="04" label="Phase 2 · Relational CMS" id="cms">
            <Claim>Every off-the-shelf CMS failed the test, so we built a relational one.</Claim>
            <Body>
              Static pages go wrong the moment a doctor leaves or a service changes. I made
              every specialist, service and location a single record in a four-level taxonomy.
              Update once and it cascades to every linked page. A search for “oncology” finds
              the right specialists and the clinics equipped for it, with no manual linking.
            </Body>
            <InlinePlate
              src={contentArchitecture}
              alt="Atlas content architecture — services, specialists and locations as connected records"
            />
            <AtlasTaxonomy />
            <Kicker>Four capabilities the relational model made possible</Kicker>
            <Grid
              items={[
                {
                  k: "Single source of truth",
                  v: "Every specialist, service and location is one record. Update centrally, cascade to every linked page.",
                },
                {
                  k: "Relational linking",
                  v: "Specialists to certifications, services to locations. Google’s schema finally read Atlas as one ecosystem.",
                },
                {
                  k: "Block-level pages",
                  v: "Clinics assemble pages from pre-approved blocks, like doctor spotlights and service cards, without code.",
                },
                {
                  k: "Parent–child hierarchy",
                  v: "Multi-location groups get a parent page; child locations inherit brand elements automatically.",
                },
              ]}
            />
            <MetricGrid
              items={[
                { value: "−45%", label: "Navigational friction, from session analysis" },
                { value: "0", label: "Duplicate-content penalties after canonicalisation" },
                { value: "Hours", label: "To integrate a newly acquired clinic" },
              ]}
            />
            <Body>
              Branding call: acquired clinics wanted to keep their identity. Clinics pick their
              own palette; the design system maps each choice to WCAG-safe shades. Identity
              without breaking accessibility.
            </Body>
          </Section>

          <Section index="05" label="Phase 3 · Site builder" id="builder">
            <Claim>Templates handled 90%. The last 10% was clogging engineering.</Claim>
            <Body>
              So the third phase was a no-code site builder. Every block is pre-governed by the
              design system: managers choose layout and content, not colours or type. Relational
              components pull doctor photos, bios and credentials from the central record.
            </Body>
            <InlinePlate
              src={siteBuilder}
              alt="Atlas no-code site builder — pre-governed blocks assembled into a clinic page"
            />
            <Grid
              items={[
                {
                  k: "Invisible constraints",
                  v: "Every block is pre-governed by the design system. Managers choose layout and content, not colours or type: creative freedom, zero brand violations.",
                },
                {
                  k: "Relational components",
                  v: "Drop in a Doctor Card and the photo, bio and credentials fill in from the central record: the same layer powering the network.",
                },
              ]}
            />
          </Section>

          <Section index="06" label="AI call" id="ai-call">
            <Claim>I proposed the model behind the reviews feature.</Claim>
            <Body>
              Google reviews are the strongest trust signal on a clinic page, but raw reviews
              are noisy. I suggested an open model from Hugging Face to optimise how reviews
              were processed and shown on clinic pages.
            </Body>
            <Grid
              items={[
                {
                  k: "Client-led",
                  v: "Most of the feedback came straight from clinic clients, and it was positive.",
                },
                {
                  k: "Paid for",
                  v: "Clients paid for it: an AI feature with revenue attached, not a demo.",
                },
                {
                  k: "Converted",
                  v: "It supported booking conversion on Atlas clinic pages.",
                },
              ]}
            />
          </Section>

          <Section index="07" label="Said no to" id="said-no">
            <Claim>Three asks that would have sunk the roadmap.</Claim>
            <Table
              caption="What was cut from scope, and why"
              head={["Cut", "Why"]}
              rows={[
                ["Per-clinic custom workflows", "Unsustainable at 130 clinics."],
                ["Real-time chat", "A 6-month build with unclear adoption."],
                ["Patient portal login", "Compliance risk, and out of scope for phase 2."],
              ]}
            />
            <Body>
              Each one went into the PRD’s parking lot with the specific signal that would
              reopen it.
            </Body>
          </Section>

          <Section index="08" label="What I got wrong" id="wrong">
            <Claim>Full freedom in the builder broke the pages.</Claim>
            <Body>
              v1 let managers reorder any section. Within weeks, pages had booking CTAs below
              the fold and hero sections halfway down. I switched to fixed structural zones with
              flexible content blocks inside them: layout integrity kept, creative freedom kept.
            </Body>
            <Quote>Give people freedom inside the structure, never over it.</Quote>
          </Section>

          <Section index="09" label="Iteration &amp; outcome" id="outcome">
            <Claim>No lab A/B tests: we iterated on live sites.</Claim>
            <Body>
              Templates went live, then changed with what actually arrived: new content, new
              clinic scenarios. With clients, we added pages, removed sections that didn’t earn
              their place, and revised templates continuously. That loop is what moved SEO.
            </Body>
            <Body>
              The real test came later: the same templates and content model were reused for a
              larger network without a redesign, and that network became a new client. The
              layout was never the decision. The data model was.
            </Body>
            <SlackQuote
              who="Manager, Shyftlabs"
              tags={[
                { label: "@Suman Sourabh", fg: "#e8b931", bg: "#3d3518" },
                { label: "+2 designers", fg: "#5da8e0", bg: "#1d2c3a" },
              ]}
              note="Message from my manager after the first sessions with clinic teams. Two fellow designers are tagged too: the credit was shared."
            >
              Hearing great feedback from the hospital teams in our initial sessions last week,
              for great design and seamless website structure so kudos to all the designers for
              the great effort here!
            </SlackQuote>
          </Section>
        </Container>

        <NextCase
          eyebrow="Next — Case 03"
          title="Poppins: deciding not to build."
          to="/poppins"
          thumb={poppinsThumb}
          thumbAlt="Poppins — a childcare marketplace concept"
        />
      </main>

      <CaseFooter />
    </div>
  );
};

export default Atlas;
