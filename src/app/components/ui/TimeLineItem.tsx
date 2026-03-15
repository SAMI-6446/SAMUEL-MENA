import { motion } from "framer-motion";

function TimelineItem({
  item,
  index,
}: {
  item: { year: string; title: string; description: string };
  index: number;
}) {
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-12"
    >
      {/* Timeline Dot */}
      <motion.div
        className="absolute left-2 top-2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-slate-900"
        whileHover={{ scale: 1.5 }}
        style={{
          boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
        }}
      />

      {/* Content Card */}
      <motion.div
        className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-lg"
        whileHover={{
          x: 5,
          borderColor: "rgba(6, 182, 212, 0.5)",
          transition: { duration: 0.2 },
        }}
      >
        <div className="text-sm text-cyan-400 font-semibold mb-1">
          {item.year}
        </div>
        <h4 className="text-white font-semibold mb-1">{item.title}</h4>
        <p className="text-slate-400 text-sm">{item.description}</p>
      </motion.div>
    </motion.div>
  );
}
export default TimelineItem;