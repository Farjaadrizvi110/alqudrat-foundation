import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMosque, faHeart, faUsers, faHandsHelping, faCheckCircle, faArrowRight, faPrayingHands } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const BuildingMosque: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(500);

  useEffect(() => {
    gsap.fromTo('.mosque-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.feature-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const mosqueFeatures = [
    {
      icon: faPrayingHands,
      title: 'Prayer Hall',
      description: 'Spacious prayer area accommodating 200+ worshippers',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: faUsers,
      title: 'Community Center',
      description: 'Multi-purpose hall for community events and education',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: faHandsHelping,
      title: 'Islamic School',
      description: 'Educational facilities for children and adults',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: faHeart,
      title: 'Welfare Center',
      description: 'Distribution point for charity and community support',
      color: 'from-red-500 to-red-600'
    }
  ];

  const constructionPhases = [
    { phase: 'Foundation & Structure', cost: '£50,000', status: 'completed' },
    { phase: 'Walls & Roofing', cost: '£30,000', status: 'in-progress' },
    { phase: 'Interior & Facilities', cost: '£25,000', status: 'pending' },
    { phase: 'Landscaping & Final Touches', cost: '£15,000', status: 'pending' }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Project",
    "name": "Mosque Construction Project",
    "description": "Building mosques and community centers in underserved areas to provide places of worship and community gathering",
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    },
    "offers": {
      "@type": "Offer",
      "price": "500",
      "priceCurrency": "GBP"
    }
  };

  return (
    <>
      <SEO
        title="Building a Mosque"
        description="Support mosque construction projects worldwide. Help build places of worship and community centers that serve as spiritual and social hubs for Muslim communities. £500 contributes to mosque construction."
        keywords="mosque construction, Islamic center building, community mosque, mosque donation UK, Islamic architecture, place of worship"
        canonicalUrl="/building-mosque"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1920&h=1080&fit=crop&crop=center" 
            alt="Mosque construction"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="mosque-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faMosque} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Building a Mosque
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Creating sacred spaces for worship and community gathering
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=300&h=300&fit=crop&crop=center" 
                alt="Construction progress"
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mosque Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Mosque Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Each mosque is designed to serve as a comprehensive community center
            </p>
          </div>

          <div className="features-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mosqueFeatures.map((feature, index) => (
              <div key={index} className="feature-card group">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-purple-500">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <FontAwesomeIcon icon={feature.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center group-hover:text-purple-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Progress */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Construction Progress</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Track the progress of our current mosque construction project
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {constructionPhases.map((phase, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                        phase.status === 'completed' ? 'bg-green-500' :
                        phase.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}>
                        <FontAwesomeIcon 
                          icon={phase.status === 'completed' ? faCheckCircle : faMosque} 
                          className="text-white" 
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{phase.phase}</h3>
                        <p className="text-gray-600 capitalize">{phase.status.replace('-', ' ')}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">{phase.cost}</div>
                      <div className={`text-sm px-3 py-1 rounded-full ${
                        phase.status === 'completed' ? 'bg-green-100 text-green-800' :
                        phase.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {phase.status === 'completed' ? 'Completed' :
                         phase.status === 'in-progress' ? 'In Progress' : 'Pending'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-purple-100 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-purple-800 mb-4">Total Project Cost: £120,000</h3>
              <div className="w-full bg-purple-200 rounded-full h-4 mb-4">
                <div className="bg-purple-600 h-4 rounded-full" style={{ width: '67%' }}></div>
              </div>
              <p className="text-purple-700">67% Complete - £80,000 raised of £120,000 goal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-indigo-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Mosque Construction</h3>
                <p className="text-gray-600">Help us build a place of worship and community gathering</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[500, 1000, 2500, 5000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                  </button>
                ))}
              </div>

              <div className="bg-purple-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-purple-800 mb-2">Your £{selectedAmount} donation will contribute to:</h4>
                <ul className="text-purple-700 space-y-1">
                  <li>• Construction materials and labor costs</li>
                  <li>• Prayer hall and community facilities</li>
                  <li>• Educational and welfare center setup</li>
                  <li>• Long-term community spiritual needs</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <FontAwesomeIcon icon={faHeart} className="mr-2" />
                  Donate £{selectedAmount} Now
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                </Link>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BuildingMosque;