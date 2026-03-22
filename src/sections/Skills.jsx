import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { 
  SiCplusplus, SiPython, SiJavascript, 
  SiSpringboot, SiMysql, SiMongodb
} from 'react-icons/si';
import { FaJava, FaReact, FaNodeJs, FaDocker, FaFigma } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: <FaJava />, color: '#ea2d2e' },
      { name: 'C++', icon: <SiCplusplus />, color: '#00599c' },
      { name: 'Python', icon: <SiPython />, color: '#3776ab' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#f7df1e' },
    ]
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'React', icon: <FaReact />, color: '#61dafb' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: '#6db33f' },
      { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
    ]
  },
  {
    title: 'Tools & DB',
    skills: [
      { name: 'Docker', icon: <FaDocker />, color: '#2496ed' },
      { name: 'MySQL', icon: <SiMysql />, color: '#4479a1' },
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47a248' },
      { name: 'Figma', icon: <FaFigma />, color: '#f24e1e' },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen py-24">
      <SectionHeading title="My Skills" subtitle="Core competencies" />
      
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {skillCategories.map((category, catIndex) => (
          <motion.div 
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: catIndex * 0.2 }}
            className="flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-6 text-center text-[var(--text-color)]">{category.title}</h3>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 flex-grow"
            >
              {category.skills.map((skill) => (
                <motion.div 
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: '0 10px 30px -10px rgba(170, 59, 255, 0.3)'
                  }}
                  className="glass-card flex flex-col items-center justify-center p-6 rounded-xl text-center group transition-all duration-300 relative overflow-hidden"
                >
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-transparent to-[var(--color-primary)] opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  ></div>
                  
                  <div 
                    className="text-4xl mb-3 transition-transform duration-300 group-hover:-translate-y-1"
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </div>
                  <span className="font-medium text-[var(--text-color)]">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
