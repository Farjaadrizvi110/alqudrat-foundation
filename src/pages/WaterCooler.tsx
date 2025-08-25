import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTint, faHeart, faSchool, faMosque, faCheckCircle, faArrowRight, faThermometerHalf } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const WaterCooler: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(150);

  useEffect(() => {
    gsap.fromTo('.cooler-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const beneficiaryLocations = [
    { type: 'Schools', icon: faSchool, benefit: 'Improves health and learning experience' },
    { type: 'Mosques', icon: faMosque, benefit: 'Provides relief during prayers' },
    { type: 'Madrassas', icon: faSchool, benefit: 'Supports students and teachers' }
  ];

  const coolerFeatures = [
    'Advanced filtration system',
    'Water purification technology',
    'Cooling mechanism for hot climates',
    'Durable construction for long-term use',
    'Easy maintenance and operation'
  ];

  return (
    <>
      <SEO
        title="Water Cooler Installation"
        description="Install water coolers in schools, mosques, and madrassas to provide filtered, purified, and cool water. £150 installs one water cooler. Sadaqah Jariyah for ongoing benefits."
        keywords="water cooler installation, school water systems, mosque facilities, educational institutions, clean water access, Islamic charity"
        canonicalUrl="/water-cooler"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&fit=crop&crop=center" 
            alt="Water cooler installation"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="cooler-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faTint} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Water Cooler
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Providing filtered, purified, and cool water to educational and religious institutions
            </p>
          </div>
        </div>
      </section>

      {/* Beneficiary Locations */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Where We Install</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our water coolers serve students, worshippers, and learners in various institutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {beneficiaryLocations.map((location, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={location.icon} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{location.type}</h3>
                <p className="text-gray-600">{location.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooler Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Cooler Features</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our water coolers are equipped with advanced technology to filter, purify, and cool water, 
                ensuring safe hydration especially during hot summer months. This is a source of ongoing Sadaqah Jariyah.
              </p>
              
              <div className="space-y-4">
                {coolerFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-blue-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-blue-100 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <FontAwesomeIcon icon={faThermometerHalf} className="mr-2" />
                  Summer Relief
                </h3>
                <p className="text-blue-700">
                  Especially important during hot summer months, providing cool, refreshing water 
                  to help people stay hydrated and comfortable.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&h=600&fit=crop&crop=center" 
                alt="Water cooler in use"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Install Water Coolers</h3>
                <p className="text-gray-600">Provide clean, cool water to institutions in need</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[150, 300, 600, 1200].map((amount) => (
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
                      {amount / 150} {amount === 150 ? 'cooler' : 'coolers'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-blue-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-blue-700 space-y-1">
                  <li>• {selectedAmount / 150} water {selectedAmount === 150 ? 'cooler' : 'coolers'} installation</li>
                  <li>• Filtered and purified water access</li>
                  <li>• Relief during hot summer months</li>
                  <li>• Ongoing Sadaqah Jariyah benefits</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faTint} className="mr-2" />
                Install Coolers £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WaterCooler;