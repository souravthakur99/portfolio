import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const experiences = [
  {
    role: 'Software Developer Intern',
    company: 'Tech Corp',
    date: 'Summer 2023',
    description: [
      'Collaborated with a team of 4 to design and implement a scalable REST API.',
      'Optimized database queries in MySQL, improving data retrieval speeds by 30%.',
      'Integrated third-party APIs for seamless data synchronization.',
    ]
  },
  {
    role: 'Full Stack Development Training',
    company: 'Lovely Professional University (LPU)',
    date: '2021 - 2024',
    description: [
      'Graduated with an excellent CGPA of 8.2.',
      'Mastered core concepts of Data Structures and Algorithms using Java and C++.',
      'Developed multiple web applications using React, Node.js, and Spring Boot.',
      'Participated in hackathons and coding competitions, focusing on optimized problem solving.',
    ]
  },
  {
    role: 'Senior Secondary Education (12th)',
    company: 'Montessori Cambridge School',
    date: '2022 - 2023',
    description: [
      'Achieved an excellent score of 90%.',
      'Completed Class 12th with a strong focus on Mathematics, Physics, and Chemistry.',
    ]
  },
  {
    role: 'Secondary Education (10th)',
    company: 'Montessori Cambridge School',
    date: '2020 - 2021',
    description: [
      'Achieved an outstanding score of 94%.',
      'Successfully completed Class 10th with strong academic performance.',
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen py-24">
      <SectionHeading title="Experience & Education" subtitle="My journey so far" />

      <div className="max-w-4xl mx-auto mt-16 px-4 relative">
        {/* Vertical Line */}
        <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-primary-dark)] to-transparent opacity-30 hidden sm:block"></div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col sm:flex-row items-center justify-between w-full ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''
                }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-[var(--bg-color)] border-4 border-[var(--color-primary)] z-10 shadow-[0_0_15px_rgba(170,59,255,0.6)] hidden sm:block"></div>

              {/* Content box */}
              <div className="w-full sm:w-5/12 ml-16 sm:ml-0">
                <div className={`glass-card p-6 rounded-2xl shadow-lg relative ${index % 2 === 0 ? 'text-left' : 'sm:text-right text-left'
                  }`}>
                  {/* Arrow for desktop */}
                  <div className={`hidden sm:block absolute top-6 w-4 h-4 glass-card transform rotate-45 border-t-0 border-l-0 ${index % 2 === 0 ? '-left-2 border-b-0 border-r-0' : '-right-2 border-b border-r'
                    }`}></div>

                  <span className="text-[var(--color-primary)] font-mono text-sm tracking-widest font-bold mb-2 inline-block">
                    {exp.date}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--text-color)] mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-[var(--text-muted)] font-medium mb-4">{exp.company}</h4>

                  <ul className={`text-[var(--text-muted)] text-sm space-y-2 list-none ${index % 2 === 0 ? 'pl-0' : 'sm:pr-0 pl-0'
                    }`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="relative pl-5 sm:pl-0">
                        {/* Custom bullet list logic can go here if needed */}
                        <span className={`absolute top-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] ${index % 2 === 0 ? 'left-0' : 'left-0 sm:left-auto sm:-right-4'
                          }`}></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
