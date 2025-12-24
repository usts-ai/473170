import React from 'react';
import { motion } from 'framer-motion';

interface Vehicle {
  id: number;
  marque: string;
  modele: string;
  prix: number;
  kilometrage: number;
  annee: number;
  carburant: string;
  image: string;
}

const vehicles: Vehicle[] = [
  {
    id: 1,
    marque: 'Peugeot',
    modele: '308',
    prix: 18900,
    kilometrage: 45000,
    annee: 2020,
    carburant: 'Essence',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
  },
  {
    id: 2,
    marque: 'BMW',
    modele: 'Série 3',
    prix: 32900,
    kilometrage: 32000,
    annee: 2021,
    carburant: 'Diesel',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
  },
  {
    id: 3,
    marque: 'Tesla',
    modele: 'Model 3',
    prix: 38900,
    kilometrage: 15000,
    annee: 2022,
    carburant: 'Électrique',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
  },
  {
    id: 4,
    marque: 'Audi',
    modele: 'A4',
    prix: 27900,
    kilometrage: 55000,
    annee: 2019,
    carburant: 'Diesel',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
  },
  {
    id: 5,
    marque: 'Mercedes',
    modele: 'Classe C',
    prix: 34900,
    kilometrage: 28000,
    annee: 2021,
    carburant: 'Hybride',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
  },
  {
    id: 6,
    marque: 'Renault',
    modele: 'Clio',
    prix: 12900,
    kilometrage: 38000,
    annee: 2020,
    carburant: 'Essence',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
  },
];

const FeaturedVehicles: React.FC = () => {
  return (
    <section id="vehicules" className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Véhicules en <span className="text-[#C62828]">vedette</span>
          </h2>
          <p className="text-gray-400 text-lg">Découvrez notre sélection de véhicules d'exception</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-[#C62828] transition-colors"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.marque} ${vehicle.modele}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#C62828] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {vehicle.annee}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {vehicle.marque} {vehicle.modele}
                </h3>
                <div className="flex flex-wrap gap-4 mb-4 text-gray-400 text-sm">
                  <span>{vehicle.kilometrage.toLocaleString()} km</span>
                  <span>{vehicle.carburant}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#C62828]">
                    {vehicle.prix.toLocaleString()} €
                  </span>
                  <motion.button
                    className="px-6 py-2 bg-[#C62828] text-white rounded-lg hover:bg-[#B71C1C] transition-colors font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir détails
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            className="px-8 py-4 bg-transparent border-2 border-[#C62828] text-[#C62828] rounded-lg text-lg font-semibold hover:bg-[#C62828] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les véhicules
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedVehicles;
