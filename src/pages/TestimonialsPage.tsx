import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsPage = () => {
  const testimonials = [
    { name: "Priya Singh", role: "Mother of Kabir", text: "The environment at Fairysland is so welcoming. My son loves going to school every day!", rating: 5 },
    { name: "Rahul Mehta", role: "Father of Diya", text: "Best decision for my daughter's early years. The teachers are professional and caring.", rating: 5 },
    { name: "Sneha Reddy", role: "Mother of Ishaan", text: "Fairysland daycare is a blessing for working parents. Highly hygienic and safe.", rating: 5 },
    { name: "Amit Verma", role: "Father of Ananya", text: "The activities they conduct are very creative. My daughter has learned so much in just 6 months.", rating: 5 },
    { name: "Meera Iyer", role: "Mother of Advait", text: "We love the regular updates we get about our child. Very transparent and trustworthy.", rating: 5 },
    { name: "Karan Malhotra", role: "Father of Reet", text: "Excellent infrastructure and very friendly staff. Highly recommended!", rating: 5 },
  ];

  return (
    <div className="pt-24">
      <section className="bg-soft-pink py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Parent Stories</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from the families who are part of our journey.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-soft-pink relative"
              >
                <Quote className="absolute top-8 right-8 text-soft-pink" size={40} />
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="#ffcc33" className="text-accent" />)}
                </div>
                <p className="text-lg text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-soft-pink rounded-full flex items-center justify-center font-bold text-primary text-xl">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
