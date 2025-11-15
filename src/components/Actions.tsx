import { CheckCircle, MapPin } from 'lucide-react';

export default function Actions() {
  const accomplishments = [
    {
      location: 'Bounda',
      actions: [
        'Construction d\'un forage moderne offrant de l\'eau potable à plus de 2000 personnes',
        'Réhabilitation de l\'école primaire publique avec distribution de fournitures scolaires',
        'Création d\'une coopérative agricole regroupant 150 producteurs de cacao'
      ]
    },
    {
      location: 'Brobo',
      actions: [
        'Installation de panneaux solaires dans le centre de santé communautaire',
        'Programme de formation en maraîchage pour 80 femmes',
        'Réfection de 5 km de pistes rurales facilitant l\'accès au marché'
      ]
    },
    {
      location: 'Mamini',
      actions: [
        'Don de kits scolaires à 300 élèves défavorisés',
        'Mise en place d\'un programme de microcrédit pour 60 petits commerçants',
        'Appui à la construction d\'un magasin de stockage pour les producteurs de maïs'
      ]
    },
    {
      location: 'Bouaké',
      actions: [
        'Partenariat avec des ONG pour des programmes d\'insertion professionnelle des jeunes',
        'Soutien aux associations de femmes entrepreneures avec formations et équipements',
        'Organisation de campagnes de sensibilisation sanitaire touchant plus de 5000 personnes'
      ]
    }
  ];

  return (
    <section id="actions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nos Actions Concrètes
            </h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Avant même d'être élu, Louis Kouakou-Habonouan a déjà agi pour améliorer les conditions de vie dans le Gbêkê
            </p>
          </div>

          <div className="space-y-8">
            {accomplishments.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="text-orange-600" size={28} />
                  <h3 className="text-2xl font-bold text-gray-900">
                    {item.location}
                  </h3>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {item.actions.map((action, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                      <p className="text-gray-700 leading-relaxed">
                        {action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-orange-600 text-white p-8 rounded-xl">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-xl">Années d'Engagement</div>
            </div>
            <div className="bg-orange-600 text-white p-8 rounded-xl">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-xl">Projets Réalisés</div>
            </div>
            <div className="bg-orange-600 text-white p-8 rounded-xl">
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <div className="text-xl">Vies Impactées</div>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-orange-600 to-red-600 text-white p-10 rounded-2xl text-center">
            <h3 className="text-3xl font-bold mb-6">
              Pourquoi Voter Louis Kouakou-Habonouan ?
            </h3>
            <div className="max-w-4xl mx-auto space-y-4 text-lg">
              <p className="leading-relaxed">
                ✓ Un leader qui a déjà fait ses preuves sur le terrain
              </p>
              <p className="leading-relaxed">
                ✓ Une connaissance approfondie des réalités locales
              </p>
              <p className="leading-relaxed">
                ✓ Un programme concret et réalisable
              </p>
              <p className="leading-relaxed">
                ✓ Un engagement de transparence et de proximité
              </p>
              <p className="leading-relaxed">
                ✓ Une voix forte pour défendre le Gbêkê à l'Assemblée nationale
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
