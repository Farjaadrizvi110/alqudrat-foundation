import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft, faStar } from '@fortawesome/free-solid-svg-icons';
import { gsap } from 'gsap';

const Testimonials: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.testimonial-section', 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 1,
        scrollTrigger: {
          trigger: '.testimonial-section',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Beneficiary Parent',
      location: 'Lahore, Pakistan',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
      quote: 'Al Qudrat Foundation changed our lives completely. My daughter can now go to school and has a bright future ahead of her. The education program gave her hope and gave us strength.',
      rating: 5
    },
    {
      name: 'Dr. Muhammad Ali',
      role: 'Local Partner',
      location: 'Lahore, Pakistan',
      image: 'https://images.pexels.com/photos/1138903/pexels-photo-1138903.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
      quote: 'Working with Al Qudrat Foundation has been incredible. Their approach to healthcare delivery is comprehensive and sustainable. We have seen remarkable improvements in community health.',
      rating: 5
    },
    {
      name: 'Fatima Khan',
      role: 'Community Volunteer',
      location: 'Lahore, Pakistan',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
      quote: 'The emergency relief program helped our community during the monsoon floods. The quick response and continued support helped us rebuild stronger than before.',
      rating: 5
    },
    {
      name: 'Hassan Ahmed',
      role: 'Donor',
      location: 'UK Supporter',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
      quote: 'I have been supporting Al Qudrat Foundation for 5 years. Their transparency and impact reports from Lahore give me confidence that my donations are making a real difference.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="testimonial-section text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">What People Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the communities we serve, our partners, and supporters about the impact we're making together.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            loop
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FontAwesomeIcon icon={faQuoteLeft} className="text-white text-2xl" />
                  </div>
                  
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-xl mx-1" />
                    ))}
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center justify-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div className="text-left">
                      <h4 className="font-semibold text-gray-800 text-lg">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                      <p className="text-blue-600 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;