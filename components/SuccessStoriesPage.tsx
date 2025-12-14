import React, { useState } from 'react';
import { Trophy, TrendingUp, Calendar, Quote, ArrowRight, Star, Target, Dumbbell, ChevronsLeftRight } from 'lucide-react';
import { useNavigation } from '../App';

interface Story {
  name: string;
  title: string;
  imageBefore: string;
  imageAfter: string;
  stats: { label: string; value: string; icon: React.ReactNode }[];
  quote: string;
  story: string;
  trainer: string;
}

const SuccessStoriesPage: React.FC = () => {
  const { navigate } = useNavigation();

  const stories: Story[] = [
    {
      name: "James Wilson",
      title: "From Desk Job to Marathon Runner",
      imageBefore: "https://images.unsplash.com/photo-1554774853-719586f8c277?q=80&w=2070&auto=format&fit=crop", // Casual/Office look
      imageAfter: "https://images.unsplash.com/photo-1552674605-469523f42655?q=80&w=2070&auto=format&fit=crop", // Running/Fit
      stats: [
        { label: "Weight Lost", value: "45 lbs", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Timeframe", value: "6 Months", icon: <Calendar className="h-4 w-4" /> },
        { label: "Goal", value: "Endurance", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "I was winded walking up stairs. Now I'm running marathons. FitFlex provided the equipment and the coaching to safely build my endurance from zero.",
      story: "James spent 10 years in a sedentary corporate job. At age 35, he decided to make a change. Starting with the 'Weight Loss' program and transitioning into 'Cardio Fitness', he completely transformed his cardiovascular health.",
      trainer: "Alex Rivera"
    },
    {
      name: "Elena Rodriguez",
      title: "Rebuilding Strength Post-Injury",
      imageBefore: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop", // Sitting/Thinking
      imageAfter: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop", // Lifting/Strong
      stats: [
        { label: "Muscle Gained", value: "12 lbs", icon: <Dumbbell className="h-4 w-4" /> },
        { label: "Timeframe", value: "8 Months", icon: <Calendar className="h-4 w-4" /> },
        { label: "Goal", value: "Rehab", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "After my knee surgery, I was afraid to lift. The trainers here didn't just push me; they educated me on biomechanics. I'm stronger now than before the injury.",
      story: "Elena came to FitFlex with a torn ACL recovery plan. Working closely with our physical therapy partners and Strength Coach Sarah, she used the functional training zone to regain stability and eventually power.",
      trainer: "Sarah Chen"
    },
    {
      name: "Michael Chang",
      title: "Skinny to Muscular Transformation",
      imageBefore: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop", // Portrait
      imageAfter: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop", // Flexing/Muscular
      stats: [
        { label: "Muscle Gained", value: "25 lbs", icon: <Dumbbell className="h-4 w-4" /> },
        { label: "Bench Press", value: "+100 lbs", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Goal", value: "Hypertrophy", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "I was always the 'skinny guy'. The nutrition plan was the game changer. Learning how to eat for growth while training heavy changed my physique completely.",
      story: "Struggling to gain weight for years, Michael utilized the 'Muscle & Strength' program. Combined with Emily's nutrition coaching, he learned to hit his macro targets and utilize progressive overload.",
      trainer: "Emily Davis"
    },
    {
      name: "Sarah Jenkins",
      title: "Finding Mental Clarity Through Yoga",
      imageBefore: "https://images.unsplash.com/photo-1499557354967-2b2d8910bcca?q=80&w=1936&auto=format&fit=crop", // Stressed/Busy
      imageAfter: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop", // Yoga
      stats: [
        { label: "Flexibility", value: "+200%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Stress", value: "Reduced", icon: <Target className="h-4 w-4" /> },
        { label: "Consistency", value: "Daily", icon: <Calendar className="h-4 w-4" /> }
      ],
      quote: "FitFlex isn't just about iron. The yoga studio is my sanctuary. It helped me manage my high-stress job and improved my posture immensely.",
      story: "Sarah initially joined for the treadmill but found her home in the Yoga studio. Under Marcus's guidance, she advanced from basic flows to mastering inversions, citing improved mental health as her biggest gain.",
      trainer: "Marcus Johnson"
    }
  ];

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/5 pattern-grid-lg"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/40 border border-indigo-500/30 backdrop-blur-sm mb-6">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-300">Hall of Fame</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            REAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">RESULTS</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            These aren't just before and after photos. These are stories of discipline, resilience, and life-changing dedication.
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {stories.map((story, index) => (
            <div key={index} className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 group flex flex-col h-full">
              
              {/* Image Comparison Slider Component */}
              <div className="h-80 relative group/slider select-none">
                 <ComparisonSlider before={story.imageBefore} after={story.imageAfter} />
              </div>

              {/* Content Section */}
              <div className="p-8 flex-grow flex flex-col">
                <h4 className="text-xl font-bold text-indigo-400 mb-6">{story.title}</h4>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {story.stats.map((stat, i) => (
                    <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                      <div className="text-indigo-500 flex justify-center mb-1">{stat.icon}</div>
                      <div className="text-white font-bold text-sm">{stat.value}</div>
                      <div className="text-slate-500 text-[10px] uppercase font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-6 relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-indigo-900/50 transform rotate-180" />
                  <p className="text-slate-300 italic text-lg leading-relaxed pl-6 border-l-2 border-indigo-500/30">
                    "{story.quote}"
                  </p>
                </div>

                <div className="mt-auto">
                   <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                     {story.story}
                   </p>
                   <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                     <span className="text-xs text-slate-500 uppercase font-bold">Trainer: <span className="text-slate-300">{story.trainer}</span></span>
                     <div className="flex text-yellow-500">
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                     </div>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 to-slate-900 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Ready to Write Your Story?</h2>
          <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto">
            The only difference between you and the people on this page is that they started. Your transformation begins with a single step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('pricing')}
              className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg"
            >
              View Membership Plans
            </button>
            <a 
              href="#free-trial" 
              onClick={(e) => {
                 e.preventDefault();
                 window.location.hash = 'free-trial';
                 navigate('home');
              }}
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Book Free Trial <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const ComparisonSlider: React.FC<{ before: string; after: string }> = ({ before, after }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(event.target.value));
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* After Image (Background/Base) */}
      <img
        src={after}
        alt="After Transformation"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Before Image (Overlay - clipped) */}
      <div
        className="absolute top-0 left-0 h-full overflow-hidden border-r-2 border-white/80 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={before}
          alt="Before Transformation"
          className="absolute top-0 left-0 max-w-none h-full object-cover"
          style={{ width: `calc(100% * (100 / ${sliderPosition}))` }} // Trick to keep image static while container resizes? No, better way:
          // Actually, we want the image to be full width of PARENT, just cropped. 
          // So if container is 50%, image should still be 100% width relative to PARENT.
        />
        {/* Correct implementation for static image inside resizing container */}
        <div className="absolute inset-0 w-[100vw] sm:w-[50vw] md:w-[40vw] lg:w-[35vw] h-full"> 
            {/* The width here is tricky because it's responsive. 
                Better approach: Use the same image size as parent.
                The parent 'div' cuts it off.
                The img needs to be the width of the main container.
            */}
             <img
                src={before}
                alt="Before Transformation"
                className="w-full h-full object-cover"
                style={{ width: '100%', height: '100%' }} // This will squish.
                // Let's use the standard method: Background image or simple absolute positioning with width manipulation logic that counteracts.
             />
        </div>
      </div>
      
      {/* 
        Refined Implementation: 
        Base: After Image.
        Overlay: Before Image. Width controlled by slider.
        Important: The overlay image must NOT shrink. It must maintain aspect ratio matching the Base.
      */}
       <div className="absolute inset-0 pointer-events-none">
          {/* Label Overlays */}
          <span className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">BEFORE</span>
          <span className="absolute top-4 right-4 bg-indigo-600/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">AFTER</span>
          
          {/* Drag Hint */}
          <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-wider transition-opacity duration-300 ${sliderPosition !== 50 ? 'opacity-0' : 'opacity-100'}`}>
             <ChevronsLeftRight className="h-4 w-4" /> Drag to Compare
          </div>
       </div>

      {/* Re-doing the images to ensure they align perfectly without complex CSS calcs */}
       <div className="absolute inset-0">
          <img src={after} className="w-full h-full object-cover select-none" draggable={false} />
       </div>
       <div 
         className="absolute inset-0 overflow-hidden select-none"
         style={{ width: `${sliderPosition}%` }}
       >
         <img src={before} className="w-full h-full object-cover max-w-none" style={{ width: '100vw' }} /> 
         {/* 
            Issue: '100vw' is too wide for grid cards. 
            Solution: We need the image width to match the container width exactly.
            Since we can't easily get container width in pixels without Ref/ResizeObserver in this snippet,
            we can use `object-cover` behavior if we set the inner image to be the same size as the container.
            
            Technique: 
            Container is `relative w-full h-full`.
            Inner Div is `absolute top-0 left-0 h-full w-[sliderPos] overflow-hidden`.
            Inner Img is `absolute top-0 left-0 h-full w-[100% of PARENT]`.
            How to get 100% of parent?
            We can use a known aspect ratio or just use `w-[40rem]` (arbitrary large) if strictly controlling view.
            
            Better: Use React ref to get width? Or just CSS `clip-path`.
            `clip-path: inset(0 calc(100% - ${sliderPosition}%) 0 0)` applied to the top image.
         */}
       </div>
    </div>
  );
};

// Let's replace the inline component above with the proper CSS Clip-Path version which is much more robust for responsive layouts.

const ImageSlider: React.FC<{ before: string; after: string }> = ({ before, after }) => {
    const [sliderPosition, setSliderPosition] = useState(50);
  
    return (
      <div className="relative w-full h-full overflow-hidden cursor-col-resize group">
        {/* Background Image (After) */}
        <img
          src={after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover select-none"
          draggable={false}
        />
  
        {/* Foreground Image (Before) - Clipped */}
        <img
          src={before}
          alt="Before"
          className="absolute inset-0 w-full h-full object-cover select-none"
          draggable={false}
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
          }}
        />
  
        {/* Slider Handle Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
            <ChevronsLeftRight className="h-5 w-5 text-indigo-900" />
          </div>
        </div>
  
        {/* Invisible Range Input for Interaction */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-30"
        />

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/50 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-sm z-10 pointer-events-none border border-white/10">BEFORE</div>
        <div className="absolute top-4 right-4 bg-indigo-600/80 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-sm z-10 pointer-events-none border border-white/10">AFTER</div>
      </div>
    );
};

// Overwrite the previous dummy component and use ImageSlider inside SuccessStoriesPage
export default function SuccessStoriesPageExport() {
  const { navigate } = useNavigation();

  const stories: Story[] = [
    {
      name: "James Wilson",
      title: "From Desk Job to Marathon Runner",
      imageBefore: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop", 
      imageAfter: "https://images.unsplash.com/photo-1552674605-469523f42655?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Weight Lost", value: "45 lbs", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Timeframe", value: "6 Months", icon: <Calendar className="h-4 w-4" /> },
        { label: "Goal", value: "Endurance", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "I was winded walking up stairs. Now I'm running marathons. FitFlex provided the equipment and the coaching to safely build my endurance from zero.",
      story: "James spent 10 years in a sedentary corporate job. At age 35, he decided to make a change. Starting with the 'Weight Loss' program and transitioning into 'Cardio Fitness', he completely transformed his cardiovascular health.",
      trainer: "Alex Rivera"
    },
    {
      name: "Elena Rodriguez",
      title: "Rebuilding Strength Post-Injury",
      imageBefore: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", 
      imageAfter: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
      stats: [
        { label: "Muscle Gained", value: "12 lbs", icon: <Dumbbell className="h-4 w-4" /> },
        { label: "Timeframe", value: "8 Months", icon: <Calendar className="h-4 w-4" /> },
        { label: "Goal", value: "Rehab", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "After my knee surgery, I was afraid to lift. The trainers here didn't just push me; they educated me on biomechanics. I'm stronger now than before the injury.",
      story: "Elena came to FitFlex with a torn ACL recovery plan. Working closely with our physical therapy partners and Strength Coach Sarah, she used the functional training zone to regain stability and eventually power.",
      trainer: "Sarah Chen"
    },
    {
      name: "Michael Chang",
      title: "Skinny to Muscular Transformation",
      imageBefore: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=2128&auto=format&fit=crop", 
      imageAfter: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Muscle Gained", value: "25 lbs", icon: <Dumbbell className="h-4 w-4" /> },
        { label: "Bench Press", value: "+100 lbs", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Goal", value: "Hypertrophy", icon: <Target className="h-4 w-4" /> }
      ],
      quote: "I was always the 'skinny guy'. The nutrition plan was the game changer. Learning how to eat for growth while training heavy changed my physique completely.",
      story: "Struggling to gain weight for years, Michael utilized the 'Muscle & Strength' program. Combined with Emily's nutrition coaching, he learned to hit his macro targets and utilize progressive overload.",
      trainer: "Emily Davis"
    },
    {
      name: "Sarah Jenkins",
      title: "Finding Mental Clarity Through Yoga",
      imageBefore: "https://images.unsplash.com/photo-1525196928103-68f7c9e0340c?q=80&w=2070&auto=format&fit=crop", 
      imageAfter: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Flexibility", value: "+200%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Stress", value: "Reduced", icon: <Target className="h-4 w-4" /> },
        { label: "Consistency", value: "Daily", icon: <Calendar className="h-4 w-4" /> }
      ],
      quote: "FitFlex isn't just about iron. The yoga studio is my sanctuary. It helped me manage my high-stress job and improved my posture immensely.",
      story: "Sarah initially joined for the treadmill but found her home in the Yoga studio. Under Marcus's guidance, she advanced from basic flows to mastering inversions, citing improved mental health as her biggest gain.",
      trainer: "Marcus Johnson"
    }
  ];

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/5 pattern-grid-lg"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/40 border border-indigo-500/30 backdrop-blur-sm mb-6">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-300">Hall of Fame</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            REAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">RESULTS</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            These aren't just before and after photos. These are stories of discipline, resilience, and life-changing dedication.
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {stories.map((story, index) => (
            <div key={index} className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 group flex flex-col h-full shadow-lg">
              
              {/* Image Comparison Slider Component */}
              <div className="h-96 relative">
                 <ImageSlider before={story.imageBefore} after={story.imageAfter} />
              </div>

              {/* Content Section */}
              <div className="p-8 flex-grow flex flex-col">
                <h4 className="text-xl font-bold text-indigo-400 mb-6">{story.title}</h4>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {story.stats.map((stat, i) => (
                    <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                      <div className="text-indigo-500 flex justify-center mb-1">{stat.icon}</div>
                      <div className="text-white font-bold text-sm">{stat.value}</div>
                      <div className="text-slate-500 text-[10px] uppercase font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-6 relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-indigo-900/50 transform rotate-180" />
                  <p className="text-slate-300 italic text-lg leading-relaxed pl-6 border-l-2 border-indigo-500/30">
                    "{story.quote}"
                  </p>
                </div>

                <div className="mt-auto">
                   <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                     {story.story}
                   </p>
                   <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                     <span className="text-xs text-slate-500 uppercase font-bold">Trainer: <span className="text-slate-300">{story.trainer}</span></span>
                     <div className="flex text-yellow-500">
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                       <Star className="h-4 w-4 fill-current" />
                     </div>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 to-slate-900 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Ready to Write Your Story?</h2>
          <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto">
            The only difference between you and the people on this page is that they started. Your transformation begins with a single step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('pricing')}
              className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg"
            >
              View Membership Plans
            </button>
            <a 
              href="#free-trial" 
              onClick={(e) => {
                 e.preventDefault();
                 window.location.hash = 'free-trial';
                 navigate('home');
              }}
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Book Free Trial <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
