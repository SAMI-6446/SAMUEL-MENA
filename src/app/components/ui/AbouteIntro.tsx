import { motion } from 'motion/react';

function Introduction() {
  return(
<motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl"
        >
          <p className="text-lg text-slate-300 leading-relaxed mb-4">
            Hi! I'm Samuel Mena, a passionate Frontend Developer with over 2 years of experience 
            building modern web applications. I specialize in React, TypeScript, and creating 
            beautiful, performant user interfaces.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed">
            I believe in writing clean, maintainable code and staying up-to-date with the latest 
            web technologies. When I'm not coding, you'll find me contributing to open-source 
            projects or writing technical articles.
          </p>
        </motion.div>
  )
}


export { Introduction };