import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import { Button } from "./Landingsection/pmUi";

/**
 * Site header — Figma nodes 21:1131 (desktop), 48:2709 / 48:3204 (768 / 390).
 *
 * Two designs, one component: 81px with the full link set and the Email me
 * button at lg, 55px with brand and hamburger below it. The breakpoint is lg
 * rather than md because 768 is drawn with the collapsed nav.
 *
 * The mono strapline is desktop-only in the design — at 390 the brand stands
 * alone, so it is hidden rather than wrapped.
 */
const LINKS = [
  { label: "Work", to: "/#work" },
  { label: "How I work", to: "/#how-i-work" },
  { label: "Decisions", to: "/#decisions" },
  { label: "About", to: "/resume" },
];

const RESUME_PDF = "/Suman_Sourabh_Product_Designer_Resume.pdf";
const EMAIL = "mailto:sumansourabh9155@gmail.com";

/**
 * `links` lets a case study swap the site links for its own set — the design
 * gives each case "← All work" and the two sibling cases instead of the
 * landing page's section anchors. Everything else about the header is the
 * same, so it is a prop rather than a second component.
 */
const Navbar = ({ links = LINKS }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the sheet on navigation, or it stays open over the new page.
  useEffect(() => setOpen(false), [location]);

  return (
    <header className="sticky top-0 z-50 border-b border-v3-border bg-v3-paper">
      {/* The same 1240 column as the page body, not a 1440 box with 100px
          padding. Both give 100px at exactly 1440, but the moment a scrollbar
          takes 15px the padded version stays at 100 while the centred column
          moves to 93 — and the brand stops lining up with the headline. */}
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-[20px] py-[12px] md:px-[32px] lg:px-0 lg:py-[16px]">

        <Link to="/" className="flex items-baseline gap-[14px] overflow-hidden">
          <span className="font-grotesk text-[18px] font-semibold text-v3-text whitespace-nowrap">
            Suman Sourabh
          </span>
          <span className="hidden font-mono text-v3-label uppercase text-v3-text-3 whitespace-nowrap lg:inline">
            Product · B2B SaaS &amp; AI
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[28px] lg:flex">
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="font-grotesk text-[15px] text-v3-text-2 whitespace-nowrap transition-colors hover:text-v3-text"
            >
              {label}
            </Link>
          ))}
          <a
            href={RESUME_PDF}
            download
            className="font-grotesk text-[15px] text-v3-text-2 whitespace-nowrap transition-colors hover:text-v3-text"
          >
            Résumé ↗
          </a>
          <Button href={EMAIL}>Email me</Button>
        </nav>

        {/* Three 22×2 bars, 5px apart, exactly as drawn — inside a 44px tap
            target the design doesn't show but a thumb needs. */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="pm-nav-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-[11px] flex size-[44px] items-center justify-center lg:hidden"
        >
          <span className="flex flex-col gap-[5px]">
            <span aria-hidden="true" className="block h-[2px] w-[22px] bg-v3-text-2" />
            <span aria-hidden="true" className="block h-[2px] w-[22px] bg-v3-text-2" />
            <span aria-hidden="true" className="block h-[2px] w-[22px] bg-v3-text-2" />
          </span>
        </button>
      </div>

      <div
        id="pm-nav-sheet"
        className={`overflow-hidden border-t border-v3-border transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[420px]" : "max-h-0 border-t-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-[20px] py-[8px] md:px-[32px]">
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="border-b border-v3-border py-[14px] font-grotesk text-[15px] text-v3-text-2"
            >
              {label}
            </Link>
          ))}
          <a
            href={RESUME_PDF}
            download
            className="border-b border-v3-border py-[14px] font-grotesk text-[15px] text-v3-text-2"
          >
            Résumé ↗
          </a>
          <Button href={EMAIL} className="my-[16px] w-full">
            Email me
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
