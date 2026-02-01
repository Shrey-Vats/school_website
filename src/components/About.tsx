import { motion } from 'framer-motion';

export default function About() {
  const pillars = [
    {
      title: "Excellence",
      description: "Challenging curriculum designed to inspire curiosity."
    },
    {
      title: "Character",
      description: "Fostering integrity, empathy, and resilience."
    },
    {
      title: "Innovation",
      description: "Integrating modern technology into daily learning."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Section Label */}
          <div className="md:col-span-3 lg:col-span-2 hidden md:block pt-2">
            <span className="text-xs font-bold tracking-[0.2em] text-school-gray uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>
              Our Philosophy
            </span>
          </div>

          <div className="md:col-span-9 lg:col-span-10">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif text-school-navy mb-6 md:mb-8 leading-tight">
                A legacy of learning,<br />
                <span className="text-school-gold/80 italic">reimagined</span> for the future.
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 md:mb-16">
                <p className="text-school-gray text-base md:text-lg leading-relaxed">
                  Founded on the belief that education extends beyond the classroom, Oakwood Academy has been a beacon of academic prestige for over 50 years. We combine traditional educational values with modern pedagogical methods.
                </p>
                <p className="text-school-gray text-base md:text-lg leading-relaxed font-light">
                  Our mission is to nurture well-rounded individuals who are prepared not just for university, but for a life of purpose, contribution, and continuous growth in a rapidly changing world.
                </p>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-px bg-stone-100 border border-stone-100 overflow-hidden rounded-lg shadow-sm">
              {pillars.map((pillar, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                  className="bg-stone-50 p-8 hover:bg-white transition-colors duration-500 group"
                >
                  <span className="text-school-gold/40 font-serif text-4xl mb-4 block group-hover:text-school-gold transition-colors">0{index + 1}</span>
                  <h3 className="text-xl font-serif text-school-navy mb-3">{pillar.title}</h3>
                  <p className="text-school-gray text-sm leading-relaxed">{pillar.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
