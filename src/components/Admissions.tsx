import { FileText, UserCheck, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Admissions() {
  const steps = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Apply",
      description: "Submit your online application and transcripts via our portal."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Interview",
      description: "Meet with our admissions team for a personal conversation."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Enroll",
      description: "Secure your place and welcome to the Oakwood community."
    }
  ];

  return (
    <section id="admissions" className="py-20 md:py-32 bg-school-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-school-navy mb-6">Begin Your Journey</h2>
          <p className="text-school-gray text-base md:text-lg font-light">We invite you to join a community dedicated to excellence.</p>
        </motion.div>

        <div className="relative grid md:grid-cols-3 gap-12">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-stone-200 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white border border-stone-100 rounded-full flex items-center justify-center mb-6 md:mb-8 text-school-navy shadow-lg shadow-stone-100 group-hover:scale-110 group-hover:border-school-gold/30 transition-all duration-500 relative z-10">
                {step.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-serif text-school-navy mb-3 md:mb-4">{step.title}</h3>
              <p className="text-school-gray max-w-xs leading-relaxed font-light text-sm md:text-base">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 md:mt-20 text-center"
        >
          <button className="bg-school-navy text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full text-sm font-medium hover:bg-school-gold transition-all duration-300 shadow-xl shadow-school-navy/10 hover:shadow-school-gold/20 flex items-center gap-2 mx-auto group active:scale-95">
            Start Application
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
