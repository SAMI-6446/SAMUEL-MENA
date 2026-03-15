import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail} from 'lucide-react';
import FooterBrand from './ui/FooterBrand';
import FooterNav from './ui/FooterNav';
import FooterSLinks from './ui/FooterSLinks';
import PrivaceyPolicy from './ui/FooterPolicy';
import { ScrollToTop } from './ui/ScrollToTop';
const Footer = () => {
  

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: 'mailto:alex.johnson@email.com', label: 'Email' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800/50 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
        <FooterBrand />

          {/* Quick Links */}
         <FooterNav quickLinks={quickLinks} handleNavClick={handleNavClick} />

          {/* Social Links */}
          <FooterSLinks socialLinks={socialLinks} />
        </div>

        {/* Bottom Bar */}
        <PrivaceyPolicy />
      </div>

      {/* Floating Background Elements */}
      <motion.div
        className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        }}
      />
      <ScrollToTop />
    </footer>
  );
};


export default Footer;
