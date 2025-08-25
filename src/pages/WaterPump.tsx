import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTint, faHeart, faUsers, faMapMarkerAlt, faCheckCircle, faArrowRight, faWater, faHandHoldingWater } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const WaterPump: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(300);

  useEffect(() => {
    gsap.fromTo('.water-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.impact-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.impact-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const waterImpacts = [
    {
      icon: faUsers,
      title: 'Community Health',
      description: 'Clean water prevents waterborne diseases and improves overall health',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: faHandHoldingWater,
      title: 'Economic Growth',
      description: 'Access to water enables agriculture and small business development',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: faHeart,
      title: 'Education Access',
      description: 'Children can attend school instead of walking miles for water',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: faMapMarkerAlt,
      title: 'Women Empowerment',
      description: 'Women can pursue education and income-generating activities',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const projectLocations = [
    { area: 'Lahore City', pumps: 25, beneficiaries: 2500 },
    { area: 'Lahore Suburbs', pumps: 18, beneficiaries: 1800 },
    { area: 'Rural Lahore', pumps: 15, beneficiaries: 1500 },
    { area: 'Nearby Districts', pumps: 12, beneficiaries: 1200 }
  ];

  const waterStats = [
    { number: 70, label: 'Water Pumps Installed', icon: faTint },
    { number: 7000, label: 'People Served Daily', icon: faUsers },
    { number: 4, label: 'Areas Covered', icon: faMapMarkerAlt }
  ];

  const pumpSpecifications = [
    'Solar-powered submersible pump system',
    'Depth capacity up to 100 meters',
    'Daily output: 5,000-10,000 liters',
    'Serves 100+ people per pump',
    '10-year maintenance warranty included'
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Project",
    "name": "Water Pump Installation Project",
    "description": "Installing solar-powered water pumps and wells to provide clean drinking water to communities in need",
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    },
    "offers": {
      "@type": "Offer",
      "price": "300",
      "priceCurrency": "GBP"
    }
  };

  return (
    <>
      <SEO
        title="Water Pump Installation"
        description="Install solar-powered water pumps to provide clean drinking water to communities worldwide. £300 provides clean water access to 100+ people. Support our water security projects across 12 countries."
        keywords="water pump installation, clean water access, solar water pumps, water wells, humanitarian water projects, water charity UK"
        canonicalUrl="/water-pump"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-cyan-600 via-blue-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541919329513-35f7af297129?w=1920&h=1080&fit=crop&crop=center" 
            alt="Water pump installation"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="water-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faTint} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Water Pump Installation
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Bringing life-sustaining clean water to communities in need
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300&h=300&fit=crop&crop=center" 
                alt="Water flowing"
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {waterStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2 counter" data-count={stat.number}>0</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Water Impact */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Impact of Clean Water</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Access to clean water transforms entire communities and creates lasting positive change
            </p>
          </div>

          <div className="impact-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {waterImpacts.map((impact, index) => (
              <div key={index} className="impact-card group">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-cyan-500">
                  <div className={`w-16 h-16 bg-gradient-to-r ${impact.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <FontAwesomeIcon icon={impact.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center group-hover:text-cyan-600 transition-colors duration-300">
                    {impact.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">{impact.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Locations */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Our Water Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Water pump installations across multiple countries bringing hope to thousands
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {projectLocations.map((location, index) => (
                <div key={index} className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mr-4">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{location.area}</h3>
                        <p className="text-gray-600">{location.beneficiaries.toLocaleString()} people served</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-600">{location.pumps}</div>
                      <div className="text-sm text-gray-600">Pumps Installed</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pump Specifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Pump Specifications</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our water pumps are designed for durability, efficiency, and sustainability. 
                Each installation is carefully planned to serve the maximum number of people with minimal maintenance requirements.
              </p>
              
              <div className="space-y-4">
                {pumpSpecifications.map((spec, index) => (
                  <div key={index} className="flex items-start bg-cyan-50 p-4 rounded-lg hover:bg-cyan-100 transition-colors duration-300">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-cyan-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{spec}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-cyan-100 border-l-4 border-cyan-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-cyan-800 mb-2">Sustainable Solution</h3>
                <p className="text-cyan-700">
                  Solar-powered pumps ensure continuous operation without ongoing fuel costs, 
                  making them environmentally friendly and economically sustainable.
                </p>
              </div>
            </div>
            
            <div className="fade-in">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1541919329513-35f7af297129?w=800&h=600&fit=crop&crop=center" 
                  alt="Water pump installation"
                  className="rounded-2xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Life-Changing Technology</h3>
                  <p className="opacity-90">Bringing modern water solutions to remote communities</p>
                </div>
              </div>
            </div>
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
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Install a Water Pump</h3>
                <p className="text-gray-600">Provide clean water access to an entire community</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[300, 600, 1200, 3000].map((amount) => (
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
                      {amount === 300 ? 'Partial' : amount === 600 ? 'Half pump' : amount === 1200 ? 'Full pump' : 'Multiple'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-cyan-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-cyan-800 mb-2">Your £{selectedAmount} donation will provide:</h4>
                <ul className="text-cyan-700 space-y-1">
                  <li>• Clean water access for {Math.floor(selectedAmount / 3)} people</li>
                  <li>• Solar-powered sustainable water system</li>
                  <li>• 10-year maintenance and support</li>
                  <li>• Community health and development impact</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <FontAwesomeIcon icon={faWater} className="mr-2" />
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

export default WaterPump;