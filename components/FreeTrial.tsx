import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const FreeTrial: React.FC = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', phone: '', email: '' };

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required';
      isValid = false;
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^\+?[\d\s-]{10,}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
      isValid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus('submitting');
      // Simulate API call
      setTimeout(() => {
        setStatus('success');
        setForm({ name: '', phone: '', email: '' });
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="free-trial" className="py-24 relative overflow-hidden scroll-mt-28">
      <div className="absolute inset-0 bg-indigo-900">
        <div className="absolute inset-0 bg-slate-950/90"></div>
        <img 
          src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">START YOUR JOURNEY TODAY</h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Experience FitFlex for yourself. Sign up now and get a 3-day full access pass completely free.
        </p>

        {status === 'success' ? (
          <div className="bg-white/10 backdrop-blur-md p-12 rounded-3xl border border-green-500/30 shadow-2xl animate-fade-in-up">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-500" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">You're In!</h3>
            <p className="text-slate-300 text-lg mb-8">
              Your free trial pass has been sent to your email. Check your inbox to activate your account.
            </p>
            <button 
              onClick={() => setStatus('idle')}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
            <div className="grid md:grid-cols-3 gap-6 mb-4 text-left">
              <div>
                <input 
                  type="text" 
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name" 
                  className={`w-full bg-slate-900/50 border ${errors.name ? 'border-red-500' : 'border-slate-700'} text-white rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 placeholder-slate-500 transition-colors`}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</p>}
              </div>
              
              <div>
                <input 
                  type="tel" 
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number" 
                  className={`w-full bg-slate-900/50 border ${errors.phone ? 'border-red-500' : 'border-slate-700'} text-white rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 placeholder-slate-500 transition-colors`}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.phone}</p>}
              </div>
              
              <div>
                <input 
                  type="email" 
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address" 
                  className={`w-full bg-slate-900/50 border ${errors.email ? 'border-red-500' : 'border-slate-700'} text-white rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 placeholder-slate-500 transition-colors`}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.email}</p>}
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg py-4 rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</>
              ) : (
                <>Get Free Trial Pass <Send className="h-5 w-5" /></>
              )}
            </button>
            <p className="text-slate-500 text-xs mt-4">
              By signing up, you agree to our Terms of Service. No credit card required.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default FreeTrial;