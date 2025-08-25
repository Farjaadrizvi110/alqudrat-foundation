import React from 'react';
import SEO from '../components/SEO';
import ContactComponent from '../components/Contact';

const Contact: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Al Qudrat Foundation",
    "description": "Get in touch with Al Qudrat Foundation for inquiries, volunteer opportunities, or partnership discussions",
    "url": "https://alqudrat.org.uk/contact"
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Al Qudrat Foundation for inquiries, volunteer opportunities, donations, or partnership discussions. Reach us via phone, email, or visit our London office."
        keywords="contact Al Qudrat Foundation, charity contact UK, volunteer opportunities, donation inquiries, humanitarian partnership"
        canonicalUrl="/contact"
        structuredData={structuredData}
      />
      <div className="pt-20">
        <ContactComponent />
      </div>
    </>
  );
};

export default Contact;