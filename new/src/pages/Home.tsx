import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-[calc(100vh-72px)] overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-nexus-cyan/5 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-nexus-violet/5 blur-[120px]" />

      <section className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:py-32">
        <div className="flex flex-col items-start lg:w-[60%]">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center rounded-full border border-nexus-cyan/20 bg-nexus-cyan/5 px-4 py-1.5"
          >
            <span className="text-xs font-semibold tracking-wider text-nexus-cyan uppercase">
              FALL 2026 ENROLLMENT OPEN
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6 text-5xl font-bold leading-[1.1] tracking-tight text-nexus-text-primary md:text-7xl"
          >
            Architect Your <br />
            <span className="text-nexus-cyan">Knowledge.</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-10 max-w-xl text-lg leading-relaxed text-nexus-text-secondary md:text-xl"
          >
            Access 400+ advanced courses with real-time scheduling and world-class mentorship. 
            Join the premier digital hub for the next generation of innovators.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/catalog"
              className="group flex items-center gap-2 rounded-full bg-nexus-cyan px-8 py-4 text-sm font-bold text-nexus-bg transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]"
            >
              Explore Courses
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/schedule"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-nexus-text-primary transition-all hover:bg-white/10"
            >
              View Schedule
            </Link>
          </motion.div>
        </div>

        <div className="relative flex justify-center lg:w-[40%]">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: 'spring' }}
            className="relative h-[400px] w-[400px] md:h-[500px] md:w-[500px]"
          >
            {/* 3D Grid Placeholder */}
            <div className="absolute inset-0 rounded-2xl border border-nexus-cyan/20 bg-nexus-surface shadow-[0_0_50px_rgba(56,189,248,0.05)]">
              <div className="absolute inset-0 opacity-20" 
                   style={{ backgroundImage: 'radial-gradient(#38BDF8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 h-24 w-24 rounded-full border-2 border-dashed border-nexus-cyan/30 animate-spin-slow" />
                <h3 className="text-lg font-bold text-nexus-cyan">INTERACTIVE CAMPUS MAP</h3>
                <p className="mt-2 text-sm text-nexus-text-tertiary">Real-time spatial visualization <br />of Nexus University grounds</p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 h-20 w-20 rounded-lg border border-nexus-violet/30 bg-nexus-violet/10 backdrop-blur-md" 
            />
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full border border-nexus-cyan/30 bg-nexus-cyan/10 backdrop-blur-md" 
            />
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};
