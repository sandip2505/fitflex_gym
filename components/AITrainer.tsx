import React, { useState, useRef } from 'react';
import { generateWorkoutPlan } from '../services/geminiService';
import { UserPreferences, GeneratedPlan } from '../types';
import { BrainCircuit, Loader2, CheckCircle2, ChevronDown, ChevronUp, Download, RefreshCw, Utensils, Dumbbell, Flame, Droplet, Apple, Calendar, FileDown, AlertCircle, AlertTriangle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const AITrainer: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    fitnessLevel: 'Intermediate',
    goal: 'Muscle Gain',
    daysPerWeek: 4,
    equipment: 'Full Gym',
    dietType: 'Standard'
  });
  
  const [generatedData, setGeneratedData] = useState<GeneratedPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'workout' | 'diet'>('workout');

  // Ref for the hidden printable content
  const printRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setGeneratedData(null);
    setActiveTab('workout');

    try {
      const result = await generateWorkoutPlan(preferences);
      
      // Basic validation to ensure we didn't get a hallucinated empty object
      if (!result || !result.workout || !result.diet) {
        throw new Error("The AI returned an incomplete plan. Please try again.");
      }

      setGeneratedData(result);
      // Auto expand the first day
      if (result.workout.schedule.length > 0) {
        setExpandedDay(result.workout.schedule[0].day);
      }
    } catch (err: any) {
      console.error("AI Generation Error:", err);
      
      let errorMessage = 'Failed to generate plan. Please check your connection and try again.';
      
      // Attempt to derive a more specific message
      if (err instanceof Error) {
        if (err.message.includes('Safety') || err.message.includes('blocked')) {
          errorMessage = 'The request was flagged by safety filters. Please adjust your inputs (e.g., ensure goal is fitness-related) and try again.';
        } else if (err.message.includes('JSON')) {
          errorMessage = 'We received malformed data from the AI. This happens occasionally. Please try again.';
        } else if (err.message.includes('503') || err.message.includes('Overloaded')) {
          errorMessage = 'The AI service is currently experiencing high traffic. Please wait a moment and try again.';
        } else if (err.message.includes('incomplete')) {
           errorMessage = err.message;
        }
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const toggleDay = (day: string) => {
    setExpandedDay(expandedDay === day ? null : day);
  };

  const handleDownloadPDF = async () => {
    if (!printRef.current || !generatedData) return;

    setPdfLoading(true);
    try {
      // Small delay to ensure render
      await new Promise(resolve => setTimeout(resolve, 100));

      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better resolution
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      
      // Calculate height to fit width
      const imgProps = pdf.getImageProperties(imgData);
      const pdfImgHeight = (imgProps.height * pdfWidth) / imgProps.width;

      const pageHeight = pdfHeight;
      let heightLeft = pdfImgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfImgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - pdfImgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfImgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`FitFlex_Plan_${preferences.goal.replace(' ', '_')}.pdf`);
    } catch (err) {
      console.error("PDF Generation failed", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  };

  const dietOptions = ['Standard', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Pescatarian'];

  return (
    <section id="ai-trainer" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Input Section */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6">
              <BrainCircuit className="text-indigo-500 h-8 w-8" />
              <h2 className="text-3xl font-bold text-white">Gemini AI Coach</h2>
            </div>
            <p className="text-slate-400 mb-8 text-lg">
              Unlock your potential with a hyper-personalized workout AND diet plan generated by Google's latest AI model. Tailored to your goals, level, gear, and taste.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Primary Goal</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Weight Loss', 'Muscle Gain', 'Endurance', 'Strength'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setPreferences({ ...preferences, goal: g as any })}
                      className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all border ${
                        preferences.goal === g 
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20' 
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Fitness Level</label>
                  <select 
                    value={preferences.fitnessLevel}
                    onChange={(e) => setPreferences({...preferences, fitnessLevel: e.target.value as any})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Days Per Week</label>
                  <select 
                    value={preferences.daysPerWeek}
                    onChange={(e) => setPreferences({...preferences, daysPerWeek: Number(e.target.value)})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    {[2, 3, 4, 5, 6].map(d => <option key={d} value={d}>{d} Days</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Available Equipment</label>
                  <select 
                    value={preferences.equipment}
                    onChange={(e) => setPreferences({...preferences, equipment: e.target.value as any})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    <option>Full Gym</option>
                    <option>Dumbbells Only</option>
                    <option>Bodyweight</option>
                  </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Diet Preference</label>
                   <select 
                    value={preferences.dietType}
                    onChange={(e) => setPreferences({...preferences, dietType: e.target.value as any})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    {dietOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-lg shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    Generating Plan...
                  </>
                ) : (
                  <>
                    <BrainCircuit className="h-5 w-5" />
                    Generate Workout & Diet
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Section */}
          <div className="relative">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl flex flex-col items-center text-center animate-fade-in mb-6">
                <AlertCircle className="h-10 w-10 mb-2" />
                <h4 className="text-white font-bold text-lg mb-1">Generation Failed</h4>
                <p className="mb-4 text-sm">{error}</p>
                <button 
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold text-sm transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" /> Try Again
                </button>
              </div>
            )}

            {!generatedData && !loading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-800 rounded-3xl min-h-[400px]">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <BrainCircuit className="h-10 w-10 text-slate-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-300 mb-2">Ready to Transform?</h3>
                <p className="text-slate-500 max-w-sm">Configure your preferences on the left and let our AI design your perfect routine and meal plan.</p>
              </div>
            )}
            
            {loading && (
               <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-slate-800 bg-slate-900/50 rounded-3xl min-h-[400px]">
                  <Loader2 className="h-16 w-16 text-indigo-500 animate-spin mb-6" />
                  <h3 className="text-xl font-bold text-white mb-2">Designing Your Plan</h3>
                  <p className="text-slate-400">Analyzing 1M+ workout combinations...</p>
               </div>
            )}

            {generatedData && (
              <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
                {/* Result Header */}
                <div className="p-6 md:p-8 border-b border-slate-800 bg-slate-900/50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{generatedData.workout.planName}</h3>
                      <p className="text-slate-400 text-sm">{generatedData.workout.description}</p>
                    </div>
                    <button 
                      onClick={() => setGeneratedData(null)} 
                      className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                      title="Reset"
                    >
                      <RefreshCw className="h-5 w-5" />
                    </button>
                  </div>
                  
                  {/* Tab Switcher */}
                  <div className="flex p-1 bg-slate-900 rounded-xl border border-slate-800 mt-6">
                    <button 
                      onClick={() => setActiveTab('workout')}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        activeTab === 'workout' 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Dumbbell className="h-4 w-4" /> Workout
                    </button>
                    <button 
                      onClick={() => setActiveTab('diet')}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        activeTab === 'diet' 
                        ? 'bg-emerald-600 text-white shadow-lg' 
                        : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Utensils className="h-4 w-4" /> Diet Plan
                    </button>
                  </div>
                </div>

                <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
                  
                  {/* WORKOUT VIEW */}
                  {activeTab === 'workout' && (
                    <div className="p-4 md:p-6 space-y-3">
                      {generatedData.workout.schedule.map((day, idx) => (
                        <div key={idx} className="border border-slate-800 rounded-xl bg-slate-900/30 overflow-hidden">
                          <button 
                            onClick={() => toggleDay(day.day)}
                            className="w-full flex items-center justify-between p-4 hover:bg-slate-800/50 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${expandedDay === day.day ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                                {idx + 1}
                              </div>
                              <div className="text-left">
                                <h4 className={`font-bold ${expandedDay === day.day ? 'text-white' : 'text-slate-300'}`}>{day.day}</h4>
                                <p className="text-xs text-slate-500 uppercase tracking-wide">{day.focus}</p>
                              </div>
                            </div>
                            {expandedDay === day.day ? <ChevronUp className="text-indigo-400" /> : <ChevronDown className="text-slate-600" />}
                          </button>
                          
                          {expandedDay === day.day && (
                            <div className="border-t border-slate-800 p-4">
                              <div className="space-y-3">
                                {day.exercises.map((ex, i) => (
                                  <div key={i} className="flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800/50">
                                    <div>
                                      <p className="font-medium text-white">{ex.name}</p>
                                      <div className="flex gap-3 mt-1 text-xs text-slate-400">
                                        <span className="flex items-center gap-1"><span className="text-indigo-400 font-bold">{ex.sets}</span> Sets</span>
                                        <span className="flex items-center gap-1"><span className="text-indigo-400 font-bold">{ex.reps}</span> Reps</span>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <span className="text-xs text-slate-500 block mb-1">Rest</span>
                                      <span className="text-sm font-mono text-cyan-400">{ex.rest}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* DIET VIEW */}
                  {activeTab === 'diet' && (
                    <div className="p-4 md:p-6 space-y-6">
                      {/* Macro Summary */}
                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col items-center text-center">
                            <Flame className="h-6 w-6 text-orange-500 mb-2" />
                            <span className="text-2xl font-black text-white">{generatedData.diet.dailyCalories}</span>
                            <span className="text-xs text-slate-500 font-bold uppercase">Daily Calories</span>
                         </div>
                         <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col items-center text-center">
                            <Droplet className="h-6 w-6 text-cyan-500 mb-2" />
                            <span className="text-lg font-bold text-white">{generatedData.diet.hydrationGoal}</span>
                            <span className="text-xs text-slate-500 font-bold uppercase">Hydration</span>
                         </div>
                      </div>

                      <div className="bg-emerald-900/10 border border-emerald-500/20 p-4 rounded-xl text-center">
                        <span className="text-xs text-emerald-400 font-bold uppercase block mb-1">Target Macros</span>
                        <p className="text-white font-medium">{generatedData.diet.macroSplit}</p>
                      </div>

                      {/* Meals List */}
                      <div className="space-y-4">
                        <h4 className="text-white font-bold flex items-center gap-2">
                           <Apple className="h-4 w-4 text-emerald-500" /> Sample Meal Plan
                        </h4>
                        {generatedData.diet.meals.map((meal, index) => (
                           <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                              <div className="flex justify-between items-start mb-2">
                                 <div>
                                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wide block mb-1">{meal.type}</span>
                                    <h5 className="text-white font-bold text-lg">{meal.name}</h5>
                                 </div>
                                 <span className="text-sm font-bold text-white bg-slate-800 px-2 py-1 rounded">{meal.calories} kcal</span>
                              </div>
                              <p className="text-slate-400 text-sm mb-3">{meal.description}</p>
                              <div className="flex gap-3 text-xs border-t border-slate-800 pt-3">
                                 <span className="text-slate-500"><strong className="text-slate-300">P:</strong> {meal.protein}</span>
                                 <span className="text-slate-500"><strong className="text-slate-300">C:</strong> {meal.carbs}</span>
                                 <span className="text-slate-500"><strong className="text-slate-300">F:</strong> {meal.fats}</span>
                              </div>
                           </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
                
                <div className="p-4 bg-slate-900 border-t border-slate-800 text-center">
                   <button 
                     onClick={handleDownloadPDF}
                     disabled={pdfLoading}
                     className="inline-flex items-center px-6 py-3 bg-white text-indigo-900 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors disabled:opacity-70 shadow-lg"
                   >
                     {pdfLoading ? (
                       <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating PDF...</>
                     ) : (
                       <><FileDown className="h-4 w-4 mr-2" /> Download Full Plan as PDF</>
                     )}
                   </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hidden PDF Container */}
      {generatedData && (
        <div className="fixed left-[-9999px] top-0">
          <div 
             ref={printRef}
             className="w-[794px] min-h-[1123px] bg-white text-slate-900 p-12 font-sans"
          >
             {/* Header */}
             <div className="flex justify-between items-center border-b-2 border-indigo-600 pb-6 mb-8">
                <div>
                   <h1 className="text-4xl font-black text-indigo-900 mb-1">FITFLEX</h1>
                   <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">Personalized AI Fitness Plan</p>
                </div>
                <div className="text-right">
                   <p className="text-sm text-slate-500">Generated on</p>
                   <p className="font-bold text-slate-900">{new Date().toLocaleDateString()}</p>
                </div>
             </div>

             {/* Profile Summary */}
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
               <h2 className="text-lg font-bold text-indigo-900 mb-4 border-b border-slate-200 pb-2">Profile Summary</h2>
               <div className="grid grid-cols-4 gap-4">
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block">Goal</span>
                    <span className="font-bold text-slate-900">{preferences.goal}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block">Level</span>
                    <span className="font-bold text-slate-900">{preferences.fitnessLevel}</span>
                  </div>
                   <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block">Equipment</span>
                    <span className="font-bold text-slate-900">{preferences.equipment}</span>
                  </div>
                   <div>
                    <span className="text-xs text-slate-500 uppercase font-bold block">Diet</span>
                    <span className="font-bold text-slate-900">{preferences.dietType}</span>
                  </div>
               </div>
             </div>

             {/* Workout Section */}
             <div className="mb-10">
               <h2 className="text-2xl font-black text-indigo-900 mb-2">Weekly Workout Schedule</h2>
               <p className="text-slate-600 mb-6">{generatedData.workout.description}</p>
               
               <div className="space-y-6">
                 {generatedData.workout.schedule.map((day, idx) => (
                   <div key={idx} className="border border-slate-300 rounded-lg overflow-hidden break-inside-avoid">
                      <div className="bg-indigo-50 p-3 border-b border-slate-300 flex justify-between items-center">
                        <span className="font-bold text-indigo-900">{day.day}</span>
                        <span className="text-xs font-bold text-indigo-600 uppercase bg-white px-2 py-1 rounded border border-indigo-100">{day.focus}</span>
                      </div>
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                           <tr>
                             <th className="text-left p-3 font-semibold">Exercise</th>
                             <th className="text-center p-3 font-semibold w-20">Sets</th>
                             <th className="text-center p-3 font-semibold w-20">Reps</th>
                             <th className="text-right p-3 font-semibold w-24">Rest</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {day.exercises.map((ex, i) => (
                             <tr key={i}>
                               <td className="p-3 font-medium text-slate-900">{ex.name}</td>
                               <td className="p-3 text-center text-slate-700">{ex.sets}</td>
                               <td className="p-3 text-center text-slate-700">{ex.reps}</td>
                               <td className="p-3 text-right text-slate-500 font-mono">{ex.rest}</td>
                             </tr>
                          ))}
                        </tbody>
                      </table>
                   </div>
                 ))}
               </div>
             </div>

             {/* Diet Section */}
             <div className="mb-8 break-inside-avoid">
                <h2 className="text-2xl font-black text-emerald-900 mb-2">Nutrition Plan</h2>
                <div className="grid grid-cols-3 gap-4 mb-6">
                   <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 text-center">
                      <span className="text-2xl font-bold text-emerald-700 block">{generatedData.diet.dailyCalories}</span>
                      <span className="text-xs font-bold text-emerald-900/50 uppercase">Calories</span>
                   </div>
                   <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 text-center col-span-2 flex flex-col justify-center">
                      <span className="font-bold text-emerald-900 block">{generatedData.diet.macroSplit}</span>
                      <span className="text-xs font-bold text-emerald-900/50 uppercase">Macro Targets</span>
                   </div>
                </div>

                <div className="space-y-4">
                   {generatedData.diet.meals.map((meal, idx) => (
                     <div key={idx} className="flex border border-slate-200 rounded-lg overflow-hidden">
                        <div className="w-32 bg-slate-50 p-4 flex items-center justify-center border-r border-slate-200 font-bold text-slate-500 text-sm uppercase">
                           {meal.type}
                        </div>
                        <div className="p-4 flex-1">
                           <div className="flex justify-between mb-1">
                              <span className="font-bold text-slate-900">{meal.name}</span>
                              <span className="font-bold text-emerald-600">{meal.calories} kcal</span>
                           </div>
                           <p className="text-sm text-slate-500 mb-2">{meal.description}</p>
                           <div className="text-xs text-slate-400 font-mono">
                              P: {meal.protein} | C: {meal.carbs} | F: {meal.fats}
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Footer */}
             <div className="mt-12 pt-6 border-t border-slate-200 text-center">
                <p className="text-slate-400 text-xs">
                  This plan is generated by FitFlex AI. Please consult a physician before starting any new exercise or nutrition program.
                </p>
                <p className="text-indigo-600 font-bold mt-2">www.fitflex.gym</p>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AITrainer;