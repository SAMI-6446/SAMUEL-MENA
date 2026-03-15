import { Atom, Code, Code2, FileCode, GitBranch, Github, Palette, Package, Wrench, Zap, Wind } from 'lucide-react';
import { motion } from 'framer-motion';

function TechStack({ icon: IconComponent, name, index }: { icon: any; name: string; index: number }) {
  return (
<motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <Wrench className="text-cyan-400" size={24} />
            <h3 className="text-2xl font-bold text-white">Tech Stack</h3>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {[
              { name: 'HTML5', icon: Code },
              { name: 'CSS3', icon: Code },
              { name: 'JavaScript', icon: FileCode },
              { name: 'TypeScript', icon: FileCode },
              { name: 'React', icon: Atom },
              { name: 'Next.js', icon: Zap },
              { name: 'Tailwind', icon: Wind },
              { name: 'Git', icon: GitBranch },
              { name: 'GitHub', icon: Github },
              { name: 'Figma', icon: Palette },
              { name: 'VS Code', icon: Code2 },
              { name: 'npm', icon: Package }
            ].map((tech, index) => {
              const IconComponent = tech.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 15,
                    transition: { duration: 0.3 }
                  }}
                  className="p-4 bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-xl text-center flex flex-col items-center gap-2"
                  style={{
                    transform: 'perspective(1000px)',
                  }}
                >
                  <IconComponent className="text-cyan-400" size={24} />
                  <span className="text-sm text-slate-300 font-medium">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
  )
}
export default TechStack;