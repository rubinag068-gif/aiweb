import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Clock } from 'lucide-react';
import { Course } from '@/src/types';
import { cn } from '@/src/lib/utils';

interface CourseCardProps {
  course: Course;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-nexus-cyan hover:shadow-[0_0_30px_rgba(56,189,248,0.1)]"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-md bg-nexus-cyan/10 px-2 py-1 text-[10px] font-bold tracking-wider text-nexus-cyan uppercase">
          {course.department}
        </span>
        <span className="text-xs text-nexus-text-tertiary">
          {course.credits} Credits
        </span>
      </div>

      <h3 className="mb-2 text-xl font-semibold text-nexus-text-primary group-hover:text-nexus-cyan transition-colors">
        {course.title}
      </h3>

      <p className="mb-6 text-sm text-nexus-text-secondary line-clamp-2">
        {course.description}
      </p>

      <div className="flex flex-col gap-3 border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-xs text-nexus-text-secondary">
          <BookOpen size={14} className="text-nexus-cyan" />
          <span>{course.professor}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-nexus-text-secondary">
          <Clock size={14} className="text-nexus-cyan" />
          <span>{course.schedule} • {course.time}</span>
        </div>
      </div>
    </motion.div>
  );
};
