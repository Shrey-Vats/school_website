import { motion } from 'framer-motion';

export default function CampusLife() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
      title: "The Quad",
      subtitle: "A hub of student activity",
      style: "col-span-1 md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto h-64 md:h-auto"
    },
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
      title: "Design Studio",
      subtitle: "Creativity in motion",
      style: "col-span-1 aspect-[4/3] md:aspect-square"
    },
    {
      url: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=800&auto=format&fit=crop",
      title: "Performing Arts",
      subtitle: "Stage & Sound",
      style: "col-span-1 aspect-[4/3] md:aspect-square"
    }
  ];

  return (
    <section id="campus" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 md:mb-0"
          >
            <span className="text-school-gold font-medium tracking-widest text-xs uppercase block mb-3">Community</span>
            <h2 className="text-3xl md:text-5xl font-serif text-school-navy mb-4">Life at Oakwood</h2>
            <p className="text-school-gray max-w-lg text-base md:text-lg font-light">
              A vibrant ecosystem where students collaborate, create, and grow together.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <a href="#" className="text-school-navy font-medium hover:text-school-gold transition-colors pb-1 border-b border-school-navy/20 hover:border-school-gold">
              View Full Gallery
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className={`relative group overflow-hidden rounded-xl md:rounded-none ${img.style}`}
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter saturate-[0.8] contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-school-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                <span className="text-school-gold text-xs uppercase tracking-wider mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{img.subtitle}</span>
                <h3 className="text-white font-serif text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.title}</h3>
              </div>
            </motion.div>
          ))}
          
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.6, duration: 0.8 }}
             className="col-span-1 md:col-span-1 flex flex-col justify-center items-center bg-school-navy p-8 text-center text-white rounded-xl md:rounded-none"
          >
             <h3 className="font-serif text-3xl mb-4 italic">70+</h3>
             <p className="text-sm text-white/70 mb-8 uppercase tracking-widest">Student Clubs</p>
             <div className="w-12 h-px bg-white/20"></div>
             <h3 className="font-serif text-3xl my-8 italic">12</h3>
             <p className="text-sm text-white/70 uppercase tracking-widest">Varsity Sports</p>
          </motion.div>
        </div>

        <div className="mt-8 text-center md:hidden">
            <a href="#" className="text-school-navy font-medium hover:text-school-gold transition-colors pb-1 border-b border-school-navy/20">
              View Full Gallery
            </a>
        </div>
      </div>
    </section>
  );
}
