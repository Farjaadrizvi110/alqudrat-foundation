import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faHeart, faLeaf, faAppleAlt, faCheckCircle, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const PlantTree: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(20);

  useEffect(() => {
    gsap.fromTo('.tree-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  const treeTypes = [
    { name: 'Mango Trees', benefit: 'Sweet, nutritious fruit for decades' },
    { name: 'Guava Trees', benefit: 'Vitamin-rich fruit year-round' },
    { name: 'Papaya Trees', benefit: 'Fast-growing, nutrient-dense fruit' }
  ];

  const environmentalBenefits = [
    'Combats climate change through carbon absorption',
    'Preserves biodiversity and natural habitats',
    'Improves air quality in communities',
    'Prevents soil erosion and degradation',
    'Creates sustainable food sources for families'
  ];

  return (
    <>
      <SEO
        title="Plant a Tree Program"
        description="Plant fruit-bearing trees in Pakistan for sustainable community nourishment and environmental protection. £20 plants one mango, guava, or papaya tree. Sadaqah Jariyah with lasting benefits."
        keywords="plant tree Pakistan, fruit trees, environmental charity, Sadaqah Jariyah, sustainable agriculture, climate change, tree planting"
        canonicalUrl="/plant-tree"
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&h=1080&fit=crop&crop=center" 
            alt="Tree planting"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="tree-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faSeedling} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Plant a Tree
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Creating sustainable solutions for communities and protecting our planet
            </p>
          </div>
        </div>
      </section>

      {/* Tree Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Fruit-Bearing Trees</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We focus on planting fruit-bearing trees that provide sustainable nourishment for communities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {treeTypes.map((tree, index) => (
              <div key={index} className="bg-green-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FontAwesomeIcon icon={faAppleAlt} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{tree.name}</h3>
                <p className="text-gray-600">{tree.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Environmental Impact</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Rooted in Islamic principles of charity (Sadaqah Jariyah) and environmental stewardship, 
                our tree planting program creates lasting benefits for both communities and the planet.
              </p>
              
              <div className="space-y-4">
                {environmentalBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start bg-green-50 p-4 rounded-lg">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center" 
                alt="Growing trees"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Plant Trees Today</h3>
                <p className="text-gray-600">Create lasting environmental and community impact</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[20, 50, 100, 200].map((amount) => (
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
                      {amount / 20} {amount === 20 ? 'tree' : 'trees'}
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-green-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-green-800 mb-2">Your £{selectedAmount} donation plants:</h4>
                <ul className="text-green-700 space-y-1">
                  <li>• {selectedAmount / 20} fruit-bearing {selectedAmount === 20 ? 'tree' : 'trees'}</li>
                  <li>• Sustainable food source for families</li>
                  <li>• Environmental protection for decades</li>
                  <li>• Ongoing Sadaqah Jariyah benefits</li>
                </ul>
              </div>

              <Link to="/donate" className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 block text-center">
                <FontAwesomeIcon icon={faSeedling} className="mr-2" />
                Plant Trees £{selectedAmount}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PlantTree;