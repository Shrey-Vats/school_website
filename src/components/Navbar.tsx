import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const menuVariants = {
    closed: { opacity: 0, y: "-100%" },
    open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 + 0.3, duration: 0.5 } })
  };

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 border-b ${
          scrolled || isOpen 
            ? 'bg-[#FDFCF8]/95 backdrop-blur-md border-stone-200 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0 flex items-center z-50 relative">
              <span className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-300 ${isOpen ? 'text-school-navy' : 'text-school-navy'}`}>
                Oakwood Academy
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              {['About', 'Academics', 'Admissions', 'Campus'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-school-gray hover:text-school-navy transition-colors text-sm font-medium tracking-wide"
                >
                  {item}
                </a>
              ))}
              <button className="bg-school-navy text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-school-gold transition-all duration-300 shadow-sm hover:shadow-school-navy/20">
                Apply Now
              </button>
            </div>

            <div className="md:hidden flex items-center z-50 relative">
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="text-school-navy p-2 hover:bg-stone-100 rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-[#FDFCF8] z-40 md:hidden flex flex-col justify-center px-6"
          >
            <div className="space-y-6">
              {['About', 'Academics', 'Admissions', 'Campus'].map((item, i) => (
                <motion.a
                  key={item}
                  custom={i}
                  variants={itemVariants}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block text-4xl font-serif text-school-navy font-medium hover:text-school-gold transition-colors"
                >
                  {item}
                </motion.a>
              ))}
              
              <motion.div 
                custom={4}
                variants={itemVariants}
                className="pt-8"
              >
                <button className="w-full bg-school-navy text-white px-6 py-4 rounded-full text-lg font-medium shadow-lg active:scale-95 transition-all">
                  Apply Now
                </button>
              </motion.div>
            </div>
            
            {/* Decorative BG Element */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-school-gold/5 rounded-full blur-3xl -z-10 translate-x-1/3 translate-y-1/3"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}