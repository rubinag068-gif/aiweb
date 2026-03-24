import React from 'react';
import { motion } from 'motion/react';
import { LogIn, ShieldCheck } from 'lucide-react';

export const Auth = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-[calc(100vh-72px)]"
    >
      {/* Left Side: Aesthetic Photo Placeholder */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        <img
          src="https://picsum.photos/seed/architecture/1200/1600"
          alt="Campus Aesthetic"
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-nexus-bg/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <div className="mb-6 h-1 w-24 bg-nexus-cyan" />
          <h2 className="text-4xl font-bold tracking-tight text-nexus-text-primary">CAMPUS AESTHETIC</h2>
          <p className="mt-4 max-w-sm text-nexus-text-secondary">
            Experience the fusion of brutalist architecture and digital innovation at Nexus University.
          </p>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex w-full flex-col items-center justify-center p-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-nexus-text-primary">Welcome Back</h2>
            <p className="mt-2 text-nexus-text-secondary">Enter your credentials to access the portal.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-nexus-text-tertiary uppercase tracking-wider">University Email</label>
              <input
                type="email"
                placeholder="student@nexus.edu"
                className="h-12 w-full rounded-lg border border-white/10 bg-nexus-surface px-4 text-nexus-text-primary outline-none transition-all focus:border-nexus-cyan focus:ring-1 focus:ring-nexus-cyan/20"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-nexus-text-tertiary uppercase tracking-wider">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="h-12 w-full rounded-lg border border-white/10 bg-nexus-surface px-4 text-nexus-text-primary outline-none transition-all focus:border-nexus-cyan focus:ring-1 focus:ring-nexus-cyan/20"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-nexus-text-secondary cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-nexus-surface text-nexus-cyan focus:ring-nexus-cyan" />
                Remember me
              </label>
              <a href="#" className="text-nexus-cyan hover:underline">Forgot password?</a>
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-nexus-cyan py-3 text-sm font-bold text-nexus-bg transition-all hover:brightness-110">
              <LogIn size={18} />
              Sign In
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-nexus-bg px-2 text-nexus-text-tertiary">Or continue with</span>
            </div>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 py-3 text-sm font-bold text-nexus-text-primary transition-all hover:bg-white/10">
            <ShieldCheck size={18} className="text-nexus-cyan" />
            Continue with University ID
          </button>

          <p className="mt-8 text-center text-sm text-nexus-text-secondary">
            Don't have an account? <a href="#" className="text-nexus-cyan hover:underline">Apply for Admission</a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
