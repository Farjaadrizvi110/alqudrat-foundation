import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWheelchair, faHeart, faHandsHelping, faCheckCircle, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faAccessibleIcon } from '@fortawesome/free-brands-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const DisablePersonHelp: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);

  useEffect(() => {
    gsap.fromTo('.disability-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.service-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const services = [
    {
      icon: faWheelchair,
      title: 'Mobility Equipment',
      description: 'Wheelchairs, walking aids, and mobility devices',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: faHandsHelping,
      title: 'Personal Care Support',
      description: 'Daily living assistance and care services',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: faAccessibleIcon,
      title: 'Accessibility Modifications',
      description: 'Home and workplace accessibility improvements',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: faHeart,
      title: 'Medical Support',
      description: 'Healthcare services and medical equipment',
      color: 'from-red-500 to-red-600'
    }
  ];

  const impactStories = [
    {
      name: 'Ahmed Hassan',
      age: 34,
      condition: 'Mobility Impairment',
      story: 'Received a wheelchair that transformed his ability to work and support his family.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Fatima Ali',
      age: 28,
      condition: 'Visual Impairment',
      story: 'Got assistive technology that enabled her to continue her education and career.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332c1c2?w=300&h=300&fit=crop&crop=face'
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Disability Support Services",
    "description": "Comprehensive support for individuals with disabilities including mobility equipment, personal care, and accessibility modifications",
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    },
    "offers": {
      "@type": "Offer",
      "price": "50",
      "priceCurrency": "GBP"
    }
  };

  return (
    <>
      <SEO
        title="Disability Support Services"
        description="Supporting individuals with disabilities through mobility equipment, personal care, accessibility modifications, and medical support. £50 provides essential mobility aid for one person."
        keywords="disability support UK, mobility equipment, wheelchair donation, accessibility services, disabled person help, Islamic charity disability"
        canonicalUrl="/disable-person-help"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&crop=center" 
            alt="Disability support"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="disability-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faWheelchair} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Disability Support
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Empowering individuals with disabilities to live with dignity and independence
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=300&fit=crop&crop=center" 
                alt="Support and care"
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Our Support Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Comprehensive support designed to enhance quality of life and promote independence
            </p>
          </div>

          <div className="services-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="service-card group">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-500">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <FontAwesomeIcon icon={service.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Real stories of transformation and empowerment through our disability support programs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {impactStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <img 
                      src={story.image} 
                      alt={story.name}
                      className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-blue-100"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{story.name}</h3>
                      <p className="text-gray-600">Age {story.age} • {story.condition}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed italic">"{story.story}"</p>
                  <div className="mt-6 flex items-center text-blue-600">
                    <FontAwesomeIcon icon={faCheckCircle} className="mr-2" />
                    <span className="font-medium">Life Transformed</span>
                  </div>
                </div>
              </div>
            ))}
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
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Support Disability Services</h3>
                <p className="text-gray-600">Help us provide essential support to individuals with disabilities</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[50, 100, 200, 500].map((amount) => (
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
                  </button>
                ))}
              </div>

              <div className="bg-blue-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-blue-800 mb-2">Your £{selectedAmount} donation can provide:</h4>
                <ul className="text-blue-700 space-y-1">
                  {selectedAmount >= 50 && <li>• Essential mobility equipment for one person</li>}
                  {selectedAmount >= 100 && <li>• Personal care support for one month</li>}
                  {selectedAmount >= 200 && <li>• Home accessibility modifications</li>}
                  {selectedAmount >= 500 && <li>• Comprehensive support package</li>}
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <FontAwesomeIcon icon={faHeart} className="mr-2" />
                  Donate £{selectedAmount} Now
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                </Link>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DisablePersonHelp;