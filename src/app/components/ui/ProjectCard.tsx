import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -8,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden"
              style={{
                transform: 'perspective(1000px)',
              }}
            >
              {/* Gradient Accent */}
              <motion.div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              />

              {/* Project Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {(Array.isArray(project.tags) ? project.tags : []).map((tag: string, tagIdx: number) => (
                  <motion.span
                    key={`${tag}-${tagIdx}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + tagIdx * 0.05 }}
                    className="px-3 py-1 bg-slate-800/60 border border-slate-700/50 rounded-full text-xs text-cyan-300"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 border border-slate-700/50 rounded-lg text-sm text-slate-300 hover:text-white hover:border-cyan-500/50 transition-all flex-1 justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={16} />
                  <span>Code</span>
                </motion.a>

                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 border border-slate-700/50 rounded-lg text-sm text-slate-300 hover:text-white hover:border-cyan-500/50 transition-all flex-1 justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink size={25} />
                  <span>Live</span>
                </motion.a>
              </div>

              {/* Floating 3D Background Element */}
              <motion.div
                className={`absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 rounded-full blur-2xl`}
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                  delay: index * 0.3,
                }}
              />

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(6, 182, 212, 0.1), transparent)',
                }}
              />
            </motion.div>
  )
}
export default ProjectCard;



/*



flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-500/30 rounded-lg text-sm text-cyan-300 hover:from-cyan-500/30 hover:to-purple-600/30 transition-all flex-1 justify-center
*/