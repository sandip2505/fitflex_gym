import React from 'react';
import { Check, Star } from 'lucide-react';
import { useNavigation } from '../App';

const plans = [
  {
    name: 'Basic',
    price: '$29',
    period: '/month',
    description: 'Essential access for the self-driven.',
    features: ['Gym access (Off-peak)', 'Cardio zone', 'Free WiFi', 'Locker access'],
    highlighted: false
  },
  {
    name: 'Standard',
    price: '$59',
    period: '/month',
    description: 'The balanced choice for regular training.',
    features: ['Unlimited Gym Access', 'All Classes Included', '1 Guest pass/month', 'Free Fitness Assessment', 'Nutrition Guide'],
    highlighted: true
  },
  {
    name: 'Premium',
    price: '$99',
    period: '/month',
    description: 'The ultimate package for maximum results.',
    features: ['All Standard features', 'Unlimited AI Trainer', 'Spa & Sauna Access', 'Personal Locker', '1 Personal Training Session', 'Merchandise Discount'],
    highlighted: false
  }
];

const Pricing: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section id="pricing" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-3">Membership</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Simple Pricing</h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your lifestyle. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-indigo-900/50 to-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' 
                  : 'bg-slate-950 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" /> Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-bold text-indigo-400 mb-2 uppercase tracking-wider">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-500 ml-1 font-medium">{plan.period}</span>
                </div>
                <p className="text-slate-400 text-sm mt-3 pb-6 border-b border-slate-800">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <div className="bg-indigo-500/10 p-1 rounded-full mr-3 mt-0.5">
                       <Check className="h-3 w-3 text-indigo-400 shrink-0" />
                    </div>
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => navigate('pricing')}
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all transform hover:-translate-y-1 ${
                plan.highlighted
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}>
                Select {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;