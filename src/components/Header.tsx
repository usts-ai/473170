import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.95)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        opacity: headerOpacity,
        backgroundColor: headerBackground,
      }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl font-bold text-white">
              Auto<span className="text-[#C62828]">Vente</span>
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <motion.a
              href="#accueil"
              className="text-white hover:text-[#C62828] transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              Accueil
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C62828] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
            <motion.a
              href="#recherche"
              className="text-white hover:text-[#C62828] transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              Recherche
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C62828] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
            <motion.a
              href="#depot"
              className="text-white hover:text-[#C62828] transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              Dépôt véhicule
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C62828] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
            <motion.a
              href="#vehicules"
              className="text-white hover:text-[#C62828] transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              Véhicules
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C62828] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
            <motion.button
              className="px-6 py-2 bg-[#C62828] text-white rounded-lg hover:bg-[#B71C1C] transition-colors font-semibold"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(198, 40, 40, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Connexion
            </motion.button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 space-y-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <a href="#accueil" className="block text-white hover:text-[#C62828] transition-colors">Accueil</a>
            <a href="#recherche" className="block text-white hover:text-[#C62828] transition-colors">Recherche</a>
            <a href="#depot" className="block text-white hover:text-[#C62828] transition-colors">Dépôt véhicule</a>
            <a href="#vehicules" className="block text-white hover:text-[#C62828] transition-colors">Véhicules</a>
            <button className="w-full px-6 py-2 bg-[#C62828] text-white rounded-lg hover:bg-[#B71C1C] transition-colors font-semibold">
              Connexion
            </button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
