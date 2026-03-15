import { motion } from 'framer-motion';
import { Menu, X} from 'lucide-react';
import DesktopMenu from './DesktopMenu';
import Logo from './Logo';
function NavContent({handleNavClick, navLinks, setIsMobileMenuOpen, isMobileMenuOpen}: {handleNavClick?: (href: string) => void, navLinks: {name: string, href: string}[], setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>, isMobileMenuOpen: boolean}) {
 return(
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Logo handleNavClick={handleNavClick} />

          {/* Desktop Menu */}
          <DesktopMenu navLinks={navLinks} handleNavClick={handleNavClick} />

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-cyan-400 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

 )
}

export default NavContent;