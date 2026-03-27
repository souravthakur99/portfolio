import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'Music Player UI',
    description: 'A beautifully designed, feature-rich desktop music player built using Java Swing. It features robust playlist management, playback controls, and a modern aesthetic uncommon in standard Swing applications.',
    image: 'https://images.unsplash.com/photo-1611339555312-e607c8352fd7?auto=format&fit=crop&w=800&q=80',
    tags: ['Java', 'Swing', 'MVC Architecture', 'Audio Processing'],
    github: 'https://github.com/souravthakur99/musicapp',
    demo: null,
  },
  {
    title: 'Vehicle Tracking System',
    description: 'A comprehensive vehicle tracking solution that provides real-time location monitoring. Built with a scalable backend and an intuitive frontend map interface to track fleets and individual assets efficiently.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Spring Boot', 'MySQL', 'Google Maps API'],
    github: 'https://github.com/souravthakur99/Real-time-vehicle-tracking',
    demo: 'https://example.com',
  },
  {
    title: 'Ping Pong Arcade Game',
    description: 'A classic, interactive 2D Ping Pong game developed entirely from scratch. It features real-time physics collision detection, responsive keyboard event handling for dual players, and a custom rendering loop for fluid gameplay physics.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    tags: ['Java', 'Swing', 'GUI', 'AWT'],
    github: 'https://github.com/souravthakur99/pingpong',
    demo: null,
  }
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen py-24">
      <SectionHeading title="Featured Projects" subtitle="Some things I've built" />

      <div className="space-y-24 mt-16 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className={`flex flex-col md:flex-row gap-8 items-center ${
              index % 2 !== 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Project Image */}
            <div className="w-full md:w-3/5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10">
                <div className="absolute inset-0 bg-[var(--color-primary)]/20 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0 z-10 hidden dark:block"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Project Details */}
            <div className={`w-full md:w-2/5 flex flex-col ${
              index % 2 !== 0 ? 'md:items-start text-left' : 'md:items-end md:text-right text-left'
            }`}>
              <p className="text-[var(--color-primary)] font-mono text-sm tracking-wide mb-2 uppercase">Featured Project</p>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[var(--text-color)]">{project.title}</h3>
              
              <div className="glass-card p-6 rounded-xl mb-6 relative z-20 shadow-xl">
                <p className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>

              <ul className={`flex flex-wrap text-sm text-[var(--text-muted)] font-mono gap-4 mb-8 ${
                index % 2 !== 0 ? 'justify-start' : 'md:justify-end justify-start'
              }`}>
                {project.tags.map(tag => (
                  <li key={tag} className="whitespace-nowrap px-3 py-1 glass rounded-full text-xs text-[var(--color-primary)] font-medium">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className={`flex items-center gap-4 ${
                index % 2 !== 0 ? 'justify-start' : 'md:justify-end justify-start'
              }`}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-all duration-300 hover:scale-110 p-2">
                    <FiGithub size={24} />
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-all duration-300 hover:scale-110 p-2">
                    <FiExternalLink size={24} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
