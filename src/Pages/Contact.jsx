import { useEffect, useRef } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

export default function Contact() {
  const section1Ref = useRef(null)
  const section2Ref = useRef(null)

  // Remplacez par votre numéro WhatsApp (format international sans + ni espaces)
  const whatsappNumber = "221781521012" // Exemple: 221 = Sénégal
  const whatsappMessage = "Bonjour AgroTool, je souhaite en savoir plus sur vos produits frais."

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  // Image de fond
  const HeroImage = "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=1200&h=800&fit=crop"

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

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section 
        ref={section1Ref}
        className="relative min-h-[60vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${HeroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="text-green-400 font-semibold text-sm uppercase tracking-wider mb-4">
            Contactez-nous
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Parlons de <span className="text-green-400">Vos Besoins</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Notre équipe est à votre écoute pour répondre à toutes vos questions sur nos produits frais
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section ref={section2Ref} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Card WhatsApp */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl text-center border-2 border-green-200 hover:border-green-400 transition duration-300">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp</h3>
              <p className="text-gray-700 mb-4">
                Contactez-nous directement sur WhatsApp pour une réponse rapide
              </p>
              <p className="text-green-600 font-semibold mb-4">+221 77 123 45 67</p>
            </div>

            {/* Card Email */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Email</h3>
              <p className="text-gray-700 mb-4">
                Envoyez-nous un email et nous vous répondrons sous 24h
              </p>
              <a href="mailto:contact@agrotool.sn" className="text-green-600 font-semibold hover:text-green-700">
                contact@agrotool.sn
              </a>
            </div>

            {/* Card Téléphone */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Téléphone</h3>
              <p className="text-gray-700 mb-4">
                Appelez-nous du lundi au samedi de 8h à 19h
              </p>
              <a href="tel:+221771234567" className="text-green-600 font-semibold hover:text-green-700">
                +221 77 123 45 67
              </a>
            </div>
          </div>

          {/* CTA WhatsApp Principal */}
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl p-12 text-center shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Commandez Maintenant sur WhatsApp
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Cliquez sur le bouton ci-dessous pour discuter avec notre équipe et passer votre commande directement sur WhatsApp
              </p>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-green-600 font-bold text-lg rounded-full hover:bg-gray-100 transition duration-300 shadow-xl pulse-animation"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Discuter sur WhatsApp
              </a>
              <p className="text-white/80 mt-6 text-sm">
                Réponse en moins de 5 minutes pendant les heures d'ouverture
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Horaires et Adresse */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Informations Pratiques
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Horaires */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Horaires d'Ouverture</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-700">Lundi - Vendredi</span>
                  <span className="text-gray-600">8h00 - 19h00</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-700">Samedi</span>
                  <span className="text-gray-600">8h00 - 17h00</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="font-semibold text-gray-700">Dimanche</span>
                  <span className="text-red-600 font-semibold">Fermé</span>
                </div>
              </div>
            </div>

            {/* Adresse */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Notre Adresse</h3>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  <strong>AgroTool Sénégal</strong><br />
                  Rue 123, Almadies<br />
                  Dakar, Sénégal
                </p>
                <a 
                  href="https://maps.google.com/?q=Dakar,Senegal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                  Voir sur Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rapide */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h2>
          </div>

          <div className="space-y-6">
            <details className="bg-gray-50 p-6 rounded-xl">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Comment passer commande ?
              </summary>
              <p className="mt-4 text-gray-700">
                Cliquez simplement sur le bouton WhatsApp ci-dessus, envoyez-nous votre liste de courses et nous vous confirmerons la disponibilité et le prix.
              </p>
            </details>

            <details className="bg-gray-50 p-6 rounded-xl">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Quel est le délai de livraison ?
              </summary>
              <p className="mt-4 text-gray-700">
                Nous livrons dans les 24h à Dakar pour toute commande passée avant 15h. Livraison express possible selon disponibilité.
              </p>
            </details>

            <details className="bg-gray-50 p-6 rounded-xl">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Quels sont les modes de paiement acceptés ?
              </summary>
              <p className="mt-4 text-gray-700">
                Nous acceptons les paiements en espèces à la livraison, Orange Money, Wave et virements bancaires.
              </p>
            </details>

            <details className="bg-gray-50 p-6 rounded-xl">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Y a-t-il un montant minimum de commande ?
              </summary>
              <p className="mt-4 text-gray-700">
                Oui, le montant minimum de commande est de 5 000 FCFA pour bénéficier de la livraison gratuite à Dakar.
              </p>
            </details>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}