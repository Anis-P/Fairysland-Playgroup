import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ClipboardCheck, Calendar, Info } from 'lucide-react';

const Admissions = () => {
  return (
    <div className="pt-24">
      <section className="bg-soft-yellow py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Join Fairysland</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The first step towards a bright future for your little one.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 mb-20">
            {[
              { icon: <FileText className="text-primary" />, title: "1. Inquiry", desc: "Fill out the inquiry form or visit our campus for a tour." },
              { icon: <ClipboardCheck className="text-sky" />, title: "2. Interaction", desc: "A friendly session with the child and parents to understand needs." },
              { icon: <Calendar className="text-accent" />, title: "3. Registration", desc: "Complete the documentation and secure your child's spot." },
            ].map((step, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-3xl shadow-lg border border-soft-yellow">
                <div className="w-16 h-16 bg-soft-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 bg-soft-blue">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Required Documents</h2>
                <ul className="space-y-6">
                  {[
                    'Birth Certificate Copy',
                    '4 Passport Size Photos of Child',
                    'Address Proof (Aadhar/Voter ID)',
                    'Immunization Record Copy',
                    'Transfer Certificate (if applicable)',
                    'Parent ID Proofs'
                  ].map((doc, i) => (
                    <li key={i} className="flex items-center gap-4 text-lg font-medium text-gray-700">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sky shadow-sm">
                        {i + 1}
                      </div>
                      {doc}
                    </li>
                  ))}
                </ul>
                <div className="mt-12 p-6 bg-white/50 rounded-2xl border border-white">
                  <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <Info size={20} className="text-sky" /> School Timings
                  </h4>
                  <p className="text-gray-600">Playgroup & Nursery: 9:00 AM - 12:30 PM</p>
                  <p className="text-gray-600">Daycare: 8:30 AM - 6:30 PM</p>
                </div>
              </div>
              <div className="p-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Admission Inquiry</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Parent Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Child's Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" required />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Child's Age</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Program Interested</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none">
                        <option>Playgroup</option>
                        <option>Nursery</option>
                        <option>Daycare</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary outline-none"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-secondary transition-all">
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
