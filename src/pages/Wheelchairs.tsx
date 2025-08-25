import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWheelchair, faHeart, faUsers, faHome, faCheckCircle, faArrowRight, faHandsHelping } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const Wheelchairs: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);

  useEffect(() => {
    gsap.fromTo('.wheelchair-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const mobilityBenefits = [
    'Visit mosques for prayers and community connection',
    'Attend school and educational institutions',
    'Connect with communities and social gatherings',
    'Enjoy outdoor walks and fresh air',
    'Reclaim independence and dignity',
    'Foster hope and improved quality of life'
  ];

  const impactStats = [
    { number: 3000, label: 'People with Disabilities Helped', icon: faUsers },
    { number: 1500, label: 'Elderly Individuals Supported', icon: faHandsHelping },
    { number: 50, label: 'Cost per Wheelchair (£)', icon: faHeart }
  ];

  return (
    <>
      <SEO
        title="Wheelchairs for Mobility"
        description="Provide wheelchairs to disadvantaged people with disabilities and elderly individuals. £50 provides the priceless gift of mobility, enabling independence and hope."
        keywords="wheelchair donation, mobility aid, disability support, elderly care, independence, mobility equipment"
        canonicalUrl="/wheelchairs"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&crop=center" 
            alt="Wheelchair mobility"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="wheelchair-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faWheelchair} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Wheelchairs
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Providing the priceless gift of mobility to those who need it most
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
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobility Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Reclaiming Lives Through Mobility</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                For thousands of disadvantaged people with disabilities and elderly individuals who are physically 
                restricted, a wheelchair represents far more than mobility equipment - it's the key to reclaiming their lives.
              </p>
              
              <div className="space-y-4">
                {mobilityBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-blue-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-blue-100 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Priceless Gift</h3>
                <p className="text-blue-700">
                  A wheelchair doesn't just provide mobility - it restores dignity, independence, and hope. 
                  It enables people to participate fully in their communities and live with renewed purpose.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop&crop=center" 
                alt="Person using wheelchair"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Provide Wheelchairs</h3>
                <p className="text-gray-600">Give the gift of mobility and independence</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[50, 100, 250, 500].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 50} {amount === 50 ? 'wheelchair' : 'wheelchairs'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-blue-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-blue-700 space-y-1">
                  <li>• {selectedAmount / 50} {selectedAmount === 50 ? 'wheelchair' : 'wheelchairs'} for those in need</li>
                  <li>• Restored mobility and independence</li>
                  <li>• Access to community and religious activities</li>
                  <li>• Renewed hope and dignity</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faWheelchair} className="mr-2" />
                Provide Mobility £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Wheelchairs;