import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FiArrowRight, FiDownload, FiX } from 'react-icons/fi';

const Hero = () => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative">
      <div className="text-center z-10 max-w-4xl px-4">
        <motion.div
          onClick={() => setIsPhotoModalOpen(true)}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="cursor-pointer w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent shadow-[0_0_20px_rgba(170,59,255,0.4)] hover:scale-105 transition-transform duration-300"
          style={{ background: 'linear-gradient(var(--bg-color), var(--bg-color)) padding-box, linear-gradient(135deg, var(--color-primary), var(--color-secondary, #ff007f)) border-box' }}
        >
          <img src="/pic.jpeg" alt="Sourav Profile" className="w-full h-full object-cover" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--color-primary)] font-medium mb-4"
        >
          Hi, my name is
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          Sourav.
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-[var(--text-muted)] mb-8 h-[60px]"
        >
          I am a{' '}
          <span className="text-[var(--text-color)]">
            <Typewriter
              words={['Full Stack Developer', 'Problem Solver', 'React Specialist']}
              loop={0}
              cursor
              cursorStyle='_'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          I build premium, responsive, and performance-driven web applications 
          that provide outstanding digital experiences. Constantly learning and evolving.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex justify-center mb-12"
        >
          <div className="glass px-6 py-2 rounded-full border border-[var(--color-primary-dark)] text-[var(--color-primary)] font-bold tracking-wide shadow-[0_0_15px_rgba(170,59,255,0.2)]">
            🎓 B.Tech CSE (LPU) | CGPA: 8.28
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[var(--color-primary)] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-[var(--color-primary-dark)] shadow-[0_0_20px_rgba(170,59,255,0.4)]"
          >
            <span className="mr-2">View Projects</span>
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="/souravcv_page-0001.jpg"
            download="Sourav_CV.jpg"
            className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-[var(--text-color)] glass rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="mr-2">Download Resume</span>
            <FiDownload className="group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-sm font-medium tracking-widest text-[var(--text-muted)] mb-2 uppercase">Scroll</span>
        <div className="w-[30px] h-[50px] rounded-full border-2 border-[var(--text-muted)] flex justify-center p-2">
          <motion.div 
            animate={{ 
              y: [0, 15, 0],
              opacity: [1, 0, 1]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1.5 h-3 bg-[var(--color-primary)] rounded-full"
          />
        </div>
      </motion.div>

      {/* Fullscreen Photo Modal */}
      <AnimatePresence>
        {isPhotoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPhotoModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
          >
            <button
              onClick={() => setIsPhotoModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-[101]"
            >
              <FiX className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              src="/pic.jpeg"
              alt="Sourav Profile Fullscreen"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
