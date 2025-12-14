import React, { useState } from 'react';
import { Award, Clock, Users, Trophy, Play, CheckCircle2, Instagram, Twitter, Linkedin, X } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Intro Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-900/10 -skew-x-12 translate-x-1/4 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">OUR <span className="text-indigo-500">STORY</span></h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              From a small garage gym to the city's premier fitness destination. This is the legacy of FitFlex.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="text-indigo-500" /> History of FitFlex
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Founded in 2010 by former Olympian John Flex, FitFlex began with a simple philosophy: fitness shouldn't be punishment; it should be empowerment. Starting with just 500sqft and rusty iron, we obsessed over creating a culture of support and scientifically-backed training. Today, we stand as a 15,000sqft temple of iron and wellness.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Trophy className="text-indigo-500" /> Vision & Mission
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  <strong>Vision:</strong> To create a world where physical strength translates to mental resilience.
                  <br />
                  <strong>Mission:</strong> To provide elite-level coaching, state-of-the-art equipment, and a supportive community accessible to everyone, regardless of their starting point.
                </p>
              </div>

              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                 <div className="flex items-start gap-4">
                   <img 
                     src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop" 
                     alt="Owner" 
                     className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
                   />
                   <div>
                     <p className="text-white italic mb-2">"We didn't build FitFlex just to house machines. We built it to house dreams. When you walk through our doors, you leave your excuses behind."</p>
                     <p className="text-indigo-400 font-bold">- John Flex, Founder</p>
                   </div>
                 </div>
              </div>
            </div>
            
            <div className="relative h-full min-h-[400px]">
               <img 
                 src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
                 alt="Old Gym Photo" 
                 className="rounded-2xl shadow-2xl border border-slate-800 object-cover w-full h-full"
               />
               <div className="absolute -bottom-6 -left-6 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl hidden md:block">
                 <div className="text-4xl font-black text-white mb-1">14</div>
                 <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Years Strong</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Tour Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-2">The Facility</h2>
              <h3 className="text-4xl font-black text-white">Take a Tour</h3>
            </div>
            <button 
              onClick={() => setShowVideo(true)}
              className="hidden md:flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-bold transition-all"
            >
              <Play className="h-5 w-5 fill-current" /> 360° VR Experience
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
            <div className="md:col-span-2 row-span-2 relative group overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" alt="Main Floor" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold text-lg">Main Strength Floor</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2073&auto=format&fit=crop" alt="Cardio Deck" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold">Cardio Deck</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop" alt="Functional Area" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold">CrossFit Zone</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => setShowVideo(true)}
            className="md:hidden w-full mt-6 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-bold transition-all"
          >
             <Play className="h-5 w-5 fill-current" /> 360° VR Experience
          </button>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <Award className="h-10 w-10 text-cyan-400 mx-auto" />
              <div className="text-4xl font-black text-white">3x</div>
              <p className="text-indigo-200 text-sm font-bold uppercase">Best Gym Awards</p>
            </div>
            <div className="space-y-2">
              <Users className="h-10 w-10 text-cyan-400 mx-auto" />
              <div className="text-4xl font-black text-white">15k+</div>
              <p className="text-indigo-200 text-sm font-bold uppercase">Happy Members</p>
            </div>
             <div className="space-y-2">
              <Trophy className="h-10 w-10 text-cyan-400 mx-auto" />
              <div className="text-4xl font-black text-white">500+</div>
              <p className="text-indigo-200 text-sm font-bold uppercase">Pro Athletes</p>
            </div>
            <div className="space-y-2">
              <Clock className="h-10 w-10 text-cyan-400 mx-auto" />
              <div className="text-4xl font-black text-white">14</div>
              <p className="text-indigo-200 text-sm font-bold uppercase">Years Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase mb-3">Our Squad</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Meet The Experts</h3>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Highly qualified, passionate, and ready to push you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Trainer 1 */}
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col md:flex-row">
               <div className="md:w-2/5 relative">
                 <img src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop" alt="Trainer" className="w-full h-full object-cover" />
               </div>
               <div className="p-8 md:w-3/5">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h4 className="text-2xl font-bold text-white">Alex Rivera</h4>
                     <p className="text-indigo-400 font-medium">Head Coach</p>
                   </div>
                   <div className="flex gap-2">
                     <Instagram className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                     <Twitter className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                   </div>
                 </div>
                 
                 <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                   With over 10 years of experience in competitive CrossFit and powerlifting, Alex specializes in helping athletes break through plateaus. His high-energy approach makes every session count.
                 </p>

                 <div className="space-y-4">
                   <div>
                     <p className="text-xs font-bold text-slate-500 uppercase mb-2">Specialties</p>
                     <div className="flex flex-wrap gap-2">
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">CrossFit</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">HIIT</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Olympic Lifting</span>
                     </div>
                   </div>
                   <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-2">Certifications</p>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> CrossFit Level 3</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> NSCA CSCS</li>
                      </ul>
                   </div>
                 </div>
               </div>
            </div>

             {/* Trainer 2 */}
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col md:flex-row">
               <div className="md:w-2/5 relative">
                 <img src="https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1887&auto=format&fit=crop" alt="Trainer" className="w-full h-full object-cover" />
               </div>
               <div className="p-8 md:w-3/5">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h4 className="text-2xl font-bold text-white">Sarah Chen</h4>
                     <p className="text-indigo-400 font-medium">Senior Trainer</p>
                   </div>
                   <div className="flex gap-2">
                     <Instagram className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                     <Linkedin className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                   </div>
                 </div>
                 
                 <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                   Sarah combines biomechanics with strength training to build functional bodies that last. She focuses on form perfection and injury prevention alongside massive strength gains.
                 </p>

                 <div className="space-y-4">
                   <div>
                     <p className="text-xs font-bold text-slate-500 uppercase mb-2">Specialties</p>
                     <div className="flex flex-wrap gap-2">
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Strength</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Conditioning</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Rehab</span>
                     </div>
                   </div>
                   <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-2">Certifications</p>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> NASM CPT</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> FMS Level 2</li>
                      </ul>
                   </div>
                 </div>
               </div>
            </div>

            {/* Trainer 3 */}
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col md:flex-row">
               <div className="md:w-2/5 relative">
                 <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop" alt="Trainer" className="w-full h-full object-cover" />
               </div>
               <div className="p-8 md:w-3/5">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h4 className="text-2xl font-bold text-white">Emily Davis</h4>
                     <p className="text-indigo-400 font-medium">Nutritionist</p>
                   </div>
                   <div className="flex gap-2">
                     <Instagram className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                   </div>
                 </div>
                 
                 <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                   Believing that abs are made in the kitchen, Emily guides members through sustainable dietary changes. No crash diets, just real food and real science.
                 </p>

                 <div className="space-y-4">
                   <div>
                     <p className="text-xs font-bold text-slate-500 uppercase mb-2">Specialties</p>
                     <div className="flex flex-wrap gap-2">
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Macro Coaching</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Meal Prep</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Wellness</span>
                     </div>
                   </div>
                   <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-2">Certifications</p>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> RD (Registered Dietitian)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> ISSN Sports Nutritionist</li>
                      </ul>
                   </div>
                 </div>
               </div>
            </div>

            {/* Trainer 4 */}
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col md:flex-row">
               <div className="md:w-2/5 relative">
                 <img src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1887&auto=format&fit=crop" alt="Trainer" className="w-full h-full object-cover" />
               </div>
               <div className="p-8 md:w-3/5">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <h4 className="text-2xl font-bold text-white">Marcus Johnson</h4>
                     <p className="text-indigo-400 font-medium">Yoga Instructor</p>
                   </div>
                   <div className="flex gap-2">
                     <Instagram className="h-5 w-5 text-slate-400 hover:text-white cursor-pointer" />
                   </div>
                 </div>
                 
                 <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                   Bringing balance to the iron paradise. Marcus specializes in mobility, recovery, and mental focus, helping powerlifters stay flexible and injury-free.
                 </p>

                 <div className="space-y-4">
                   <div>
                     <p className="text-xs font-bold text-slate-500 uppercase mb-2">Specialties</p>
                     <div className="flex flex-wrap gap-2">
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Vinyasa Yoga</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Mobility</span>
                       <span className="bg-indigo-900/30 text-indigo-300 text-xs px-2 py-1 rounded">Meditation</span>
                     </div>
                   </div>
                   <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-2">Certifications</p>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> RYT 500</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-cyan-500" /> Functional Range Conditioning</li>
                      </ul>
                   </div>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </section>

       {/* Video Modal */}
      {showVideo && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowVideo(false)}
        >
          <div className="w-full max-w-4xl relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up">
            <button 
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors z-20"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="w-full h-full flex items-center justify-center text-slate-500 bg-slate-800">
               {/* Placeholder for iframe */}
               <div className="text-center">
                 <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
                 <p>360° VR Video Player Would Load Here</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutPage;