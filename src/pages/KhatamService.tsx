import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faPrayingHands, faBook, faUsers, faCheckCircle, faArrowRight, faMosque, faHandHoldingHeart } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const KhatamService: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(30);

  useEffect(() => {
    gsap.fromTo('.khatam-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const serviceFeatures = [
    'Donate in your name or on behalf of a loved one',
    'Dedicated students recite heartfelt prayers',
    'Seeking everlasting rewards for you and those you remember',
    'Students share a meal after prayers',
    'Nurtures both spiritual and physical well-being',
    'Contributes to students\' overall growth and development'
  ];

  const spiritualBenefits = [
    { benefit: 'Everlasting Rewards', description: 'Continuous spiritual benefits through ongoing prayers' },
    { benefit: 'Memorial Service', description: 'Honor and remember loved ones through dedicated prayers' },
    { benefit: 'Student Support', description: 'Your donation supports madrassa students\' education and meals' },
    { benefit: 'Community Impact', description: 'Strengthens the spiritual foundation of the community' }
  ];

  const impactStats = [
    { number: 200, label: 'Madrassa Students', icon: faUsers },
    { number: 1000, label: 'Prayers Recited Monthly', icon: faPrayingHands },
    { number: 500, label: 'Families Remembered', icon: faHeart }
  ];

  return (
    <>
      <SEO
        title="Khatam Service"
        description="Donate in your name or on behalf of a loved one. Dedicated madrassa students recite heartfelt prayers seeking everlasting rewards. 100% donation policy ensures direct support."
        keywords="Khatam service, Islamic prayers, madrassa students, spiritual rewards, memorial prayers, Islamic charity, Quran recitation"
        canonicalUrl="/khatam-service"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1920&h=1080&fit=crop&crop=center" 
            alt="Khatam service"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="khatam-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faBook} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Khatam Service
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              The power of every act of kindness through dedicated prayers and remembrance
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
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Unique Khatam Service</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Al Qudrat Foundation, we believe in the power of every act of kindness. We operate with a 
                100% donation policy, ensuring that your entire contribution directly supports those in need.
              </p>
              
              <div className="space-y-4">
                {serviceFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start bg-purple-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-purple-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&h=600&fit=crop&crop=center" 
                alt="Students studying"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spiritual Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Spiritual Benefits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your generosity creates a cycle of spiritual and physical nourishment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {spiritualBenefits.map((item, index) => (
              <div key={index} className="bg-purple-50 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={index % 2 === 0 ? faMosque : faHandHoldingHeart} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{item.benefit}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 100% Donation Policy */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon icon={faHandHoldingHeart} className="text-white text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">100% Donation Policy</h3>
              <p className="text-lg text-gray-600 mb-6">
                We operate with complete transparency. Every penny of your donation goes directly to supporting 
                the students and their spiritual services. No administrative costs are deducted from your contribution.
              </p>
              <div className="bg-purple-50 rounded-lg p-6">
                <p className="text-purple-800 font-medium">
                  "Your generosity not only fuels their prayers but also contributes to their overall growth and development"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-indigo-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Request Khatam Service</h3>
                <p className="text-gray-600">Dedicated prayers for you and your loved ones</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[30, 50, 100, 200].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {Math.floor(amount / 30)} {Math.floor(amount / 30) === 1 ? 'service' : 'services'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-purple-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-purple-800 mb-2">Your £{selectedAmount} donation includes:</h4>
                <ul className="text-purple-700 space-y-1">
                  <li>• Dedicated prayers by madrassa students</li>
                  <li>• Meals for students after prayers</li>
                  <li>• Spiritual rewards for you and loved ones</li>
                  <li>• Support for students' education and development</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faPrayingHands} className="mr-2" />
                Request Service £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default KhatamService;