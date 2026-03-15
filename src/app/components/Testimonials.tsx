import { motion } from 'motion/react';
import TestimonCard from './ui/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CEO at TechStart',
      content: 'Samuel delivered an exceptional React dashboard that exceeded our expectations. Professional, responsive, and a pleasure to work with.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager at InnovateCo',
      content: 'Outstanding work on our e-commerce platform. The attention to detail and performance optimization was remarkable.',
      rating: 5,
    },
  ];

  return (
    <div className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-slate-400">What clients say about my work</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
