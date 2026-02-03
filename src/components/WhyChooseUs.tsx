import { Users, Microscope, Globe, Award, ArrowRight } from 'lucide-react';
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
      
      {/* Ambient Light Orb */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-school-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <span className="text-school-gold font-medium tracking-widest text-xs uppercase mb-4 block">Excellence by Design</span>
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Why Oakwood?</h2>
          <p className="text-stone-300 text-base md:text-lg font-light">Defining the standard for modern education through four key pillars.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.5,
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-school-gold/30 transition-colors duration-300 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-school-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <div className="w-12 h-12 flex items-center justify-center mb-6 rounded-full bg-white/5 text-school-gold group-hover:bg-school-gold group-hover:text-school-navy transition-all duration-300 shadow-sm group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-serif mb-3 text-white">{feature.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 group-hover:text-stone-200 transition-colors">
                  {feature.description}
                </p>

                {/* Arrow Reveal */}
                <div className="flex items-center text-school-gold text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="mr-2">Learn more</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
