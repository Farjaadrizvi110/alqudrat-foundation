import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faHeart, faUsers, faGlobeAsia, faCheckCircle, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const MonthlyFoodPack: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(25);

  useEffect(() => {
    gsap.fromTo('.food-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.food-stat', 
      { opacity: 0, scale: 0.8 }, 
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.food-stats',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const foodItems = [
    'Rice (5kg)', 'Lentils (2kg)', 'Cooking Oil (1L)', 'Sugar (1kg)',
    'Tea (500g)', 'Salt (1kg)', 'Flour (3kg)', 'Dates (500g)'
  ];

  const impactStats = [
    { number: 5000, label: 'Families Fed Monthly', icon: faUsers },
    { number: 1, label: 'Primary Location', icon: faGlobeAsia },
    { number: 25000, label: 'People Benefited', icon: faHeart }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Monthly Food Pack",
    "description": "Essential food supplies for families in need, providing nutritious meals for a month",
    "offers": {
      "@type": "Offer",
      "price": "25",
      "priceCurrency": "GBP"
    },
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    }
  };

  return (
    <>
      <SEO
        title="Monthly Food Pack"
        description="Provide essential monthly food packs to families in need. £25 feeds a family of 5 for a month. Support Al Qudrat Foundation's food security program across 25 countries."
        keywords="monthly food pack, food aid UK, hunger relief, family food support, Islamic charity food, emergency food assistance"
        canonicalUrl="/monthly-food-pack"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1920&h=1080&fit=crop&crop=center" 
            alt="Food distribution"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="food-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faUtensils} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Monthly Food Pack
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Providing essential nutrition to families in need across the globe
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=300&h=300&fit=crop&crop=center" 
                alt="Food sharing"
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="food-stats grid md:grid-cols-3 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="food-stat text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2 counter" data-count={stat.number}>0</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Pack Contents */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">What's in a Food Pack?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Each monthly food pack is carefully designed to provide essential nutrition for a family of 5 for an entire month. 
                Our packs include staple foods that are culturally appropriate and nutritionally balanced.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {foodItems.map((item, index) => (
                  <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-3 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-green-800 mb-2">Impact of Your Donation</h3>
                <p className="text-green-700">
                  £25 provides a complete monthly food pack that feeds a family of 5 for 30 days, 
                  ensuring they have access to nutritious meals during difficult times.
                </p>
              </div>
            </div>
            
            <div className="fade-in">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop&crop=center" 
                  alt="Food pack contents"
                  className="rounded-2xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Nutritious & Complete</h3>
                  <p className="opacity-90">Every pack is designed by nutrition experts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Sponsor a Food Pack</h3>
                <p className="text-gray-600">Choose how many families you want to support</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[25, 50, 100, 250].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 25} {amount === 25 ? 'family' : 'families'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-green-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-green-800 mb-2">Your £{selectedAmount} donation will:</h4>
                <ul className="text-green-700 space-y-1">
                  <li>• Feed {selectedAmount / 25} {selectedAmount === 25 ? 'family' : 'families'} for a month</li>
                  <li>• Provide {selectedAmount / 25 * 5} people with nutritious meals</li>
                  <li>• Support our sustainable food security programs</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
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

export default MonthlyFoodPack;