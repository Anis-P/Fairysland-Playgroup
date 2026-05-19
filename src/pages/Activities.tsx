import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Music, Dumbbell, Brain, Book, Users } from 'lucide-react';

const Activities = () => {
  const activities = [
    { icon: <Palette size={40} className="text-primary" />, title: "Art & Craft", desc: "Unleashing creativity through painting, clay modeling, and DIY crafts." },
    { icon: <Music size={40} className="text-sky" />, title: "Music & Dance", desc: "Rhythm and movement sessions to improve coordination and expression." },
    { icon: <Dumbbell size={40} className="text-accent" />, title: "Physical Play", desc: "Indoor and outdoor games to develop gross motor skills and stamina." },
    { icon: <Brain size={40} className="text-mint" />, title: "Puzzles & Games", desc: "Cognitive development through age-appropriate logical games." },
    { icon: <Book size={40} className="text-purple-400" />, title: "Storytelling", desc: "Enhancing imagination and vocabulary through interactive stories." },
    { icon: <Users size={40} className="text-orange-400" />, title: "Social Events", desc: "Celebrating festivals and birthdays to build social bonds." },
  ];

  return (
    <div className="pt-24">
      <section className="bg-soft-blue py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Learning Through Play</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our diverse activities are designed to foster holistic development in every child.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((act, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-soft-blue hover:border-primary/20 transition-all"
              >
                <div className="w-20 h-20 bg-soft-blue/30 rounded-3xl flex items-center justify-center mb-8">
                  {act.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{act.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{act.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-soft-pink overflow-hidden">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-8">A Typical Day at Fairysland</h2>
            <div className="space-y-6">
              {[
                { time: "09:00 AM", task: "Welcome & Morning Circle" },
                { time: "09:30 AM", task: "Thematic Learning Session" },
                { time: "10:30 AM", task: "Healthy Snack Break" },
                { time: "11:00 AM", task: "Creative Arts / Physical Play" },
                { time: "12:00 PM", task: "Storytelling & Rhymes" },
                { time: "12:30 PM", task: "Departure / Lunch for Daycare" },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-center">
                  <div className="bg-white px-4 py-2 rounded-full font-bold text-primary shadow-sm whitespace-nowrap">
                    {item.time}
                  </div>
                  <div className="text-lg font-medium text-gray-700">{item.task}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="/images/kids-playground.jpg" className="rounded-[3rem] shadow-2xl" alt="Playground" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Activities;
