import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroAnimated = () => {
  const [text, setText] = useState('');
  const fullText = "Building Digital Masterpieces";
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (isTyping) {
      if (text.length < fullText.length) {
        setTimeout(() => {
          setText(fullText.slice(0, text.length + 1));
        }, 100);
      } else {
        setTimeout(() => setIsTyping(false), 2000);
      }
    } else {
      if (text.length > 0) {
        setTimeout(() => {
          setText(text.slice(0, -1));
        }, 50);
      } else {
        setTimeout(() => setIsTyping(true), 500);
      }
    }
  }, [text, isTyping]);

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-transparent flex items-center pt-24 pb-12">
      {/* Background with Grid and Lights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-sky-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-purple-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">

          {/* Intro Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
            </span>
            <span className="text-zinc-300 font-medium tracking-wide">Available for new opportunities</span>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-tight">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-sky-400 animate-gradient bg-300%">Mahendra</span>
            </h1>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-zinc-400 h-20">
              {text}<span className="animate-pulse text-sky-400">_</span>
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            A passionate Sr. Flutter Developer with 3+ years of experience in crafting beautiful, 
            high-performance cross-platform applications using modern technologies and best practices.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
          >
            {/* Primary Button */}
            <a href="#projects" className="group relative px-8 py-4 w-full sm:w-auto overflow-hidden rounded-xl bg-white text-zinc-900 font-bold transition-all hover:scale-105 active:scale-95">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors">
                View My Work
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>

            {/* Resume Button */}
            <a href="/Mahendra_Gurjar_Resume.pdf" target="_blank" className="group relative px-8 py-4 w-full sm:w-auto overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900/50 text-white font-bold transition-all hover:scale-105 active:scale-95 hover:border-sky-500/50">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Download Resume
                <svg className="w-5 h-5 transform group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroAnimated;
