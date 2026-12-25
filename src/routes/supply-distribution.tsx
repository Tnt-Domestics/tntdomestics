import { createFileRoute } from '@tanstack/react-router';
import ContentPage from '@/components/ContentPage';
import { pageHead } from '@/lib/seo';
import hero from '@/assets/commercial-hero.jpg';
import facility from '@/assets/commercial-1.jpg';

const faqs = [
  { q: 'What should I include in a supply support request?', a: 'Share your facility type, product requirements, current inventory and replenishment priorities so we can discuss a suitable scope.' },
  { q: 'Are products and delivery schedules fixed?', a: 'Product requirements, sourcing and timing are discussed as part of your scope and written proposal. Tell us about any required brands or specifications.' },
];

export const Route = createFileRoute('/supply-distribution')({
  staticData: { sitemap: true, sitemapLastmod: '2026-12-25' },
  head: () => pageHead('/supply-distribution/', 'Supply Distribution & Inventory Support | TNT Domestics', 'Discuss facility supply sourcing, inventory tracking and replenishment needs with TNT Domestics. Request a written scope and quote.', { faqs, service: 'Supply Distribution & Inventory Support' }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      service="supply"
      eyebrow="Facility Supply Support"
      heroImage={hero}
      heroImageAlt="Modern commercial lobby with clean floors and seating"
      h1="Supply Distribution & Inventory Support"
      answer="Keep your facility’s supply needs organized. TNT Domestics supports reliable sourcing, inventory tracking and supply management, with a scope tailored to your facility’s requirements and replenishment priorities."
      listHeadline="Support built around your facility"
      items={[
        { title: 'Supply sourcing', description: 'Discuss the products and specifications your facility needs.' },
        { title: 'Inventory tracking', description: 'Identify current stock, usage priorities and replenishment needs.' },
        { title: 'Replenishment planning', description: 'Coordinate supply requirements and timing as part of your written scope.' },
      ]}
      faqs={faqs}
      ctaHeadline="Tell us what your facility needs"
      ctaBody="Share your product list and inventory priorities so we can prepare a scoped proposal."
    >
      <section className="section-padding">
        <div className="container-wide mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <img src={facility} alt="Clean open-plan office with desks and shared work areas" loading="lazy" width={1024} height={1024} className="w-full aspect-[4/3] object-cover rounded-2xl" />
          <div><h2 className="text-3xl font-bold mb-4">Support the spaces your team uses every day</h2><p className="text-lg text-muted-foreground">A useful supply program starts with understanding your facility, not a one-size-fits-all product list. Include your preferred products and any purchasing requirements in your request.</p></div>
        </div>
      </section>
    </ContentPage>
  );
}