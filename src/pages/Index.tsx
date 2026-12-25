import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Standards from '@/components/Standards';
import Credentials from '@/components/Credentials';
import Clients from '@/components/Clients';
import GoogleReviews from '@/components/GoogleReviews';
import WhyChooseUs from '@/components/WhyChooseUs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FaqSection from '@/components/FaqSection';
import { homeFaqs } from '@/content/faqs';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <GoogleReviews />
        <Services />
        <Standards />
        <Credentials />
        <Clients />
        <WhyChooseUs />
        <FaqSection faqs={homeFaqs} className="bg-muted/30" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;