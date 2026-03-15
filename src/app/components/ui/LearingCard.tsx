import { ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

function LearningCard({ article, index }: { article: any; index: number }) {
  return(
<motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -8,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-xl cursor-pointer overflow-hidden"
              style={{
                transform: 'perspective(1000px)',
              }}
            >
              {/* Category Badge */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-xs text-cyan-300">
                  {article.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {article.excerpt}
              </p>

              {/* Date and Read More */}
              

              {/* Animated Gradient Border */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(168, 85, 247, 0.1))',
                }}
              />

              {/* 3D Floating Effect Background */}
              <motion.div
                className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                  delay: index * 0.2,
                }}
              />
            </motion.div>
  )
}
export default LearningCard;