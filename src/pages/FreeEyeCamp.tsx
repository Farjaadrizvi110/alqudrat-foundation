import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faHeart, faUsers, faGlasses, faCheckCircle, faArrowRight, faUserMd, faHandsHelping } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const FreeEyeCamp: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(25);

  useEffect(() => {
    gsap.fromTo('.eye-camp-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const services = [
    'Comprehensive eye examinations',
    'Various eye treatments and therapies',
    'Cataract and other eye surgeries',
    'Prescription glasses provision',
    'Vision screening and early detection',
    'Post-operative care and follow-up'
  ];

  const impactAreas = [
    { area: 'Underserved Rural Communities', benefit: 'Bringing healthcare to remote areas' },
    { area: 'Urban Poor Neighborhoods', benefit: 'Accessible eye care for low-income families' },
    { area: 'Elderly Care Centers', benefit: 'Specialized vision care for seniors' }
  ];

  const impactStats = [
    { number: 5000, label: 'Eye Exams Conducted', icon: faEye },
    { number: 1200, label: 'Surgeries Performed', icon: faUserMd },
    { number: 3000, label: 'Glasses Provided', icon: faGlasses }
  ];

  return (
    <>
      <SEO
        title="Free Eye Camp"
        description="Offering eye exams, treatments, surgeries, and prescription glasses through skilled medical teams. Reaching underserved areas to prevent avoidable blindness and restore vision."
        keywords="free eye camp, eye surgery, vision care, cataract surgery, prescription glasses, blindness prevention, eye treatment"
        canonicalUrl="/free-eye-camp"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-green-600 via-teal-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&crop=center" 
            alt="Eye examination"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="eye-camp-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faEye} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Free Eye Camp
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Restoring vision and dignity through accessible healthcare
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
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{stat.number.toLocaleString()}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Comprehensive Eye Care Services</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our Free Eye Camps utilize skilled medical teams and community support to provide comprehensive 
                eye care services. We reach underserved areas to prevent avoidable blindness and restore vision, 
                ultimately restoring dignity through healthcare access.
              </p>
              
              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop&crop=center" 
                alt="Eye examination in progress"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Reaching Underserved Communities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our mobile eye camps bring professional healthcare directly to communities that need it most
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-green-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={faHandsHelping} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{area.area}</h3>
                <p className="text-gray-600">{area.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-teal-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Eye Camps</h3>
                <p className="text-gray-600">Help restore vision and prevent avoidable blindness</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[25, 50, 100, 250].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                    <div className="text-xs opacity-75 mt-1">
                      {Math.floor(amount / 25)} {Math.floor(amount / 25) === 1 ? 'exam' : 'exams'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-green-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-green-800 mb-2">Your £{selectedAmount} donation provides:</h4>
                <ul className="text-green-700 space-y-1">
                  <li>• {Math.floor(selectedAmount / 25)} eye {Math.floor(selectedAmount / 25) === 1 ? 'examination' : 'examinations'}</li>
                  <li>• Treatment and surgery support</li>
                  <li>• Prescription glasses for those in need</li>
                  <li>• Prevention of avoidable blindness</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faEye} className="mr-2" />
                Support Eye Care £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FreeEyeCamp;