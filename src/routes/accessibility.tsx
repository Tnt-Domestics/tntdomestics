import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/accessibility")({
  staticData: { sitemap: true, sitemapLastmod: "2026-12-25" },
  head: () => pageHead("/accessibility/", "Accessibility Statement | TNT Domestics", "TNT Domestics works to make tntdomestics.com usable for everyone, including people who use screen readers, keyboards and other assistive technology."),
  component: Page,
});

function Page() {
  return (
    <LegalPage eyebrow="Accessibility" title="Accessibility Statement" updated="December 25, 2026">
      <section>
        <h2>Our commitment</h2>
        <p>
          TNT Domestics wants everyone to be able to use this website, including people who use screen readers,
          keyboards, voice control, screen magnification and other assistive technology. We build and review the site
          against the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.
        </p>
      </section>

      <section>
        <h2>What we have done</h2>
        <ul>
          <li>Text and buttons use colors with enough contrast to read comfortably</li>
          <li>Every page can be used with a keyboard alone, with a visible outline on the item in focus</li>
          <li>A "Skip to main content" link lets keyboard and screen reader users pass the menu</li>
          <li>Images have text descriptions, and form fields have labels and clear error messages</li>
          <li>Pages use headings and landmarks so assistive technology can move through them</li>
          <li>Animation is switched off for visitors whose device asks for reduced motion</li>
        </ul>
      </section>

      <section>
        <h2>Tell us about a problem</h2>
        <p>
          If any part of this site is hard for you to use, or you would rather request a consultation or quote another
          way, call <a href="tel:830-500-5791">830-500-5791</a> or{" "}
          <a href="mailto:management@tntdomestics.com">email us</a>. Tell us the page and what went wrong, and we will
          help you directly and work on a fix.
        </p>
      </section>
    </LegalPage>
  );
}
