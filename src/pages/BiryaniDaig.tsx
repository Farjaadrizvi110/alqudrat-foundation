import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faHeart, faUsers, faHome, faCheckCircle, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const BiryaniDaig: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(15);

  useEffect(() => {
    gsap.fromTo('.biryani-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const impactStats = [
    { number: 3000, label: 'People Fed Weekly', icon: faUsers },
    { number: 50, label: 'Distribution Points', icon: faHome },
    { number: 15000, label: 'Meals Served Monthly', icon: faUtensils }
  ];

  const benefits = [
    'Warm, nutritious biryani meals',
    'Restores dignity to struggling families',
    'Prevents hunger during tough times',
    'Brings hope and comfort',
    'Community-based distribution'
  ];

  return (
    <>
      <SEO
        title="Biryani Daig Program"
        description="Providing warm, nutritious biryani meals to vulnerable families struggling with food insecurity. £15 provides biryani for 10 people. Support our community feeding program."
        keywords="biryani daig, food distribution, hunger relief, community meals, Islamic charity food, Pakistan food aid"
        canonicalUrl="/biryani-daig"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-orange-600 via-red-600 to-pink-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1920&h=1080&fit=crop&crop=center" 
            alt="Biryani distribution"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="biryani-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faUtensils} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Biryani Daig
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Filling plates, bringing hope, and restoring dignity to families
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Program Impact</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our Biryani Daig program addresses food insecurity by providing warm, nutritious meals 
                to vulnerable families. In times of inflation and economic hardship, no one should go to bed hungry.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start bg-orange-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop&crop=center" 
                alt="Biryani preparation"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-red-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Biryani Daig</h3>
                <p className="text-gray-600">Help us feed families with warm, nutritious meals</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[15, 30, 75, 150].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-orange-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {Math.floor(amount / 1.5 * 10 / 10)} people
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-orange-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-orange-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-orange-700 space-y-1">
                  <li>• Biryani meals for {Math.floor(selectedAmount / 1.5 * 10 / 10)} people</li>
                  <li>• Warm, nutritious food for struggling families</li>
                  <li>• Hope and dignity during difficult times</li>
                  <li>• Community support and care</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faHeart} className="mr-2" />
                Donate £{selectedAmount} Now
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BiryaniDaig;