import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Louis Kouakou-Habonouan</h3>
              <p className="text-gray-400 leading-relaxed">
                Candidat aux Élections Législatives 2025
                <br />
                Région du Gbêkê
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Nos Localités</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Bouaké-Sous-Préfecture</li>
                <li>Bounda</li>
                <li>Brobo</li>
                <li>Mamini</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+225 XX XX XX XX XX</li>
                <li>contact@louiskouakou2025.ci</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              Fait avec <Heart size={16} className="text-red-500" /> pour le développement du Gbêkê
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © 2025 Louis Kouakou-Habonouan - Tous droits réservés
            </p>
          </div>

          <div className="mt-8 text-center">
            <p className="text-orange-500 font-bold text-lg">
              Ensemble, construisons l'avenir du Gbêkê !
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
