import { Code2, X } from 'lucide-react';
import { motion } from 'motion/react';
function MobileSidebar({navLinks, handleNavClick, isMobileMenuOpen, setIsMobileMenuOpen}: {navLinks: {name: string, href: string}[], handleNavClick: (href: string) => void, isMobileMenuOpen: boolean, setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>}) {
  return(
  
<motion.div
  initial={{ x: '-100%' }}
  animate={{
    x: isMobileMenuOpen ? 0 : '-100%',
  }}
  transition={{ duration: 0.3, ease: 'easeInOut' }}
  className="fixed top-0 left-0 h-full w-64 bg-black border-r border-slate-700/50 md:hidden z-100"
>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          
          <SideBarHead handleNavClick={handleNavClick} setIsMobileMenuOpen={setIsMobileMenuOpen} />
          {/* Navigation Links */}
          <div className="flex-1 px-4 py-6">
            <div className="flex flex-col gap-2 border-b border-slate-700/50">
              {navLinks.map((link, index) => (
                <NavItem key={index} link={link} handleNavClick={handleNavClick} index={index} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
  )
}
function SideBarHead({handleNavClick,setIsMobileMenuOpen}: {handleNavClick: (href: string) => void, setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>}){

  return(
    <div className="flex items-center justify-between bg-black bg-opacity-100 p-4 border-b border-slate-700/50">
      <motion.a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          handleNavClick('#home');
        }}
        className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Code2 className="w-6 h-6 text-cyan-400" />
        <span>SamiCode</span>
      </motion.a>
      <motion.button
        onClick={() => setIsMobileMenuOpen(false)}
        className="p-2 text-slate-300 hover:text-cyan-400 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X size={24} onClick={() => setIsMobileMenuOpen(false)}/>
      </motion.button>
    </div>
  )
}
function NavItem({link, handleNavClick, index}: {link: {name: string, href: string}, handleNavClick: (href: string) => void, index: number}){

  return (
   <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-700/30 transition-all text-left"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {link.name}
                </motion.a>
  )
}
export default MobileSidebar;