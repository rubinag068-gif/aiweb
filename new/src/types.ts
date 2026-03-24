export interface Course {
  id: string;
  title: string;
  department: 'STEM' | 'Business' | 'Design' | 'Quantum Physics' | 'Arts/Humanities';
  professor: string;
  credits: number;
  schedule: string;
  time: string;
  description: string;
}

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Quantum Mechanics',
    department: 'Quantum Physics',
    professor: 'Dr. Sarah Chen',
    credits: 4,
    schedule: 'Mon/Wed',
    time: '10:00 AM',
    description: 'Exploration of quantum field theory and entanglement in multi-dimensional spaces.'
  },
  {
    id: '2',
    title: 'Digital Architecture & Design',
    department: 'Design',
    professor: 'Prof. Elias Thorne',
    credits: 3,
    schedule: 'Tue/Thu',
    time: '02:00 PM',
    description: 'Principles of parametric design and generative architecture for digital environments.'
  },
  {
    id: '3',
    title: 'Neural Network Optimization',
    department: 'STEM',
    professor: 'Dr. Marcus Vane',
    credits: 4,
    schedule: 'Wed/Fri',
    time: '11:30 AM',
    description: 'Deep dive into gradient descent variants and architectural efficiency in large language models.'
  },
  {
    id: '4',
    title: 'Global Market Dynamics',
    department: 'Business',
    professor: 'Elena Rodriguez',
    credits: 3,
    schedule: 'Mon/Fri',
    time: '09:00 AM',
    description: 'Analyzing macroeconomic trends and decentralized finance impact on global trade.'
  },
  {
    id: '5',
    title: 'Cyber-Ethics in the AI Era',
    department: 'Arts/Humanities',
    professor: 'Dr. Julian Sol',
    credits: 3,
    schedule: 'Tue/Thu',
    time: '04:00 PM',
    description: 'Philosophical implications of artificial general intelligence and digital personhood.'
  },
  {
    id: '6',
    title: 'Bio-Synthetic Engineering',
    department: 'STEM',
    professor: 'Dr. Anya Kovic',
    credits: 4,
    schedule: 'Wed/Fri',
    time: '01:00 PM',
    description: 'Designing synthetic biological systems for medical and environmental applications.'
  }
];

export interface ScheduleEvent {
  id: string;
  courseId: string;
  day: number; // 0-4 (Mon-Fri)
  startTime: string; // "HH:mm"
  endTime: string;
  type: 'STEM' | 'Arts';
}

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  { id: 'e1', courseId: '1', day: 0, startTime: '10:00', endTime: '11:30', type: 'STEM' },
  { id: 'e2', courseId: '1', day: 2, startTime: '10:00', endTime: '11:30', type: 'STEM' },
  { id: 'e3', courseId: '2', day: 1, startTime: '14:00', endTime: '15:30', type: 'STEM' },
  { id: 'e4', courseId: '2', day: 3, startTime: '14:00', endTime: '15:30', type: 'STEM' },
  { id: 'e5', courseId: '5', day: 1, startTime: '16:00', endTime: '17:30', type: 'Arts' },
  { id: 'e6', courseId: '5', day: 3, startTime: '16:00', endTime: '17:30', type: 'Arts' },
  { id: 'e7', courseId: '3', day: 2, startTime: '11:30', endTime: '13:00', type: 'STEM' },
  { id: 'e8', courseId: '3', day: 4, startTime: '11:30', endTime: '13:00', type: 'STEM' },
];
