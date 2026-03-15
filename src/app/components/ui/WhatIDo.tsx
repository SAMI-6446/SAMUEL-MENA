import { motion } from 'motion/react';

function WhatIDo({service, index}: {service: {icon: any, title: string, description: string}, index: number}) {
  const Icon = service.icon;
  return(
      <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.02,
                      rotateY: 5,
                      transition: { duration: 0.3 }
                    }}
                    className="p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-xl"
                    style={{
                      transform: 'perspective(1000px)',
                    }}
                  >
                    <div className="flex gap-4">
                      <motion.div
                        className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-lg flex items-center justify-center"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="text-cyan-400" size={24} />
                      </motion.div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">
                          {service.title}
                        </h4>
                        <p className="text-slate-400 text-sm">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
  )
}
export default WhatIDo;