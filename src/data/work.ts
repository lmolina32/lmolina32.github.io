export interface Job {
  company: string;
  role: string;
  when: string;
  description: string;
}

export const work: Job[] = [
  {
    company: 'Capital One',
    role: 'Software engineering intern',
    when: 'Summer 2026',
    description: 'I designed and built a batch REST API in Java and Spring Boot, deployed on AWS.',
  },
  {
    company: 'Dimensional',
    role: 'Software engineering intern',
    when: 'Summer 2025',
    description: 'I worked on search: setting up Coveo for an Angular and Django application, and writing the pipeline that keeps its index in sync with the database.',
  },
  {
    company: 'University of Notre Dame',
    role: 'Teaching assistant',
    when: 'Since January 2025',
    description: 'I\'ve been a TA for Principles of Computing, Data Structures, Systems Programming, Operating Systems, and now Design and Analysis of Algorithms. I hold weekly office hours and grade problem sets, mostly in Python and C.',
  },
];
