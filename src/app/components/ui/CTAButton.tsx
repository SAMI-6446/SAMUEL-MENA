import { Download, Eye} from "lucide-react";
import { motion } from "framer-motion";

function CTAButtons({handleViewProjects, handleDownloadCV}: {handleViewProjects: () => void, handleDownloadCV: () => void}) {
  return (
 <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            onClick={handleViewProjects}
            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye size={20} />
            View Projects
          </motion.button>

          <motion.button
            onClick={handleDownloadCV}
            className="group flex items-center gap-2 px-8 py-4 bg-slate-800 text-white rounded-lg font-semibold border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={20} />
            Download CV
          </motion.button>
        </motion.div>
  )
}
export default CTAButtons;