import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "The Importance of Play-Based Learning",
      excerpt: "Why play is the most important work of childhood and how it shapes their future.",
      date: "Oct 15, 2023",
      author: "Leena",
      image: "/images/kid-blocks.jpg"
    },
    {
      title: "Nurturing Creativity in Young Minds",
      excerpt: "Simple activities you can do at home to encourage your child's creative thinking.",
      date: "Nov 02, 2023",
      author: "Staff Team",
      image: "/images/kid-painting.jpg"
    },
    {
      title: "Transitioning to Preschool: A Parent's Guide",
      excerpt: "Tips to help your little one (and you!) prepare for the first day of school.",
      date: "Dec 10, 2023",
      author: "Leena",
      image: "/images/teacher-kids.jpg"
    }
  ];

  return (
    <div className="pt-24">
      <section className="bg-soft-blue py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-gray-800 mb-6">Our Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights, tips, and updates from the world of early childhood education.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post, i) => (
              <motion.article
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-gray-100"
              >
                <img src={post.image} alt={post.title} className="w-full h-64 object-cover" />
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1"><Calendar size={16} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={16} /> {post.author}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 leading-tight">{post.title}</h3>
                  <p className="text-gray-600 mb-6">{post.excerpt}</p>
                  <button className="flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all">
                    Read More <ArrowRight size={20} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
