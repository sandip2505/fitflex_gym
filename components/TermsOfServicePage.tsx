import React from 'react';
import { Gavel, AlertTriangle, UserCheck, Ban } from 'lucide-react';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">TERMS OF <span className="text-indigo-500">SERVICE</span></h1>
          <p className="text-slate-400">Last Updated: October 2023</p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Gavel className="text-indigo-500 h-6 w-6" /> 1. Acceptance of Terms
            </h3>
            <p className="text-slate-400 leading-relaxed border-l-4 border-indigo-600 pl-4 bg-indigo-900/10 p-4 rounded-r-lg">
              By accessing and using the FitFlex Gym website and facilities, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <UserCheck className="text-indigo-500 h-6 w-6" /> 2. Membership
            </h3>
            <ul className="list-decimal pl-6 space-y-4 text-slate-400">
              <li>
                <strong className="text-white block mb-1">Eligibility</strong>
                You must be at least 18 years of age to join. Minors aged 16-17 may join with written parental consent.
              </li>
              <li>
                <strong className="text-white block mb-1">Access Cards</strong>
                Membership cards are non-transferable. Sharing your access card with a non-member will result in immediate termination of membership.
              </li>
              <li>
                <strong className="text-white block mb-1">Cancellation</strong>
                Monthly memberships can be cancelled with 30 days written notice. Annual memberships are non-refundable except in cases of medical necessity or relocation 25 miles from the facility.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Ban className="text-indigo-500 h-6 w-6" /> 3. Code of Conduct
            </h3>
            <p className="text-slate-400 mb-4">To ensure a safe and comfortable environment for all members, the following behavior is strictly prohibited:</p>
            <div className="grid sm:grid-cols-2 gap-4">
               <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-400 text-sm">
                 • Harassment or intimidation of any kind.
               </div>
               <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-400 text-sm">
                 • Dropping weights excessively or damaging equipment.
               </div>
               <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-400 text-sm">
                 • Photography/Videography of other members without consent.
               </div>
               <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-400 text-sm">
                 • Selling personal training services or merchandise.
               </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <AlertTriangle className="text-indigo-500 h-6 w-6" /> 4. Liability Waiver
            </h3>
            <p className="text-slate-400 leading-relaxed">
              You acknowledge that participation in physical exercise involves inherent risks. By using our facilities, you voluntarily assume all risks associated with such participation and release FitFlex Gym, its owners, and employees from any liability for personal injury or property loss.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mt-8">
            <h4 className="text-white font-bold mb-2">Legal Contact</h4>
            <p className="text-slate-400 text-sm">
              All legal notices should be sent to: <br/>
              <span className="text-indigo-400">legal@fitflex.gym</span>
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TermsOfServicePage;