import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    { src: '/images/hero-kids.jpg', category: 'Playtime' },
    { src: '/images/kid-painting.jpg', category: 'Art & Craft' },
    { src: '/images/teacher-kids.jpg', category: 'Classroom' },
    { src: '/images/kid-blocks.jpg', category: 'Activities' },
    { src: '/images/kid-reading.jpg', category: 'Library' },
    { src: '/images/kids-playground.jpg', category: 'Outdoor' },
    { src: '/images/kids-festival.jpg', category: 'Events' },
    { src: '/images/daycare-room.jpg', category: 'Daycare' },
  ];

  return (
    <div className="pt-24 pb-20">
      <section className="py-20 bg-soft-pink">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Our Happy Moments</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take a peek into the daily life and special events at Fairysland.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((img, i) => (
              <motion.div
                key={i}
                layoutId={`img-${i}`}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImg(img.src)}
                className="relative group cursor-pointer overflow-hidden rounded-3xl shadow-lg"
              >
                <img src={img.src} alt={img.category} className="w-full object-cover" />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-primary px-4 py-2 rounded-full font-bold shadow-lg">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          >
            <button className="absolute top-10 right-10 text-white hover:text-primary transition-colors">
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selectedImg}
              className="max-w-full max-h-full rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
