import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DETAILS: Record<string, { title: string; scope: string }> = {
  'post-construction': { title: 'Plan your post-construction clean', scope: 'Share your project size, construction phase, remaining trades and target handover date.' },
  commercial: { title: 'Plan your facility cleaning program', scope: 'Share your facility type, square footage, operating hours and preferred cleaning schedule. For government work, include procurement and reporting requirements.' },
  residential: { title: 'Plan care around your home', scope: 'Share your home size, surface-care priorities and preferred housekeeping frequency.' },
  move: { title: 'Plan your move-in or move-out clean', scope: 'Share your property size, occupancy status, appliance-cleaning needs and move date.' },
  supply: { title: 'Plan your supply and inventory support', scope: 'Share your facility needs, product list, current inventory and replenishment priorities.' },
  government: { title: 'Plan your public-facility scope', scope: 'Share your solicitation or scope, facility requirements, service schedule and reporting expectations.' },
  aviation: { title: 'Plan your aircraft cleaning', scope: 'Share your aircraft type, location, interior or exterior priorities and flight schedule.' },
};

export default function ServiceJourney({ service, ctaLabel = 'Request a Quote' }: { service: string; ctaLabel?: string }) {
  const details = DETAILS[service];
  if (!details) return null;
  return (
    <section className="section-padding bg-muted/30" aria-label="Your path to booking">
      <div className="container-wide mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">From your priorities to a written plan</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">{details.title}</h2>
          <p className="text-lg text-muted-foreground">A clear scope comes before scheduling. Here’s how to get started.</p>
        </div>
        <ol className="grid md:grid-cols-3 gap-6 list-none p-0">
          {[
            { title: 'Tell us what you need', body: details.scope },
            { title: 'Review your written proposal', body: 'We discuss your priorities and prepare a written care plan or scoped proposal with your quote.' },
            { title: 'Agree on scope and scheduling', body: 'Confirm the service details and coordinate timing before work is scheduled.' },
          ].map((step, index) => (
            <li key={step.title} className="bg-card border border-border/50 rounded-2xl p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold mb-4" aria-hidden="true">{index + 1}</span>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <Button size="lg" asChild className="mt-8">
          <Link to="/book/" search={{ service }}>{ctaLabel}<ArrowRight aria-hidden="true" className="size-4 ml-2" /></Link>
        </Button>
        <p className="text-sm text-muted-foreground mt-3">Your service will already be selected in the request form.</p>
      </div>
    </section>
  );
}