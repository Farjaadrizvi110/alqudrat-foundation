import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import About from '../components/About';
import Programs from '../components/Programs';
import Impact from '../components/Impact';
import Testimonials from '../components/Testimonials';
import Donate from '../components/Donate';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Al Qudrat Foundation",
    "url": "https://alqudrat.org.uk",
    "logo": "https://alqudrat.org.uk/logo.png",
    "description": "Leading UK Islamic charity providing humanitarian aid, zakat distribution, food packs, water pumps, and mosque building worldwide",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Humanitarian Street",
      "addressLocality": "London",
      "postalCode": "SW1A 1AA",
      "addressCountry": "GB"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+44-20-7123-4567",
      "contactType": "customer service",
      "availableLanguage": ["English", "Arabic", "Urdu"]
    },
    "sameAs": [
      "https://facebook.com/alqudratfoundation",
      "https://twitter.com/alqudratuk",
      "https://instagram.com/alqudratfoundation"
    ]
  };

  return (
    <>
      <SEO
        title="Home"
        description="Al Qudrat Foundation - Leading UK Islamic charity providing humanitarian aid, zakat distribution, monthly food packs, water pumps, and mosque building worldwide. Donate now to help those in need."
        keywords="UK Islamic charity, humanitarian aid, zakat, sadaqah, food packs, water pumps, mosque building, charity donations UK, Islamic relief"
        canonicalUrl="/"
        structuredData={structuredData}
      />
      <Hero />
      <About />
      <Programs />
      <Impact />
      <Testimonials />
      <Donate />
      <Contact />
    </>
  );
};

export default Home;