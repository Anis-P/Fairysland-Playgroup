import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Baby, GraduationCap, Home, CheckCircle2 } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      id: 'playgroup',
      title: 'Playgroup',
      age: '1.5 - 2.5 Years',
      icon: <Baby size={40} className="text-primary" />,
      color: 'bg-soft-pink',
      borderColor: 'border-primary/20',
      description: 'Our playgroup program focus on developing social skills and sensory exploration.',
      features: ['Social interaction', 'Sensory play', 'Motor skills', 'Storytelling']
    },
    {
      id: 'nursery',
      title: 'Nursery',
      age: '2.5 - 3.5 Years',
      icon: <GraduationCap size={40} className="text-sky" />,
      color: 'bg-soft-blue',
      borderColor: 'border-sky/20',
      description: 'A structured environment to prepare children for their formal schooling years.',
      features: ['Basic Literacy', 'Numeracy', 'Creative Arts', 'Rhymes & Music']
    },
    {
      id: 'daycare',
      title: 'Daycare',
      age: '1.5 - 8 Years',
      icon: <Home size={40} className="text-accent" />,
      color: 'bg-soft-yellow',
      borderColor: 'border-accent/20',
      description: 'A safe and nurturing second home for children of working parents.',
      features: ['Nutritious Meals', 'Nap Time', 'Homework Help', 'Evening Activities']
    }
  ];

  return (
    <div className="pt-24">
      <section className="py-20 bg-soft-blue">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Our Programs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer age-appropriate learning experiences designed to spark curiosity and joy.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 space-y-16">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={`grid lg:grid-cols-2 gap-12 items-center p-8 md:p-12 rounded-[3rem] ${prog.color} border-2 ${prog.borderColor}`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg mb-8">
                  {prog.icon}
                </div>
                <h2 className="text-4xl font-bold text-gray-800 mb-4">{prog.title}</h2>
                <p className="text-lg font-bold text-gray-500 mb-6">Age Group: {prog.age}</p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">{prog.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {prog.features.map(f => (
                    <div key={f} className="flex items-center gap-2 font-bold text-gray-700">
                      <CheckCircle2 size={20} className="text-green-500" />
                      {f}
                    </div>
                  ))}
                </div>
                <Link to={`/contact`} className="bg-white text-gray-800 px-8 py-4 rounded-full font-bold shadow-md hover:shadow-xl transition-all">
                  Inquire for Admission
                </Link>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <img 
                  src={prog.id === 'playgroup' ? '/images/kid-blocks.jpg' : prog.id === 'nursery' ? '/images/kid-painting.jpg' : '/images/daycare-room.jpg'} 
                  alt={prog.title} 
                  className="rounded-[2.5rem] shadow-xl w-full h-[400px] object-cover" 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Programs;
