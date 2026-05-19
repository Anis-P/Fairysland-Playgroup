import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter, ChevronRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 border-t border-soft-pink relative overflow-hidden">
      {/* Wave divider at top of footer */}
      <div className="absolute top-0 left-0 w-full rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="fill-soft-blue h-12 w-full">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Heart fill="currentColor" size={20} />
              </div>
              <span className="text-2xl font-display font-bold text-primary">Fairysland</span>
            </Link>
            <p className="text-gray-600 leading-relaxed">
              A premium playgroup, nursery, and daycare center dedicated to providing a nurturing environment for your child's growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-soft-blue text-sky rounded-full flex items-center justify-center hover:bg-sky hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-soft-pink text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-soft-yellow text-accent rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-gray-800 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Programs', 'Admissions', 'Activities', 'Gallery', 'FAQs'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-600 hover:text-primary flex items-center gap-2 group">
                    <ChevronRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xl font-bold text-gray-800 mb-6">Our Programs</h4>
            <ul className="space-y-4">
              {['Playgroup', 'Nursery', 'Daycare', 'After School Care', 'Summer Camp'].map((item) => (
                <li key={item}>
                  <Link to="/programs" className="text-gray-600 hover:text-primary flex items-center gap-2 group">
                    <ChevronRight size={16} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold text-gray-800 mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span className="text-gray-600">Fairysland Playgroup, [Your City/Area], India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <a href="tel:9870504780" className="text-gray-600 hover:text-primary">9870504780</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:info@fairysland.com" className="text-gray-600 hover:text-primary">info@fairysland.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Fairysland Playgroup Nursery and Daycare. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400">
            <Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-primary">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
