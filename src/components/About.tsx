import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faHandsHelping, faGlobeAsia, faUsers, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const About: React.FC = () => {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo('.about-content', 
      { opacity: 0, x: -50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.about-image', 
      { opacity: 0, x: 50 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo('.value-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const values = [
    {
      icon: faHeart,
      title: 'Compassion',
      description: 'We approach every situation with empathy and understanding, ensuring dignity for all.'
    },
    {
      icon: faHandsHelping,
      title: 'Collaboration',
      description: 'Working together with communities, partners, and stakeholders to maximize impact.'
    },
    {
      icon: faGlobeAsia,
      title: 'Global Impact',
      description: 'Addressing challenges across borders to create lasting change worldwide.'
    },
    {
      icon: faUsers,
      title: 'Community First',
      description: 'Empowering local communities to be the leaders of their own transformation.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50" ref={aboutRef}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="about-content">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Al Qudrat Foundation
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
              Al Qudrat Foundation is a UK-based Islamic charity dedicated to serving humanity across the globe. 
              Since our establishment, we have been committed to providing emergency relief, sustainable development, 
              and long-term support to communities in Pakistan, with our primary focus on Lahore and surrounding areas.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              Our work in Pakistan spans across education, healthcare, emergency relief, water and sanitation, and community 
              development in Lahore and surrounding regions. We believe in empowering local communities to become self-sufficient while providing 
              immediate assistance during times of crisis.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-center">
                <strong>Founded:</strong> 2010
              </div>
              <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-center">
                <strong>Beneficiaries:</strong> 25,000+
              </div>
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-center">
                <strong>Focus Area:</strong> Lahore, Pakistan
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800&h=600" 
              alt="Al Qudrat Foundation volunteers"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>

        <div className="values-grid">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12 fade-in">Our Core Values</h3>
          <div className="text-center mb-12 max-w-4xl mx-auto fade-in">
            <p className="text-lg text-gray-600 mb-6">
              These fundamental principles guide every aspect of our humanitarian work and shape how we serve communities worldwide. 
              Our values are not just words on a page - they are the foundation of our commitment to creating lasting positive change.
            </p>
            <p className="text-base text-gray-500 mb-8">
              At Al Qudrat Foundation, we believe that true impact comes from staying true to our core values in every project, 
              every partnership, and every interaction. These values ensure that our work remains authentic, effective, and 
              aligned with our mission to serve humanity with dignity and respect.
            </p>
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 mb-8">
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Values in Action</h4>
              <p className="text-gray-700">
                Every donation you make helps us live these values in real-world situations, creating meaningful change 
                in communities across Pakistan, with our primary focus on Lahore and surrounding areas.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div key={index} className="value-card bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <FontAwesomeIcon icon={value.icon} className="text-white text-2xl" />
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 text-center">{value.title}</h4>
                <p className="text-sm sm:text-base text-gray-600 text-center leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
          
          {/* Values Impact Section */}
          <div className="mt-16 fade-in">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-5xl mx-auto">
              <h4 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
                How Our Values Create Impact
              </h4>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <FontAwesomeIcon icon={faHeart} className="text-blue-600 text-sm" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-2">Compassionate Service</h5>
                      <p className="text-gray-600 text-sm">Every program is designed with empathy, ensuring beneficiaries receive support with dignity and respect.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <FontAwesomeIcon icon={faHandsHelping} className="text-purple-600 text-sm" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-2">Collaborative Approach</h5>
                      <p className="text-gray-600 text-sm">We work hand-in-hand with local communities in Lahore to ensure sustainable, long-term solutions.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <FontAwesomeIcon icon={faGlobeAsia} className="text-green-600 text-sm" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-2">Global Perspective</h5>
                      <p className="text-gray-600 text-sm">While focused on Pakistan, our approach considers global best practices and sustainable development goals.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <FontAwesomeIcon icon={faUsers} className="text-orange-600 text-sm" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-2">Community Leadership</h5>
                      <p className="text-gray-600 text-sm">We empower local leaders in Lahore to drive change, ensuring programs continue beyond our direct involvement.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Donate Button Section */}
              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
                  <h5 className="text-lg font-semibold text-gray-800 mb-2">Support Our Values-Driven Work</h5>
                  <p className="text-gray-600 mb-4">
                    When you donate to Al Qudrat Foundation, you're not just giving money – you're investing in these values 
                    and helping us create meaningful change in communities across Pakistan.
                  </p>
                </div>
                <Link
                  to="/donate"
                  className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FontAwesomeIcon icon={faHeart} className="mr-3" />
                  Donate Now & Live Our Values
                  <FontAwesomeIcon icon={faArrowRight} className="ml-3" />
                </Link>
                <p className="text-sm text-gray-500 mt-3">
                  100% of your donation goes directly to our programs
                </p>
              </div>
            </div>
          </div>
          
          {/* Call to Action Section */}
          <div className="mt-16 text-center fade-in">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
              <h4 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Join Us in Living These Values
              </h4>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                When you support Al Qudrat Foundation, you become part of a community that embodies these values. 
                Your donation helps us continue our mission with compassion, collaboration, and global impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/donate"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faHeart} className="mr-2" />
                  Make a Donation
                </Link>
                <Link
                  to="/support-donations"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 inline-flex items-center justify-center"
                >
                  View Our Programs
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;