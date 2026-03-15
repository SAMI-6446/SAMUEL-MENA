import { motion } from "framer-motion";
import Logo from "./Logo";

function FooterBrand(){
   const handleNavClick = (href: string) => {
    // setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

   const currentYear = new Date().getFullYear();
  return(
  <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
         
            <Logo handleNavClick={() => {handleNavClick('#home')}} />
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Building beautiful and functional web experiences with passion and precision.
            </p>
            <p className="text-slate-500 text-xs">
              © {currentYear} Samuel Mena. All rights reserved.
            </p>
          </motion.div>
  )
}
export default FooterBrand;