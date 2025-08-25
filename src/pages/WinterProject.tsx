import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSnowflake, faHeart, faChild, faThermometerEmpty, faCheckCircle, faArrowRight, faHome } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const WinterProject: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(10);

  useEffect(() => {
    gsap.fromTo('.winter-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const winterChallenges = [
    'Families choosing between heating and eating',
    'Children walking to school in freezing weather',
    'Inadequate clothing for harsh winter conditions',
    'Health risks from cold exposure',
    'Increased vulnerability for those below poverty line'
  ];

  const donationItems = [
    { item: 'Warm Shoes', description: 'Protecting feet from cold and wet conditions' },
    { item: 'Jumpers/Shawls', description: 'Providing essential body warmth and comfort' }
  ];

  const impactStats = [
    { number: 2500, label: 'Children Helped', icon: faChild },
    { number: 5000, label: 'Items Distributed', icon: faSnowflake },
    { number: 10, label: 'Cost per Child (£)', icon: faHeart }
  ];

  return (
    <>
      <SEO
        title="Winter Project"
        description="Provide warm clothing including shoes and jumpers to children during cold winter months. £10 provides shoes and jumper for one child. Support families choosing between heating and eating."
        keywords="winter project, warm clothing children, winter charity, cold weather support, shoes jumpers donation, poverty relief winter"
        canonicalUrl="/winter-project"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop&crop=center" 
            alt="Winter clothing"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="winter-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faSnowflake} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Winter Project
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Providing warmth and comfort to children during harsh winter months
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
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Winter Challenges */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Winter Hardships</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                People living below the poverty line face impossible choices during cold winter months. 
                Our Winter Project addresses these hardships by providing essential warm clothing to children who need it most.
              </p>
              
              <div className="space-y-4">
                {winterChallenges.map((challenge, index) => (
                  <div key={index} className="flex items-start bg-indigo-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faThermometerEmpty} className="text-indigo-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{challenge}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800&h=600&fit=crop&crop=center" 
                alt="Child in winter clothing"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Items */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">What We Provide</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each £10 donation provides a complete winter clothing package for one child
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {donationItems.map((item, index) => (
              <div key={index} className="bg-indigo-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={index === 0 ? faHome : faSnowflake} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{item.item}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Winter Project</h3>
                <p className="text-gray-600">Provide warm clothing for children in need</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[10, 30, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 10} {amount === 10 ? 'child' : 'children'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-indigo-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-indigo-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-indigo-700 space-y-1">
                  <li>• Warm clothing for {selectedAmount / 10} {selectedAmount === 10 ? 'child' : 'children'}</li>
                  <li>• Shoes and jumper/shawl per child</li>
                  <li>• Protection from harsh winter weather</li>
                  <li>• Comfort and dignity during cold months</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faSnowflake} className="mr-2" />
                Provide Warmth £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WinterProject;