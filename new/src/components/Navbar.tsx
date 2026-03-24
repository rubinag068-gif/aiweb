import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { User } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Course Catalog', path: '/catalog' },
    { name: 'Master Schedule', path: '/schedule' },
    { name: 'Faculty', path: '#' },
    { name: 'Resources', path: '#' },
  ];

  return (
    <nav className="sticky top-0 z-50 h-[72px] w-full border-b border-nexus-border bg-nexus-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-1 text-xl font-bold tracking-tighter">
          <span className="text-nexus-cyan">NEXUS</span>
          <span className="font-light text-nexus-text-primary">UNI</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-nexus-cyan",
                location.pathname === link.path ? "text-nexus-cyan" : "text-nexus-text-secondary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link 
          to="/auth" 
          className="flex items-center gap-2 rounded-full border border-nexus-cyan px-5 py-2 text-sm font-medium text-nexus-cyan transition-all hover:bg-nexus-cyan hover:text-nexus-bg"
        >
          <User size={16} />
          Student Portal
        </Link>
      </div>
    </nav>
  );
};
