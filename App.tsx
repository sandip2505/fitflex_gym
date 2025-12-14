import React, { useState, createContext, useContext, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import WhyChooseUs from './components/WhyChooseUs';
import Trainers from './components/Trainers';
import AITrainer from './components/AITrainer';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FreeTrial from './components/FreeTrial';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import PricingPage from './components/PricingPage';
import TimetablePage from './components/TimetablePage';
import GalleryPage from './components/GalleryPage';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import TrainersPage from './components/TrainersPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import SuccessStoriesPage from './components/SuccessStoriesPage';

// Create Context
type NavigationContextType = {
  currentPage: string;
  navigate: (page: string) => void;
};

export const NavigationContext = createContext<NavigationContextType>({
  currentPage: 'home',
  navigate: () => {},
});

export const useNavigation = () => useContext(NavigationContext);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Handle Hash Scrolling after navigation
  useEffect(() => {
    if (currentPage === 'home' && window.location.hash) {
      const id = window.location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // Small delay to ensure render
    }
  }, [currentPage]);

  return (
    <NavigationContext.Provider value={{ currentPage, navigate }}>
      <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
        <Navbar currentPage={currentPage} onNavigate={navigate} />
        
        <main>
          {currentPage === 'home' ? (
            <>
              <Hero />
              <About />
              <Features />
              <WhyChooseUs />
              <Trainers />
              <AITrainer />
              <Pricing />
              <Testimonials />
              <FreeTrial />
            </>
          ) : currentPage === 'about' ? (
            <AboutPage />
          ) : currentPage === 'services' ? (
            <ServicesPage />
          ) : currentPage === 'pricing' ? (
            <PricingPage />
          ) : currentPage === 'timetable' ? (
            <TimetablePage />
          ) : currentPage === 'gallery' ? (
            <GalleryPage />
          ) : currentPage === 'blog' ? (
            <BlogPage />
          ) : currentPage === 'contact' ? (
            <ContactPage />
          ) : currentPage === 'trainers' ? (
            <TrainersPage />
          ) : currentPage === 'success-stories' ? (
            <SuccessStoriesPage />
          ) : currentPage === 'privacy' ? (
            <PrivacyPolicyPage />
          ) : currentPage === 'terms' ? (
            <TermsOfServicePage />
          ) : (
            <div className="pt-32 text-center">Page Not Found</div>
          )}
        </main>
        
        <Footer />
      </div>
    </NavigationContext.Provider>
  );
};

export default App;