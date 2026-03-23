import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { FiAward, FiExternalLink } from 'react-icons/fi';

const certifications = [
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'Jan-Apr 2025',
    link: '/nptel.jpg',
    image: '/nptel.jpg' // In Vite, files in public/ are accessed without the 'public/' prefix!
  },
  {
    title: 'Data Structures & Algorithms Using C++',
    issuer: 'CipherSchools',
    date: 'Aug 2024 - Nov 2024',
    link: '/cipher.jpg',
    image: '/cipher.jpg'
  },
  {
    title: 'Mastering JAVA for App Development',
    issuer: 'Lovely Professional University (HRDC)',
    date: 'Jun 2025 - Jul 2025',
    link: '/summer.jpg',
    image: '/summer.jpg'
  },
  {
    title: 'Hackathon Achievement',
    issuer: 'Event Organizer',
    date: '2024',
    link: '/hackathon.jpg',
    image: '/hackathon.jpg'
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24">
      <SectionHeading title="Certifications" subtitle="My achievements" />

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 mt-16 max-w-6xl mx-auto px-4 pb-12 w-full">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="w-[85vw] md:w-auto md:min-w-[380px] flex-shrink-0 snap-center glass-card rounded-2xl p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)] rounded-bl-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>

            {cert.image ? (
              <div className="w-full h-40 mb-6 rounded-lg overflow-hidden border border-[rgba(255,255,255,0.1)] relative group-hover:border-[var(--color-primary-dark)] transition-colors duration-300">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
              </div>
            ) : (
              <FiAward className="text-4xl text-[var(--color-primary)] mb-6 drop-shadow-md" />
            )}

            <h3 className="text-xl font-bold text-[var(--text-color)] mb-2 group-hover:text-[var(--color-primary)] transition-colors">
              {cert.title}
            </h3>
            <p className="text-[var(--text-muted)] font-medium mb-1">{cert.issuer}</p>
            <p className="text-sm font-mono text-[var(--color-primary)] mb-8 opacity-80">{cert.date}</p>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center text-sm font-bold tracking-wide uppercase text-[var(--text-color)] hover:text-[var(--color-primary)] transition-colors mt-auto"
            >
              View Certificate <FiExternalLink className="ml-2" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
