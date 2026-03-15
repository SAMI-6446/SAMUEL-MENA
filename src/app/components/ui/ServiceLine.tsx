import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import WhatIDo from "./WhatIDo";
import TimelineItem from "./TimeLineItem";
function Timeline({
  timeline,
}: {
  timeline: { year: string; title: string; description: string }[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
        <CheckCircle2 className="text-cyan-400" size={24} />
        Career Journey
      </h3>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-600" />

        {/* Timeline Items */}
        <div className="space-y-8">
          {timeline.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ServiceCard({
  services,
}: {
  services: { icon: any; title: string; description: string }[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-2xl font-bold text-white mb-8">What I Do</h3>
      <div className="space-y-6">
        {services.map((service, index) => (
          <WhatIDo key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  );
}

export { Timeline, ServiceCard };
