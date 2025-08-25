import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoins, faHeart, faUsers, faBalanceScale, faCheckCircle, faArrowRight, faCalculator, faHandHoldingUsd } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const Zakat: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [zakatCalculator, setZakatCalculator] = useState({
    cash: 0,
    gold: 0,
    silver: 0,
    investments: 0
  });

  useEffect(() => {
    gsap.fromTo('.zakat-hero', 
      { opacity: 0, y: 100 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo('.recipient-card', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.recipients-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const zakatRecipients = [
    {
      icon: faUsers,
      title: 'Al-Fuqara (The Poor)',
      description: 'Those who have no wealth or insufficient means',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: faHandHoldingUsd,
      title: 'Al-Masakin (The Needy)',
      description: 'Those in temporary financial difficulty',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: faBalanceScale,
      title: 'Fi Sabilillah',
      description: 'For the cause of Allah and community welfare',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: faHeart,
      title: 'Ibn As-Sabil',
      description: 'Travelers in need of assistance',
      color: 'from-red-500 to-red-600'
    }
  ];

  const zakatPrinciples = [
    'Calculated at 2.5% of eligible wealth',
    'Paid annually on wealth held for one lunar year',
    'Must meet the nisab (minimum threshold)',
    'Distributed to eight categories of recipients',
    'Purifies wealth and brings spiritual benefits'
  ];

  const distributionStats = [
    { number: 2000, label: 'Zakat Recipients', icon: faUsers },
    { number: 150000, label: 'Pounds Distributed', icon: faCoins },
    { number: 1, label: 'Primary Location', icon: faBalanceScale }
  ];

  const calculateZakat = () => {
    const total = zakatCalculator.cash + zakatCalculator.gold + zakatCalculator.silver + zakatCalculator.investments;
    const nisab = 4340; // Current nisab in GBP (approximate)
    if (total >= nisab) {
      return (total * 0.025).toFixed(2);
    }
    return '0.00';
  };

  const getTotalWealth = () => {
    return zakatCalculator.cash + zakatCalculator.gold + zakatCalculator.silver + zakatCalculator.investments;
  };

  const isZakatDue = () => {
    const total = getTotalWealth();
    const nisab = 4340; // Current nisab in GBP (approximate)
    return total >= nisab;
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Zakat Distribution Service",
    "description": "Proper distribution of Zakat to eligible recipients according to Islamic principles. Calculate and pay your Zakat through our trusted distribution network.",
    "provider": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    },
    "offers": {
      "@type": "Offer",
      "price": "100",
      "priceCurrency": "GBP"
    }
  };

  return (
    <>
      <SEO
        title="Zakat Distribution"
        description="Calculate and pay your Zakat through Al Qudrat Foundation's trusted distribution network. Proper distribution to eligible recipients according to Islamic principles across 20 countries."
        keywords="Zakat calculation, Zakat payment UK, Islamic charity, Zakat distribution, nisab, Islamic obligation, religious giving"
        canonicalUrl="/zakat"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/6994982/pexels-photo-6994982.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080" 
            alt="Zakat distribution"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="zakat-hero text-center text-white max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <FontAwesomeIcon icon={faCoins} className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Zakat Distribution
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Fulfilling your Islamic obligation with trust and transparency
            </p>
            <div className="flex justify-center mb-8">
              <img 
                src="https://media.giphy.com/media/67ThRZlYBvibtdF9JH/giphy.gif" 
                alt="Wealth distribution"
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
            {distributionStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FontAwesomeIcon icon={stat.icon} className="text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2 counter" data-count={stat.number}>0</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zakat Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Zakat Calculator</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Calculate your Zakat obligation easily and accurately
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                    <FontAwesomeIcon icon={faCalculator} className="mr-3 text-emerald-600" />
                    Enter Your Assets
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Cash & Bank Savings (£)</label>
                      <input
                        type="number"
                        value={zakatCalculator.cash}
                        onChange={(e) => setZakatCalculator({...zakatCalculator, cash: Number(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gold Value (£)</label>
                      <input
                        type="number"
                        value={zakatCalculator.gold}
                        onChange={(e) => setZakatCalculator({...zakatCalculator, gold: Number(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Silver Value (£)</label>
                      <input
                        type="number"
                        value={zakatCalculator.silver}
                        onChange={(e) => setZakatCalculator({...zakatCalculator, silver: Number(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Investments & Shares (£)</label>
                      <input
                        type="number"
                        value={zakatCalculator.investments}
                        onChange={(e) => setZakatCalculator({...zakatCalculator, investments: Number(e.target.value)})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Zakat Calculation</h3>
                  
                  <div className="bg-emerald-50 rounded-lg p-6 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-emerald-600 mb-2">£{calculateZakat()}</div>
                      <div className="text-emerald-700 font-medium">Your Zakat Amount</div>
                      {!isZakatDue() && getTotalWealth() > 0 && (
                        <div className="text-sm text-orange-600 mt-2">
                          Below Nisab - No Zakat due
                        </div>
                      )}
                      {getTotalWealth() === 0 && (
                        <div className="text-sm text-gray-500 mt-2">
                          Enter your assets to calculate
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Total Wealth:</span>
                      <span className="font-medium">£{(zakatCalculator.cash + zakatCalculator.gold + zakatCalculator.silver + zakatCalculator.investments).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nisab Threshold:</span>
                      <span className="font-medium">£4,340</span>
                    </div>
                   <div className="flex justify-between">
                     <span>Above Nisab:</span>
                     <span className={`font-medium ${isZakatDue() ? 'text-green-600' : 'text-red-600'}`}>
                       {isZakatDue() ? 'Yes' : 'No'}
                     </span>
                   </div>
                    <div className="flex justify-between">
                      <span>Zakat Rate:</span>
                      <span className="font-medium">2.5%</span>
                    </div>
                  </div>
                  
                  {isZakatDue() && (
                    <button 
                      onClick={() => setSelectedAmount(Number(calculateZakat()))}
                      className="w-full mt-6 bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-pulse"
                    >
                      Pay This Zakat Amount
                    </button>
                  )}
                  
                  {!isZakatDue() && getTotalWealth() > 0 && (
                    <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg text-center">
                      <p className="text-orange-800 font-medium">
                        Your wealth is below the Nisab threshold
                      </p>
                      <p className="text-orange-600 text-sm mt-1">
                        You need £{(4340 - getTotalWealth()).toFixed(2)} more to reach Nisab
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zakat Recipients */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 fade-in">Zakat Recipients</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              Your Zakat is distributed to the eight categories mentioned in the Quran
            </p>
          </div>

          <div className="recipients-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {zakatRecipients.map((recipient, index) => (
              <div key={index} className="recipient-card group">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-emerald-500">
                  <div className={`w-16 h-16 bg-gradient-to-r ${recipient.color} rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <FontAwesomeIcon icon={recipient.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center group-hover:text-emerald-600 transition-colors duration-300">
                    {recipient.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">{recipient.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zakat Principles */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Zakat Principles</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Zakat is one of the five pillars of Islam, representing both a spiritual purification 
                and a social responsibility to help those in need.
              </p>
              
              <div className="space-y-4">
                {zakatPrinciples.map((principle, index) => (
                  <div key={index} className="flex items-start bg-emerald-50 p-4 rounded-lg hover:bg-emerald-100 transition-colors duration-300">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{principle}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="fade-in">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800&h=600&fit=crop&crop=center" 
                  alt="Zakat distribution"
                  className="rounded-2xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Trusted Distribution</h3>
                  <p className="opacity-90">Ensuring your Zakat reaches those who need it most</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-green-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Pay Your Zakat</h3>
                <p className="text-gray-600">Fulfill your Islamic obligation with confidence</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[100, 250, 500, 1000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      selectedAmount === amount
                        ? 'bg-emerald-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    £{amount}
                  </button>
                ))}
              </div>

              <div className="bg-emerald-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-emerald-800 mb-2">Your £{selectedAmount} Zakat will be distributed to:</h4>
                <ul className="text-emerald-700 space-y-1">
                  <li>• The poor and needy (Al-Fuqara & Al-Masakin)</li>
                  <li>• Those working in the cause of Allah</li>
                  <li>• Travelers in need of assistance</li>
                  <li>• Other eligible recipients as per Islamic law</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Link to="/donate" className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <FontAwesomeIcon icon={faCoins} className="mr-2" />
                  Pay Zakat £{selectedAmount}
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

export default Zakat;