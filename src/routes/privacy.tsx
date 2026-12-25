import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/LegalPage";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true, sitemapLastmod: "2026-12-25" },
  head: () => pageHead("/privacy/", "Privacy Policy & Cookies | TNT Domestics", "How TNT Domestics collects, uses and protects the information you share, and how cookies and visit statistics work on tntdomestics.com."),
  component: Page,
});

function Page() {
  return (
    <LegalPage eyebrow="Privacy" title="Privacy Policy & Cookies" updated="December 25, 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          This website is run by TNT Domestics, a cleaning company based in San Antonio, Texas, serving Texas, California
          and Hawaii. If you have a question about this policy or your information, call{" "}
          <a href="tel:830-500-5791">830-500-5791</a> or <a href="mailto:management@tntdomestics.com">email us</a>.
        </p>
      </section>

      <section>
        <h2>Information you give us</h2>
        <p>When you request a consultation or quote, we collect what you enter in the form:</p>
        <ul>
          <li>Your name, phone number and email address</li>
          <li>Your city, neighborhood, ZIP code and, if you choose to add it, your street address</li>
          <li>The service you want, your preferred date, how you would like to be contacted and how you heard about us</li>
          <li>Any notes you write, and whether you agreed to receive text messages</li>
        </ul>
        <p>
          We also record which advertisement or link brought you to the form, if any. We use all of this only to respond
          to your request, prepare your care plan and quote, and provide our services. We do not sell your information.
        </p>
        <p>
          Your request is stored securely with our website host, emailed to our management team, and may be passed to
          the customer-management software we use to follow up with you.
        </p>
      </section>

      <section>
        <h2>AI assistant and saved conversations</h2>
        <p>If you choose to use our AI assistant, you sign in so your saved conversation is linked to your account. Your messages and the assistant’s replies are stored with Lovable Cloud and sent through our AI service to generate answers. Your chat is not published or shared with other visitors. Sign-in stores a session on your device so you can return to your conversation.</p>
        <p>Do not include passwords, payment details or other sensitive information in chat. The assistant provides general service guidance, not confirmed prices or appointments. To request removal of your saved chat, call us or email us using the contact information above.</p>
      </section>

      <section>
        <h2>Visit statistics</h2>
        <p>
          We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited,
          time on page, page speed and errors. This uses no cookies and doesn't identify you.
        </p>
        <p>
          These statistics record the pages visited, where visitors came from, their country, browser, operating system
          and device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked. They
          use no cookies, store nothing on your device, don't keep IP addresses and don't identify visitors. Detailed
          data is kept for 90 days and daily summaries for a year. Lovable collects this data for us.{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a>{" "}
          explains how it handles it.
        </p>
        <p>
          Where we ask first, we record clicks only after you accept. Elsewhere, we record them until you say no. If your
          browser sends a Global Privacy Control signal, we never record them.
        </p>
      </section>

      <section>
        <h2>Google Analytics and Google Tag Manager</h2>
        <p>
          We use Google Tag Manager to load Google Analytics, which helps us understand how the site is used. When
          analytics is allowed, Google Analytics sets cookies in your browser and Google receives information about your
          visit, such as the pages you view, your approximate location, and your device and browser. When analytics is
          not allowed, these cookies are not set.{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a>{" "}
          explains how Google handles this data.
        </p>
      </section>

      <section>
        <h2>Cookies and your choices</h2>
        <ul>
          <li>
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the
            same version of the site. It holds no information about you and expires within 7 days.
          </li>
          <li>Analytics cookies from Google are set only when analytics is allowed, as described above.</li>
          <li>
            Your choice is saved in your browser for 6 months after you reject and 12 months after you accept. After
            that we ask again.
          </li>
        </ul>
        <p>
          You can change your choice at any time:{" "}
          <CookieSettingsLink className="text-primary underline underline-offset-2" />. The same link is at the bottom
          of every page.
        </p>
      </section>

      <section>
        <h2>Fonts</h2>
        <p>
          The typefaces on this site are loaded from Google Fonts. To deliver them, Google receives your IP address and
          browser details. Google Fonts sets no cookies.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          You can ask us what information we hold about you, and ask us to correct or delete it. Depending on where you
          live, you may have further rights under your local privacy law. To make a request, call{" "}
          <a href="tel:830-500-5791">830-500-5791</a> or <a href="mailto:management@tntdomestics.com">email us</a>.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>When we change this policy we update the date at the top of this page.</p>
      </section>
    </LegalPage>
  );
}
