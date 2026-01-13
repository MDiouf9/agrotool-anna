import { useEffect, useRef } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import MissionImage from "../assets/agro_tool/ferme.jpeg";

export default function APropos() {
  const section1Ref = useRef(null)
  const section2Ref = useRef(null)
  const section3Ref = useRef(null)

  // Images (remplacez par vos vraies images)
  const HeroImage = "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=800&fit=crop"
  const TeamImage = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop"
  

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in')
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    if (section1Ref.current) observer.observe(section1Ref.current)
    if (section2Ref.current) observer.observe(section2Ref.current)
    if (section3Ref.current) observer.observe(section3Ref.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-gray-50">
      <Header />
      
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>

      {/* Hero Section */}
      <section 
        ref={section1Ref}
        className="relative min-h-[70vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${HeroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
           
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Connecter les <span className="text-green-400">Producteurs</span> aux Consommateurs
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              AgroTool est la plateforme qui révolutionne la vente de fruits et légumes au Sénégal. 
              Nous croyons en une alimentation saine, locale et accessible pour tous.
            </p>
           <a
  href="/contact"
  className="
    inline-block
    bg-green-600 md:bg-emerald-600
    text-white
    px-4 py-2
    md:px-8 md:py-4
    rounded-lg
    mb-16 sm:mb-24 md:mb-0
  "
>
  Contactez-nous
</a>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section ref={section2Ref} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Chez AgroTool, notre mission est de créer un pont direct entre les agriculteurs sénégalais 
                et les consommateurs urbains. Nous voulons garantir des produits frais, de qualité et à des 
                prix justes pour tous.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                En éliminant les intermédiaires, nous permettons aux producteurs d'obtenir une rémunération 
                équitable tout en offrant aux consommateurs des fruits et légumes fraîchement cueillis.
              </p>
            </div>
            <div className="relative">
              <img 
                src={MissionImage} 
                alt="Notre Mission" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-xl shadow-xl">
                <p className="text-4xl font-bold">100%</p>
                <p className="text-sm">Produits Locaux</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <p className="text-5xl font-bold text-green-600 mb-2">50+</p>
              <p className="text-gray-700 font-medium">Producteurs Partenaires</p>
            </div>
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <p className="text-5xl font-bold text-green-600 mb-2">10,000+</p>
              <p className="text-gray-700 font-medium">Clients Satisfaits</p>
            </div>
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <p className="text-5xl font-bold text-green-600 mb-2">24h</p>
              <p className="text-gray-700 font-medium">Livraison à Dakar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-600 font-semibold text-sm uppercase tracking-wider mb-4">
              Notre Histoire
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Comment Tout a Commencé
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              De l'idée à la réalité : l'histoire de notre engagement pour une agriculture locale et durable
            </p>
          </div>

          <div className="space-y-12">
            {/* Timeline Item 1 */}
            <div className="flex items-center gap-8">
              <div className="hidden md:block flex-shrink-0 w-32">
                <div className="bg-green-600 text-white px-6 py-3 rounded-full text-center font-bold">
                  2022
                </div>
              </div>
              <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">La Naissance d'AgroTool</h3>
                <p className="text-gray-700">
                  Fondée par des passionnés d'agriculture et de technologie, AgroTool naît de la volonté 
                  de moderniser la distribution de produits frais au Sénégal.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="flex items-center gap-8">
              <div className="hidden md:block flex-shrink-0 w-32">
                <div className="bg-green-600 text-white px-6 py-3 rounded-full text-center font-bold">
                  2023
                </div>
              </div>
              <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Expansion Rapide</h3>
                <p className="text-gray-700">
                  Plus de 50 agriculteurs rejoignent notre réseau. Nous livrons maintenant 500 commandes 
                  par semaine dans toute la région de Dakar.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="flex items-center gap-8">
              <div className="hidden md:block flex-shrink-0 w-32">
                <div className="bg-green-600 text-white px-6 py-3 rounded-full text-center font-bold">
                  2024
                </div>
              </div>
              <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovation Continue</h3>
                <p className="text-gray-700">
                  Lancement de notre application mobile et expansion vers de nouvelles régions. 
                  AgroTool devient la référence pour les produits frais au Sénégal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section ref={section3Ref} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-600 font-semibold text-sm uppercase tracking-wider mb-4">
              Nos Valeurs
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ce Qui Nous Guide
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Valeur 1 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Qualité</h3>
              <p className="text-gray-700">
                Nous sélectionnons rigoureusement nos produits pour garantir fraîcheur et saveur à chaque commande.
              </p>
            </div>

            {/* Valeur 2 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Équité</h3>
              <p className="text-gray-700">
                Nous assurons une rémunération juste pour les producteurs et des prix accessibles pour les consommateurs.
              </p>
            </div>

            {/* Valeur 3 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">♻️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Durabilité</h3>
              <p className="text-gray-700">
                Nous promouvons une agriculture locale et responsable pour préserver notre environnement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Rejoignez l'Aventure AgroTool
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Découvrez nos produits frais et soutenez l'agriculture locale sénégalaise
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/produits" 
              className="px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition duration-300 shadow-lg"
            >
              Voir Nos Produits
            </a>
            <a 
              href="/contact" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition duration-300"
            >
              Nous Contacter
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}