import React, { useEffect, useRef } from "react";
import Header from "../Components/Header";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Citron from '../assets/agro_tool/citron_moitier.png'

gsap.registerPlugin(ScrollTrigger);

function Accueille() {
  const titleRef = useRef([]);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const globalCitronRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Animation du titre lettre par lettre
    gsap.from(titleRef.current, {
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 0.6,
      ease: "power3.out",
    });

    // Animation du paragraphe + bouton
    gsap.from([textRef.current, buttonRef.current], {
      opacity: 0,
      y: 30,
      delay: 0.6,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
    });

    // Animation des cards
    gsap.from(cardsRef.current, {
      scrollTrigger: {
        trigger: cardsRef.current[0],
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      stagger: 0.2,
      duration: 0.8,
      ease: "power3.out",
    });

    // ANIMATION GLOBALE DU CITRON À TRAVERS TOUTES LES SECTIONS
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section1Ref.current,
        start: "top top",
        end: () => `+=${section1Ref.current.offsetHeight + section2Ref.current.offsetHeight + section3Ref.current.offsetHeight}`,
        scrub: 1.5,
        pin: globalCitronRef.current,
        pinSpacing: false,
      }
    });

    // Section 1: Citron au centre, grand
    tl.to(globalCitronRef.current, {
      top: "50%",
      left: "50%",
      x: "-50%",
      y: "-50%",
      scale: 1.2,
      rotation: 0,
      opacity: 1,
      duration: 1,
    })
    // Transition vers section 2: Se déplace vers la première card
    .to(globalCitronRef.current, {
      top: "120vh",
      left: "20%",
      x: "0%",
      y: "0%",
      scale: 0.6,
      rotation: 15,
      duration: 1,
    })
    // Section 2: Se pose sur la card
    .to(globalCitronRef.current, {
      top: "140vh",
      left: "15%",
      scale: 0.5,
      rotation: 0,
      duration: 0.5,
    })
    // Transition vers section 3: Se déplace vers la gauche
    .to(globalCitronRef.current, {
      top: "220vh",
      left: "10%",
      scale: 0.7,
      rotation: -20,
      duration: 1,
    })
    // Section 3: Position finale dans la boîte de gauche
    .to(globalCitronRef.current, {
      top: "250vh",
      left: "20%",
      scale: 1,
      rotation: 0,
      duration: 0.5,
    });

  }, []);

  const title = "Bienvenue sur AgroTool";

  return (
    <div>
      <Header />
      
      {/* CITRON GLOBAL QUI SE DÉPLACE À TRAVERS TOUTES LES SECTIONS */}
      <div 
        ref={globalCitronRef}
        className="fixed w-64 h-64 z-50 pointer-events-none"
        style={{ 
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <img
          src={Citron}
          alt="Global Citron"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>

      {/* SECTION 1 - Hero */}
      <section ref={section1Ref} className="bg-emerald-100 py-24 relative overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          {/* Texte centré en haut */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              {title.split("").map((letter, index) => (
                <span
                  key={index}
                  ref={(el) => (titleRef.current[index] = el)}
                  className={letter === " " ? "mr-2" : ""}
                >
                  {letter}
                </span>
              ))}
            </h1>
            <p
              ref={textRef}
              className="mt-4 text-gray-700 text-lg md:text-xl max-w-3xl mx-auto"
            >
              La meilleure plateforme pour trouver vos outils agricoles,
              machines modernes et équipements à prix avantageux.
            </p>
            <button
              ref={buttonRef}
              className="mt-6 px-8 py-3 bg-green-600 text-white font-semibold 
                         rounded-lg hover:bg-green-700 transition duration-300 shadow"
            >
              Explorer nos Produits
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 - Cards */}
      <section ref={section2Ref} className="bg-white py-24 relative overflow-hidden min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Nos Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Card 1 */}
            <div
              ref={(el) => (cardsRef.current[0] = el)}
              className="bg-emerald-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 relative"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">🌱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Outils Modernes
              </h3>
              <p className="text-gray-600">
                Découvrez notre gamme d'outils agricoles de dernière génération pour optimiser vos récoltes.
              </p>
            </div>

            {/* Card 2 */}
            <div
              ref={(el) => (cardsRef.current[1] = el)}
              className="bg-emerald-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">🚜</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Machines Performantes
              </h3>
              <p className="text-gray-600">
                Tracteurs, moissonneuses et équipements pour améliorer votre productivité.
              </p>
            </div>

            {/* Card 3 */}
            <div
              ref={(el) => (cardsRef.current[2] = el)}
              className="bg-emerald-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">💰</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Prix Compétitifs
              </h3>
              <p className="text-gray-600">
                Des tarifs avantageux et des offres spéciales toute l'année pour nos clients.
              </p>
            </div>

            {/* Card 4 */}
            <div
              ref={(el) => (cardsRef.current[3] = el)}
              className="bg-emerald-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Support Client
              </h3>
              <p className="text-gray-600">
                Une équipe dédiée à votre service pour vous accompagner dans vos projets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - Image à gauche, texte à droite */}
      <section ref={section3Ref} className="bg-emerald-50 py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Boîte gauche - Zone pour le citron */}
            <div className="bg-white p-8 rounded-2xl shadow-xl min-h-[400px] flex items-center justify-center relative">
              {/* Le citron global viendra se positionner ici */}
              <div className="text-gray-300 text-center">
                <p className="text-lg">Image citron en déplacement</p>
              </div>
            </div>

            {/* Boîte droite avec texte */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Pourquoi Choisir AgroTool ?
              </h2>
              <p className="text-gray-700 text-lg mb-4">
                Depuis plus de 10 ans, AgroTool accompagne les agriculteurs dans leur quête de modernisation et d'efficacité.
              </p>
              <p className="text-gray-700 text-lg mb-4">
                Nous proposons une sélection rigoureuse d'équipements testés et approuvés par des professionnels du secteur agricole.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">✓</span>
                  <span className="text-gray-700">Garantie étendue sur tous nos produits</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">✓</span>
                  <span className="text-gray-700">Livraison rapide partout au Sénégal</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">✓</span>
                  <span className="text-gray-700">Formation gratuite à l'utilisation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold mr-2">✓</span>
                  <span className="text-gray-700">Service après-vente réactif</span>
                </li>
              </ul>
              <button className="mt-8 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300 shadow">
                En Savoir Plus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accueille;