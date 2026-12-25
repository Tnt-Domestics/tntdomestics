import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import logo from '@/assets/logo.png';

const Header = ({ overlay = true }: { overlay?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Residential', href: '/residential/' },
    { label: 'Commercial', href: '/commercial/' },
    { label: 'Government', href: '/government-cleaning/' },
    { label: 'Post-Construction', href: '/post-construction/' },
    { label: 'Aviation', href: '/aviation/' },
    { label: 'Service Areas', href: '/service-areas/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] as const;

  const solid = !overlay || isScrolled || isMobileMenuOpen;
  const linkColor = solid ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white';
  const underline = solid ? 'after:bg-primary' : 'after:bg-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-card/95 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-card focus:px-4 focus:py-3 focus:font-medium focus:text-foreground focus:shadow-elevated"
      >
        Skip to main content
      </a>
      {/* Top bar */}
      <div className="hidden md:block bg-primary text-primary-foreground">
        <div className="container-wide mx-auto px-6 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:830-500-5791" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-4 h-4" aria-hidden="true" />
              830-500-5791
            </a>
            <a href="mailto:management@tntdomestics.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email Us
            </a>
          </div>
          <span className="text-primary-foreground">Luxury Residential · Commercial · Government · Aviation</span>
        </div>
      </div>

      {/* Main navigation */}
      <nav aria-label="Main" className="container-wide mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" aria-label="TNT Domestics home" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt=""
              className="h-12 w-12 sm:h-14 sm:w-14 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className={`block text-xl font-bold leading-tight transition-colors ${solid ? 'text-primary' : 'text-white'}`}>TNT Domestics</span>
              <span className={`text-xs tracking-wide transition-colors ${solid ? 'text-muted-foreground' : 'text-white/70'}`}>Professional Cleaning Services</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all hover:after:w-full ${linkColor} ${underline}`}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="default" size="sm" className="ml-2" asChild>
              <Link to="/book/">
                Schedule a Consultation
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className={`xl:hidden flex h-11 w-11 items-center justify-center transition-colors ${solid ? 'text-foreground' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="xl:hidden mt-4 pb-4 border-t border-border animate-fade-in bg-card/95 backdrop-blur-md -mx-6 px-6 rounded-b-xl">
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-foreground/80 hover:text-primary transition-colors py-3 border-b border-border/50 last:border-b-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-3">
                <a href="tel:830-500-5791" className="text-sm text-muted-foreground py-3"><span aria-hidden="true">📞 </span>830-500-5791</a>
                <a href="mailto:management@tntdomestics.com" className="text-sm text-muted-foreground py-3"><span aria-hidden="true">✉️ </span>Email Us</a>
              </div>
              <Button variant="default" className="mt-3" asChild>
                <Link to="/book/" onClick={() => setIsMobileMenuOpen(false)}>
                  Schedule a Consultation
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;