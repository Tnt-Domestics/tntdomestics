import { Link } from '@tanstack/react-router';
import { ArrowRight, Phone, ShieldCheck, Star, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => (
  <section className="relative flex items-center pt-32 pb-12 md:pt-44 md:pb-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src={heroImage}
        fetchPriority="high"
        width={1920}
        height={1080}
        alt=""
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
    </div>

    <div className="container-wide mx-auto px-6 relative z-10">
      <div className="max-w-3xl">
        <p className="text-primary-bright text-sm font-semibold tracking-wide mb-4">
          A cleaner home. More time for what matters.
        </p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.1] mb-5">
          Luxury House Cleaning in San Antonio &amp; Austin
        </h1>
        <p className="text-base md:text-lg text-primary-foreground/90 max-w-2xl mb-6">
          TNT Domestics provides recurring house cleaning, deep cleaning and estate housekeeping tailored to your schedule. Enjoy a cared-for home and more time for your day.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button size="lg" className="group shadow-teal" asChild>
            <Link to="/book/">
              Schedule a Consultation
              <ArrowRight aria-hidden="true" className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button size="lg" variant="secondary" className="shadow-elevated" asChild>
            <a href="tel:830-500-5791">
              <Phone aria-hidden="true" className="w-5 h-5 mr-2" />
              Call Us: 830-500-5791
            </a>
          </Button>
        </div>
        <p className="text-sm text-primary-foreground/90 mt-3">
          Tell us what you need. Receive a written care plan and quote before cleaning is scheduled.
        </p>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-sm text-primary-foreground/90" aria-label="Why choose TNT Domestics">
          <li className="flex items-center gap-2"><Star aria-hidden="true" className="w-4 h-4 shrink-0 text-primary-bright" />5.0 Google rating</li>
          <li className="flex items-center gap-2"><ShieldCheck aria-hidden="true" className="w-4 h-4 shrink-0 text-primary-bright" />Background-checked professionals</li>
          <li className="flex items-center gap-2"><ClipboardCheck aria-hidden="true" className="w-4 h-4 shrink-0 text-primary-bright" />Personalized care plans</li>
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
