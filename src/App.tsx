import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Donate from './pages/Donate';
import MonthlyFoodPack from './pages/MonthlyFoodPack';
import DisablePersonHelp from './pages/DisablePersonHelp';
import BuildingMosque from './pages/BuildingMosque';
import Sadaat from './pages/Sadaat';
import Zakat from './pages/Zakat';
import WaterPump from './pages/WaterPump';
import SupportDonations from './pages/SupportDonations';
import About from './pages/About';
import Contact from './pages/Contact';
import BiryaniDaig from './pages/BiryaniDaig';
import PlantTree from './pages/PlantTree';
import WaterCooler from './pages/WaterCooler';
import SewingMachine from './pages/SewingMachine';
import FlourBag from './pages/FlourBag';
import GoatSadaqah from './pages/GoatSadaqah';
import WinterProject from './pages/WinterProject';
import SmallBusiness from './pages/SmallBusiness';
import WaterWell from './pages/WaterWell';
import Wheelchairs from './pages/Wheelchairs';
import FreeEyeCamp from './pages/FreeEyeCamp';
import KhatamService from './pages/KhatamService';
import 'animate.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    // Initialize GSAP animations
    gsap.fromTo('.fade-in', 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, scrollTrigger: '.fade-in' }
    );

    // Parallax effect
    gsap.utils.toArray('.parallax').forEach((element: any) => {
      gsap.to(element, {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    // Counter animation
    gsap.utils.toArray('.counter').forEach((counter: any) => {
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

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
      <Header />
      
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/447460633654"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse">
          <svg
            className="w-8 h-8"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.386"/>
          </svg>
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Chat with us on WhatsApp
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
        </div>
      </a>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/support-donations" element={<SupportDonations />} />
        <Route path="/monthly-food-pack" element={<MonthlyFoodPack />} />
        <Route path="/disable-person-help" element={<DisablePersonHelp />} />
        <Route path="/building-mosque" element={<BuildingMosque />} />
        <Route path="/sadaat" element={<Sadaat />} />
        <Route path="/zakat" element={<Zakat />} />
        <Route path="/water-pump" element={<WaterPump />} />
        <Route path="/biryani-daig" element={<BiryaniDaig />} />
        <Route path="/plant-tree" element={<PlantTree />} />
        <Route path="/water-cooler" element={<WaterCooler />} />
        <Route path="/sewing-machine" element={<SewingMachine />} />
        <Route path="/flour-bag" element={<FlourBag />} />
        <Route path="/goat-sadaqah" element={<GoatSadaqah />} />
        <Route path="/winter-project" element={<WinterProject />} />
        <Route path="/small-business" element={<SmallBusiness />} />
        <Route path="/water-well" element={<WaterWell />} />
        <Route path="/wheelchairs" element={<Wheelchairs />} />
        <Route path="/free-eye-camp" element={<FreeEyeCamp />} />
        <Route path="/khatam-service" element={<KhatamService />} />
        <Route path="/water-well" element={<WaterWell />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;