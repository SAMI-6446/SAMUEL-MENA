import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

function Logo({handleNavClick}: {handleNavClick?: (href: string) => void}) {
  return (
<motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick && handleNavClick('#home');
            }}
            className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Code2 className="w-6 h-6 text-cyan-400" />
            <span className="hidden sm:inline">Samicode</span>
          </motion.a>
  )
}
export default Logo;