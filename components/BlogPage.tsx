import React, { useState } from 'react';
import { Calendar, User, ArrowRight, X } from 'lucide-react';

const BlogPage: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<any | null>(null);

  const posts = [
    {
      title: "The Science of Hypertrophy: How to Build Muscle Fast",
      excerpt: "Understanding the mechanisms of muscle growth is key to optimizing your training. Learn about mechanical tension, metabolic stress, and muscle damage.",
      date: "Oct 12, 2023",
      author: "Dr. Sarah Chen",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      category: "Training",
      content: `
        <p class="mb-4">Building muscle, or hypertrophy, is a complex biological process that involves repairing muscle fibers that have been damaged during exercise. To maximize this, you need to focus on three main mechanisms:</p>
        <h4 class="text-xl font-bold text-white mb-2">1. Mechanical Tension</h4>
        <p class="mb-4">This is created by lifting heavy weights through a full range of motion. The tension placed on the muscle fibers signals the body to adapt and grow stronger.</p>
        <h4 class="text-xl font-bold text-white mb-2">2. Metabolic Stress</h4>
        <p class="mb-4">Often referred to as the "pump," this occurs during higher rep training where metabolites build up in the muscle. This stress triggers hormonal responses that aid growth.</p>
        <h4 class="text-xl font-bold text-white mb-2">3. Muscle Damage</h4>
        <p class="mb-4">Micro-tears in the muscle tissue caused by eccentric loading. The repair process leads to thicker, stronger muscle fibers.</p>
        <p>Combine these three elements in your training program for optimal results.</p>
      `
    },
    {
      title: "Nutrition 101: Macros Explained",
      excerpt: "Protein, carbs, and fats. We break down exactly how to balance your plate for energy, recovery, and body composition goals.",
      date: "Sep 28, 2023",
      author: "Emily Davis, RD",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
      category: "Nutrition",
      content: `
        <p class="mb-4">Macronutrients are the cornerstones of your diet. Understanding them is the first step to mastering your body composition.</p>
        <h4 class="text-xl font-bold text-white mb-2">Protein</h4>
        <p class="mb-4">Essential for muscle repair and growth. Aim for 0.8g to 1g per pound of body weight.</p>
        <h4 class="text-xl font-bold text-white mb-2">Carbohydrates</h4>
        <p class="mb-4">The body's primary fuel source. Don't fear them; time them around your workouts for maximum energy.</p>
        <h4 class="text-xl font-bold text-white mb-2">Fats</h4>
        <p class="mb-4">Crucial for hormonal health and nutrient absorption. Focus on healthy sources like avocados, nuts, and olive oil.</p>
      `
    },
    {
      title: "Recovery: The Missing Piece of the Puzzle",
      excerpt: "Why sleep and active recovery days are just as important as your heaviest lifts. Don't let overtraining kill your gains.",
      date: "Sep 15, 2023",
      author: "Alex Rivera",
      image: "https://images.unsplash.com/photo-1544367563-12123d8966cd?q=80&w=2070&auto=format&fit=crop",
      category: "Wellness",
      content: `
        <p class="mb-4">You don't grow in the gym; you grow while you sleep. Recovery is when the magic happens.</p>
        <p class="mb-4">If you are training hard 6 days a week but only sleeping 5 hours a night, you are short-changing your results. Sleep is when growth hormone is released and tissues are repaired.</p>
        <p class="mb-4">Incorporating active recovery, like light swimming, yoga, or walking, can help flush out toxins and reduce soreness without adding structural stress to the body.</p>
      `
    }
  ];

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-white mb-6">FITNESS <span className="text-indigo-500">BLOG</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">Expert insights, training tips, and nutritional advice from our pros.</p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all group">
              <div className="h-48 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{post.title}</h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3">{post.excerpt}</p>
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center text-indigo-500 font-bold text-sm hover:text-indigo-400"
                >
                  Read Article <ArrowRight className="h-4 w-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Article Modal */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-800 shadow-2xl relative animate-fade-in-up custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 p-2 bg-slate-800/80 rounded-full text-slate-400 hover:text-white transition-colors z-10"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-64 relative">
               <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6">
                 <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase rounded mb-3">{selectedPost.category}</span>
                 <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">{selectedPost.title}</h2>
               </div>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-6 text-sm text-slate-500 mb-8 border-b border-slate-800 pb-6">
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {selectedPost.date}</span>
                <span className="flex items-center gap-2"><User className="h-4 w-4" /> {selectedPost.author}</span>
              </div>
              
              <div className="prose prose-invert prose-indigo max-w-none text-slate-300">
                <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPage;