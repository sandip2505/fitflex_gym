import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useNavigation } from '../App';

const Hero: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/40 border border-indigo-500/30 backdrop-blur-sm mb-8 animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-300">
            Welcome to the Elite
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 drop-shadow-2xl">
          TRANSFORM YOUR <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            BODY WITH FITFLEX
          </span>
        </h1>
        
        <p className="mt-4 text-xl text-slate-200 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Join the community dedicated to results. World-class equipment, expert trainers, and an atmosphere that demands greatness.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => navigate('pricing')}
            className="w-full sm:w-auto px-10 py-5 text-lg font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 hover:scale-105 transition-all shadow-xl shadow-indigo-600/20"
          >
            Join Now
          </button>
          
          <a
            href="#free-trial"
            className="w-full sm:w-auto px-10 py-5 text-lg font-bold text-white border-2 border-white/20 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-white/10 hover:border-white/40 transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="h-5 w-5" />
            Book Free Trial
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;