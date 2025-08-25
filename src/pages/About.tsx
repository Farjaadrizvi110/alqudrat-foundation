import React from 'react';
import SEO from '../components/SEO';
import AboutComponent from '../components/About';

const About: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Al Qudrat Foundation",
    "description": "Learn about Al Qudrat Foundation's mission, values, and impact in humanitarian work across 25+ countries",
    "url": "https://alqudrat.org.uk/about",
    "mainEntity": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    }
  };

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Al Qudrat Foundation's mission to alleviate suffering and empower communities worldwide. Discover our core values, impact, and commitment to humanitarian work across 25+ countries."
        keywords="about Al Qudrat Foundation, humanitarian organization, Islamic charity mission, NGO values, charity impact UK"
        canonicalUrl="/about"
        structuredData={structuredData}
      />
      <div className="pt-20">
        <AboutComponent />
      </div>
    </>
  );
};

export default About;