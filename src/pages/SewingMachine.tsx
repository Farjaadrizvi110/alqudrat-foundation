import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faFemale, faCog, faHome, faCheckCircle, faArrowRight, faCoins } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const SewingMachine: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(80);

  useEffect(() => {
    gsap.fromTo('.sewing-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const empowermentBenefits = [
    'Financial independence for women',
    'Skill development and training',
    'Work from home opportunities',
    'Reduced reliance on charity or aid',
    'Restored confidence and self-respect',
    'Income for family and children\'s education'
  ];

  const impactStories = [
    {
      name: 'Aisha Khan',
      story: 'Started a tailoring business from home, now supports her family of 5',
      income: '£200/month'
    },
    {
      name: 'Fatima Ali',
      story: 'Teaches sewing to other women, creating a community of empowered entrepreneurs',
      income: '£150/month'
    }
  ];

  return (
    <>
      <SEO
        title="Sewing Machine Empowerment"
        description="Empower women with sewing machines to gain financial independence and develop skills. £80 provides one sewing machine. Support women's empowerment and dignity through sustainable livelihoods."
        keywords="sewing machine donation, women empowerment, financial independence, skill development, home business, Islamic charity women"
        canonicalUrl="/sewing-machine"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&crop=center" 
            alt="Sewing machine empowerment"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="sewing-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faCog} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Sewing Machine
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Empowering women with financial independence and dignity
            </p>
          </div>
        </div>
      </section>

      {/* Empowerment Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Women's Empowerment</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our sewing machine program primarily empowers women, particularly sisters, by providing them 
                with the tools to gain financial independence and develop valuable skills from the comfort of their homes.
              </p>
              
              <div className="space-y-4">
                {empowermentBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start bg-pink-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-pink-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop&crop=center" 
                alt="Woman using sewing machine"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real women whose lives have been transformed through our sewing machine program
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {impactStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon icon={faFemale} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{story.name}</h3>
                    <div className="flex items-center text-green-600">
                      <FontAwesomeIcon icon={faCoins} className="mr-2" />
                      <span className="font-medium">{story.income}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{story.story}"</p>
                <div className="mt-6 flex items-center text-pink-600">
                  <FontAwesomeIcon icon={faHome} className="mr-2" />
                  <span className="font-medium">Working from Home</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-pink-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Empower Women</h3>
                <p className="text-gray-600">Provide sewing machines for financial independence</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[80, 160, 400, 800].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-pink-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {amount / 80} {amount === 80 ? 'machine' : 'machines'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-pink-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-pink-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-pink-700 space-y-1">
                  <li>• {selectedAmount / 80} sewing {selectedAmount === 80 ? 'machine' : 'machines'} for women</li>
                  <li>• Financial independence opportunity</li>
                  <li>• Skill development and training</li>
                  <li>• Restored dignity and confidence</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faHeart} className="mr-2" />
                Empower Women £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SewingMachine;