import React, { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, Camera, Trophy, Calendar, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

const GalleryPage: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'gym' | 'transformations' | 'events'>('gym');

  const gymPhotos = [
    { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", caption: "Main Strength Floor", height: "h-64" },
    { src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop", caption: "CrossFit Area", height: "h-96" },
    { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop", caption: "Free Weights Zone", height: "h-72" },
    { src: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2073&auto=format&fit=crop", caption: "Cardio Deck", height: "h-80" },
    { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", caption: "Functional Training", height: "h-64" },
    { src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop", caption: "Stretching Area", height: "h-72" },
    { src: "https://images.unsplash.com/photo-1574680096141-1cddd32e0340?q=80&w=2069&auto=format&fit=crop", caption: "Olympic Lifting Platform", height: "h-96" },
    { src: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=2085&auto=format&fit=crop", caption: "Dumbbell Rack", height: "h-64" }
  ];

  const transformations = [
    { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop", caption: "John's 12 Week Cut", height: "h-96" },
    { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop", caption: "Mike's Muscle Gain", height: "h-80" },
    { src: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1887&auto=format&fit=crop", caption: "Sarah's Strength Journey", height: "h-[500px]" },
    { src: "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2070&auto=format&fit=crop", caption: "Post-Injury Recovery", height: "h-72" },
    { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop", caption: "Elena's Flexibility Progress", height: "h-64" },
    { src: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2025&auto=format&fit=crop", caption: "Competition Prep", height: "h-80" }
  ];

  const events = [
    { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop", caption: "Annual CrossFit Games", height: "h-80" },
    { src: "https://images.unsplash.com/photo-1552674605-469523f42655?q=80&w=2070&auto=format&fit=crop", caption: "Charity Marathon Run", height: "h-64" },
    { src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop", caption: "Outdoor Yoga Workshop", height: "h-72" },
    { src: "https://images.unsplash.com/photo-1517963879466-cd08b1f29b64?q=80&w=2070&auto=format&fit=crop", caption: "Summer Boot Camp", height: "h-96" },
    { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop", caption: "Member Appreciation Day", height: "h-64" }
  ];

  const getActiveImages = () => {
    switch (activeTab) {
      case 'transformations': return transformations;
      case 'events': return events;
      default: return gymPhotos;
    }
  };

  const images = getActiveImages();

  // Navigation Logic
  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : images.length - 1));
  }, [selectedImageIndex, images.length]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : 0));
  }, [selectedImageIndex, images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setSelectedImageIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, handlePrev, handleNext]);

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-slate-900 border-b border-slate-800 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-widest mb-6">
            <ImageIcon className="h-4 w-4 text-indigo-500" /> Visual Tour
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">GALLERY</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Step inside the iron paradise. Witness the atmosphere, the community, and the results that make FitFlex elite.
          </p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-20 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center">
            <div className="bg-slate-900 p-1.5 rounded-full inline-flex border border-slate-800 shadow-xl">
              <button
                onClick={() => setActiveTab('gym')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeTab === 'gym' 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Camera className="h-4 w-4" /> <span className="hidden sm:inline">Gym Photos</span>
              </button>
              <button
                onClick={() => setActiveTab('transformations')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeTab === 'transformations' 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Trophy className="h-4 w-4" /> <span className="hidden sm:inline">Transformations</span>
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeTab === 'events' 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Calendar className="h-4 w-4" /> <span className="hidden sm:inline">Events</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 min-h-[600px]">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 animate-fade-in-up">
          {images.map((item, idx) => (
            <div 
              key={`${activeTab}-${idx}`}
              className="break-inside-avoid relative group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 cursor-zoom-in hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500"
              onClick={() => setSelectedImageIndex(idx)}
            >
              <img 
                src={item.src} 
                alt={item.caption} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy" 
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 block">
                     {activeTab === 'gym' ? 'Facility' : activeTab === 'transformations' ? 'Success Story' : 'Community'}
                  </span>
                  <h3 className="text-white font-bold text-xl leading-tight">{item.caption}</h3>
                  <div className="mt-4 flex items-center gap-2 text-slate-300 text-xs font-bold uppercase tracking-wider">
                    <ZoomIn className="h-4 w-4" /> Click to Expand
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in select-none"
          onClick={() => setSelectedImageIndex(null)}
        >
          {/* Controls */}
          <button 
            className="absolute top-6 right-6 text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all z-20"
            onClick={() => setSelectedImageIndex(null)}
          >
            <X className="h-8 w-8" />
          </button>

          <button 
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hover:bg-white/10 p-3 rounded-full transition-all z-20 hidden md:block"
            onClick={handlePrev}
          >
            <ChevronLeft className="h-10 w-10" />
          </button>

          <button 
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hover:bg-white/10 p-3 rounded-full transition-all z-20 hidden md:block"
            onClick={handleNext}
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          
          {/* Image Container */}
          <div 
            className="relative max-w-7xl max-h-[90vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()} 
          >
             <div className="relative group">
               <img 
                 src={images[selectedImageIndex].src} 
                 alt={images[selectedImageIndex].caption} 
                 className="max-h-[85vh] max-w-full rounded-lg shadow-2xl animate-fade-in border border-slate-700/50"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-center rounded-b-lg">
                 <h3 className="text-white text-xl font-bold">{images[selectedImageIndex].caption}</h3>
                 <p className="text-slate-400 text-sm mt-1">
                   {selectedImageIndex + 1} / {images.length}
                 </p>
               </div>
             </div>
             
             {/* Mobile Navigation controls inside container */}
             <div className="flex md:hidden items-center gap-8 mt-6">
                <button onClick={handlePrev} className="p-2 bg-slate-800 rounded-full text-white"><ChevronLeft className="h-6 w-6" /></button>
                <span className="text-slate-400 text-sm">{selectedImageIndex + 1} / {images.length}</span>
                <button onClick={handleNext} className="p-2 bg-slate-800 rounded-full text-white"><ChevronRight className="h-6 w-6" /></button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
