import React, { useState } from 'react';
import { Check, Star, Gift, Users, Plus, ShieldCheck, Zap, ArrowRight, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const PricingPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [bookingState, setBookingState] = useState<'idle' | 'loading' | 'success'>('idle');
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '', phone: '' });

  const plans = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      description: 'Start your journey with essential access.',
      features: [
        'Gym access (Standard Hours)',
        'Cardio section access',
        'Secure Locker usage',
        'Free Wi-Fi',
        'Water station access'
      ],
      highlighted: false,
      buttonText: 'Get Basic'
    },
    {
      name: 'Standard',
      price: '$59',
      period: '/month',
      description: 'Step up your game with professional guidance.',
      features: [
        'All Basic features included',
        '2 Personal Training Sessions/mo',
        'Customized Diet Plan',
        'Access to Group Classes',
        'Body Composition Analysis'
      ],
      highlighted: true,
      buttonText: 'Get Standard'
    },
    {
      name: 'Premium',
      price: '$149',
      period: '/month',
      description: 'The ultimate VIP experience for maximum results.',
      features: [
        'All Standard features included',
        'Unlimited Personal Training',
        'Dedicated Nutritionist',
        'Steam & Spa Access',
        'Priority Support 24/7',
        'Free Merchandise Pack'
      ],
      highlighted: false,
      buttonText: 'Go Premium'
    }
  ];

  const addons = [
    {
      title: 'Personal Training',
      price: '$50',
      unit: '/ session',
      desc: 'One-on-one coaching to perfect your form and push your limits.'
    },
    {
      title: 'Diet Consultation',
      price: '$80',
      unit: '/ visit',
      desc: 'Deep dive into your nutrition with a certified expert.'
    },
    {
      title: 'Group Classes',
      price: '$15',
      unit: '/ class',
      desc: 'Drop-in rate for Yoga, Zumba, CrossFit, and Spin classes.'
    },
    {
      title: 'Massage Therapy',
      price: '$60',
      unit: '/ hour',
      desc: 'Sports massage for recovery and injury prevention.'
    }
  ];

  const handleJoinClick = (planName: string) => {
    setSelectedPlan(planName);
    setBookingState('idle');
    setFormData({ name: '', email: '', phone: '' });
    setFormErrors({ name: '', email: '', phone: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setBookingState('idle');
  };

  const validate = () => {
    let isValid = true;
    const errors = { name: '', email: '', phone: '' };

    if (!formData.name.trim()) {
       errors.name = 'Full name is required';
       isValid = false;
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email address';
      isValid = false;
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone is required';
      isValid = false;
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      errors.phone = 'Invalid phone number';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setBookingState('loading');
      // Simulate API request
      setTimeout(() => {
        setBookingState('success');
      }, 1500);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof typeof formErrors]) {
       setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600/5 -skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            MEMBERSHIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">PLANS</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Invest in yourself. Transparent pricing with no hidden fees or long-term contracts.
          </p>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-indigo-900/40 to-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105 z-10' 
                  : 'bg-slate-900 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" /> Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h3 className={`text-lg font-bold mb-2 uppercase tracking-wider ${plan.highlighted ? 'text-indigo-400' : 'text-slate-300'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-500 ml-1 font-medium">{plan.period}</span>
                </div>
                <p className="text-slate-400 text-sm border-b border-slate-800/50 pb-6">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <div className={`p-1 rounded-full mr-3 mt-0.5 ${plan.highlighted ? 'bg-indigo-500/20' : 'bg-slate-800'}`}>
                       <Check className={`h-3 w-3 shrink-0 ${plan.highlighted ? 'text-indigo-400' : 'text-slate-400'}`} />
                    </div>
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => handleJoinClick(plan.name)}
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all transform hover:-translate-y-1 ${
                plan.highlighted
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="bg-slate-900 py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white mb-12 flex items-center gap-3">
            <Zap className="text-yellow-400 fill-current" /> Exclusive Offers
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Seasonal Offer */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-indigo-900 p-8 md:p-12 text-white shadow-xl">
              <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                <Gift className="w-64 h-64" />
              </div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-lg text-xs font-bold uppercase mb-4 backdrop-blur-sm">
                  Seasonal Special
                </span>
                <h3 className="text-3xl md:text-4xl font-black mb-4">Summer Shred</h3>
                <p className="text-indigo-100 text-lg mb-8 max-w-md">
                  Commit to your transformation. Get <span className="font-bold text-white bg-indigo-500/50 px-1">20% OFF</span> when you sign up for an annual Standard or Premium membership this month.
                </p>
                <button onClick={() => handleJoinClick('Summer Shred Offer')} className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
                  Claim Offer
                </button>
              </div>
            </div>

            {/* Referral Offer */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 to-cyan-900 p-8 md:p-12 text-white shadow-xl">
              <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                <Users className="w-64 h-64" />
              </div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-lg text-xs font-bold uppercase mb-4 backdrop-blur-sm">
                  Refer & Earn
                </span>
                <h3 className="text-3xl md:text-4xl font-black mb-4">Bring a Buddy</h3>
                <p className="text-cyan-100 text-lg mb-8 max-w-md">
                  Fitness is better together. Refer a friend to FitFlex, and you both get <span className="font-bold text-white bg-cyan-500/50 px-1">1 Month FREE</span> on your current plan.
                </p>
                <button onClick={() => handleJoinClick('Referral Program')} className="px-6 py-3 bg-white text-cyan-900 font-bold rounded-xl hover:bg-cyan-50 transition-colors">
                  Refer Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-3">Customization</h2>
          <h3 className="text-4xl font-black text-white">Power-Ups & Add-ons</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {addons.map((addon, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition-all group">
              <div className="bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                <Plus className="text-white h-6 w-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{addon.title}</h4>
              <p className="text-slate-400 text-sm mb-4 min-h-[40px]">{addon.desc}</p>
              <div className="flex items-center justify-between border-t border-slate-800 pt-4 mt-auto">
                <span className="text-2xl font-bold text-white">{addon.price}<span className="text-xs font-medium text-slate-500">{addon.unit}</span></span>
                <button className="text-indigo-400 hover:text-white transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Trust Badges */}
      <section className="py-12 bg-slate-950 border-t border-slate-900 text-center">
         <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-slate-500">
           <div className="flex items-center justify-center gap-2">
             <ShieldCheck className="h-5 w-5" /> No Hidden Fees
           </div>
           <div className="flex items-center justify-center gap-2">
             <ShieldCheck className="h-5 w-5" /> 7-Day Money Back Guarantee
           </div>
           <div className="flex items-center justify-center gap-2">
             <ShieldCheck className="h-5 w-5" /> Easy Cancellation
           </div>
         </div>
      </section>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in" onClick={closeModal}>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden animate-fade-in-up" onClick={e => e.stopPropagation()}>
             <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors z-10">
               <X className="h-5 w-5" />
             </button>

             {bookingState === 'success' ? (
                <div className="p-12 text-center">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Welcome Aboard!</h3>
                  <p className="text-slate-400 mb-8">
                    Your application for the <span className="text-indigo-400 font-bold">{selectedPlan}</span> plan has been received. Please check your email for the next steps.
                  </p>
                  <button onClick={closeModal} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors">
                    Back to Plans
                  </button>
                </div>
             ) : (
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Join FitFlex</h3>
                  <p className="text-slate-400 mb-6">You are selecting the <span className="text-indigo-400 font-bold">{selectedPlan}</span>.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-950 border ${formErrors.name ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`}
                        placeholder="John Doe" 
                      />
                      {formErrors.name && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {formErrors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-950 border ${formErrors.email ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                        placeholder="john@example.com" 
                      />
                      {formErrors.email && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {formErrors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-950 border ${formErrors.phone ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                        placeholder="(555) 123-4567" 
                      />
                      {formErrors.phone && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {formErrors.phone}</p>}
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={bookingState === 'loading'}
                      className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {bookingState === 'loading' ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> Processing...
                        </>
                      ) : (
                        <>Proceed to Payment</>
                      )}
                    </button>
                  </form>
                </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingPage;