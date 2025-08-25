import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faUsers, faHandsHelping, faCheckCircle, faArrowRight, faMosque, faChild } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const GoatSadaqah: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(120);

  useEffect(() => {
    gsap.fromTo('.goat-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const recipients = [
    { type: 'Widows', icon: faHeart, description: 'Supporting women who have lost their husbands' },
    { type: 'Orphans', icon: faChild, description: 'Providing nutrition for children without parents' },
    { type: 'Elderly', icon: faUsers, description: 'Caring for senior community members' },
    { type: 'Struggling Families', icon: faHandsHelping, description: 'Helping families in financial difficulty' }
  ];

  const processSteps = [
    'Al Qudrat Foundation purchases healthy goats',
    'Islamic-compliant slaughter is performed',
    'Meat is properly prepared and packaged',
    'Distribution to most vulnerable families',
    'Brings essential protein and happiness'
  ];

  return (
    <>
      <SEO
        title="Goat Sadaqah Program"
        description="Noble charity providing protein-rich meat to vulnerable families including widows, orphans, and elderly. £120 provides complete goat meat distribution in Pakistan and Azad Kashmir."
        keywords="goat sadaqah, meat distribution, Islamic charity, widows orphans support, protein nutrition, halal meat charity, Pakistan Azad Kashmir"
        canonicalUrl="/goat-sadaqah"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-brown-600 via-amber-600 to-orange-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1920&h=1080&fit=crop&crop=center" 
            alt="Goat sadaqah"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="goat-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faHeart} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Goat Sadaqah
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              A noble act of charity bringing blessings to both giver and receiver
            </p>
          </div>
        </div>
      </section>

      {/* Recipients */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Who Benefits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meat is distributed to the most vulnerable families in Pakistan and Azad Kashmir
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recipients.map((recipient, index) => (
              <div key={index} className="bg-amber-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={recipient.icon} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{recipient.type}</h3>
                <p className="text-gray-600">{recipient.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Process</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Al Qudrat Foundation handles the entire process from start to finish, ensuring that your 
                Sadaqah reaches those who need it most while following proper Islamic guidelines.
              </p>
              
              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-start bg-amber-50 p-4 rounded-lg">
                    <div className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 font-medium">{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-amber-100 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <FontAwesomeIcon icon={faMosque} className="mr-2" />
                  Islamic Compliance
                </h3>
                <p className="text-amber-700">
                  All slaughter is performed according to Islamic guidelines, ensuring your 
                  Sadaqah is both spiritually and practically beneficial.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&h=600&fit=crop&crop=center" 
                alt="Community gathering"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-orange-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Give Goat Sadaqah</h3>
                <p className="text-gray-600">Provide protein-rich nutrition to vulnerable families</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[120, 240, 600, 1200].map((amount) => (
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
                      {amount / 120} {amount === 120 ? 'goat' : 'goats'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-amber-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-amber-800 mb-2">Your £{selectedAmount} Sadaqah provides:</h4>
                <ul className="text-amber-700 space-y-1">
                  <li>• {selectedAmount / 120} {selectedAmount === 120 ? 'goat' : 'goats'} for meat distribution</li>
                  <li>• Protein-rich nutrition for vulnerable families</li>
                  <li>• Support for widows, orphans, and elderly</li>
                  <li>• Blessings for both giver and receiver</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faHeart} className="mr-2" />
                Give Sadaqah £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GoatSadaqah;