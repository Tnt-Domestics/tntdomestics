import { Link } from '@tanstack/react-router';
import logo from '@/assets/logo.png';
import { CookieSettingsLink } from '@/components/CookieConsent';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Us', href: '/about/' },
    { label: 'Service Areas', href: '/service-areas/' },
    { label: 'San Antonio', href: '/service-areas/san-antonio/' },
    { label: 'Austin', href: '/service-areas/austin/' },
    { label: 'California', href: '/service-areas/california/' },
    { label: 'Hawaii', href: '/service-areas/hawaii/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'Book a Cleaning', href: '/book/' },
    { label: 'Contact', href: '/contact/' },
  ] as const;

  const services = [
    { label: 'Post-Construction Cleaning', href: '/post-construction/' },
    { label: 'Commercial Cleaning', href: '/commercial/' },
    { label: 'Government Facility Cleaning', href: '/government-cleaning/' },
    { label: 'Luxury Residential', href: '/residential/' },
    { label: 'Move-In/Move-Out', href: '/move-in-move-out/' },
    { label: 'Private Jet Cleaning', href: '/aviation/' },
  ] as const;

  return (
    <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
      <div className="container-wide mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="" className="h-12 w-12 object-contain" />
              <div>
                <span className="block text-lg font-bold leading-tight">TNT Domestics</span>
                <span className="text-xs text-primary-foreground/60">Professional Cleaning Services</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Where Precision, Trust, and Excellence Define Every Clean.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-primary-foreground/70 hover:text-primary-bright transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link to={service.href} className="text-primary-foreground/70 hover:text-primary-bright transition-colors text-sm">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p>Tara Sydnor, Project Manager</p>
              <p>
                <a href="tel:830-500-5791" className="hover:text-primary-bright transition-colors">
                  830-500-5791
                </a>
              </p>
              <p>
                <a href="mailto:management@tntdomestics.com" className="hover:text-primary-bright transition-colors">
                  Email Us
                </a>
              </p>
              <p className="pt-2">Texas, California &amp; Hawaii</p>
              <p>
                <a
                  href="https://share.google/P3jgf95vI4NxFNOHB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-bright transition-colors"
                >
                  Google Reviews
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-primary-foreground/10 pt-8 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['AABE', 'MBE', 'SBE', 'WBE', 'HUB'].map((cert) => (
              <span
                key={cert}
                className="px-3 py-1 bg-primary-foreground/5 text-primary-foreground/60 text-xs font-medium rounded-[4px]"
              >
                {cert} Certified
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <ul className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/privacy/" className="hover:text-primary-bright transition-colors">Privacy Policy</Link></li>
            <li><Link to="/accessibility/" className="hover:text-primary-bright transition-colors">Accessibility</Link></li>
            <li><CookieSettingsLink className="hover:text-primary-bright transition-colors" /></li>
          </ul>
          <p className="text-sm text-primary-foreground/70">
            © {currentYear} TNT Domestics. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/70 mt-2">
            UEI: Z11EBUHZY3U5 | NAICS: 561720, 562119
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;