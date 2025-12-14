import React from 'react';
import { Users, UserCheck, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              MORE THAN JUST A <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">GYM.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              At FitFlex, our mission is to provide an environment where everyone—from beginners to pro athletes—can push their limits. We believe in holistic fitness, combining physical strength with mental resilience.
            </p>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <Users className="h-8 w-8 text-indigo-500 mx-auto mb-3" />
                <div className="text-3xl font-black text-white mb-1">500+</div>
                <div className="text-xs text-slate-500 font-bold uppercase">Members</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <UserCheck className="h-8 w-8 text-indigo-500 mx-auto mb-3" />
                <div className="text-3xl font-black text-white mb-1">20+</div>
                <div className="text-xs text-slate-500 font-bold uppercase">Trainers</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <Clock className="h-8 w-8 text-indigo-500 mx-auto mb-3" />
                <div className="text-3xl font-black text-white mb-1">5 AM</div>
                <div className="text-xs text-slate-500 font-bold uppercase">Daily Start</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-600/20 rounded-3xl blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
              alt="Gym Interior" 
              className="relative rounded-3xl shadow-2xl border border-slate-800 w-full object-cover h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;