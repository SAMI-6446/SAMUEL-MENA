import { motion } from 'framer-motion';
import { ArrowDown} from 'lucide-react';
import CTAButtons from '../components/ui/CTAButton';

const Hero = () => {
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  };

  const handleViewProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    // Mock download functionality
    const link = document.createElement('a');
    link.href = '/Resume.pdf';
    link.download = 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Greeting */}
        <Greeting />
        {/* Name */}
        <DevNaMe />

        {/* Role */}
        <Roll />
        {/* Tagline */}
       
          <TagLine />
        {/* CTA Buttons */}
        <CTAButtons handleViewProjects={handleViewProjects} handleDownloadCV={handleDownloadCV} />
        {/* Scroll Indicator */}
        <motion.div
          animate={floatingAnimation}
          className="flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown size={20} />
        </motion.div>
      </div>

      {/* Floating 3D Elements */}
      <motion.div
        className="absolute top-20 right-10 w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl backdrop-blur-sm border border-cyan-500/30"
        style={{
          transform: 'perspective(1000px) rotateY(25deg) rotateX(25deg)',
        }}
        animate={{
          y: [0, -15, 0],
          rotateY: [25, 45, 25],
          rotateX: [25, 15, 25],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 left-10 w-16 h-16 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl backdrop-blur-sm border border-purple-500/30"
        style={{
          transform: 'perspective(1000px) rotateY(-25deg) rotateX(-25deg)',
        }}
        animate={{
          y: [0, 20, 0],
          rotateY: [-25, -45, -25],
          rotateX: [-25, -15, -25],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};
function Greeting() {
   return (
    <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-full text-sm text-cyan-300 mt-20">
            Welcome to my portfolio
          </span>
        </motion.div>

   )
}

function TagLine() {
  return (
 <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Crafting beautiful, responsive, and performant web experiences with modern technologies.
          Passionate about clean code and elegant user interfaces.
        </motion.p>
  )
}
function Roll() {
  return (
 <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl sm:text-3xl lg:text-3xl font-semibold mb-6 text-cyan-400"
        >
          Frontend web developer
        </motion.h2>
  )
}
function DevNaMe() {
  return(
     <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent"
        >   
          Samuel Mena
        </motion.h1>
  )
}
export default Hero;
