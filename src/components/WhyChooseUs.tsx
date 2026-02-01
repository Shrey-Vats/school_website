import { Users, Microscope, Globe, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "World-Class Faculty",
      description: "Mentorship from distinguished educators and industry experts."
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: "Advanced Labs",
      description: "State-of-the-art facilities for STEM research and artistic creation."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Perspective",
      description: "International exchange programs and a diverse student body."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Holistic Development",
      description: "Focus on leadership, ethics, and community service."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-school-navy text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Why Oakwood?</h2>
          <p className="text-stone-300 text-base md:text-lg font-light">Defining the standard for modern education through four key pillars.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="p-6 md:p-8 border border-white/10 md:border-transparent md:border-l hover:border-school-gold transition-colors duration-500 group bg-white/5 md:bg-white/0 hover:bg-white/5 rounded-xl md:rounded-none"
            >
              <div className="w-12 h-12 flex items-center justify-start mb-6 text-school-gold opacity-80 group-hover:opacity-100 transition-opacity">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif mb-4 text-white group-hover:translate-x-1 transition-transform duration-300">{feature.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed group-hover:text-stone-300 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
