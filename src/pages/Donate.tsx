import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCreditCard, faShieldAlt, faGift, faUniversity, faCopy, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const Donate: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');
  const [paymentMethod, setPaymentMethod] = useState('bank-transfer');
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    gsap.fromTo('.donate-form', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 1,
        scrollTrigger: {
          trigger: '.donate-form',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const predefinedAmounts = [25, 50, 100, 250, 500];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    if (value) {
      setSelectedAmount(0);
    }
  };

  const getFinalAmount = () => {
    return customAmount ? parseInt(customAmount) : selectedAmount;
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    });
  };

  const bankDetails = {
    bankName: 'Lloyds Bank',
    accountName: 'AL QUDRAT FOUNDATION',
    accountNumber: '62253063',
    sortCode: '30-99-50'
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "DonateAction",
    "name": "Donate to Al Qudrat Foundation",
    "description": "Support humanitarian work through secure donations to Al Qudrat Foundation",
    "recipient": {
      "@type": "NGO",
      "name": "Al Qudrat Foundation"
    }
  };

  return (
    <>
      <SEO
        title="Donate Now"
        description="Make a secure donation to Al Qudrat Foundation. Support our humanitarian work through bank transfer or online payment. Every donation makes a difference in lives worldwide."
        keywords="donate Al Qudrat Foundation, charity donation UK, Islamic charity donation, humanitarian aid donation, secure donation, bank transfer donation"
        canonicalUrl="/donate"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-600 to-purple-600 overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white bg-opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-ping"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white max-w-5xl mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight animate__animated animate__fadeInUp">
              Make a Donation
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90 animate__animated animate__fadeInUp animate__delay-1s max-w-3xl mx-auto">
              Your generous contribution enables us to reach more communities and create lasting positive change across the globe
            </p>
            <div className="flex justify-center animate__animated animate__fadeInUp animate__delay-2s">
              <img 
                src="https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif" 
                alt="Helping hands"
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="donate-form bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Left Side - Donation Form */}
                <div className="p-6 sm:p-8 md:p-12">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Choose Your Impact</h3>
                    <p className="text-sm sm:text-base text-gray-600">Every contribution creates meaningful change</p>
                  </div>

                  {/* Donation Type Toggle */}
                  <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                    <button
                      onClick={() => setDonationType('one-time')}
                      className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
                        donationType === 'one-time' 
                          ? 'bg-white text-blue-600 shadow-sm' 
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      One-time
                    </button>
                    <button
                      onClick={() => setDonationType('monthly')}
                      className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
                        donationType === 'monthly' 
                          ? 'bg-white text-blue-600 shadow-sm' 
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      Monthly
                    </button>
                  </div>

                  {/* Amount Selection */}
                  <div className="mb-8">
                    <label className="block text-base sm:text-lg font-semibold text-gray-800 mb-4">
                      Select Amount {donationType === 'monthly' && '(Monthly)'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                      {predefinedAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => handleAmountSelect(amount)}
                          className={`py-2 sm:py-3 px-2 sm:px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base ${
                            selectedAmount === amount && !customAmount
                              ? 'bg-blue-600 text-white shadow-lg'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          £{amount}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="Custom amount"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-8 text-sm sm:text-base"
                      />
                      <div className="absolute left-3 top-3 text-gray-500">£</div>
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="mb-8">
                    <label className="block text-base sm:text-lg font-semibold text-gray-800 mb-4">Payment Method</label>
                    <div className="space-y-3">
                      <label className="flex items-center p-3 sm:p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors duration-300">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank-transfer"
                          checked={paymentMethod === 'bank-transfer'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <FontAwesomeIcon icon={faUniversity} className="mr-3 text-blue-600" />
                        <span className="font-medium text-sm sm:text-base">Bank Transfer (Recommended)</span>
                      </label>
                      <label className="flex items-center p-3 sm:p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors duration-300">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="online"
                          checked={paymentMethod === 'online'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <FontAwesomeIcon icon={faCreditCard} className="mr-3 text-green-600" />
                        <span className="font-medium text-sm sm:text-base">Online Payment</span>
                      </label>
                    </div>
                  </div>

                  {/* Impact Description */}
                  <div className="bg-blue-50 rounded-lg p-6 mb-8">
                    <h4 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Your £{getFinalAmount()} {donationType === 'monthly' ? 'monthly ' : ''}donation can:</h4>
                    <ul className="text-gray-600 space-y-1 text-sm">
                      <li>• Provide education for {Math.floor(getFinalAmount() / 10)} children for a month</li>
                      <li>• Supply clean water to {Math.floor(getFinalAmount() / 5)} families</li>
                      <li>• Deliver emergency food to {Math.floor(getFinalAmount() / 15)} people</li>
                    </ul>
                  </div>
                </div>

                {/* Right Side - Bank Details or Online Form */}
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 sm:p-8 md:p-12 text-white">
                  {paymentMethod === 'bank-transfer' ? (
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center">
                        <FontAwesomeIcon icon={faUniversity} className="mr-3" />
                        Bank Transfer Details
                      </h3>
                      
                      <div className="space-y-6">
                        <div className="bg-white bg-opacity-10 rounded-lg p-4">
                          <label className="block text-xs sm:text-sm font-medium mb-2 opacity-90">Bank Name</label>
                          <div className="flex items-center justify-between">
                            <span className="text-sm sm:text-lg font-semibold">{bankDetails.bankName}</span>
                            <button
                              onClick={() => copyToClipboard(bankDetails.bankName, 'bankName')}
                              className="ml-2 p-1 sm:p-2 hover:bg-white hover:bg-opacity-20 rounded transition-colors duration-300"
                            >
                              <FontAwesomeIcon icon={copiedField === 'bankName' ? faCheckCircle : faCopy} />
                            </button>
                          </div>
                        </div>

                        <div className="bg-white bg-opacity-10 rounded-lg p-4">
                          <label className="block text-sm font-medium mb-2 opacity-90">Account Name</label>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold">{bankDetails.accountName}</span>
                            <button
                              onClick={() => copyToClipboard(bankDetails.accountName, 'accountName')}
                              className="ml-2 p-2 hover:bg-white hover:bg-opacity-20 rounded transition-colors duration-300"
                            >
                              <FontAwesomeIcon icon={copiedField === 'accountName' ? faCheckCircle : faCopy} />
                            </button>
                          </div>
                        </div>

                        <div className="bg-white bg-opacity-10 rounded-lg p-4">
                          <label className="block text-sm font-medium mb-2 opacity-90">Account Number</label>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold font-mono">{bankDetails.accountNumber}</span>
                            <button
                              onClick={() => copyToClipboard(bankDetails.accountNumber, 'accountNumber')}
                              className="ml-2 p-2 hover:bg-white hover:bg-opacity-20 rounded transition-colors duration-300"
                            >
                              <FontAwesomeIcon icon={copiedField === 'accountNumber' ? faCheckCircle : faCopy} />
                            </button>
                          </div>
                        </div>

                        <div className="bg-white bg-opacity-10 rounded-lg p-4">
                          <label className="block text-sm font-medium mb-2 opacity-90">Sort Code</label>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold font-mono">{bankDetails.sortCode}</span>
                            <button
                              onClick={() => copyToClipboard(bankDetails.sortCode, 'sortCode')}
                              className="ml-2 p-2 hover:bg-white hover:bg-opacity-20 rounded transition-colors duration-300"
                            >
                              <FontAwesomeIcon icon={copiedField === 'sortCode' ? faCheckCircle : faCopy} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 p-4 bg-white bg-opacity-10 rounded-lg">
                        <h4 className="font-semibold mb-2">Transfer Instructions:</h4>
                        <ul className="text-sm space-y-1 opacity-90">
                          <li>1. Use the bank details above for your transfer</li>
                          <li>2. Include your name in the reference</li>
                          <li>3. Send us confirmation via email or phone</li>
                          <li>4. You'll receive a donation receipt</li>
                        </ul>
                      </div>

                      <div className="mt-6 text-center">
                        <div className="text-sm opacity-90 mb-2">Donation Amount</div>
                        <div className="text-2xl sm:text-3xl font-bold">£{getFinalAmount()}</div>
                        {donationType === 'monthly' && <div className="text-sm opacity-90">Monthly</div>}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center">
                        <FontAwesomeIcon icon={faCreditCard} className="mr-3" />
                        Online Payment
                      </h3>
                      
                      <form className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-xs sm:text-sm font-medium mb-2">First Name</label>
                            <input
                              type="text"
                              required
                              className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-70 focus:ring-2 focus:ring-white focus:ring-opacity-50 text-sm sm:text-base"
                              placeholder="Enter first name"
                            />
                          </div>
                          <div>
                            <label className="block text-xs sm:text-sm font-medium mb-2">Last Name</label>
                            <input
                              type="text"
                              required
                              className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-70 focus:ring-2 focus:ring-white focus:ring-opacity-50 text-sm sm:text-base"
                              placeholder="Enter last name"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs sm:text-sm font-medium mb-2">Email</label>
                          <input
                            type="email"
                            required
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-white placeholder-opacity-70 focus:ring-2 focus:ring-white focus:ring-opacity-50 text-sm sm:text-base"
                            placeholder="Enter email address"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-white text-blue-600 py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-semibold text-base sm:text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
                        >
                          <FontAwesomeIcon icon={faCreditCard} className="mr-2" />
                          Donate £{getFinalAmount()} {donationType === 'monthly' ? 'Monthly' : 'Now'}
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Security Notice */}
                  <div className="flex items-center justify-center mt-6 text-xs sm:text-sm opacity-90">
                    <FontAwesomeIcon icon={faShieldAlt} className="mr-2" />
                    Secure and trusted donation processing
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Need Help with Your Donation?</h3>
          <p className="text-sm sm:text-base text-gray-600 mb-6">Our dedicated team is available to assist you with any questions about making a donation</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+442071234567" className="bg-blue-600 text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm sm:text-base">
              Call: +44 20 7123 4567
            </a>
            <a href="mailto:donate@alqudrat.org.uk" className="bg-gray-600 text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors duration-300 text-sm sm:text-base">
              Email: donate@alqudrat.org.uk
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Donate;