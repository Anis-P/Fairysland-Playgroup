import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQs = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  const faqs = [
    { q: "What is the age criteria for Playgroup?", a: "Children between 1.5 to 2.5 years are eligible for our Playgroup program." },
    { q: "What are the school timings?", a: "Our Playgroup and Nursery programs run from 9:00 AM to 12:30 PM. Daycare facilities are available from 8:30 AM to 6:30 PM." },
    { q: "Do you provide meals in daycare?", a: "Yes, we provide fresh, nutritious, and hygienic vegetarian meals prepared in our own kitchen." },
    { q: "What is the teacher-to-child ratio?", a: "We maintain a low ratio of 1:10 to ensure personalized attention for every child." },
    { q: "Is transport facility available?", a: "Yes, we offer safe and GPS-tracked transport facilities within a specific radius of the school." },
    { q: "How do you handle medical emergencies?", a: "We have a first-aid kit on-site, and all our staff are trained in basic first-aid. We also have a tie-up with a nearby hospital for emergencies." },
  ];

  return (
    <div className="pt-24">
      <section className="bg-soft-yellow py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Fairysland.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-2 border-soft-yellow rounded-3xl overflow-hidden">
                <button
                  onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-soft-yellow/10 transition-colors"
                >
                  <span className="text-xl font-bold text-gray-800">{faq.q}</span>
                  {activeIdx === i ? <Minus className="text-accent" /> : <Plus className="text-accent" />}
                </button>
                <AnimatePresence>
                  {activeIdx === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-lg text-gray-600 border-t border-soft-yellow pt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQs;
