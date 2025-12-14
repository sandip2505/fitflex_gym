import React from 'react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">PRIVACY <span className="text-indigo-500">POLICY</span></h1>
          <p className="text-slate-400">Last Updated: October 2023</p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-invert prose-indigo max-w-none space-y-12">
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Shield className="text-indigo-500 h-6 w-6" /> 1. Introduction
            </h3>
            <p className="text-slate-400 leading-relaxed">
              At FitFlex Gym, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or become a member and tell you about your privacy rights and how the law protects you.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Eye className="text-indigo-500 h-6 w-6" /> 2. Information We Collect
            </h3>
            <p className="text-slate-400 mb-4">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li><strong className="text-white">Identity Data:</strong> includes first name, last name, username or similar identifier, marital status, title, date of birth and gender.</li>
              <li><strong className="text-white">Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
              <li><strong className="text-white">Financial Data:</strong> includes bank account and payment card details.</li>
              <li><strong className="text-white">Transaction Data:</strong> includes details about payments to and from you and other details of products and services you have purchased from us.</li>
              <li><strong className="text-white">Health Data:</strong> includes information about your physical health or condition that you voluntarily provide to us for safety and training purposes.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FileText className="text-indigo-500 h-6 w-6" /> 3. How We Use Your Data
            </h3>
            <p className="text-slate-400 mb-4">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>To register you as a new customer/member.</li>
              <li>To process and deliver your membership services including managing payments, fees and charges.</li>
              <li>To manage our relationship with you which will include notifying you about changes to our terms or privacy policy.</li>
              <li>To use data analytics to improve our website, services, marketing, customer relationships and experiences.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Lock className="text-indigo-500 h-6 w-6" /> 4. Data Security
            </h3>
            <p className="text-slate-400 leading-relaxed">
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mt-8">
            <h4 className="text-white font-bold mb-2">Contact Us</h4>
            <p className="text-slate-400 text-sm">
              If you have any questions about this privacy policy or our privacy practices, please contact us at: <br/>
              <span className="text-indigo-400">privacy@fitflex.gym</span>
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;