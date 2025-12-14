import React, { useState } from 'react';
import { Instagram, Twitter, Linkedin, Quote, CheckCircle2, Calendar, Filter, Star, ArrowRight, X, Loader2, Clock, AlertCircle } from 'lucide-react';

const trainersDetailed = [
  {
    name: "Alex Rivera",
    role: "Head Coach",
    specialty: "CrossFit & HIIT",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop",
    alt: "Alex Rivera, Head Coach, looking focused and ready for a high-intensity session.",
    bio: "With over 10 years of experience in competitive CrossFit and powerlifting, Alex specializes in helping athletes break through plateaus. His high-energy approach makes every session count, focusing on explosive power and metabolic conditioning.",
    philosophy: "Intensity breeds results. I believe in pushing the human body to its absolute limit to discover what it's truly capable of. My training isn't just about lifting heavy; it's about building mental fortitude that transcends the gym.",
    testimonial: {
      text: "Alex changed my life. I went from being unable to run a mile to competing in local CrossFit games. His energy is infectious.",
      author: "David K."
    },
    certifications: ["CrossFit Level 3", "NSCA CSCS", "USA Weightlifting L1"],
    availability: ["Mon-Fri: 6:00 AM - 2:00 PM", "Sat: 8:00 AM - 12:00 PM"]
  },
  {
    name: "Sarah Chen",
    role: "Senior Trainer",
    specialty: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1887&auto=format&fit=crop",
    alt: "Sarah Chen, Senior Trainer, demonstrating strength training techniques with dumbbells.",
    bio: "Sarah combines biomechanics with strength training to build functional bodies that last. She focuses on form perfection and injury prevention alongside massive strength gains, ensuring you stay strong at any age.",
    philosophy: "Form follows function. Strength is the foundation of a healthy life, but it must be built on perfect mechanics. I focus on longevity and functional movement patterns to ensure you're strong at 80, not just 20.",
    testimonial: {
      text: "Sarah is a stickler for form, and my back pain is completely gone because of it. I'm lifting heavier than ever, safely.",
      author: "Jennifer M."
    },
    certifications: ["NASM CPT", "FMS Level 2", "Precision Nutrition L1"],
    availability: ["Mon-Thu: 2:00 PM - 8:00 PM", "Sat: 9:00 AM - 3:00 PM"]
  },
  {
    name: "Marcus Johnson",
    role: "Yoga Instructor",
    specialty: "Mobility & Recovery",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1887&auto=format&fit=crop",
    alt: "Marcus Johnson, Yoga Instructor, performing a balanced yoga pose.",
    bio: "Bringing balance to the iron paradise, Marcus specializes in mobility, recovery, and mental focus. He helps powerlifters and athletes improve range of motion and stay injury-free through dedicated yoga practice.",
    philosophy: "Balance is key. In a world of constant stress and tension, the ability to release and recover is a superpower. My classes are designed to undo the damage of modern life and heavy lifting.",
    testimonial: {
      text: "I used to think yoga wasn't for 'real athletes'. Marcus proved me wrong. My recovery time has halved since joining his classes.",
      author: "Mike T."
    },
    certifications: ["RYT 500", "Functional Range Conditioning", "Breathwork Specialist"],
    availability: ["Tue-Fri: 7:00 AM - 1:00 PM", "Sun: 8:00 AM - 11:00 AM"]
  },
  {
    name: "Emily Davis",
    role: "Nutritionist",
    specialty: "Diet & Wellness",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop",
    alt: "Emily Davis, Nutritionist, smiling while holding fresh, healthy ingredients.",
    bio: "Believing that abs are made in the kitchen, Emily guides members through sustainable dietary changes. She avoids crash diets in favor of real food and science-backed nutrition strategies customized for your metabolic type.",
    philosophy: "Food is fuel, not the enemy. Sustainable results come from a healthy relationship with nutrition, not deprivation. I teach clients how to nourish their bodies to perform at their peak.",
    testimonial: {
      text: "Emily helped me fix my metabolism after years of crash dieting. I'm eating more than ever and still leaning out.",
      author: "Sarah L."
    },
    certifications: ["Registered Dietitian (RD)", "ISSN Sports Nutritionist", "Gut Health Specialist"],
    availability: ["Wed-Sat: 10:00 AM - 4:00 PM", "Mon-Tue: Virtual Only"]
  }
];

const TrainersPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedTrainer, setSelectedTrainer] = useState<typeof trainersDetailed[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingState, setBookingState] = useState<'idle' | 'loading' | 'success'>('idle');
  
  // Form State
  const [form, setForm] = useState({ name: '', email: '', memberId: '', date: '', time: '' });
  const [errors, setErrors] = useState({ name: '', email: '', date: '', time: '' });

  const filters = ['All', 'CrossFit', 'Strength', 'Yoga', 'Nutrition'];

  const filteredTrainers = trainersDetailed.filter(trainer => {
    if (activeFilter === 'All') return true;
    const searchTerm = activeFilter.toLowerCase();
    return (
      trainer.specialty.toLowerCase().includes(searchTerm) ||
      trainer.role.toLowerCase().includes(searchTerm)
    );
  });

  const handleBookClick = (trainerName: string) => {
    const trainer = trainersDetailed.find(t => t.name === trainerName) || null;
    setSelectedTrainer(trainer);
    setForm({ name: '', email: '', memberId: '', date: '', time: '' });
    setErrors({ name: '', email: '', date: '', time: '' });
    setBookingState('idle');
    setIsModalOpen(true);
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', date: '', time: '' };

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required';
      isValid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (!form.date) {
      newErrors.date = 'Please select a date';
      isValid = false;
    }

    if (!form.time) {
      newErrors.time = 'Please select a time slot';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setBookingState('loading');
      // Simulate API call
      setTimeout(() => {
        setBookingState('success');
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const getAvailableSlots = (trainer: typeof trainersDetailed[0] | null, dateStr: string) => {
    if (!trainer || !dateStr) return [];
    
    const date = new Date(dateStr);
    const dayIndex = date.getDay(); // 0=Sun, 6=Sat
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDay = days[dayIndex];

    let timeRange = "";

    for (const schedule of trainer.availability) {
      const [dayPart, timePart] = schedule.split(': ');
      if (!dayPart || !timePart) continue;
      // Skip "Virtual Only" or non-time formats for this simple parser
      if (timePart.includes("Virtual")) continue;

      if (dayPart.includes('-')) {
        const [startDay, endDay] = dayPart.split('-');
        const startIndex = days.indexOf(startDay);
        const endIndex = days.indexOf(endDay);
        
        if (dayIndex >= startIndex && dayIndex <= endIndex) {
           timeRange = timePart;
           break;
        }
      } else {
         // Single day "Sat"
         if (dayPart === currentDay) {
            timeRange = timePart;
            break;
         }
      }
    }

    if (!timeRange) return [];

    // Parse time range "6:00 AM - 2:00 PM"
    const match = timeRange.match(/(\d+):(\d+)\s(AM|PM)\s-\s(\d+):(\d+)\s(AM|PM)/);
    if (!match) return [];
    
    let [_, startH, startM, startP, endH, endM, endP] = match;
    let start = parseInt(startH);
    let end = parseInt(endH);
    
    if (startP === 'PM' && start !== 12) start += 12;
    if (startP === 'AM' && start === 12) start = 0;
    if (endP === 'PM' && end !== 12) end += 12;
    if (endP === 'AM' && end === 12) end = 0;
    
    const slots = [];
    for (let h = start; h < end; h++) {
       const period = h >= 12 ? 'PM' : 'AM';
       const hour12 = h > 12 ? h - 12 : (h === 0 || h === 12 ? 12 : h);
       slots.push(`${hour12}:00 ${period}`);
    }
    return slots;
  };

  const availableSlots = getAvailableSlots(selectedTrainer, form.date);

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
       <section className="relative py-20 bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-600/5 -skew-x-12 translate-x-1/4 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-black text-white mb-6">OUR <span className="text-indigo-500">TEAM</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10">Meet the elite coaches dedicated to your transformation. Expert guidance for every step of your journey.</p>
          
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:-translate-y-0.5 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/25 ring-2 ring-indigo-600 ring-offset-2 ring-offset-slate-900'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {filteredTrainers.length > 0 ? (
            filteredTrainers.map((trainer, index) => (
              <div key={index} className={`flex flex-col gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start animate-fade-in`}>
                
                <div className="w-full lg:w-5/12 sticky top-32">
                  <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group">
                    <div className="aspect-[3/4]">
                      <img 
                        src={trainer.image} 
                        alt={trainer.alt} 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                      />
                    </div>
                    {/* Overlay Icons (optional, kept for design) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-8">
                      <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                         <a 
                           href="#" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           aria-label="Instagram"
                           className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-indigo-600 transition-colors text-white"
                         >
                           <Instagram className="h-5 w-5" />
                         </a>
                         <a 
                           href="#" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           aria-label="Twitter"
                           className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-indigo-600 transition-colors text-white"
                         >
                           <Twitter className="h-5 w-5" />
                         </a>
                         <a 
                           href="#" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           aria-label="LinkedIn"
                           className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-indigo-600 transition-colors text-white"
                         >
                           <Linkedin className="h-5 w-5" />
                         </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-7/12 space-y-8">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-3">{trainer.name}</h2>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl font-bold text-indigo-400">{trainer.role}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-600"></span>
                      <span className="text-slate-400 uppercase tracking-wider text-sm font-semibold">{trainer.specialty}</span>
                    </div>

                    {/* Visible Social Icons Row */}
                    <div className="flex gap-4 mb-6">
                      <a 
                        href="#" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="Instagram"
                        className="p-2 bg-slate-800 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-colors"
                      >
                        <Instagram className="h-5 w-5" />
                      </a>
                      <a 
                        href="#" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="Twitter"
                        className="p-2 bg-slate-800 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-colors"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                      <a 
                        href="#" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="LinkedIn"
                        className="p-2 bg-slate-800 rounded-full text-slate-400 hover:bg-indigo-600 hover:text-white transition-colors"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </div>

                    <p className="text-slate-300 text-lg leading-relaxed border-l-4 border-indigo-600 pl-6">
                      {trainer.bio}
                    </p>
                  </div>

                  {/* Distinct Philosophy Section */}
                  <div className="bg-indigo-900/10 p-8 rounded-3xl border border-indigo-500/20 relative group hover:border-indigo-500/40 transition-colors">
                    <div className="absolute top-6 left-6 text-indigo-500/30">
                        <Quote className="h-10 w-10 fill-current transform rotate-180" />
                    </div>
                    <h3 className="text-white font-bold mb-4 ml-12 flex items-center gap-2 relative z-10">Training Philosophy</h3>
                    <p className="text-indigo-100 italic relative z-10 text-lg leading-relaxed ml-2 border-l-2 border-indigo-500/50 pl-6">
                      "{trainer.philosophy}"
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                     {/* Certifications */}
                     <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col h-full">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                          <CheckCircle2 className="text-cyan-400 h-5 w-5" /> Certifications
                        </h4>
                        <ul className="space-y-3">
                          {trainer.certifications.map((cert, i) => (
                            <li key={i} className="text-slate-400 text-sm flex items-start">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-3 shrink-0"></span>
                              {cert}
                            </li>
                          ))}
                        </ul>
                     </div>

                     {/* Availability */}
                     <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col h-full">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                          <Clock className="text-cyan-400 h-5 w-5" /> Availability
                        </h4>
                        <ul className="space-y-3">
                          {trainer.availability.map((time, i) => (
                            <li key={i} className="text-slate-400 text-sm flex items-start">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-3 shrink-0"></span>
                              {time}
                            </li>
                          ))}
                        </ul>
                     </div>

                     {/* Testimonial - Full Width */}
                     <div className="md:col-span-2 bg-gradient-to-br from-indigo-900/10 to-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between relative overflow-hidden group">
                        {/* Decorative background quote */}
                        <div className="absolute -top-2 -right-2 text-indigo-500/5 group-hover:text-indigo-500/10 transition-colors">
                           <Quote className="h-24 w-24 fill-current transform rotate-12" />
                        </div>
                        
                        <div className="relative z-10">
                          <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                            <Star className="text-yellow-400 h-5 w-5 fill-current" /> Client Story
                          </h4>
                          <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">"{trainer.testimonial.text}"</p>
                        </div>
                        
                        <div className="flex items-center gap-4 border-t border-white/5 pt-4 relative z-10">
                           <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-lg ring-2 ring-indigo-500/50">
                             {trainer.testimonial.author.charAt(0)}
                           </div>
                           <div>
                              <span className="text-sm font-bold text-white block">{trainer.testimonial.author}</span>
                              <span className="text-xs text-indigo-400 font-medium bg-indigo-900/30 px-2 py-0.5 rounded-full inline-block mt-0.5">Verified Member</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => handleBookClick(trainer.name)}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                      <Calendar className="h-5 w-5 text-indigo-600" />
                      Book Session with {trainer.name.split(' ')[0]} <ArrowRight className="h-4 w-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-900 rounded-3xl border border-slate-800 border-dashed">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4">
                <Filter className="h-8 w-8 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No trainers found</h3>
              <p className="text-slate-400">Try selecting a different category from the filter above.</p>
            </div>
          )}
        </div>
      </section>

      {isModalOpen && selectedTrainer && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 px-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
        >
          <div 
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors z-10"
            >
              <X className="h-5 w-5" />
            </button>
            
            {bookingState === 'success' ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                <p className="text-slate-400 mb-8">
                  Your session with <span className="text-indigo-400 font-bold">{selectedTrainer.name}</span> on <span className="text-white">{form.date}</span> has been scheduled.
                </p>
                <button 
                  onClick={closeModal}
                  className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Book a Session</h3>
                <p className="text-slate-400 mb-6">Schedule your training with <span className="text-indigo-400 font-bold">{selectedTrainer.name}</span>.</p>
                
                {/* Availability Helper */}
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 mb-6">
                   <h4 className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1">
                     <Clock className="h-3 w-3" /> Trainer Schedule
                   </h4>
                   <div className="flex flex-wrap gap-2">
                      {selectedTrainer.availability.map((slot, i) => (
                        <span key={i} className="text-xs bg-indigo-900/30 text-indigo-300 px-2 py-1 rounded">
                          {slot}
                        </span>
                      ))}
                   </div>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className={`w-full bg-slate-950 border ${errors.name ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`}
                      placeholder="Enter your name" 
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.name}</p>}
                  </div>
                  <div>
                     <label className="block text-sm font-bold text-slate-300 mb-1">Email Address</label>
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
                     <label className="block text-sm font-bold text-slate-300 mb-1">Member ID (Optional)</label>
                     <input 
                      type="text" 
                      name="memberId"
                      value={form.memberId}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" 
                      placeholder="FF-12345" 
                     />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Date</label>
                      <input 
                        type="date" 
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className={`w-full bg-slate-950 border ${errors.date ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Time Slot</label>
                      <select 
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        disabled={!form.date}
                        className={`w-full bg-slate-950 border ${errors.time ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <option value="">{form.date ? (availableSlots.length > 0 ? "Select Time" : "No slots available") : "Select Date First"}</option>
                        {availableSlots.map((slot, i) => (
                          <option key={i} value={slot}>{slot}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {errors.time}</p>}
                    </div>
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
                      <>Confirm Booking</>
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

export default TrainersPage;