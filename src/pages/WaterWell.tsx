import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWater, faHeart, faUsers, faInfinity, faCheckCircle, faArrowRight, faAward, faTint } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const WaterWell: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(800);

  useEffect(() => {
    gsap.fromTo('.well-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const wellBenefits = [
    'Provides clean water to entire communities',
    'Permanent water source for generations',
    'Reduces waterborne diseases significantly',
    'Saves time spent collecting water daily',
    'Enables agricultural and economic development',
    'Creates ongoing Sadaqah Jariyah benefits'
  ];

  const customizationOptions = [
    'Engraved plaque with loved one\'s name',
    'Inspirational Islamic quotes',
    'Family or business dedication',
    'Memorial for deceased relatives',
    'Community recognition plaque'
  ];

  const impactStats = [
    { number: 1000, label: 'People Served per Well', icon: faUsers },
    { number: 50, label: 'Years of Service', icon: faInfinity },
    { number: 100, label: 'Families Benefited', icon: faHeart }
  ];

  return (
    <>
      <SEO
        title="Water Well Construction"
        description="Build water wells to provide clean water to entire communities with customizable plaques. £800 builds one complete water well. Permanent water source and Sadaqah Jariyah for generations."
        keywords="water well construction, community water source, Sadaqah Jariyah, clean water access, permanent water solution, customizable plaque"
        canonicalUrl="/water-well"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541919329513-35f7af297129?w=1920&h=1080&fit=crop&crop=center" 
            alt="Water well construction"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="well-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faWater} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Water Well
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Providing clean water to entire communities for generations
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
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Well Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Community Impact</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A water well provides clean water not just to a household but to an entire community. 
                This permanent water source serves generations and creates lasting Sadaqah Jariyah benefits.
              </p>
              
              <div className="space-y-4">
                {wellBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start bg-cyan-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-cyan-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&h=600&fit=crop&crop=center" 
                alt="Community using water well"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Customizable Plaques</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Personalize your water well with an engraved plaque to honor loved ones or create a lasting memorial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {customizationOptions.map((option, index) => (
              <div key={index} className="bg-cyan-50 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faAward} className="text-white" />
                </div>
                <p className="text-gray-700 font-medium">{option}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-cyan-100 border-l-4 border-cyan-500 p-6 rounded-r-lg max-w-4xl mx-auto">
            <h3 className="font-semibold text-cyan-800 mb-2 flex items-center">
              <FontAwesomeIcon icon={faTint} className="mr-2" />
              Sadaqah Jariyah
            </h3>
            <p className="text-cyan-700">
              Water wells are a perfect example of Sadaqah Jariyah - charity that continues to benefit 
              people long after the donor has passed away, bringing ongoing rewards.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Build a Water Well</h3>
                <p className="text-gray-600">Provide permanent clean water access to entire communities</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[800, 1600, 4000, 8000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-cyan-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 800} {amount === 800 ? 'well' : 'wells'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-cyan-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-cyan-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-cyan-700 space-y-1">
                  <li>• {selectedAmount / 800} complete water {selectedAmount === 800 ? 'well' : 'wells'}</li>
                  <li>• Clean water for {(selectedAmount / 800) * 1000} people</li>
                  <li>• Customizable plaque option</li>
                  <li>• Ongoing Sadaqah Jariyah benefits</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faWater} className="mr-2" />
                Build Well £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WaterWell;