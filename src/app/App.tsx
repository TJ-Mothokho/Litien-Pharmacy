import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { StructuredData } from './components/StructuredData';
import pharmacyData from './data/pharmacy-data.json';

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Set page title
    document.title = `${pharmacyData.business.name} - Your Trusted Community Pharmacy in Soshanguve`;
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', pharmacyData.business.description);
    }
  }, []);

  const heroImage = 'https://images.unsplash.com/photo-1765398073978-94f84257baf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwaGFybWFjeSUyMHN0b3JlZnJvbnQlMjBibHVlfGVufDF8fHx8MTc4MTY2MzI3OHww&ixlib=rb-4.1.0&q=80&w=1080';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        phone={pharmacyData.business.phone}
        whatsapp={pharmacyData.business.whatsapp}
        businessName={pharmacyData.business.name}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          tagline={pharmacyData.business.tagline}
          description={pharmacyData.business.description}
          phone={pharmacyData.business.phone}
          whatsapp={pharmacyData.business.whatsapp}
          rating={pharmacyData.rating}
          attributes={pharmacyData.attributes}
          heroImage={heroImage}
        />

        {/* Services Section */}
        <Services services={pharmacyData.services} />

        {/* Why Choose Us Section */}
        <WhyChooseUs items={pharmacyData.whyChooseUs} />

        {/* Reviews Section */}
        <Reviews reviews={pharmacyData.reviews} rating={pharmacyData.rating} />

        {/* FAQ Section */}
        <FAQ faqs={pharmacyData.faqs} />

        {/* Location Section */}
        <Location
          address={pharmacyData.business.address}
          coordinates={pharmacyData.business.coordinates}
          hours={pharmacyData.hours}
          phone={pharmacyData.business.phone}
          whatsapp={pharmacyData.business.whatsapp}
        />

        {/* Contact Section */}
        <Contact
          phone={pharmacyData.business.phone}
          whatsapp={pharmacyData.business.whatsapp}
          email={pharmacyData.business.email}
        />
      </main>

      {/* Footer */}
      <Footer
        businessName={pharmacyData.business.name}
        description={pharmacyData.business.description}
        phone={pharmacyData.business.phone}
        email={pharmacyData.business.email}
        address={pharmacyData.business.address.full}
        hours={pharmacyData.hours}
        socials={pharmacyData.socials}
      />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp whatsapp={pharmacyData.business.whatsapp} />

      {/* Structured Data for SEO */}
      <StructuredData
        businessData={pharmacyData.business}
        rating={pharmacyData.rating}
      />
    </div>
  );
}