import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter } from 'lucide-react';
import { COURSES } from '@/src/types';
import { CourseCard } from '@/src/components/CourseCard';
import { cn } from '@/src/lib/utils';

export const Catalog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Departments');

  const filters = ["All Departments", "STEM", "Business", "Design", "Quantum Physics"];

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.professor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All Departments' || course.department === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <div className="mb-12 flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-nexus-text-primary md:text-4xl">Course Directory</h2>
          <p className="mt-2 text-nexus-text-secondary">Browse and enroll in the premier curriculum of 2026.</p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="relative w-full">
            <Search className="absolute top-1/2 left-4 -translate-y-1/2 text-nexus-text-tertiary" size={20} />
            <input
              type="text"
              placeholder="Search by course name or professor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 w-full rounded-xl border border-white/10 bg-nexus-surface pl-12 pr-4 text-nexus-text-primary outline-none transition-all focus:border-nexus-cyan focus:ring-1 focus:ring-nexus-cyan/20"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-nexus-text-secondary md:hidden">
              <Filter size={16} />
              <span className="text-sm font-medium">Filter</span>
            </div>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all",
                  activeFilter === filter 
                    ? "bg-nexus-cyan text-nexus-bg" 
                    : "bg-white/5 text-nexus-text-secondary hover:bg-white/10"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10">
          <p className="text-nexus-text-tertiary">No courses found matching your criteria.</p>
        </div>
      )}
    </motion.div>
  );
};
