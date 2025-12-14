import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "James Wilson",
    result: "Lost 30lbs in 3 months",
    text: "The atmosphere at FitFlex is unmatched. The trainers pushed me beyond what I thought was possible. Truly life-changing.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
  },
  {
    name: "Elena Rodriguez",
    result: "Marathon Ready",
    text: "I needed a place to train seriously for my first marathon. The cardio equipment and recovery zone were exactly what I needed.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop"
  },
  {
    name: "Michael Chang",
    result: "Gained 15lbs Muscle",
    text: "The strength training facilities are top tier. Plus, the AI trainer helped me break through my plateau when I got stuck.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-cyan-500 font-bold tracking-widest uppercase mb-3">Stories</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Real Results</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative">
              <Quote className="absolute top-8 right-8 h-8 w-8 text-slate-800 fill-current" />
              <div className="flex items-center gap-4 mb-6">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-full object-cover border-2 border-cyan-500" />
                <div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-cyan-400 text-sm font-semibold">{item.result}</p>
                </div>
              </div>
              <p className="text-slate-400 italic leading-relaxed">"{item.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;