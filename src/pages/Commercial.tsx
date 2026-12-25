import { Building2, Sparkles, Shield, ClipboardCheck, Users, FileCheck, Calendar, Recycle, Wind } from 'lucide-react';
import ServicePage from '@/components/ServicePage';
import { Link } from '@tanstack/react-router';
import { commercialFaqs } from '@/content/faqs';
import hero from '@/assets/commercial-hero.jpg';
import img1 from '@/assets/commercial-1.jpg';
import img2 from '@/assets/natural-mirror-cleaning.jpg.asset.json';
import img3 from '@/assets/commercial-3.jpg';
import img4 from '@/assets/commercial-4.jpg';

const Commercial = () => (
  <ServicePage
      service="commercial"
    eyebrow="Government & Commercial Division"
    badgeIcon={Building2}
    heroImage={hero}
    heroImageAlt="Modern commercial office lobby"
    title="Commercial Cleaning & Janitorial Services in San Antonio"
    titleAccent=""
    tagline="TNT Domestics provides recurring commercial janitorial service in San Antonio and across Texas for offices, medical clinics, campuses and multi-tenant properties. Programs include nightly cleaning, day porters, restroom and break-room service, floor care and electrostatic disinfection, with documented inspections delivered to facility managers."
    introEyebrow="Institutional Grade"
    introHeadline="Programs Structured for"
    introHeadlineAccent="Regulated Environments"
    intro="TNT Domestics is credentialed for government contracting and built to meet the operational demands of commercial and institutional clients. We deliver measurable quality through defined scopes, trained crews, and transparent reporting on every engagement."
    servicesEyebrow="Facility Services"
    servicesHeadline="Full-Scope Commercial Programs"
    services={[
      {
        icon: Sparkles,
        title: 'Janitorial & Nightly Service',
        description: 'Recurring janitorial programs for office towers, campuses, and multi-tenant properties.',
      },
      {
        icon: Shield,
        title: 'Healthcare & Sanitization',
        description: 'Hospital-grade disinfection protocols for clinics, medical offices, and healthcare facilities.',
      },
      {
        icon: FileCheck,
        title: 'Government Contracting',
        description: 'UEI-registered and NAICS-classified. Ready to perform on federal, state, and municipal contracts.',
      },
      {
        icon: ClipboardCheck,
        title: 'Quality Assurance Reporting',
        description: 'Digital inspections, service logs, and monthly QA reports delivered to facility managers.',
      },
      {
        icon: Users,
        title: 'Trained, Uniformed Crews',
        description: 'Background-checked, uniformed teams with dedicated site supervisors and clear chain of command.',
      },
      {
        icon: Calendar,
        title: 'Scheduled Deep Cleans',
        description: 'Quarterly and annual floor care, window cleaning, and high-dust programs built into your contract.',
      },
      {
        icon: Recycle,
        title: 'Waste & Recycling Management',
        description: 'Trash removal, recycling program support, and consumables restocking across restrooms and break rooms.',
      },
      {
        icon: Wind,
        title: 'Electrostatic Disinfection',
        description: 'Wide-area electrostatic spraying for high-touch surfaces, boardrooms, and shared spaces on demand.',
      },
    ]}
    standardsEyebrow="Operating Standards"
    standardsHeadline="Accountable, Documented,"
    standardsHeadlineAccent="Compliant"
    standardsBlurb="Facility managers and contracting officers get predictable outcomes because our programs are engineered around measurable standards and clear reporting."
    standards={[
      'UEI-registered federal contractor',
      'NAICS 561720 & 562119 classifications',
      'MBE, WBE, and HUB certifications',
      'OSHA-aligned safety protocols',
      'Insured, bonded, and background-checked crews',
      'Digital inspection and reporting portal',
    ]}
    highlightTitle="Institutional Compliance"
    highlightValue="24/7"
    highlightBody="Day porter, evening, and overnight coverage designed around your facility's operating hours, security posture, and access requirements."
    gallery={[
      { src: img1, alt: 'Clean open-plan office', label: 'Office & Workspace Care' },
      { src: img2.url, alt: 'Gloved hand cleaning a mirror with a sponge', label: 'Glass & Surface Care' },
      { src: img3, alt: 'Spotless executive conference room', label: 'Boardrooms & Executive Suites' },
      { src: img4, alt: 'Sanitized medical exam room', label: 'Healthcare & Clinical Spaces' },
    ]}
    ctaHeadline="Ready to Contract with TNT?"
    faqs={commercialFaqs}
    ctaBody="Request a scoped proposal for your facility, contract, or multi-site portfolio."
  >
    <section className="section-padding bg-muted/30">
      <div className="container-narrow mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-4">Planning commercial cleaning in San Antonio?</h2>
        <p className="text-lg text-muted-foreground mb-6">Explore how office and clinic cleaning, janitorial schedules, day porter support and floor care fit into a scoped program for your San Antonio facility.</p>
        <Link to="/commercial-cleaning-san-antonio/" className="text-primary font-semibold underline underline-offset-4">Explore San Antonio commercial cleaning services</Link>
        <p className="mt-6 text-muted-foreground">Requesting a scope for a public facility? <Link to="/government-cleaning/" className="text-primary font-semibold underline underline-offset-4">Explore government facility cleaning and request a proposal</Link>.</p>
      </div>
    </section>
  </ServicePage>
);

export default Commercial;
