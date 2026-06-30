import React, { useState } from 'react';
import { Mail, Check, Send, Phone, MapPin, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== '' && email.includes('@')) {
      setSubsubscribed(true);
      setEmail('');
      setTimeout(() => {
        setSubsubscribed(false);
      }, 5000);
    }
  };

  return (
    <footer id="main-footer" className="bg-black text-gray-400 text-xs md:text-sm pt-16 pb-8 border-t border-white/5 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Main Grid Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Column 1: Resource */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs md:text-sm">
              Resource
            </h4>
            <ul className="space-y-2">
              {['About', 'Blockbuster', 'Contact Us', 'Forums', 'ON Movie Indonesia', 'Blog', 'Help Center'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-red-500 hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Legal */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs md:text-sm">
              Legal
            </h4>
            <ul className="space-y-2">
              {['Terms of Use', 'Privacy Policy', 'Security', 'Ad Choices', 'Cookie Preferences', 'Corporate Info'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-red-500 hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Account */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs md:text-sm">
              Account
            </h4>
            <ul className="space-y-2">
              {['My Account', 'Watchlist', 'Collections', 'User Guide', 'Redeem Gift Cards', 'Ways to Watch'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-red-500 hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: NewsLetter Sign Up */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs md:text-sm">
              NewsLetter
            </h4>
            <p className="text-gray-400 leading-relaxed font-light text-xs">
              Subscribe to our newsletter system now to get latest news from us Inspired By Pinterest.
            </p>

            {/* Form */}
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <AnimatePresence mode="wait">
                {!subscribed ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center bg-zinc-900 border border-white/10 focus-within:border-red-600 rounded-lg p-1"
                  >
                    <div className="pl-2 text-gray-500">
                      <Mail size={16} />
                    </div>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address"
                      className="bg-transparent text-white text-xs px-2.5 py-2 w-full outline-none placeholder-gray-600"
                    />
                    <button
                      id="subscribe-btn"
                      type="submit"
                      className="bg-[#E50914] hover:bg-red-700 text-white p-2 rounded-md transition-all shrink-0 cursor-pointer"
                      title="Subscribe"
                    >
                      <Send size={12} className="fill-current" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs"
                  >
                    <Check size={16} className="text-emerald-400 shrink-0" />
                    <span className="font-semibold uppercase tracking-wider">Subscribed successfully!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/5 w-full" />

        {/* Bottom Details Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          {/* Netflix IDN & Contact info columns */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-white font-black uppercase text-xs tracking-widest">
              <span>IDN Netflix Cambodia</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-500 text-[11px] md:text-xs">
              <span className="flex items-center space-x-1 hover:text-white transition-colors">
                <Phone size={11} className="text-red-600" />
                <span>Call us (+855) 12 345 678</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-white transition-colors">
                <MapPin size={11} className="text-red-600" />
                <span>Phnom Penh, Cambodia</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-white transition-colors">
                <Globe size={11} className="text-red-600" />
                <span>k-flix.id</span>
              </span>
            </div>
          </div>

          {/* Copyright attribution matching reference text exactly */}
          <div className="text-gray-500 text-[11px] md:text-xs md:text-right font-light">
            <p>©2024 visalstudio.i All Right Reserved.</p>
            <p className="text-[10px] text-gray-600 font-mono mt-0.5">Styled & Rebuilt dynamically in code</p>
          </div>

        </div>

      </div>
    </footer>
  );
}
