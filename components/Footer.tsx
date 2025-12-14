import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { useNavigation } from '../App';

const Footer: React.FC = () => {
  const { navigate } = useNavigation();

  const handleNavClick = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    navigate(page);
  };

  return (
    <footer id="footer" className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-md">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                FIT<span className="text-indigo-500">FLEX</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              The premier destination for fitness enthusiasts. We combine cutting-edge technology with flexible strength training to help you build your legacy.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="bg-slate-900 p-2 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Twitter"
                className="bg-slate-900 p-2 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                className="bg-slate-900 p-2 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Services</a>
              </li>
              <li>
                <a href="#trainers" onClick={(e) => handleNavClick(e, 'trainers')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Our Trainers</a>
              </li>
              <li>
                <a href="#success-stories" onClick={(e) => handleNavClick(e, 'success-stories')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Success Stories</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Membership Plans</a>
              </li>
              <li>
                <a href="#timetable" onClick={(e) => handleNavClick(e, 'timetable')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Timetable</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Gallery</a>
              </li>
              <li>
                <a href="#blog" onClick={(e) => handleNavClick(e, 'blog')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Blog</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="text-slate-400 hover:text-indigo-500 transition-colors text-sm">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-slate-400 text-sm">
                <MapPin className="h-5 w-5 mr-3 mt-0.5 text-indigo-500 shrink-0" />
                <span>2nd Floor, S P Square Complex, Ahmedabad, Gujarat 382449</span>
              </li>
              <li className="flex items-center text-slate-400 text-sm">
                <Phone className="h-5 w-5 mr-3 text-indigo-500 shrink-0" />
                075679 64459
              </li>
              <li className="flex items-center text-slate-400 text-sm">
                <Mail className="h-5 w-5 mr-3 text-indigo-500 shrink-0" />
                info@fitflex.gym
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FitFlex Gym. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={(e) => handleNavClick(e, 'privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={(e) => handleNavClick(e, 'terms')} className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;