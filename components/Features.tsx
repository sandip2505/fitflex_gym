import React from 'react';
import { Dumbbell, HeartPulse, Trophy, Users, Move, Flame } from 'lucide-react';
import { useNavigation } from '../App';

const services = [
  {
    icon: <Users className="h-7 w-7" />,
    title: "Personal Training",
    description: "One-on-one coaching customized to your specific goals and physiology.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: <Dumbbell className="h-7 w-7" />,
    title: "Strength Training",
    description: "Free weights, power racks, and resistance machines for maximum gains.",
    image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: <Flame className="h-7 w-7" />,
    title: "Weight Loss",
    description: "High-intensity programs designed to burn calories and boost metabolism.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: <Trophy className="h-7 w-7" />,
    title: "CrossFit",
    description: "Functional movements performed at high intensity for total body conditioning.",
    image: "https://images.unsplash.com/photo-1517963879466-cd08b1f29b64?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: <HeartPulse className="h-7 w-7" />,
    title: "Cardio Training",
    description: "State-of-the-art treadmills, rowers, and bikes to build endurance.",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2073&auto=format&fit=crop"
  },
  {
    icon: <Move className="h-7 w-7" />,
    title: "Zumba & Yoga",
    description: "Group classes for flexibility, rhythm, and mental balance.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop"
  }
];

const Features: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Key Services</h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Everything you need to succeed under one roof. Choose your path to greatness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-2xl bg-slate-950 border border-slate-800 transition-all hover:border-indigo-500/50"
            >
              {/* Image Overlay */}
              <div className="h-48 overflow-hidden relative">
                 <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-indigo-900/20 transition-colors z-10"></div>
                 <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              
              <div className="p-8 relative z-20">
                <div className="absolute -top-10 right-6 bg-indigo-600 p-3 rounded-xl text-white shadow-lg shadow-indigo-600/30">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <button 
                  onClick={() => navigate('services')}
                  className="text-indigo-400 font-semibold text-sm hover:text-indigo-300 flex items-center gap-1"
                >
                  Learn More <span className="text-lg">›</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;