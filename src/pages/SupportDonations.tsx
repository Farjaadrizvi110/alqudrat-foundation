import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faWheelchair, faMosque, faHandHoldingHeart, faTint, faCoins, faArrowRight, faHeart, faSeedling, faSnowflake, faShoppingCart, faWater, faEye, faBook } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const SupportDonations: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.support-card', 
      { opacity: 0, y: 100, scale: 0.9 }, 
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.support-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const supportPrograms = [
    {
      id: 'monthly-food-pack',
      icon: faUtensils,
      title: 'Monthly Food Pack',
      description: 'Provide essential food supplies to families in need across the UK and internationally.',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&h=400&fit=crop&crop=center',
      amount: '£25',
      impact: 'Feeds a family of 5 for a month',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    },
    {
      id: 'disable-person-help',
      icon: faWheelchair,
      title: 'Disable Person Help',
      description: 'Supporting individuals with disabilities through equipment, care, and accessibility programs.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center',
      amount: '£50',
      impact: 'Provides mobility aid for one person',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'wheelchairs',
      icon: faWheelchair,
      title: 'Wheelchairs',
      description: 'Providing the priceless gift of mobility to disadvantaged people with disabilities and elderly individuals.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center',
      amount: '£50',
      impact: 'Provides mobility and independence',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'building-mosque',
      icon: faMosque,
      title: 'Building a Mosque',
      description: 'Constructing places of worship and community centers in underserved areas.',
      image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600&h=400&fit=crop&crop=center',
      amount: '£500',
      impact: 'Contributes to mosque construction',
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    },
    {
      id: 'sadaat',
      icon: faHandHoldingHeart,
      title: 'Sadaat Support',
      description: 'Special assistance program for descendants of Prophet Muhammad (PBUH).',
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop&crop=center',
      amount: '£75',
      impact: 'Provides monthly support to Sadaat families',
      color: 'from-amber-500 to-amber-600',
      hoverColor: 'hover:from-amber-600 hover:to-amber-700'
    },
    {
      id: 'zakat',
      icon: faCoins,
      title: 'Zakat Distribution',
      description: 'Proper distribution of Zakat to eligible recipients according to Islamic principles.',
      image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center',
      amount: '£100',
      impact: 'Distributes Zakat to 10 eligible recipients',
      color: 'from-emerald-500 to-emerald-600',
      hoverColor: 'hover:from-emerald-600 hover:to-emerald-700'
    },
    {
      id: 'water-pump',
      icon: faTint,
      title: 'Water Pump Installation',
      description: 'Installing water pumps and wells to provide clean drinking water to communities.',
      image: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop&crop=center',
      amount: '£300',
      impact: 'Provides clean water to 100+ people',
      color: 'from-cyan-500 to-cyan-600',
      hoverColor: 'hover:from-cyan-600 hover:to-cyan-700'
    },
    {
      id: 'biryani-daig',
      icon: faUtensils,
      title: 'Biryani Daig',
      description: 'Provides warm, nutritious biryani meals to vulnerable families struggling with food insecurity.',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop&crop=center',
      amount: '£15',
      impact: 'Provides warm meals to families',
      color: 'from-orange-500 to-red-600',
      hoverColor: 'hover:from-orange-600 hover:to-red-700'
    },
    {
      id: 'plant-tree',
      icon: faSeedling,
      title: 'Plant a Tree',
      description: 'Plant fruit-bearing trees like mangoes, guavas, and papayas for sustainable community nourishment.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=600&h=400&fit=crop&crop=center',
      amount: '£20',
      impact: 'Plants fruit trees for communities',
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700'
    },
    {
      id: 'water-cooler',
      icon: faWater,
      title: 'Water Cooler',
      description: 'Provides filtered, purified, and cool water to schools, mosques, and madrassas.',
      image: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop&crop=center',
      amount: '£150',
      impact: 'Provides clean water access',
      color: 'from-blue-500 to-cyan-600',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-700'
    },
    {
      id: 'sewing-machine',
      icon: faShoppingCart,
      title: 'Sewing Machine',
      description: 'Empowers women with financial independence through skill development and home-based work.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&crop=center',
      amount: '£80',
      impact: 'Empowers women with skills',
      color: 'from-pink-500 to-rose-600',
      hoverColor: 'hover:from-pink-600 hover:to-rose-700'
    },
    {
      id: 'flour-bag',
      icon: faUtensils,
      title: 'Flour Bag',
      description: 'A 20kg flour bag can feed an entire family, providing nourishing meals for weeks.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&crop=center',
      amount: '£10',
      impact: 'Feeds family for weeks',
      color: 'from-yellow-500 to-orange-600',
      hoverColor: 'hover:from-yellow-600 hover:to-orange-700'
    },
    {
      id: 'goat-sadaqah',
      icon: faHandHoldingHeart,
      title: 'Goat Sadaqah',
      description: 'Provides protein-rich meat to vulnerable families including widows, orphans, and elderly.',
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop&crop=center',
      amount: '£120',
      impact: 'Provides protein to families',
      color: 'from-brown-500 to-amber-600',
      hoverColor: 'hover:from-brown-600 hover:to-amber-700'
    },
    {
      id: 'winter-project',
      icon: faSnowflake,
      title: 'Winter Project',
      description: 'Provides warm shoes and jumpers to children during cold winter months.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=400&fit=crop&crop=center',
      amount: '£10',
      impact: 'Provides warmth to children',
      color: 'from-indigo-500 to-blue-600',
      hoverColor: 'hover:from-indigo-600 hover:to-blue-700'
    },
    {
      id: 'small-business',
      icon: faShoppingCart,
      title: 'Small Business (Fruit Cart)',
      description: 'Provides fully equipped fruit carts to enable sustainable livelihoods and self-sufficiency.',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=center',
      amount: '£200',
      impact: 'Creates sustainable livelihood',
      color: 'from-teal-500 to-green-600',
      hoverColor: 'hover:from-teal-600 hover:to-green-700'
    },
    {
      id: 'water-well',
      icon: faWater,
      title: 'Water Well',
      description: 'Provides clean water to entire communities with customizable plaques for Sadaqah Jariyah.',
      image: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop&crop=center',
      amount: '£800',
      impact: 'Provides water to communities',
      color: 'from-cyan-500 to-blue-600',
      hoverColor: 'hover:from-cyan-600 hover:to-blue-700'
    },
    {
      id: 'wheelchairs',
      icon: faWheelchair,
      title: 'Wheelchairs',
      description: 'Providing the priceless gift of mobility to disadvantaged people with disabilities and elderly individuals.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center',
      amount: '£50',
      impact: 'Provides mobility and independence',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'free-eye-camp',
      icon: faEye,
      title: 'Free Eye Camp',
      description: 'Offering eye exams, treatments, surgeries, and prescription glasses through skilled medical teams.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop&crop=center',
      amount: '£25',
      impact: 'Provides eye examination and treatment',
      color: 'from-green-500 to-teal-600',
      hoverColor: 'hover:from-green-600 hover:to-teal-700'
    },
    {
      id: 'khatam-service',
      icon: faBook,
      title: 'Khatam Service',
      description: 'Dedicated students recite heartfelt prayers seeking everlasting rewards for you and your loved ones.',
      image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=600&h=400&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600&h=400&fit=crop&crop=center',
      amount: '£30',
      impact: 'Dedicated prayers and student meals',
      color: 'from-purple-500 to-indigo-600',
      hoverColor: 'hover:from-purple-600 hover:to-indigo-700'
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Support & Donations - Al Qudrat Foundation",
    "description": "Support our humanitarian programs including monthly food packs, disability support, mosque building, Sadaat assistance, Zakat distribution, and water pump installations.",
    "url": "https://alqudrat.org.uk/support-donations",
    "mainEntity": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    }
  };

  return (
    <>
      <SEO
        title="Support & Donations"
        description="Support Al Qudrat Foundation's humanitarian programs including monthly food packs, disability support, mosque building, Sadaat assistance, Zakat distribution, and water pump installations across the UK and worldwide."
        keywords="charity donations UK, Islamic charity support, monthly food packs, disability support, mosque building, Sadaat, Zakat distribution, water pumps"
        canonicalUrl="/support-donations"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white bg-opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-ping"></div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 fade-in">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Every donation makes a real difference. Choose a program that resonates with your heart.
            </p>
          </div>

          <div className="support-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportPrograms.map((program) => (
              <div key={program.id} className="support-card group">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105">
                  <div className="relative overflow-hidden h-48">
                    <img 
                      src={program.image} 
                      alt={program.title}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-0"
                    />
                    <img 
                      src={program.gif} 
                      alt={`${program.title} animation`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-r ${program.color} rounded-full flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                      <FontAwesomeIcon icon={program.icon} className="text-white text-lg" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-2xl font-bold">{program.amount}</div>
                      <div className="text-sm opacity-90">{program.impact}</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>
                    
                    <div className="flex space-x-3">
                      <Link
                        to={`/${program.id}`}
                        className={`flex-1 bg-gradient-to-r ${program.color} ${program.hoverColor} text-white px-4 py-3 rounded-lg font-medium text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg`}
                      >
                        Learn More
                        <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                      </Link>
                      <button className="bg-gray-100 hover:bg-red-500 hover:text-white text-gray-700 px-4 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                        <FontAwesomeIcon icon={faHeart} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto text-white">
            <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-xl mb-8 opacity-90">
              Your support helps us continue our mission of serving humanity and creating lasting change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate" className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <FontAwesomeIcon icon={faHeart} className="mr-2" />
                Donate Now
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SupportDonations;