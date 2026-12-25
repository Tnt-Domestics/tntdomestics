import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CallButton from '@/components/CallButton';

type Props = { eyebrow: string; title: string; updated: string; children: ReactNode };

/** Plain reading layout for policy pages. */
const LegalPage = ({ eyebrow, title, updated, children }: Props) => (
  <div className="min-h-screen bg-background">
    <Header />
    <main id="main-content">
      <section className="pt-36 pb-12 bg-linear-to-br from-teal-700 to-primary text-primary-foreground">
        <div className="container-narrow mx-auto px-6">
          <span className="inline-block bg-primary-foreground/10 border border-primary-foreground/30 rounded-full px-4 py-2 mb-6 text-sm font-medium">{eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-4">{title}</h1>
          <p className="text-primary-foreground/90">Last updated {updated}</p>
          <div className="mt-6 flex flex-col sm:flex-row"><CallButton /></div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-3xl space-y-10 text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:text-muted-foreground [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_section]:space-y-3">
          {children}
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default LegalPage;
