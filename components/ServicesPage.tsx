import React, { useState } from 'react';
import { CheckCircle2, Clock, Users, DollarSign, HelpCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useNavigation } from '../App';

interface FAQ {
  question: string;
  answer: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  benefits: string[];
  audience: string;
  duration: string;
  pricing: string;
  faqs: FAQ[];
}

const servicesData: Service[] = [
  {
    id: 'personal-training',
    title: 'Personal Training',
    description: 'Achieve your goals faster with a dedicated coach who designs a program specifically for your body type, goals, and lifestyle. Our certified trainers provide real-time feedback on form, nutrition advice, and the motivation you need to keep going.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Customized workout plans', 'Real-time form correction', 'Nutritional guidance', 'Accountability partner'],
    audience: 'Beginners, Athletes with specific goals, Post-injury recovery',
    duration: '60 Minutes / Session',
    pricing: '$50 - $80 per session',
    faqs: [
      { question: 'Can I choose my trainer?', answer: 'Yes, we match you based on your goals, but you are free to request any available trainer.' },
      { question: 'How often should I train?', answer: 'We recommend 2-3 times a week for best results, but plans are flexible.' }
    ]
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss Program',
    description: 'A scientifically backed program combining high-intensity interval training (HIIT), cardio, and a strict nutritional framework to maximize fat burn while preserving muscle mass.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Accelerated fat loss', 'Boosted metabolism', 'Weekly progress tracking', 'Meal planning support'],
    audience: 'Individuals looking to lose 10+ lbs, Transformation seekers',
    duration: '12-Week Program',
    pricing: '$299 (Full Program)',
    faqs: [
      { question: 'Is the meal plan included?', answer: 'Yes, a comprehensive macro-based meal guide is included.' },
      { question: 'What if I have joint pain?', answer: 'Our trainers modify exercises to be low-impact while maintaining intensity.' }
    ]
  },
  {
    id: 'muscle-strength',
    title: 'Muscle & Strength',
    description: 'Focus on hypertrophy and raw strength using progressive overload principles. Utilizing our Olympic lifting platforms and free weights, this program is designed to add serious mass and power.',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Increased muscle mass', 'Improved bone density', 'Strength gains', 'Better posture'],
    audience: 'Bodybuilders, Powerlifters, Hard-gainers',
    duration: 'Ongoing (4-day split)',
    pricing: 'Included in Standard Membership',
    faqs: [
      { question: 'Do I need supplements?', answer: 'Supplements can help, but we focus on whole foods first.' },
      { question: 'Is this safe for beginners?', answer: 'Yes, we start with foundation movements before adding heavy load.' }
    ]
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    description: 'Functional fitness at high intensity. Our CrossFit classes combine gymnastics, weightlifting, and metabolic conditioning to forge elite fitness.',
    image: 'https://images.unsplash.com/photo-1517963879466-cd08b1f29b64?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Total body conditioning', 'Community atmosphere', 'Improved functional strength', 'Mental toughness'],
    audience: 'Those seeking a challenge, Competitive spirits',
    duration: '60 Minutes / Class',
    pricing: '+$40/mo add-on',
    faqs: [
      { question: 'Do I need to be fit to start?', answer: 'No, every workout is scalable to your current fitness level.' },
      { question: 'What is a WOD?', answer: 'WOD stands for Workout of the Day, which changes daily to keep you challenged.' }
    ]
  },
  {
    id: 'yoga-meditation',
    title: 'Yoga & Meditation',
    description: 'Restore your body and mind. Our classes range from Vinyasa flow for strength to Yin yoga for deep flexibility and recovery, ending with guided meditation.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
    benefits: ['Stress reduction', 'Improved flexibility', 'Injury prevention', 'Mental clarity'],
    audience: 'Everyone, especially for recovery days',
    duration: '45-75 Minutes',
    pricing: 'Included in Standard Membership',
    faqs: [
      { question: 'Do I need my own mat?', answer: 'We provide mats, but you are welcome to bring your own.' },
      { question: 'Is it hot yoga?', answer: 'We offer both standard and heated classes. Check the schedule.' }
    ]
  },
  {
    id: 'cardio-fitness',
    title: 'Cardio Fitness',
    description: 'Heart-pumping sessions designed to improve cardiovascular health and stamina. Includes access to spin classes, rowing clinics, and running groups.',
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2073&auto=format&fit=crop',
    benefits: ['Improved heart health', 'Increased stamina', 'Calorie burning', 'Endorphin release'],
    audience: 'Runners, Endurance athletes, General health',
    duration: '30-60 Minutes',
    pricing: 'Included in Basic Membership',
    faqs: [
      { question: 'Do I need to book spin classes?', answer: 'Yes, slots fill up fast so booking via app is recommended.' }
    ]
  },
  {
    id: 'diet-nutrition',
    title: 'Diet & Nutrition Plans',
    description: 'Fuel your body right. Our certified nutritionists analyze your metabolic rate and lifestyle to create a sustainable eating plan that supports your training.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop',
    benefits: ['Personalized macro split', 'Grocery shopping lists', 'Meal prep recipes', 'Regular check-ins'],
    audience: 'Anyone wanting to optimize results',
    duration: 'Monthly Consultation',
    pricing: '$99 / Month',
    faqs: [
      { question: 'Is this a strict diet?', answer: 'No, we believe in flexible dieting that fits your lifestyle.' },
      { question: 'Do you work with vegans?', answer: 'Yes, we create plans for all dietary preferences.' }
    ]
  }
];

const ServicesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const { navigate } = useNavigation();

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleConsultationClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Navigate home and trigger the hash logic in App.tsx
    window.location.hash = 'free-trial';
    navigate('home');
  };

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/5 pattern-grid-lg"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            ELITE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">SERVICES</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Comprehensive fitness solutions designed to push you further. Choose your path.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-24">
          {servicesData.map((service, index) => (
            <div key={service.id} id={service.id} className={`flex flex-col gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start`}>
              
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className={`absolute -inset-4 bg-gradient-to-r ${index % 2 === 0 ? 'from-indigo-600/20 to-cyan-600/20' : 'from-cyan-600/20 to-indigo-600/20'} rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 h-[400px] lg:h-[500px]">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                     <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase rounded mb-2">
                       {service.duration}
                     </span>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <h2 className="text-4xl font-black text-white mb-4">{service.title}</h2>
                  <p className="text-slate-400 text-lg leading-relaxed border-l-4 border-indigo-500 pl-4">
                    {service.description}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800">
                    <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="text-cyan-400 h-5 w-5" /> Key Benefits
                    </h3>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start">
                          <span className="mr-2 text-indigo-500">•</span> {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                      <h3 className="text-white font-bold mb-1 flex items-center gap-2 text-sm">
                        <Users className="text-indigo-400 h-4 w-4" /> Who Should Join
                      </h3>
                      <p className="text-slate-400 text-sm">{service.audience}</p>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                      <h3 className="text-white font-bold mb-1 flex items-center gap-2 text-sm">
                        <DollarSign className="text-indigo-400 h-4 w-4" /> Pricing
                      </h3>
                      <p className="text-slate-400 text-sm">{service.pricing}</p>
                    </div>
                  </div>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-3">
                  <h3 className="text-white font-bold flex items-center gap-2">
                    <HelpCircle className="text-slate-500 h-5 w-5" /> FAQ
                  </h3>
                  {service.faqs.map((faq, i) => {
                    const faqId = `${service.id}-${i}`;
                    const isOpen = openFaq === faqId;
                    return (
                      <div key={i} className="border border-slate-800 rounded-lg overflow-hidden bg-slate-900/30">
                        <button 
                          onClick={() => toggleFaq(faqId)}
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors"
                        >
                          <span className="text-sm font-medium text-slate-200">{faq.question}</span>
                          {isOpen ? <ChevronUp className="h-4 w-4 text-indigo-400" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="p-4 pt-0 text-sm text-slate-400 border-t border-slate-800/50 bg-slate-900/50">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <a 
                  href="#free-trial" 
                  onClick={handleConsultationClick}
                  className="inline-flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                >
                  Book a Consultation <ArrowRight className="h-4 w-4" />
                </a>
              </div>

            </div>
          ))}
        </div>
      </section>
      
      {/* Call to Action Footer */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Not sure what's right for you?</h2>
          <p className="text-indigo-200 mb-8">Get a free fitness assessment with one of our expert trainers to define your path.</p>
          <a href="#contact" onClick={() => navigate('contact')} className="inline-block bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;