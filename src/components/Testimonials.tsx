import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Oakwood has not only challenged our daughter academically but has also given her the confidence to lead with empathy.",
      author: "Sarah Jenkins",
      role: "Parent, Class of '24"
    },
    {
      quote: "The faculty here truly care. They pushed me to think critically and supported my ambitions every step of the way.",
      author: "Michael Chen",
      role: "Alumni, Class of '18"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-serif text-school-navy mb-16 md:mb-20 text-center"
        >
          Community Voices
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {testimonials.map((t, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="flex flex-col h-full justify-between p-8 md:p-10 bg-stone-50/50 rounded-2xl hover:bg-stone-50 transition-colors duration-500"
            >
              <p className="text-lg md:text-2xl text-school-navy/80 italic font-serif mb-8 md:mb-10 leading-relaxed relative">
                <span className="absolute -top-4 -left-2 text-4xl md:text-6xl text-school-gold/20 font-serif leading-none">"</span>
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-px bg-school-gold"></div>
                <div>
                  <p className="text-school-navy font-semibold tracking-wide">{t.author}</p>
                  <p className="text-stone-500 text-xs uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
