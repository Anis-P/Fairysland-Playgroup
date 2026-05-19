import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Award, Users, BookOpen, Clock } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-soft-pink py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-gray-800 mb-6"
          >
            About Fairysland
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Providing a magical learning journey for children since 2014.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img src="/images/teacher-kids.jpg" alt="Our classroom" className="rounded-[3rem] shadow-2xl" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story & Vision</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded by <strong>Leena</strong>, Fairysland was born out of a passion for early childhood education and a desire to create a space where children feel as safe and loved as they do at home.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over 10 years of experience, we have developed a unique curriculum that blends play-based learning with structured academic foundations, ensuring every child reaches their full potential.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-soft-blue p-6 rounded-3xl">
                <h4 className="font-bold text-sky mb-2">Our Mission</h4>
                <p className="text-sm text-gray-600">To nurture young minds with love, care, and quality education.</p>
              </div>
              <div className="bg-soft-yellow p-6 rounded-3xl">
                <h4 className="font-bold text-accent mb-2">Our Vision</h4>
                <p className="text-sm text-gray-600">To be the most trusted name in early childhood development.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-soft-blue">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Why Parents Trust Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Shield className="text-primary" />, title: "Safety First", desc: "CCTV surveillance and strict visitor policies ensure total peace of mind." },
              { icon: <Heart className="text-secondary" />, title: "Loving Care", desc: "Our staff are trained to provide emotional support and gentle guidance." },
              { icon: <Award className="text-accent" />, title: "Expert Faculty", desc: "Teachers with specialized training in early childhood education." },
              { icon: <BookOpen className="text-sky" />, title: "Modern Curriculum", desc: "A blend of Montessori and traditional play-way methods." },
              { icon: <Users className="text-mint" />, title: "Small Batches", desc: "Personalized attention with low student-to-teacher ratios." },
              { icon: <Clock className="text-purple-400" />, title: "Flexible Timings", desc: "Daycare options that suit the needs of working parents." },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-white"
              >
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
