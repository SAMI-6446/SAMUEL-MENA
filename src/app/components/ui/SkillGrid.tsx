import { motion } from "framer-motion";


function SkillCategory({ category, icon, skills, index }: { category: string; icon: string; skills: { name: string; level: number }[]; index: number }) {
  return(
   <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="p-6 sm:p-8 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl"
              style={{
                transform: 'perspective(1000px)',
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <motion.span
                  className="text-4xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  {icon}
                </motion.span>
                <h3 className="text-2xl font-bold text-white">
                  {category}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-5">
                {skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1 + skillIndex * 0.05 
                    }}
                  >
                    {/* Skill Name and Percentage */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="relative h-2.5 bg-slate-800 rounded-full overflow-hidden">
                      {/* Progress Bar Fill */}
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ 
                          duration: 1, 
                          delay: index * 0.1 + skillIndex * 0.05,
                          ease: 'easeOut' as const
                        }}
                      />

                      {/* Animated Glow */}
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: `${skill.level}%`,
                          background: 'linear-gradient(90deg, rgba(6, 182, 212, 0.5), rgba(168, 85, 247, 0.5))',
                          filter: 'blur(8px)',
                        }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1, 
                          delay: index * 0.1 + skillIndex * 0.05 
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Floating 3D Element */}
              <motion.div
                className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-lg blur-xl"
                animate={{
                  scale: [1, 1.3, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut' as const,
                  delay: index * 0.5,
                }}
              />
            </motion.div>
  )
}
function SkillGrid({skillCategories}: {skillCategories: { category: string; icon: string; skills: { name: string; level: number }[] }[] }) {
  return (
<div className="grid md:grid-cols-2 gap-8">
         {skillCategories.map((category, categoryIndex) => (
            <SkillCategory key={categoryIndex} category={category.category} icon={category.icon} skills={category.skills} index={categoryIndex} />
          ))}
        </div>
  )
}
export default SkillGrid;