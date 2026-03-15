import { motion } from "framer-motion";
import { Code, Palette, Layout } from "lucide-react";
import { Introduction } from "../components/ui/AbouteIntro";
import { AboutHeader } from "../components/ui/Header";
import { Timeline, ServiceCard } from "../components/ui/ServiceLine";


const About = () => {
  const timeline = [
    {
      year: "2025",
      title: "Senior Frontend Developer",
      description: "Leading React development projects at TechCorp",
    },
    {
      year: "2024",
      title: "Frontend Developer",
      description: "Built scalable web applications using React and TypeScript",
    },
    {
      year: "2023",
      title: "Junior Developer",
      description: "Started career in web development, mastering JavaScript",
    },
    {
      year: "2023",
      title: "Self-Learning Journey",
      description: "Completed online courses in HTML, CSS, and JavaScript",
    },
  ]
 
  const services = [
      {
        icon: Layout,
        title: "Responsive Websites",
        description:
          "Creating mobile-first, responsive websites that work seamlessly across all devices.",
      },
      {
        icon: Code,
        title: "React Applications",
        description:
          "Building dynamic, scalable single-page applications with React and modern tooling.",
      },
      {
        icon: Palette,
        title: "Dashboard UIs",
        description:
          "Designing and developing intuitive admin panels and data visualization dashboards.",
      },
    ];

  return (
    <div className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 -left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      </div>
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <AboutHeader />
        {/* Introduction */}
        <Introduction />
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <Timeline timeline={timeline} />
          {/* Services */}
          <ServiceCard services={services} />
        </div>
      </div>
    </div>
  );
};
export default About;