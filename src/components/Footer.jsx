import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="py-8 text-center border-t border-[rgba(255,255,255,0.1)] mt-20">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className="flex space-x-6 mb-4">
          <a href="https://github.com/souravthakur" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors">
            <FiGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/souravthakur" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors">
            <FiLinkedin size={24} />
          </a>
          <a href="mailto:sourav@example.com" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors">
            <FiMail size={24} />
          </a>
        </div>
        <p className="text-[var(--text-muted)] text-sm">
          &copy; {new Date().getFullYear()} Sourav. Designed & Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
