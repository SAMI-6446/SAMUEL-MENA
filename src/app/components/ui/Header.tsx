import { motion } from 'motion/react';
import { User, FolderGit2, Code2 } from 'lucide-react';

function AboutHeader() {
    return(
<motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <User className="text-cyan-400" size={32} />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get to know my journey, skills, and what I can do for you
          </p>
        </motion.div>

    )
}

function ProjectHeader(){
  return (
<motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <FolderGit2 className="text-cyan-400" size={32} />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Featured Projects
            </h2>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>
  )
}
function SkillHeader() {
  return (
<motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Code2 className="text-cyan-400" size={32} />
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My technical expertise across languages, frameworks, libraries, and tools
          </p>
        </motion.div>
  )
}
export { AboutHeader, ProjectHeader, SkillHeader };