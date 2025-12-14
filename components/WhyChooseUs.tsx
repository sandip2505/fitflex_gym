import React from 'react';
import { Settings, UserPlus, Clock, Wallet } from 'lucide-react';
import { useNavigation } from '../App';

const WhyChooseUs: React.FC = () => {
  const { navigate } = useNavigation();

  const benefits = [
    {
      icon: <Settings className="h-10 w-10 text-cyan-400" />,
      title: "Modern Machines",
      desc: "Latest biomechanically engineered equipment for safe, effective workouts."
    },
    {
      icon: <UserPlus className="h-10 w-10 text-cyan-400" />,
      title: "Personal Guidance",
      desc: "Every member gets an initial assessment and equipment orientation."
    },
    {
      icon: <Clock className="h-10 w-10 text-cyan-400" />,
      title: "Extended Hours",
      desc: "Open from 5 AM to 10 PM daily to accommodate your busy schedule."
    },
    {
      icon: <Wallet className="h-10 w-10 text-cyan-400" />,
      title: "Affordable Plans",
      desc: "Premium facilities at competitive market rates with no hidden fees."
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-900 skew-x-12 translate-x-20 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-cyan-500 font-bold tracking-widest uppercase mb-3">Why Choose FitFlex</h2>
             <h3 className="text-4xl md:text-5xl font-black text-white mb-8">
               BUILT FOR <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">EXCELLENCE</span>
             </h3>
             <p className="text-slate-400 text-lg mb-8">
               We've redesigned the gym experience to remove friction and add motivation. From the moment you walk in, you'll feel the difference.
             </p>
             <button 
               onClick={() => navigate('about')}
               className="px-8 py-3 bg-slate-800 text-white rounded-lg font-bold hover:bg-slate-700 transition-colors"
             >
               Take a Virtual Tour
             </button>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((item, idx) => (
              <div key={idx} className="bg-slate-900/80 backdrop-blur border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-colors">
                <div className="mb-4 bg-slate-950 w-16 h-16 rounded-xl flex items-center justify-center border border-slate-800">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;