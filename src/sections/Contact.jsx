import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen py-24 relative flex flex-col justify-center">
      <SectionHeading title="Get In Touch" subtitle="What's Next?" />
      
      <div className="max-w-6xl mx-auto px-4 mt-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center space-y-8"
        >
          <div>
            <h3 className="text-3xl md:text-5xl font-bold text-[var(--text-color)] mb-6">
              Let's talk about <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[#c084fc]">
                everything!
              </span>
            </h3>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed max-w-md">
              Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-[var(--color-primary)]">
                <FiMail size={20} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-muted)] uppercase tracking-wider font-bold">Mail me at</p>
                <a href="mailto:sourav@example.com" className="text-lg font-medium text-[var(--text-color)] hover:text-[var(--color-primary)] transition-colors">
                  katalsourav5@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-[var(--color-primary)]">
                <FiPhone size={20} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-muted)] uppercase tracking-wider font-bold">Call me at</p>
                <a href="tel:+1234567890" className="text-lg font-medium text-[var(--text-color)] hover:text-[var(--color-primary)] transition-colors">
                  +91 9914607527j
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-[var(--color-primary)]">
                <FiMapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-muted)] uppercase tracking-wider font-bold">Location</p>
                <p className="text-lg font-medium text-[var(--text-color)]">Punjab, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="glass-card p-8 md:p-10 rounded-2xl flex flex-col space-y-6 relative overflow-hidden">
            {/* Glowing orb behind form */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--color-primary)] rounded-full blur-[80px] opacity-40"></div>
            
            <h4 className="text-2xl font-bold text-[var(--text-color)] mb-2 relative z-10">Send me a message 🚀</h4>
            
            <div className="relative z-10 space-y-6">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  required 
                  className="w-full bg-transparent border-b-2 border-gray-500/30 text-[var(--text-color)] focus:border-[var(--color-primary)] px-2 py-3 outline-none transition-colors peer"
                  placeholder=" "
                />
                <label htmlFor="name" className="absolute left-2 top-3 text-[var(--text-muted)] transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-primary)] peer-valid:-top-4 peer-valid:text-xs">
                  Your Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email" 
                  required 
                  className="w-full bg-transparent border-b-2 border-gray-500/30 text-[var(--text-color)] focus:border-[var(--color-primary)] px-2 py-3 outline-none transition-colors peer"
                  placeholder=" "
                />
                <label htmlFor="email" className="absolute left-2 top-3 text-[var(--text-muted)] transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-primary)] peer-valid:-top-4 peer-valid:text-xs">
                  Your Email
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message" 
                  required 
                  rows="4"
                  className="w-full bg-transparent border-b-2 border-gray-500/30 text-[var(--text-color)] focus:border-[var(--color-primary)] px-2 py-3 outline-none transition-colors peer resize-none"
                  placeholder=" "
                ></textarea>
                <label htmlFor="message" className="absolute left-2 top-3 text-[var(--text-muted)] transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-primary)] peer-valid:-top-4 peer-valid:text-xs">
                  Your Message
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full relative inline-flex items-center justify-center px-8 py-4 mt-6 text-base font-bold text-white bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(170,59,255,0.4)] group"
                onClick={(e) => e.preventDefault()}
              >
                <span className="mr-2">Send Message</span>
                <FiSend className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
