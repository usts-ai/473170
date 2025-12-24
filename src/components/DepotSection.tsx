import React from 'react';
import { motion } from 'framer-motion';

const DepotSection: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Création de compte',
      description: 'Inscription rapide en quelques secondes',
      icon: '👤',
    },
    {
      number: '2',
      title: 'Pré-remplissage des données',
      description: 'Informations techniques pré-remplies automatiquement',
      icon: '📝',
    },
    {
      number: '3',
      title: 'Estimation en ligne',
      description: 'Évaluation instantanée de votre véhicule',
      icon: '💰',
    },
    {
      number: '4',
      title: 'Upload photos & documents',
      description: 'Téléchargez vos photos et documents en quelques clics',
      icon: '📸',
    },
    {
      number: '5',
      title: 'Signature électronique',
      description: 'Signez votre mandat de vente en ligne',
      icon: '✍️',
    },
    {
      number: '6',
      title: 'Multi-diffusion automatique',
      description: 'Votre annonce diffusée sur toutes les plateformes',
      icon: '🚀',
    },
  ];

  return (
    <section id="depot" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Dépôt de véhicule <span className="text-[#C62828]">simplifié</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Vendez votre véhicule en toute simplicité grâce à notre processus 100% digital
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#C62828] rounded-full flex items-center justify-center text-white font-bold text-xl">
                {step.number}
              </div>
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-300">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            className="px-10 py-5 bg-[#C62828] text-white rounded-lg text-xl font-semibold hover:bg-[#B71C1C] transition-colors shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(198, 40, 40, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer mon dépôt gratuit
          </motion.button>
          <p className="text-gray-400 mt-4 text-sm">Aucun frais caché • Processus 100% sécurisé</p>
        </motion.div>
      </div>
    </section>
  );
};

export default DepotSection;
