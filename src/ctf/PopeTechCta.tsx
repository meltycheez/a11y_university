// The next step with Pope Tech: at the bottom of /ctf and every challenge page (below the university's own footer, in
// root.tsx), and in a challenge's results. Infrastructure: must stay accessible, registers no scenarios.
import { useId } from "react";

const external = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M9.5 2.5h4v4M13 3 7.5 8.5" /></svg>
);
/** Opens in a new tab: leaving the page would lose a run or its results. */
const CtaLink = ({ href, className, children }: { href: string; className: string; children: string }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="visually-hidden"> (opens in a new tab)</span>{external}</a>
);

/**
 * `inResults`: inside the challenge bar, under "Challenge complete". A plain group with an h3 there, so the page doesn't
 * get two landmarks with the same name. `lang` because university pages ship without one (global-html-lang-001).
 */
export function PopeTechCta({ inResults }: { inResults?: boolean }) {
  const id = useId();
  const Box = inResults ? "div" : "section";
  const H = inResults ? "h3" : "h2";
  return (
    <Box className="ptc" lang="en" aria-labelledby={inResults ? undefined : id}>
      <div className="ptc-inner">
        <p className="ptc-brand"><img src={`${import.meta.env.BASE_URL}brand/pope-tech-mark.svg`} alt="" width="28" height="28" />Pope Tech</p>
        <H id={id} className="ptc-title">Manual and automated testing work best together</H>
        <p>Pope Tech brings both into one platform. Scan your website for accessibility issues, follow guided manual tests, and track your progress as you go.</p>
        <div className="ptc-actions">
          <CtaLink className="ptc-main" href="https://www.pope.tech/websites/free">Scan your website for free</CtaLink>
          <CtaLink className="ptc-second" href="https://www.pope.tech/demo">Schedule a demo</CtaLink>
        </div>
      </div>
    </Box>
  );
}
