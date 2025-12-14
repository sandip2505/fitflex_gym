import React from 'react';
import { Instagram, Twitter } from 'lucide-react';
import { useNavigation } from '../App';

const trainers = [
  {
    name: "Alex Rivera",
    role: "Head Coach",
    specialty: "CrossFit & HIIT",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop"
  },
  {
    name: "Sarah Chen",
    role: "Senior Trainer",
    specialty: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1887&auto=format&fit=crop"
  },
  {
    name: "Marcus Johnson",
    role: "Yoga Instructor",
    specialty: "Mobility & Recovery",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1887&auto=format&fit=crop"
  },
  {
    name: "Emily Davis",
    role: "Nutritionist",
    specialty: "Diet & Wellness",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop"
  }
];

const Trainers: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section id="trainers" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-3">Team</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Expert Trainers</h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Train with the best. Our certified professionals are here to guide you every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden bg-slate-900">
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="text-xl font-bold text-white mb-1">{trainer.name}</h4>
                <p className="text-indigo-400 font-medium text-sm mb-3">{trainer.role}</p>
                <div className="flex items-center justify-between">
                   <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">{trainer.specialty}</span>
                   <div className="flex gap-2">
                     <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-indigo-500 transition-colors">
                        <Instagram className="h-4 w-4" />
                     </a>
                     <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-indigo-500 transition-colors">
                        <Twitter className="h-4 w-4" />
                     </a>
                   </div>
                </div>
                <button 
                  onClick={() => navigate('trainers')}
                  className="w-full mt-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;