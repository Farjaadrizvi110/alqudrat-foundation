import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandHoldingHeart, faHeart, faUsers, faGlobeAsia } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const Preloader: React.FC = () => {
  useEffect(() => {
    // Logo animation
    gsap.fromTo('.preloader-logo', 
      { scale: 0, rotation: -180, opacity: 0 }, 
      { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" }
    );

    // Text animation
    gsap.fromTo('.preloader-text', 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, delay: 0.5, stagger: 0.2 }
    );

    // Progress bar animation
    gsap.fromTo('.progress-bar', 
      { width: '0%' }, 
      { width: '100%', duration: 2.5, ease: "power2.out", delay: 0.5 }
    );

    // Floating icons animation
    gsap.to('.floating-icon', {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.3
    });

    // Pulse animation for the main logo
    gsap.to('.preloader-logo', {
      scale: 1.1,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: 1
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white bg-opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 bg-white bg-opacity-5 rounded-full animate-pulse"></div>
        <div className="absolute top-1/4 right-1/3 w-28 h-28 bg-white bg-opacity-5 rounded-full animate-bounce"></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-icon absolute top-20 left-20 text-white text-2xl opacity-30">
          <FontAwesomeIcon icon={faHeart} />
        </div>
        <div className="floating-icon absolute top-32 right-32 text-white text-3xl opacity-20">
          <FontAwesomeIcon icon={faUsers} />
        </div>
        <div className="floating-icon absolute bottom-32 left-32 text-white text-2xl opacity-25">
          <FontAwesomeIcon icon={faGlobeAsia} />
        </div>
        <div className="floating-icon absolute bottom-20 right-20 text-white text-2xl opacity-30">
          <FontAwesomeIcon icon={faHandHoldingHeart} />
        </div>
      </div>

      {/* Main Content */}
      <div className="text-center text-white z-10 max-w-md mx-auto px-4">
        {/* Logo */}
        <div className="preloader-logo mb-8">
          <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white border-opacity-30">
            <FontAwesomeIcon icon={faHandHoldingHeart} className="text-4xl text-white" />
          </div>
          <h1 className="text-3xl font-bold">Al Qudrat Foundation</h1>
        </div>

        {/* Loading Text */}
        <div className="preloader-text mb-8">
          <h2 className="text-xl font-semibold mb-2 opacity-90">Empowering Communities</h2>
          <p className="text-sm opacity-75">Loading your gateway to making a difference...</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mb-4 overflow-hidden backdrop-blur-sm">
          <div className="progress-bar h-full bg-gradient-to-r from-white to-blue-200 rounded-full shadow-lg"></div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>

        {/* Inspirational Text */}
        <div className="preloader-text mt-8">
          <p className="text-xs opacity-60 italic">
            "The best of people are those who benefit others"
          </p>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Preloader;