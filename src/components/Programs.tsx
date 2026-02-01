import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Programs() {
  const programs = [
    {
      level: "Lower School",
      grades: "K - Grade 5",
      description: "Building a strong foundation through play, inquiry, and core skill development.",
      color: "bg-stone-100"
    },
    {
      level: "Middle School",
      grades: "Grade 6 - Grade 8",
      description: "Encouraging independence and exploration with a rigorous, broad-based curriculum.",
      color: "bg-stone-200"
    },
    {
      level: "Upper School",
      grades: "Grade 9 - Grade 12",
      description: "College-preparatory excellence focused on advanced research and leadership.",
      color: "bg-stone-300"
    }
  ];

  return (
    <section id="programs" className="py-20 md:py-24 lg:py-32 bg-school-light-gray relative">
       {/* Decorative Line - Hidden on Mobile to prevent overlap */}
       <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-stone-300"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-school-navy mb-6">Academic Pathways</h2>
          <p className="text-school-gray text-base md:text-lg font-light">Designed to meet students where they are and take them further.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white p-8 md:p-10 rounded-none shadow-sm hover:shadow-xl transition-all duration-500 border-t-2 border-transparent hover:border-school-gold relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                 <span className="text-6xl font-serif">{index + 1}</span>
              </div>

              <span className="inline-block px-3 py-1 bg-school-navy/5 text-school-navy text-xs font-semibold uppercase tracking-wider rounded-full mb-6 group-hover:bg-school-navy group-hover:text-white transition-colors duration-300">
                {program.grades}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-school-navy mb-4">{program.level}</h3>
              <p className="text-school-gray text-sm md:text-base mb-8 leading-relaxed font-light">
                {program.description}
              </p>
              
              <div className="border-t border-stone-100 pt-6">
                <a href="#" className="inline-flex items-center text-school-navy font-medium text-sm hover:text-school-gold transition-colors group/link">
                  Curriculum Details <ArrowRight size={14} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
