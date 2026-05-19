import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Heart, Sun, ShieldCheck, Users, BookOpen, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Cloud, WaveBottom, WaveTop } from '../components/Shapes';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 bg-gradient-to-br from-soft-blue via-white to-soft-pink">
        <Cloud className="top-20 left-[10%]" />
        <Cloud className="top-40 right-[15%]" />
        <Cloud className="bottom-20 left-[20%]" />
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full font-bold mb-4">
              10 Years of Excellence
            </span>
            <h1 className="text-5xl lg:text-7xl font-display font-black text-gray-800 leading-tight mb-6">
              A Place to <span className="text-primary">Learn</span>, <br />
              <span className="text-accent">Play</span> & <span className="text-sky">Grow</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Welcome to Fairysland, where every child's journey is filled with joy, creativity, and safe learning environment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-secondary transition-all transform hover:scale-105">
                Schedule a Visit
              </Link>
              <Link to="/programs" className="bg-white text-gray-800 px-8 py-4 rounded-full font-bold text-lg shadow-md border border-gray-100 hover:shadow-lg transition-all">
                Explore Programs
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
              <img src="/images/hero-kids.jpg" alt="Indian kids playing" className="w-full h-[500px] object-cover" />
            </div>
            {/* Animated elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-32 h-32 text-accent opacity-50"
            >
              <Sun size={128} fill="currentColor" />
            </motion.div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-4">
              <div className="w-12 h-12 bg-mint rounded-full flex items-center justify-center text-green-600">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="font-bold text-gray-800">100% Safe</p>
                <p className="text-sm text-gray-500">Environment</p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 w-full">
          <WaveBottom color="#fff0f5" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-soft-pink">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years Experience', value: '10+', icon: <Star className="text-accent" /> },
              { label: 'Happy Families', value: '500+', icon: <Heart className="text-primary" /> },
              { label: 'Expert Teachers', value: '25+', icon: <Users className="text-sky" /> },
              { label: 'Learning Programs', value: '4', icon: <BookOpen className="text-mint" /> },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <h3 className="text-4xl font-black text-gray-800 mb-2">{stat.value}</h3>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 bg-white relative">
        <WaveTop color="#fff0f5" />
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">Our Joyful Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Tailored learning experiences for every stage of your child's early development.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Playgroup', 
                age: '1.5 - 2.5 Years', 
                desc: 'Focusing on social skills and sensory exploration through play.',
                color: 'bg-soft-blue',
                textColor: 'text-sky',
                img: '/images/kid-blocks.jpg'
              },
              { 
                title: 'Nursery', 
                age: '2.5 - 3.5 Years', 
                desc: 'Building a strong foundation in literacy, numeracy, and creativity.',
                color: 'bg-soft-pink',
                textColor: 'text-primary',
                img: '/images/kid-painting.jpg'
              },
              { 
                title: 'Daycare', 
                age: '1.5 - 8 Years', 
                desc: 'A safe, loving home away from home with nutritious meals and fun.',
                color: 'bg-soft-yellow',
                textColor: 'text-accent',
                img: '/images/daycare-room.jpg'
              }
            ].map((program, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className={`${program.color} rounded-[2.5rem] overflow-hidden shadow-lg border border-white/50`}
              >
                <img src={program.img} alt={program.title} className="w-full h-64 object-cover" />
                <div className="p-8">
                  <span className={`font-bold ${program.textColor} mb-2 block`}>{program.age}</span>
                  <h3 className="text-2xl font-black text-gray-800 mb-4">{program.title}</h3>
                  <p className="text-gray-600 mb-6">{program.desc}</p>
                  <Link to={`/programs`} className="inline-flex items-center font-bold text-gray-800 hover:gap-2 transition-all">
                    Learn More <span className="ml-2">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safe Environment */}
      <section className="py-20 bg-soft-blue relative">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/teacher-kids.jpg" className="rounded-3xl shadow-lg h-64 w-full object-cover mt-8" alt="Teacher" />
              <img src="/images/kid-reading.jpg" className="rounded-3xl shadow-lg h-64 w-full object-cover" alt="Reading" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl font-black text-gray-800 mb-6">Safe & Nurturing Environment</h2>
            <p className="text-lg text-gray-600 mb-8">
              At Fairysland, safety is our top priority. We provide a space where children can explore with confidence.
            </p>
            <ul className="space-y-4">
              {[
                'CCTV Monitored Premises',
                'Child-Friendly Infrastructure',
                'Nutritious & Hygienic Meals',
                'Qualified & Loving Staff',
                'Emergency Medical Support'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-gray-700">
                  <div className="w-6 h-6 bg-mint rounded-full flex items-center justify-center text-green-600">
                    <ShieldCheck size={16} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-800 mb-4">What Parents Say</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
             {[
               { name: "Mrs. Sharma", text: "Fairysland has been a second home for my son. The teachers are incredibly patient and caring.", role: "Parent of Arjun" },
               { name: "Mr. Patel", text: "The growth I've seen in my daughter's social skills is amazing. Highly recommend their playgroup!", role: "Parent of Diya" }
             ].map((t, i) => (
               <div key={i} className="bg-soft-pink p-8 rounded-3xl relative">
                 <p className="text-lg italic text-gray-700 mb-6">"{t.text}"</p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-primary rounded-full" />
                   <div>
                     <p className="font-bold text-gray-800">{t.name}</p>
                     <p className="text-sm text-gray-500">{t.role}</p>
                   </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="bg-accent rounded-[3rem] p-12 text-center relative overflow-hidden">
            <Cloud className="top-10 left-10 opacity-30" />
            <Cloud className="bottom-10 right-10 opacity-30" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 relative z-10">Ready to Join Our Family?</h2>
            <p className="text-xl text-white/90 mb-10 max-w-xl mx-auto relative z-10">
              Admissions are open for the new session. Limited seats available for Playgroup and Nursery.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link to="/contact" className="bg-white text-accent px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all">
                Enquire Now
              </Link>
              <a href="tel:9870504780" className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-accent transition-all">
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
