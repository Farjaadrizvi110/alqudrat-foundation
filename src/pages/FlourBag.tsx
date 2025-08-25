import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faHeart, faBreadSlice, faUsers, faCheckCircle, faArrowRight, faHome } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const FlourBag: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(10);

  useEffect(() => {
    gsap.fromTo('.flour-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const flourImportance = [
    'Staple food in Pakistani households',
    'Foundation ingredient for daily bread (roti)',
    'Essential for most traditional meals',
    'Provides weeks of nourishing meals',
    'Cost-effective hunger relief solution'
  ];

  const impactStats = [
    { number: 4000, label: 'Families Supported', icon: faUsers },
    { number: 20, label: 'Kg per Bag', icon: faBreadSlice },
    { number: 3, label: 'Weeks of Meals', icon: faHome }
  ];

  return (
    <>
      <SEO
        title="Flour Bag Distribution"
        description="Provide 20kg flour bags to feed entire families for weeks. £10 provides one flour bag addressing hunger in vulnerable communities across Pakistan. Essential staple food support."
        keywords="flour bag donation, hunger relief Pakistan, staple food support, family nutrition, bread making, Islamic charity food aid"
        canonicalUrl="/flour-bag"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-yellow-600 via-orange-600 to-red-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1920&h=1080&fit=crop&crop=center" 
            alt="Flour bag distribution"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flour-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faBreadSlice} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Flour Bag
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Alleviating hunger with essential staple food for Pakistani families
            </p>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flour Importance */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Flour Matters</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Flour is a fundamental staple in Pakistan, used to prepare bread (roti) which forms the foundation 
                of most meals. A 20kg flour bag can feed an entire family for weeks, making it one of the most 
                effective ways to address hunger in vulnerable communities.
              </p>
              
              <div className="space-y-4">
                {flourImportance.map((point, index) => (
                  <div key={index} className="flex items-start bg-yellow-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-yellow-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-yellow-100 border-l-4 border-yellow-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-yellow-800 mb-2">Maximum Impact</h3>
                <p className="text-yellow-700">
                  For just £10, you can provide a 20kg flour bag that feeds an entire family, 
                  offering weeks of nourishing meals during their time of need.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop&crop=center" 
                alt="Bread making with flour"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-600 to-orange-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Provide Flour Bags</h3>
                <p className="text-gray-600">Feed families with essential staple food</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[10, 30, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-yellow-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 10} {amount === 10 ? 'bag' : 'bags'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-yellow-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-yellow-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-yellow-700 space-y-1">
                  <li>• {selectedAmount / 10} flour {selectedAmount === 10 ? 'bag' : 'bags'} (20kg each)</li>
                  <li>• Weeks of nourishing meals for {selectedAmount / 10} {selectedAmount === 10 ? 'family' : 'families'}</li>
                  <li>• Essential bread-making ingredient</li>
                  <li>• Immediate hunger relief</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faBreadSlice} className="mr-2" />
                Provide Flour £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FlourBag;