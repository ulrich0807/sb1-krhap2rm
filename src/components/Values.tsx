import { Heart, Users, TrendingUp, Shield } from 'lucide-react';

export default function Values() {
  const values = [
    {
      icon: Heart,
      title: 'Intégrité',
      description: 'Un engagement transparent et honnête envers chaque citoyen. Vos intérêts avant tout.'
    },
    {
      icon: Users,
      title: 'Solidarité',
      description: 'Rassembler toutes les communautés du Gbêkê pour construire ensemble notre avenir.'
    },
    {
      icon: TrendingUp,
      title: 'Développement',
      description: 'Créer des opportunités économiques et sociales pour tous, particulièrement les jeunes.'
    },
    {
      icon: Shield,
      title: 'Justice Sociale',
      description: 'Garantir un accès équitable aux services publics et aux opportunités pour tous.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nos Valeurs Fondamentales
            </h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Des principes forts qui guident chaque décision et action pour le bien-être du Gbêkê
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
                >
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Icon className="text-orange-600" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 text-center leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
