import React, { useState } from 'react';
import { X, CheckCircle2, Loader2, Calendar, AlertCircle } from 'lucide-react';

const TimetablePage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<{name: string, time: string, day: string} | null>(null);
  const [bookingState, setBookingState] = useState<'idle' | 'loading' | 'success'>('idle');
  
  // Form State
  const [formData, setFormData] = useState({ name: '', memberId: '' });
  const [formErrors, setFormErrors] = useState({ name: '' });

  const schedule = [
    { time: '06:00 AM', mon: 'CrossFit', tue: 'Yoga', wed: 'CrossFit', thu: 'Yoga', fri: 'CrossFit', sat: 'Open Gym', sun: 'Rest' },
    { time: '07:30 AM', mon: 'HIIT', tue: 'Spinning', wed: 'HIIT', thu: 'Spinning', fri: 'HIIT', sat: 'Team WOD', sun: 'Rest' },
    { time: '09:00 AM', mon: 'Strength', tue: 'Pilates', wed: 'Strength', thu: 'Pilates', fri: 'Strength', sat: 'Yoga', sun: 'Recovery' },
    { time: '05:00 PM', mon: 'Boxing', tue: 'Zumba', wed: 'Boxing', thu: 'Zumba', fri: 'Boxing', sat: 'Open Gym', sun: 'Rest' },
    { time: '06:30 PM', mon: 'Powerlifting', tue: 'CrossFit', wed: 'Powerlifting', thu: 'CrossFit', fri: 'Powerlifting', sat: '-', sun: '-' },
    { time: '08:00 PM', mon: 'Yoga', tue: 'HIIT', wed: 'Yoga', thu: 'HIIT', fri: 'Meditation', sat: '-', sun: '-' },
  ];

  const handleClassClick = (day: string, time: string, name: string) => {
    if (name === '-' || name === 'Rest' || name === 'Recovery') return;
    
    setSelectedClass({ day, time, name });
    setBookingState('idle');
    setFormData({ name: '', memberId: '' });
    setFormErrors({ name: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setBookingState('idle');
  };

  const validate = () => {
    let isValid = true;
    if (!formData.name.trim()) {
      setFormErrors({ name: 'Name is required to book a spot' });
      isValid = false;
    } else {
      setFormErrors({ name: '' });
    }
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setBookingState('loading');
      setTimeout(() => {
        setBookingState('success');
      }, 1500);
    }
  };

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <section className="relative py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-white mb-6">CLASS <span className="text-indigo-500">TIMETABLE</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">Find your fit. Click on any class to book your spot immediately.</p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-8 gap-1 bg-slate-900 border border-slate-800 rounded-t-xl overflow-hidden">
             <div className="p-4 bg-slate-800 text-slate-400 font-bold text-sm uppercase tracking-wider text-center">Time</div>
             {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
               <div key={day} className="p-4 bg-indigo-900/20 text-indigo-400 font-bold text-center uppercase">{day}</div>
             ))}
          </div>
          <div className="border-x border-b border-slate-800 rounded-b-xl bg-slate-900/50">
            {schedule.map((slot, idx) => (
              <div key={idx} className="grid grid-cols-8 gap-px bg-slate-800/50">
                <div className="bg-slate-900 p-4 text-sm font-mono text-slate-400 flex items-center justify-center border-b border-slate-800/50">
                  {slot.time}
                </div>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                  const dayKey = day.toLowerCase() as keyof typeof slot;
                  const cls = slot[dayKey] as string;
                  const isBookable = cls !== '-' && cls !== 'Rest' && cls !== 'Recovery';

                  return (
                    <div 
                      key={i} 
                      onClick={() => handleClassClick(day, slot.time, cls)}
                      className={`bg-slate-950 p-4 flex flex-col items-center justify-center min-h-[80px] border-b border-slate-800/50 transition-all duration-200 ${
                        isBookable ? 'hover:bg-indigo-900/20 cursor-pointer group hover:scale-[1.02] hover:shadow-lg z-0 hover:z-10' : 'cursor-default opacity-50'
                      }`}
                    >
                      {isBookable ? (
                        <>
                          <span className="font-bold text-white group-hover:text-indigo-400 transition-colors text-center">{cls}</span>
                          <span className="text-xs text-indigo-500/0 group-hover:text-indigo-500 mt-1 font-bold uppercase tracking-wider transition-colors">Book Now</span>
                        </>
                      ) : (
                        <span className="text-slate-600 text-sm">{cls}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Booking Modal */}
      {isModalOpen && selectedClass && (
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
                  <h3 className="text-2xl font-bold text-white mb-2">Class Booked!</h3>
                  <p className="text-slate-400 mb-8">
                    You are confirmed for <span className="text-indigo-400 font-bold">{selectedClass.name}</span> on {selectedClass.day} at {selectedClass.time}.
                  </p>
                  <button onClick={closeModal} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors">
                    Done
                  </button>
                </div>
             ) : (
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-indigo-600 p-3 rounded-xl">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Book Class</h3>
                      <p className="text-slate-400 text-sm">{selectedClass.day} • {selectedClass.time}</p>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 mb-6">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Selected Class</span>
                    <p className="text-lg font-bold text-white mt-1">{selectedClass.name}</p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Your Name</label>
                      <input 
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({...formData, name: e.target.value});
                          if (formErrors.name) setFormErrors({name: ''});
                        }}
                        className={`w-full bg-slate-950 border ${formErrors.name ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500`} 
                        placeholder="Enter full name" 
                      />
                      {formErrors.name && <p className="text-red-400 text-xs mt-1 flex items-center"><AlertCircle className="h-3 w-3 mr-1" /> {formErrors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-300 mb-1">Member ID (Optional)</label>
                      <input 
                        type="text" 
                        value={formData.memberId}
                        onChange={(e) => setFormData({...formData, memberId: e.target.value})}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" 
                        placeholder="e.g. FF-12345" 
                      />
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={bookingState === 'loading'}
                      className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {bookingState === 'loading' ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> Booking...
                        </>
                      ) : (
                        <>Confirm Spot</>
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

export default TimetablePage;