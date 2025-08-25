import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faHandHoldingHeart, faUsers, faGlobeAsia, faHeart } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo('.hero-title', 
        { opacity: 0, y: 100 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out", delay: 0.5 }
      );
      gsap.fromTo('.hero-subtitle', 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power2.out", delay: 1 }
      );
      gsap.fromTo('.hero-button', 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)", delay: 1.5 }
      );
    }
  }, []);

  const slides = [
    {
      image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080',
      title: 'Empowering Communities Together',
      subtitle: 'Join us in making a lasting difference in the lives of those who need it most'
    },
    {
      image: 'https://images.pexels.com/photos/6646916/pexels-photo-6646916.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080',
      title: 'Education for Every Child',
      subtitle: 'Providing quality education and hope for a brighter future'
    },
    {
      image: 'https://images.pexels.com/photos/6646943/pexels-photo-6646943.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080',
      title: 'Building a Better World',
      subtitle: 'Creating sustainable solutions for communities in need'
    }
  ];

  const stats = [
    { number: 25000, label: 'Lives Impacted', icon: faUsers },
    { number: 1, label: 'Primary Location', icon: faHandHoldingHeart },
    { number: 50, label: 'Programs', icon: faHeart }
  ];

  return (
    <section id="home" className="relative h-screen overflow-hidden" ref={heroRef}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full">
              <div 
                className="absolute inset-0 bg-cover bg-center parallax"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center text-white max-w-5xl px-4 sm:px-6 lg:px-8">
                  <h1 className="hero-title text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="hero-subtitle text-lg sm:text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
                    {slide.subtitle}
                  </p>
                  <div className="hero-button flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/donate" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate__animated animate__pulse animate__infinite w-full sm:w-auto text-center">
                      <FontAwesomeIcon icon={faHandHoldingHeart} className="mr-2" />
                      Make a Donation
                    </Link>
                    <Link to="/about" className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white hover:text-gray-800 transition-all duration-300 w-full sm:w-auto text-center">
                      Learn More
                      <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating Stats */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 mx-4">
          <div className="text-center text-white min-w-0">
            <div className="text-3xl font-bold counter" data-count="50000">0</div>
            <div className="text-xs sm:text-sm opacity-80">Lives Impacted</div>
          </div>
          <div className="text-center text-white min-w-0">
            <div className="text-3xl font-bold counter" data-count="25">0</div>
            <div className="text-xs sm:text-sm opacity-80">Countries</div>
          </div>
          <div className="text-center text-white min-w-0">
            <div className="text-3xl font-bold counter" data-count="100">0</div>
            <div className="text-xs sm:text-sm opacity-80">Programs</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;