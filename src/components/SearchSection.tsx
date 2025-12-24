import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchSection: React.FC = () => {
  const [searchCriteria, setSearchCriteria] = useState({
    marque: '',
    modele: '',
    prixMin: '',
    prixMax: '',
    kilometrage: '',
    carburant: '',
  });

  return (
    <section id="recherche" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Recherche <span className="text-[#C62828]">avancée</span>
          </h2>
          <p className="text-gray-400 text-lg">Trouvez le véhicule de vos rêves en quelques clics</p>
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 border border-white/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Marque</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#C62828] transition-colors"
                placeholder="Ex: Peugeot"
                value={searchCriteria.marque}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, marque: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Modèle</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#C62828] transition-colors"
                placeholder="Ex: 308"
                value={searchCriteria.modele}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, modele: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Prix min</label>
              <input
                type="number"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#C62828] transition-colors"
                placeholder="0 €"
                value={searchCriteria.prixMin}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, prixMin: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Prix max</label>
              <input
                type="number"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#C62828] transition-colors"
                placeholder="50000 €"
                value={searchCriteria.prixMax}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, prixMax: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Kilométrage max</label>
              <input
                type="number"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#C62828] transition-colors"
                placeholder="100000 km"
                value={searchCriteria.kilometrage}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, kilometrage: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-white mb-2 text-sm font-semibold">Carburant</label>
              <select
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:border-[#C62828] transition-colors"
                value={searchCriteria.carburant}
                onChange={(e) => setSearchCriteria({ ...searchCriteria, carburant: e.target.value })}
              >
                <option value="">Tous</option>
                <option value="essence">Essence</option>
                <option value="diesel">Diesel</option>
                <option value="electrique">Électrique</option>
                <option value="hybride">Hybride</option>
              </select>
            </div>
          </div>

          <motion.button
            className="w-full sm:w-auto px-8 py-4 bg-[#C62828] text-white rounded-lg text-lg font-semibold hover:bg-[#B71C1C] transition-colors shadow-lg"
            whileHover={{ scale: 1.02, boxShadow: '0 15px 35px rgba(198, 40, 40, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            Rechercher
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default SearchSection;
