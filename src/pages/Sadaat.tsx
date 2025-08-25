import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandHoldingHeart, faHeart, faUsers, faStar, faCheckCircle, faArrowRight, faGift } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const Sadaat: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(75);

  useEffect(() => {
    gsap.fromTo('.sadaat-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.support-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.support-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const supportTypes = [
    {
      icon: faGift,
      title: 'Monthly Stipend',
      description: 'Regular financial support for basic living expenses',
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: faUsers,
      title: 'Family Support',
      description: 'Comprehensive assistance for Sadaat families in need',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: faHeart,
      title: 'Healthcare Assistance',
      description: 'Medical support and healthcare coverage',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: faStar,
      title: 'Educational Support',
      description: 'Scholarships and educational assistance for children',
      color: 'from-blue-500 to-blue-600'
    }
  ];

  const eligibilityCriteria = [
    'Verified lineage to Prophet Muhammad (PBUH)',
    'Financial need assessment completed',
    'Residing in areas served by our programs',
    'No other substantial income sources',
    'Commitment to Islamic values and practices'
  ];

  const beneficiaryStats = [
    { number: 800, label: 'Sadaat Families Supported', icon: faUsers },
    { number: 1, label: 'Primary Location', icon: faHandHoldingHeart },
    { number: 3200, label: 'Individual Beneficiaries', icon: faHeart }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Sadaat Support Program",
    "description": "Special assistance program for descendants of Prophet Muhammad (PBUH) providing monthly stipends, family support, healthcare, and education",
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    },
    "offers": {
      "@type": "Offer",
      "price": "75",
      "priceCurrency": "GBP"
    }
  };

  return (
    <>
      <SEO
        title="Sadaat Support Program"
        description="Special assistance program for descendants of Prophet Muhammad (PBUH). Providing monthly stipends, family support, healthcare, and educational assistance to Sadaat families worldwide. £75 provides monthly support."
        keywords="Sadaat support, descendants Prophet Muhammad, Islamic charity, monthly stipend, family assistance, religious support, Islamic heritage"
        canonicalUrl="/sadaat"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-amber-600 via-yellow-600 to-orange-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1920&h=1080&fit=crop&crop=center" 
            alt="Sadaat support"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="sadaat-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faHandHoldingHeart} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Sadaat Support
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Honoring the descendants of Prophet Muhammad (PBUH) with dignity and care
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300&h=300&fit=crop&crop=center" 
                alt="Care and support"
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {beneficiaryStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2 counter" data-count={stat.number}>0</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Types of Support</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Comprehensive assistance tailored to the needs of Sadaat families
            </p>
          </div>

          <div className="support-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportTypes.map((support, index) => (
              <div key={index} className="support-card group">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-amber-500">
                  <div className={`w-16 h-16 bg-gradient-to-r ${support.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <FontAwesomeIcon icon={support.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center group-hover:text-amber-600 transition-colors duration-300">
                    {support.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">{support.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Eligibility Criteria</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our Sadaat support program follows strict Islamic guidelines to ensure assistance reaches 
                those who are genuinely in need and qualify according to religious principles.
              </p>
              
              <div className="space-y-4">
                {eligibilityCriteria.map((criteria, index) => (
                  <div key={index} className="flex items-start bg-amber-50 p-4 rounded-lg hover:bg-amber-100 transition-colors duration-300">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-amber-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{criteria}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-amber-100 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-amber-800 mb-2">Application Process</h3>
                <p className="text-amber-700">
                  Interested families can apply through our local representatives or contact our offices directly. 
                  All applications undergo thorough verification and assessment.
                </p>
              </div>
            </div>
            
            <div className="fade-in">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop&crop=center" 
                  alt="Sadaat family support"
                  className="rounded-2xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Dignified Support</h3>
                  <p className="opacity-90">Honoring the blessed lineage with respect and care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-yellow-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Sadaat Families</h3>
                <p className="text-gray-600">Help us provide dignified support to the blessed lineage</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[75, 150, 300, 750].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-amber-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount === 75 ? '1 month' : `${amount / 75} months`}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-amber-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-amber-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-amber-700 space-y-1">
                  <li>• Monthly stipend for {selectedAmount / 75} {selectedAmount === 75 ? 'month' : 'months'}</li>
                  <li>• Basic living expenses coverage</li>
                  <li>• Healthcare and educational support</li>
                  <li>• Dignified assistance to blessed families</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-amber-600 to-yellow-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-amber-600 to-yellow-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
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

export default Sadaat;