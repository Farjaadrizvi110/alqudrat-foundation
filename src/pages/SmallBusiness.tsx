import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faUsers, faCoins, faCheckCircle, faArrowRight, faSeedling, faHandshake } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const SmallBusiness: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(200);

  useEffect(() => {
    gsap.fromTo('.business-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const cartIncludes = [
    'Fully equipped mobile fruit cart',
    'Initial fruit inventory stock',
    'Weighing scales and equipment',
    'Display materials and signage',
    'Business guidance and training'
  ];

  const businessBenefits = [
    'Creates sustainable livelihood',
    'Fosters self-sufficiency and independence',
    'Generates daily income for families',
    'Builds entrepreneurial skills',
    'Reduces dependency on charity',
    'Provides dignity through work'
  ];

  const successMetrics = [
    { number: 300, label: 'Businesses Started', icon: faShoppingCart },
    { number: 50, label: 'Average Daily Income (£)', icon: faCoins },
    { number: 1500, label: 'Family Members Supported', icon: faUsers }
  ];

  return (
    <>
      <SEO
        title="Small Business - Fruit Cart Project"
        description="Provide fully equipped fruit carts to enable individuals to start sustainable businesses. £200 provides complete fruit cart setup fostering self-sufficiency and entrepreneurship."
        keywords="small business support, fruit cart project, entrepreneurship, sustainable livelihood, self-sufficiency, business startup, microenterprise"
        canonicalUrl="/small-business"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-teal-600 via-green-600 to-emerald-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&crop=center" 
            alt="Fruit cart business"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="business-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faShoppingCart} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Small Business
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-teal-200">
              Fruit Cart Project
            </h2>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Empowering individuals with sustainable livelihoods and self-sufficiency
            </p>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {successMetrics.map((metric, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={metric.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{metric.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Complete Business Package</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our fruit cart project provides everything needed to start a successful small business. 
                Each cart is fully equipped and comes with initial inventory and business training.
              </p>
              
              <div className="space-y-4">
                {cartIncludes.map((item, index) => (
                  <div key={index} className="flex items-start bg-teal-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-teal-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&crop=center" 
                alt="Fruit vendor at work"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Empowerment Through Enterprise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Creating sustainable businesses that foster independence and self-sufficiency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {businessBenefits.map((benefit, index) => (
              <div key={index} className="bg-teal-50 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={index % 2 === 0 ? faSeedling : faHandshake} className="text-white" />
                </div>
                <p className="text-gray-700 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-green-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Start a Business</h3>
                <p className="text-gray-600">Empower someone with their own fruit cart business</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[200, 400, 1000, 2000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-teal-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 200} {amount === 200 ? 'cart' : 'carts'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-teal-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-teal-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-teal-700 space-y-1">
                  <li>• {selectedAmount / 200} complete fruit cart {selectedAmount === 200 ? 'setup' : 'setups'}</li>
                  <li>• Sustainable livelihood opportunity</li>
                  <li>• Business training and guidance</li>
                  <li>• Path to self-sufficiency and dignity</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-teal-600 to-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faShoppingCart} className="mr-2" />
                Start Business £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SmallBusiness;