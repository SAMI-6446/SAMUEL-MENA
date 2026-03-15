import { motion } from 'motion/react';
import { Code} from 'lucide-react';
import  SkillGrid  from '../components/ui/SkillGrid';
import TechStack from '../components/ui/TechStact';
import { SkillHeader } from '../components/ui/Header';
const Skills = () => {
  const skillCategories = [
    {
      category: 'Languages',
      icon: '💻',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
      ],
    },
    {
      category: 'Frameworks',
      icon: '⚛️',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Vue.js', level: 70 },
        { name: 'Svelte', level: 60 },
      ],
    },
    {
      category: 'Libraries',
      icon: '📚',
      skills: [
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Recharts', level: 80 },
        { name: 'Motion', level: 85 },
        { name: 'React Query', level: 75 },
      ],
    },
    {
      category: 'Tools',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'GitHub', level: 90 },
        { name: 'Figma', level: 80 },
        { name: 'VS Code', level: 95 },
      ],
    },
  ];

  return (
    <div className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-slate-900/30 overflow-hidden">
      {/* Background Effects */}
      <motion.div
        className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <SkillHeader />

        {/* Skills Grid */}
        <SkillGrid skillCategories={skillCategories} />

        {/* Tech Icons Grid */}
        <TechStack icon={Code} name="Tech Stack" index={skillCategories.length} />
      </div>
    </div>
  );
};



export default Skills;
