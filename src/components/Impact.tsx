import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faGraduationCap, faHeartbeat, faHome } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const Impact: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.impact-stat', 
      { opacity: 0, scale: 0.8 }, 
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.impact-stats',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const stats = [
    {
      icon: faUsers,
      number: 25000,
      suffix: '+',
      label: 'Lives Impacted',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: faGraduationCap,
      number: 8000,
      suffix: '+',
      label: 'Students Educated',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: faHeartbeat,
      number: 12000,
      suffix: '+',
      label: 'Patients Treated',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: faHome,
      number: 300,
      suffix: '+',
      label: 'Families Housed',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 fade-in">Our Impact</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto fade-in px-4">
            Thanks to the generosity of our supporters and the dedication of our team in Pakistan, we continue to transform 
            lives and build stronger communities in Lahore and surrounding areas. Here's the measurable impact we've achieved together.
          </p>
        </div>

        <div className="impact-stats grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-16 px-4">
          {stats.map((stat, index) => (
            <div key={index} className="impact-stat text-center">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <FontAwesomeIcon icon={stat.icon} className="text-white text-xl sm:text-2xl" />
              </div>
              <div className="text-2xl sm:text-4xl font-bold text-gray-800 mb-2">
                <span className="counter" data-count={stat.number}>0</span>
                <span>{stat.suffix}</span>
              </div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center px-4">
          <div className="fade-in">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Creating Lasting Change</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Sustainable Development</h4>
                  <p className="text-sm sm:text-base text-gray-600">We build long-term capacity within communities, creating sustainable solutions that continue benefiting future generations.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Community Empowerment</h4>
                  <p className="text-sm sm:text-base text-gray-600">We partner with local communities in Lahore, empowering them to lead their own development and create lasting change.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center mr-4 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Global Reach</h4>
                  <p className="text-sm sm:text-base text-gray-600">Operating primarily in Lahore, Pakistan, we address local challenges with culturally sensitive and community-appropriate solutions.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="fade-in">
            <img 
              src="https://images.pexels.com/photos/6646943/pexels-photo-6646943.jpeg?auto=compress&cs=tinysrgb&w=800&h=600" 
              alt="Impact visualization"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;