import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faWheelchair, faMosque, faHandHoldingHeart, faTint, faCoins, faArrowRight, faHeart, faUsers, faGlobeAsia, faSeedling, faSnowflake, faShoppingCart, faWater } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const Programs: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.program-card', 
      { opacity: 0, y: 100 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.programs-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Enhanced counter animation for impact numbers
    gsap.utils.toArray('.impact-counter').forEach((counter: any) => {
      gsap.to(counter, {
        textContent: counter.dataset.count,
        duration: 2,
        ease: "power1.out",
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: counter,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });
  }, []);

  const programs = [
    {
      id: 'monthly-food-pack',
      icon: faUtensils,
      title: 'Monthly Food Pack',
      description: 'Providing essential food supplies to families in need across Lahore and surrounding areas in Pakistan.',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop&crop=center',
      stats: '£25 feeds a family of 5 for a month',
      color: 'from-green-500 to-green-600',
      beneficiaries: 5000,
      locations: 'Lahore & surrounding areas',
      frequency: 'Monthly distribution'
    },
    {
      id: 'disable-person-help',
      icon: faWheelchair,
      title: 'Disable Person Help',
      description: 'Supporting individuals with disabilities through equipment, care, and accessibility programs.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop&crop=center',
      stats: '£50 provides essential mobility equipment',
      color: 'from-blue-500 to-blue-600',
      beneficiaries: 1200,
      locations: 'Multiple rehabilitation centers',
      frequency: 'Ongoing support'
    },
    {
      id: 'building-mosque',
      icon: faMosque,
      title: 'Building a Mosque',
      description: 'Constructing places of worship and community centers in underserved areas of Lahore.',
      image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=400&h=300&fit=crop&crop=center',
      stats: '£500 supports mosque construction',
      color: 'from-purple-500 to-purple-600',
      beneficiaries: 200,
      locations: 'Rural communities',
      frequency: 'Project-based'
    },
    {
      id: 'sadaat',
      icon: faHandHoldingHeart,
      title: 'Sadaat Support',
      description: 'Special assistance program for descendants of Prophet Muhammad (PBUH).',
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=300&fit=crop&crop=center',
      stats: '£75 provides monthly family support',
      color: 'from-amber-500 to-amber-600',
      beneficiaries: 800,
      locations: 'Verified Sadaat families',
      frequency: 'Monthly stipends'
    },
    {
      id: 'zakat',
      icon: faCoins,
      title: 'Zakat Distribution',
      description: 'Proper distribution of Zakat to eligible recipients according to Islamic principles.',
      image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=center',
      stats: '£100 reaches 10 eligible recipients',
      color: 'from-emerald-500 to-emerald-600',
      beneficiaries: 2000,
      locations: 'Community distribution points',
      frequency: 'Annual collection & distribution'
    },
    {
      id: 'water-pump',
      icon: faTint,
      title: 'Water Pump Installation',
      description: 'Installing water pumps and wells to provide clean drinking water to communities.',
      image: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=300&fit=crop&crop=center',
      stats: '£300 provides clean water to 100+ people',
      color: 'from-cyan-500 to-cyan-600',
      beneficiaries: 7000,
      locations: 'Remote villages',
      frequency: 'Permanent installations'
    },
    {
      id: 'biryani-daig',
      icon: faUtensils,
      title: 'Biryani Daig',
      description: 'Providing warm, nutritious biryani meals to vulnerable families struggling with food insecurity.',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop&crop=center',
      stats: '£15 provides biryani for 10 people',
      color: 'from-orange-500 to-orange-600',
      beneficiaries: 3000,
      locations: 'Urban communities',
      frequency: 'Weekly distribution'
    },
    {
      id: 'plant-tree',
      icon: faSeedling,
      title: 'Plant a Tree',
      description: 'Planting fruit-bearing trees like mangoes, guavas, and papayas for sustainable community nourishment.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center',
      stats: '£20 plants one fruit-bearing tree',
      color: 'from-green-600 to-green-700',
      beneficiaries: 500,
      locations: 'Rural Pakistan',
      frequency: 'Seasonal planting'
    },
    {
      id: 'water-cooler',
      icon: faTint,
      title: 'Water Cooler',
      description: 'Installing water coolers in schools, mosques, and madrassas to provide filtered, purified, and cool water.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=300&fit=crop&crop=center',
      stats: '£150 installs one water cooler',
      color: 'from-blue-400 to-blue-500',
      beneficiaries: 2000,
      locations: 'Educational & religious institutions',
      frequency: 'Permanent installations'
    },
    {
      id: 'sewing-machine',
      icon: faHeart,
      title: 'Sewing Machine',
      description: 'Empowering women with sewing machines to gain financial independence and develop skills.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop&crop=center',
      stats: '£80 provides one sewing machine',
      color: 'from-pink-500 to-pink-600',
      beneficiaries: 800,
      locations: 'Women in rural areas',
      frequency: 'Ongoing empowerment'
    },
    {
      id: 'flour-bag',
      icon: faUtensils,
      title: 'Flour Bag',
      description: 'Providing 20kg flour bags to feed entire families for weeks, addressing hunger in vulnerable communities.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center',
      stats: '£10 provides 20kg flour bag',
      color: 'from-yellow-500 to-yellow-600',
      beneficiaries: 4000,
      locations: 'Pakistan communities',
      frequency: 'Monthly distribution'
    },
    {
      id: 'goat-sadaqah',
      icon: faHeart,
      title: 'Goat Sadaqah',
      description: 'Noble charity providing protein-rich meat to vulnerable families including widows, orphans, and elderly.',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400&h=300&fit=crop&crop=center',
      stats: '£120 provides goat meat distribution',
      color: 'from-brown-500 to-brown-600',
      beneficiaries: 1500,
      locations: 'Pakistan & Azad Kashmir',
      frequency: 'Religious occasions'
    },
    {
      id: 'winter-project',
      icon: faSnowflake,
      title: 'Winter Project',
      description: 'Providing warm clothing including shoes and jumpers to children during cold winter months.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop&crop=center',
      stats: '£10 provides shoes and jumper for one child',
      color: 'from-indigo-500 to-indigo-600',
      beneficiaries: 2500,
      locations: 'Cold regions',
      frequency: 'Winter season'
    },
    {
      id: 'small-business',
      icon: faShoppingCart,
      title: 'Small Business (Fruit Cart)',
      description: 'Providing fully equipped fruit carts to enable individuals to start sustainable businesses.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop&crop=center',
      stats: '£200 provides complete fruit cart setup',
      color: 'from-teal-500 to-teal-600',
      beneficiaries: 300,
      locations: 'Urban markets',
      frequency: 'Business startup'
    },
    {
      id: 'water-well',
      icon: faWater,
      title: 'Water Well',
      description: 'Providing clean water to entire communities with customizable plaques for Sadaqah Jariyah.',
      image: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?w=400&h=300&fit=crop&crop=center',
      gif: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=300&fit=crop&crop=center',
      stats: '£800 builds one complete water well',
      color: 'from-cyan-600 to-cyan-700',
      beneficiaries: 1000,
      locations: 'Remote communities',
      frequency: 'Permanent water source'
    }
  ];

  const overallImpact = [
    { number: 50000, label: 'Total Beneficiaries', icon: faUsers },
    { number: 1, label: 'Primary Country', icon: faGlobeAsia },
    { number: 16, label: 'Active Programs', icon: faHeart }
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 fade-in">Our Programs</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto fade-in px-4">
            Discover our comprehensive programs designed to create lasting impact in communities worldwide. 
            Each initiative is carefully crafted to address specific needs while building sustainable solutions.
          </p>
        </div>

        {/* Overall Impact Stats */}
        <div className="mb-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {overallImpact.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  <span className="impact-counter" data-count={stat.number}>0</span>
                  {stat.number >= 1000 ? '+' : ''}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Ready to Make a Difference?</h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Choose a program that resonates with your heart and join thousands of supporters 
              making a real impact in communities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/donate"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <FontAwesomeIcon icon={faHeart} className="mr-2" />
                Start Donating Today
              </Link>
              <Link
                to="/support-donations"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                View All Programs
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>

        <div className="programs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
          {programs.map((program, index) => (
            <div key={index} className="program-card group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105">
              <div className="relative overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-0"
                />
                <img 
                  src={program.gif} 
                  alt={`${program.title} animation`}
                  className="absolute inset-0 w-full h-48 object-cover opacity-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-r ${program.color} rounded-full flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                  <FontAwesomeIcon icon={program.icon} className="text-white text-lg" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white text-sm font-medium">{program.stats}</div>
                  <div className="text-white text-xs opacity-75 mt-1">{program.frequency}</div>
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                {/* Program Details */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>{program.beneficiaries.toLocaleString()} beneficiaries</span>
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faGlobeAsia} className="mr-1" />
                      {program.locations}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {program.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">{program.description}</p>
                
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                  <Link
                    to={`/${program.id}`}
                    className={`flex-1 bg-gradient-to-r ${program.color} text-white px-4 py-2 sm:py-3 rounded-lg font-medium text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm sm:text-base`}
                  >
                    Learn More
                    <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                  </Link>
                  <Link
                    to="/donate"
                    className="bg-gray-100 hover:bg-red-500 hover:text-white text-gray-700 px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 transform hover:scale-105 text-center text-sm sm:text-base flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faHeart} className="mr-2" />
                    Donate
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;