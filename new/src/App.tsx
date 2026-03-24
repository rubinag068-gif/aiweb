import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Schedule } from './pages/Schedule';
import { Auth } from './pages/Auth';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-nexus-bg text-nexus-text-primary">
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
        
        {/* Simple Footer */}
        <footer className="border-t border-nexus-border py-12 px-6">
          <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-1 text-lg font-bold tracking-tighter">
              <span className="text-nexus-cyan">NEXUS</span>
              <span className="font-light text-nexus-text-primary">UNI</span>
            </div>
            <div className="text-nexus-text-tertiary text-xs">
              © 2026 Nexus University. All rights reserved. Built for the next generation.
            </div>
            <div className="flex gap-6 text-xs text-nexus-text-secondary">
              <a href="#" className="hover:text-nexus-cyan transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-nexus-cyan transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-nexus-cyan transition-colors">Contact Support</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
