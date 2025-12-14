import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: 'Membership Inquiry', message: '' });
  const [errors, setErrors] = useState({ firstName: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = () => {
    let isValid = true;
    const newErrors = { firstName: '', email: '', message: '' };

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      isValid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus('submitting');
      setTimeout(() => {
        setStatus('success');
        setForm({ firstName: '', lastName: '', email: '', subject: 'Membership Inquiry', message: '' });
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-white mb-6">CONTACT <span className="text-indigo-500">US</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">Have questions? We're here to help you start your journey.</p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              <p className="text-slate-400 mb-8">
                Whether you want to book a tour, ask about membership, or schedule a PT session, our team is ready to assist.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-indigo-900/30 p-3 rounded-lg text-indigo-500">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Visit Us</h4>
                    <p className="text-slate-400">2nd Floor, S P SQUARE COMPLEX, beside Ramol Police Station, Janta Nagar, Ahmedabad, Gujarat 382449</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-indigo-900/30 p-3 rounded-lg text-indigo-500">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Call Us</h4>
                    <p className="text-slate-400">075679 64459</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-indigo-900/30 p-3 rounded-lg text-indigo-500">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email Us</h4>
                    <p className="text-slate-400">info@fitflex.gym</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-indigo-900/30 p-3 rounded-lg text-indigo-500">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Working Hours</h4>
                    <p className="text-slate-400 font-medium">Mon - Sat:</p>
                    <p className="text-slate-500 text-sm mb-2">5:00 AM – 1:00 PM, 3:00 PM – 10:00 PM</p>
                    <p className="text-slate-400 font-medium">Sunday:</p>
                    <p className="text-slate-500 text-sm">5:00 AM – 10:00 AM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[300px] w-full bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative">
               {/* Map Placeholder */}
               <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                 <span className="text-slate-500 p-4 text-center">
                    Map Location: S P Square Complex, Ramol, Ahmedabad
                 </span>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
            
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-8 w-8 text-green-500" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                <p className="text-slate-400 mb-6">We'll get back to you as soon as possible.</p>
                <button onClick={() => setStatus('idle')} className="text-indigo-400 hover:text-white font-bold text-sm">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-400 text-sm font-bold mb-2">First Name *</label>
                    <input 
                      type="text" 
                      name="firstName" 
                      value={form.firstName}
                      onChange={handleChange}
                      className={`w-full bg-slate-950 border ${errors.firstName ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                      placeholder="John" 
                    />
                    {errors.firstName && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm font-bold mb-2">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" 
                      placeholder="Doe" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-bold mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                    placeholder="john@example.com" 
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.email}</p>}
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-bold mb-2">Subject</label>
                  <select 
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option>Membership Inquiry</option>
                    <option>Personal Training</option>
                    <option>General Question</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-bold mb-2">Message *</label>
                  <textarea 
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className={`w-full bg-slate-950 border ${errors.message ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 h-32`} 
                    placeholder="How can we help you?"
                  ></textarea>
                  {errors.message && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.message}</p>}
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                     <><Loader2 className="h-5 w-5 animate-spin" /> Sending...</>
                  ) : (
                     <>Send Message <Send className="h-5 w-5" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;