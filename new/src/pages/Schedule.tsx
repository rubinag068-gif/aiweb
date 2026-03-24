import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Info } from 'lucide-react';
import { SCHEDULE_EVENTS, COURSES, Course } from '@/src/types';
import { cn } from '@/src/lib/utils';

export const Schedule = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 08:00 to 20:00

  const getEventForSlot = (day: number, hour: number) => {
    return SCHEDULE_EVENTS.find(e => {
      const startHour = parseInt(e.startTime.split(':')[0]);
      return e.day === day && startHour === hour;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-nexus-text-primary md:text-4xl">Master Schedule</h2>
        <p className="mt-2 text-nexus-text-secondary">Your high-performance academic timeline.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-nexus-surface p-1">
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="grid grid-cols-[80px_repeat(5,1fr)] border-b border-white/5">
            <div className="p-4" />
            {days.map(day => (
              <div key={day} className="p-4 text-center text-sm font-semibold text-nexus-text-secondary">
                {day}
              </div>
            ))}
          </div>

          {/* Grid Body */}
          <div className="relative">
            {hours.map(hour => (
              <div key={hour} className="grid grid-cols-[80px_repeat(5,1fr)] border-b border-white/5 last:border-0">
                <div className="flex items-center justify-center p-4 text-[10px] font-mono text-nexus-text-tertiary">
                  {hour.toString().padStart(2, '0')}:00
                </div>
                {days.map((_, dayIndex) => {
                  const event = getEventForSlot(dayIndex, hour);
                  const course = event ? COURSES.find(c => c.id === event.courseId) : null;

                  return (
                    <div key={dayIndex} className="relative min-h-[80px] border-l border-white/5 p-1">
                      {event && course && (
                        <button
                          onClick={() => setSelectedCourse(course)}
                          className={cn(
                            "h-full w-full rounded-lg border-l-4 p-3 text-left transition-all hover:scale-[1.02] hover:brightness-110",
                            event.type === 'STEM' 
                              ? "border-nexus-cyan bg-nexus-cyan/10 text-nexus-cyan" 
                              : "border-nexus-violet bg-nexus-violet/10 text-nexus-violet"
                          )}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">{event.type}</div>
                          <div className="mt-1 text-xs font-bold leading-tight">{course.title}</div>
                          <div className="mt-2 text-[10px] opacity-60">{event.startTime} - {event.endTime}</div>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Info Drawer */}
      <AnimatePresence>
        {selectedCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 z-[60] bg-nexus-bg/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-[70] h-full w-full max-w-md border-l border-white/10 bg-nexus-surface p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-nexus-text-primary">Quick Info</h3>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="rounded-full p-2 hover:bg-white/5 text-nexus-text-secondary"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-8">
                <div>
                  <span className="rounded-md bg-nexus-cyan/10 px-2 py-1 text-[10px] font-bold tracking-wider text-nexus-cyan uppercase">
                    {selectedCourse.department}
                  </span>
                  <h4 className="mt-4 text-2xl font-bold text-nexus-text-primary">{selectedCourse.title}</h4>
                  <p className="mt-4 text-nexus-text-secondary leading-relaxed">
                    {selectedCourse.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="text-[10px] font-bold text-nexus-text-tertiary uppercase">Professor</div>
                    <div className="mt-1 text-sm font-medium">{selectedCourse.professor}</div>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="text-[10px] font-bold text-nexus-text-tertiary uppercase">Credits</div>
                    <div className="mt-1 text-sm font-medium">{selectedCourse.credits} Units</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-nexus-cyan py-4 text-sm font-bold text-nexus-bg transition-all hover:brightness-110">
                    <ExternalLink size={18} />
                    Join Digital Room
                  </button>
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-4 text-sm font-bold text-nexus-text-primary transition-all hover:bg-white/10">
                    <Info size={18} />
                    View Full Syllabus
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
