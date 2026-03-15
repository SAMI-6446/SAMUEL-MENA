import { motion } from 'motion/react';
import {  Github } from 'lucide-react';
import { ProjectHeader } from '../components/ui/Header';
import ProjectCard from '../components/ui/ProjectCard';
const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive admin dashboard for e-commerce platforms with real-time analytics, inventory management, and order tracking.',
      tags: ['React', 'TypeScript', 'Tailwind', 'Recharts'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with drag-and-drop functionality, real-time updates, and team collaboration features.',
      tags: ['Next.js', 'React DnD', 'PostgreSQL', 'Prisma'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with 7-day forecasts, interactive maps, and location-based weather alerts.',
      tags: ['React', 'OpenWeather API', 'Motion', 'CSS'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-orange-500 to-red-600',
    },
    {
      title: 'Portfolio Builder',
      description: 'No-code portfolio builder for developers with customizable templates, drag-and-drop editor, and one-click deployment.',
      tags: ['React', 'Tailwind', 'Firebase', 'React DnD'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media managers with multi-platform integration, scheduled posting, and engagement metrics.',
      tags: ['Next.js', 'Chart.js', 'API Integration', 'TypeScript'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-indigo-500 to-purple-600',
    },
    {
      title: 'Recipe Sharing Platform',
      description: 'Community-driven recipe platform with user-generated content, ratings, reviews, and meal planning features.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com/SAMI-6446/Hotel-Manager-Dashboard.git',
      demo: 'https://sami-6446.github.io/Hotel-Manager-Dashboard/',
      gradient: 'from-yellow-500 to-orange-600',
    },
  ];

  return (
    <div className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        }}
      />
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <ProjectHeader />

        {/* Projects Grid */}
       
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
        {/* View More Section */}
       <ViewMoreButton />
      </div>
    </div>
  );
};

function ViewMoreButton() {
  return (
 <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700/50 rounded-lg text-slate-300 hover:text-white hover:border-cyan-500/50 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            <span>View More on GitHub</span>
          </motion.a>
        </motion.div>
  )
}
export default Projects;
