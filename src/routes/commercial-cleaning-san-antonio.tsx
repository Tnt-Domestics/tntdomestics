import { createFileRoute, Link } from "@tanstack/react-router";
import ContentPage from "@/components/ContentPage";
import { pageHead } from "@/lib/seo";
import hero from "@/assets/commercial-hero.jpg";

export const Route = createFileRoute("/commercial-cleaning-san-antonio")({
  staticData: { sitemap: true, sitemapLastmod: "2026-12-25" },
  head: () => pageHead("/commercial-cleaning-san-antonio/", "Commercial Cleaning Services in San Antonio | TNT Domestics", "Office and clinic cleaning, recurring janitorial schedules, day porter support and floor care in San Antonio. Request a scoped proposal from TNT Domestics.", { service: "Commercial Cleaning Services in San Antonio" }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      service="commercial"
      eyebrow="San Antonio Facility Care"
      heroImage={hero}
      heroImageAlt="Modern commercial office lobby"
      h1="Commercial Cleaning Services in San Antonio"
      answer="TNT Domestics provides commercial cleaning for San Antonio offices, medical clinics and multi-tenant properties. Combine recurring janitorial service, day porter support and planned floor care in a written scope that reflects your building's hours, access requirements and daily activity."
      listEyebrow="Build Your Service Scope"
      listHeadline="Choose the support your facility needs"
      items={[
        { title: "Office cleaning", description: "Include workspaces, conference rooms, lobbies, restrooms and break rooms in a recurring cleaning program. Identify shared areas and high-use spaces when discussing your scope." },
        { title: "Clinic cleaning and sanitization", description: "Discuss medical-office and clinic spaces, high-touch surfaces and facility-specific disinfection requirements so the proposal reflects the work you need." },
        { title: "Recurring janitorial schedules", description: "Plan evening or overnight service around operating hours, security requirements and access procedures. Define tasks and cleaning frequency in the written scope." },
        { title: "Day porter support", description: "Maintain restrooms and shared spaces during operating hours, with duties defined around building activity rather than a one-size-fits-all checklist." },
        { title: "Floor care and periodic cleaning", description: "Include planned floor care, window cleaning and high-dust work alongside routine janitorial service. Specify the areas and cadence your facility requires." },
        { title: "Waste and consumables", description: "Discuss trash removal, recycling support and restroom or break-room restocking as part of your facility's cleaning program." },
      ]}
      faqs={[]}
      ctaHeadline="Request a San Antonio facility proposal"
      ctaBody="Tell us about your facility, priorities and preferred schedule. We discuss your needs and prepare a scoped proposal before scheduling service."
    >
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">What to include in your quote request</h2>
          <p className="text-lg text-muted-foreground mb-6">A useful cleaning scope starts with how your building is used. Share the facility type, approximate size, areas to be cleaned, operating hours and desired start date. Note any access restrictions and whether you need daytime support, after-hours cleaning or periodic floor care.</p>
          <ol className="list-decimal pl-6 space-y-4 text-muted-foreground">
            <li><strong className="text-foreground">Describe the facility.</strong> Identify office, clinic, common-area and restroom needs, including the spaces that see the most daily use.</li>
            <li><strong className="text-foreground">Discuss priorities and timing.</strong> A coordinator reviews your needs, preferred schedule and access requirements.</li>
            <li><strong className="text-foreground">Review the scoped proposal.</strong> Confirm the tasks and service cadence before work is scheduled.</li>
          </ol>
        </div>
      </section>
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6">Clear scope, documented service</h2>
          <p className="text-lg text-muted-foreground mb-6">Based in San Antonio, TNT Domestics uses defined scopes, background-checked professionals and documented inspections for commercial programs. Facility managers can discuss service logs and quality-assurance reporting as part of their account requirements.</p>
          <p className="text-muted-foreground">Managing a broader program? <Link to="/commercial/" className="text-primary font-semibold underline underline-offset-4">View our commercial and institutional cleaning programs</Link> for the full service offering.</p>
        </div>
      </section>
    </ContentPage>
  );
}