import { User, GraduationCap, Briefcase, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Qui est Louis Kouakou-Habonouan ?
            </h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <User className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Un Enfant du Gbêkê</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Né et élevé dans la région du Gbêkê, Louis Kouakou-Habonouan connaît intimement les défis et les aspirations des populations de Bouaké, Bounda, Brobo et Mamini.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <GraduationCap className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Formation Solide</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Diplômé en administration publique et développement territorial, il possède les compétences nécessaires pour porter la voix de la région au niveau national.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Briefcase className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Expérience Terrain</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Pendant plus de 15 ans, il a travaillé au cœur des communautés locales, menant des projets de développement et établissant des partenariats pour améliorer les conditions de vie.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Award className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Engagement Reconnu</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Reconnu pour son intégrité et son dévouement, Louis a reçu de nombreuses distinctions pour son travail communautaire et son leadership au service du développement local.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl">
              <blockquote className="text-xl text-gray-800 italic leading-relaxed mb-6">
                "Mon engagement envers le Gbêkê n'est pas nouveau. Depuis toujours, j'ai consacré ma vie à servir nos communautés. Aujourd'hui, je me présente pour porter votre voix à l'Assemblée nationale et transformer nos aspirations en réalité."
              </blockquote>
              <p className="text-right text-gray-900 font-bold">
                - Louis Kouakou-Habonouan
              </p>
            </div>
          </div>

          <div className="bg-orange-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Un Leader Proche de Vous</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto">
              Louis Kouakou-Habonouan n'est pas un politicien de carrière. C'est un homme de terrain qui comprend vos préoccupations quotidiennes parce qu'il les a vécues. Il s'engage à rester à votre écoute et à travailler sans relâche pour le développement du Gbêkê.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
