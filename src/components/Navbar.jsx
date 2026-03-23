import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState('/pic.jpeg');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'glass py-3 shadow-md' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo with square profile picture (place /public/pic.jpeg) */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-start text-2xl font-bold tracking-tighter"
        >
          <img
            src={avatarSrc}
            alt="Sourav profile"
            className="w-10 h-10 object-cover mr-3 rounded-full border-2 border-[var(--color-primary)] self-start flex-shrink-0 cursor-pointer"
            title="Open full image"
            onError={(e) => {
              // Try the dist folder if the image isn't in public
              const src = e.currentTarget.src || '';
              if (src.endsWith('/pic.jpeg')) {
                e.currentTarget.src = '/dist/pic.jpeg';
                setAvatarSrc('/dist/pic.jpeg');
              } else if (src.endsWith('/dist/pic.jpeg')) {
                // last resort: use an existing image in public
                e.currentTarget.src = '/souravcv_page-0001.jpg';
                setAvatarSrc('/souravcv_page-0001.jpg');
              } else {
                e.currentTarget.style.display = 'none';
              }
            }}
            onClick={(e) => {
              // open in-page zoom modal
              e.preventDefault();
              e.stopPropagation();
              const src = e.currentTarget.src;
              if (src) {
                setAvatarSrc(src);
                setAvatarOpen(true);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                const src = e.currentTarget.src;
                if (src) {
                  setAvatarSrc(src);
                  setAvatarOpen(true);
                }
              }
            }}
            role="button"
            tabIndex={0}
          />
          Sourav<span className="text-[var(--color-primary)]">.dev</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex space-x-6">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {link.name}
              </motion.a>
            ))}
          </nav>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-[var(--text-color)] hover:bg-opacity-10 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-gray-200 dark:border-gray-800"
          >
            <nav className="flex flex-col py-4 px-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium hover:text-[var(--color-primary)] transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
      <AnimatePresence>
        {avatarOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAvatarOpen(false)}
            aria-modal="true"
            role="dialog"
          >
            <motion.div
              className="max-w-[90%] max-h-[90%] p-4"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={avatarSrc} alt="Profile large" className="w-auto h-auto max-h-[80vh] rounded-lg shadow-2xl" />
            </motion.div>
            <button
              onClick={() => setAvatarOpen(false)}
              className="absolute top-6 right-6 text-white p-2 bg-black/40 rounded-full"
              aria-label="Close image"
            >
              <FiX size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
