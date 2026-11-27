import { HelmetProvider } from "react-helmet-async";

import useSeo from "./useSeo";
import { SITE_NOINDEX, SITE_URL, absoluteUrl } from "../seo/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Suman Sourabh",
  url: SITE_URL,
  // Schema should only ever assert what the pages themselves say, and this
  // build's pages say Product Manager.
  jobTitle: "Product Manager",
  description:
    "Product Manager with a design and CS/ML background — B2B SaaS and AI, from activation and workflow problems to agentic product decisions, close to design and engineering.",
  sameAs: [
    "https://www.linkedin.com/in/sumansourabh9155/",
    "https://github.com/sumansourabh9155",
  ],
  // Stated because the resume and the FAQ both state it. Schema should only
  // ever assert what the page itself says.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Lovely Professional University",
  },
  knowsAbout: [
    "Product Management",
    "Product Strategy",
    "Prioritisation",
    "User Research",
    "Funnel Analysis",
    "B2B SaaS",
    "Agentic AI",
    "Design Systems",
    "Accessibility",
    "SQL",
    "React",
  ],
};

const caseStudiesItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Product Decision Memos",
  description:
    "Case studies written as decision memos: the problem, the call that was made, what was rejected, and the measured outcome.",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "CreativeWork",
        name: "Carter — Fix Activation Before Shipping Features",
        url: absoluteUrl("/carter"),
        description:
          "Making the case to pause the roadmap and fix a leaking activation funnel on a retail-media DSP, then expanding across 12 networks and adding an agentic campaign assistant.",
        about: "AdTech / Retail Media",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "CreativeWork",
        name: "Atlas — Six Templates, Not 130 Custom Sites",
        url: absoluteUrl("/atlas"),
        description:
          "Standardising a 130-clinic veterinary network onto six archetypes and a relational content model, then shipping a no-code builder.",
        about: "Veterinary healthcare / Enterprise CMS",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "CreativeWork",
        name: "Poppins — Deciding Not to Build",
        url: absoluteUrl("/poppins"),
        description:
          "A conversational finance app taken from whiteboard to high fidelity, and the team decision to stop at v1 scope before engineering spent anything.",
        about: "iOS / Consumer Fintech",
      },
    },
  ],
};

const SeoHead = ({
  title = "Suman Sourabh | Product Manager — B2B SaaS & AI",
  description = "Product Manager with a design and CS/ML background. Decision memos from B2B SaaS, agentic AI and a healthcare CMS: the call made, what was rejected, and the measured outcome.",
  keywords = "product manager, APM, AI product manager, B2B SaaS, product strategy, prioritisation, user research, agentic AI, design systems",
  /**
   * A site-relative path ("/carter"), not an absolute URL. Pages used to
   * hard-code the full domain, which is exactly what broke under two hosts:
   * the subdomain would declare the apex as its canonical and de-index itself.
   */
  canonicalUrl = "/",
  ogImage = "/og-image.png",
  includeSchemas = ["person", "caseStudies"],
  // useSeo has always supported this; the wrapper was dropping it silently, so
  // no page could opt out of indexing. It now also inherits the deployment's
  // own setting, so the secondary host noindexes without touching any page.
  noindex = SITE_NOINDEX,
}) => {
  const schemaMap = {
    person: personSchema,
    caseStudies: caseStudiesItemList,
  };

  useSeo({
    title,
    description,
    keywords,
    canonicalUrl: absoluteUrl(canonicalUrl),
    ogImage: absoluteUrl(ogImage),
    noindex: noindex || SITE_NOINDEX,
    jsonLd: includeSchemas.map((key) => schemaMap[key]).filter(Boolean),
  });

  return null;
};

export { SeoHead, HelmetProvider };
export default SeoHead;
