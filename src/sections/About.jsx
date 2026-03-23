import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { FiCode, FiServer, FiLayout } from 'react-icons/fi';

const features = [
  {
    icon: <FiLayout size={24} />,
    title: 'Frontend Development',
    desc: 'Building responsive, accessible, and fast web interfaces using React and modern CSS.'
  },
  {
    icon: <FiServer size={24} />,
    title: 'Backend Engineering',
    desc: 'Designing robust REST APIs and microservices utilizing Spring Boot and Node.js.'
  },
  {
    icon: <FiCode size={24} />,
    title: 'Problem Solving',
    desc: 'Passionate about algorithms, system design, and creating optimized solutions.'
  }
];

const About = () => {
  return (
    <section id="about" className="min-h-screen py-24 flex flex-col justify-center">
      <SectionHeading title="About Me" subtitle="Get to know me" />
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-lg text-[var(--text-muted)] leading-relaxed"
        >
          <p>
            Hello! I'm <span className="text-[var(--color-primary)] font-semibold">Sourav</span>, a passionate Full Stack Developer with a strong focus on building exception digital experiences. I enjoy taking complex problems and turning them into simple and beautiful interface designs.
          </p>
          <p>
            My journey in software development started with a deep curiosity about how things work on the web. I honed my skills through rigorous programming and logic building at <span className="text-[var(--text-color)] font-medium">Lovely Professional University</span>, where I achieved a <span className="text-[var(--color-primary)] font-bold">CGPA of 8.28</span>. I am comfortable traversing the entire stack—from crafting pixel-perfect, interactive frontends using React to architecting secure backends with Spring Boot and Node.js.
          </p>
          <p>
            Whether I'm designing a RESTful API or creating smooth scroll animations with Framer Motion, I always strive for clean, maintainable code and exceptional user experiences.
          </p>
          
          <div className="pt-4">
            <a href="#contact" className="text-[var(--text-color)] font-bold border-b-2 border-[var(--color-primary)] pb-1 hover:text-[var(--color-primary)] transition-colors inline-flex items-center">
              Let's talk about your next project
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                →
              </motion.span>
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-[var(--text-color)]">{feature.title}</h3>
              <p className="text-[var(--text-muted)] leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
