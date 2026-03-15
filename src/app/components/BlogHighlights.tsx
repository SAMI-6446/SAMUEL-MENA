import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import LearningCard from './ui/LearingCard';
const BlogHighlights = () => {
  const articles = [
    {
      title: 'Building Scalable React Applications',
      date: 'March 10, 2026',
      excerpt: 'Best practices for architecting large-scale React apps with performance in mind.',
      category: 'React',
    },
    {
      title: 'Modern CSS Techniques in 2026',
      date: 'March 5, 2026',
      excerpt: 'Exploring the latest CSS features including container queries and cascade layers.',
      category: 'CSS',
    },
    {
      title: 'TypeScript Tips for React Developers',
      date: 'February 28, 2026',
      excerpt: 'Advanced TypeScript patterns to improve your React development workflow.',
      category: 'TypeScript',
    },
  ];

  return (
    <div className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="text-cyan-400" size={32} />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Learning Highlights
            </h2>
          </div>
          <p className="text-slate-400">Recent articles and learnings</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <LearningCard key={index} article={article} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogHighlights;
