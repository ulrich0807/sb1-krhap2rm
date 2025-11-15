import { Stethoscope, GraduationCap, Zap, Sprout, Building2, Users } from 'lucide-react';

export default function Program() {
  const priorities = [
    {
      icon: Stethoscope,
      title: 'Amélioration de la Santé',
      items: [
        'Construction et équipement de centres de santé modernes dans chaque sous-préfecture',
        'Recrutement de personnel médical qualifié',
        'Programme de santé maternelle et infantile',
        'Accès aux médicaments essentiels à prix abordables'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Éducation de Qualité',
      items: [
        'Réhabilitation et construction d\'écoles et de collèges',
        'Bourses d\'études pour les élèves méritants',
        'Formation professionnelle et technique pour les jeunes',
        'Programme d\'alphabétisation pour les adultes'
      ]
    },
    {
      icon: Zap,
      title: 'Infrastructure & Électrification',
      items: [
        'Extension du réseau électrique dans toutes les localités',
        'Réhabilitation et bitumage des routes inter-communales',
        'Accès à l\'eau potable pour tous',
        'Amélioration des infrastructures de marché'
      ]
    },
    {
      icon: Sprout,
      title: 'Agriculture & Économie Rurale',
      items: [
        'Subventions pour les intrants agricoles',
        'Formation aux techniques agricoles modernes',
        'Facilitation d\'accès au crédit agricole',
        'Création de coopératives et de centres de stockage'
      ]
    },
    {
      icon: Building2,
      title: 'Création d\'Emplois',
      items: [
        'Soutien aux petites et moyennes entreprises',
        'Programmes d\'entrepreneuriat pour les jeunes',
        'Attraction d\'investissements dans la région',
        'Développement de l\'artisanat local'
      ]
    },
    {
      icon: Users,
      title: 'Autonomisation des Femmes',
      items: [
        'Programmes de microcrédit pour les femmes entrepreneures',
        'Formation professionnelle adaptée',
        'Protection sociale et juridique renforcée',
        'Soutien aux associations féminines'
      ]
    }
  ];

  return (
    <section id="programme" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Notre Programme pour le Gbêkê
            </h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Un plan concret et réalisable pour transformer notre région et améliorer la vie de tous
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {priorities.map((priority, index) => {
              const Icon = priority.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-orange-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-orange-600 p-3 rounded-lg">
                      <Icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {priority.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {priority.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-orange-600 mt-1">✓</span>
                        <span className="text-gray-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-orange-600 text-white p-10 rounded-2xl text-center">
            <h3 className="text-3xl font-bold mb-6">
              Un Engagement de Transparence
            </h3>
            <p className="text-lg leading-relaxed max-w-4xl mx-auto">
              Chaque trimestre, je m'engage à organiser des assemblées publiques dans chaque commune pour rendre compte de l'avancement de nos projets. Votre participation et votre contrôle sont essentiels pour garantir que vos intérêts sont réellement défendus à l'Assemblée nationale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
