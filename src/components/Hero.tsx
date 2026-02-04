import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const revealVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const containerVariants: Variants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden py-20 lg:py-0">
      {/* Dynamic Background */}
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 -z-20 bg-[#FDFCF8]"
      >
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] md:bg-[size:40px_40px]"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-stone-50/50 skew-x-12 origin-top translate-x-1/4 hidden md:block"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full pt-12 md:pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <div className="inline-block mb-6 relative overflow-hidden">
                <motion.div variants={revealVariants}>
                  <span className="text-school-gold font-medium tracking-widest text-xs uppercase pl-3 border-l-2 border-school-gold">
                    Est. 1974
                  </span>
                </motion.div>
              </div>

              {/* Fluid Typography with Reveal Effect */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-school-navy tracking-tight leading-[1.1] lg:leading-[0.95] mb-6 md:mb-8">
                <div className="overflow-hidden">
                  <motion.div variants={revealVariants}>Cultivating</motion.div>
                </div>
                <div className="overflow-hidden">
                  <motion.div variants={revealVariants}>
                    <span className="italic font-light">Intellect</span> &
                  </motion.div>
                </div>
                <div className="overflow-hidden">
                  <motion.div variants={revealVariants}>Character</motion.div>
                </div>
              </h1>

              <div className="overflow-hidden mb-8 md:mb-10">
                <motion.p
                  variants={revealVariants}
                  className="max-w-lg mx-auto lg:mx-0 text-base md:text-lg text-school-gray leading-relaxed font-light lg:border-l lg:border-stone-200 lg:pl-6"
                >
                  We empower the next generation of leaders through rigorous
                  academics, ethical grounding, and a forward-thinking approach
                  to education.
                </motion.p>
              </div>

              <motion.div
                variants={revealVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-stretch sm:items-center"
              >
                <button className="bg-school-navy text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-school-gold transition-colors duration-300 shadow-lg shadow-school-navy/10 active:scale-95">
                  Begin Admissions
                </button>
                <button className="group text-school-navy px-8 py-4 rounded-full text-sm font-medium border border-stone-200 hover:border-school-navy transition-colors flex items-center justify-center gap-3 bg-white/50 backdrop-blur-sm active:scale-95">
                  Explore Programs
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Abstract Visual / Image */}
          <motion.div
            style={{ opacity }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block lg:col-span-5 relative mt-8 lg:mt-0"
          >
            <div className="relative z-10 aspect-[4/5] rounded-t-full overflow-hidden shadow-2xl shadow-stone-200 mx-auto max-w-sm lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1200&auto=format&fit=crop"
                alt="Student studying in library"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-school-navy/10 mix-blend-multiply"></div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-12 -left-12 w-48 h-48 border border-school-gold/20 rounded-full -z-10 hidden lg:block"></div>
            <div className="absolute top-20 -right-8 w-24 h-24 bg-school-light-gray rounded-full -z-10 hidden lg:block"></div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-school-navy/0 via-school-navy/20 to-school-navy"></div>
        <span className="text-[10px] uppercase tracking-widest text-school-navy/40">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
