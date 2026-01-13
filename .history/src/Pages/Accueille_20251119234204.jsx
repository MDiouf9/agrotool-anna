import React, { useEffect, useRef } from "react";
import Header from "../Components/Header";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Citron from '../assets/agro_tool/citron_moitier.png'
import <Papaya></Papaya> from '<div styleName={} />
<assets />
<agro_tool />
<papaya></papaya>.png' // Remplacez par vos vraies images
import Card2Image from '../assets/agro_tool/citron_moitier.png'
import Card3Image from '../assets/agro_tool/citron_moitier.png'
import Card4Image from '../assets/agro_tool/citron_moitier.png'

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

    /* 
    ═══════════════════════════════════════════════════════════════════
    ANIMATION GLOBALE DU CITRON À TRAVERS TOUTES LES SECTIONS
    ═══════════════════════════════════════════════════════════════════
    
    📍 COMMENT ÇA MARCHE :
    
    1. Le citron est en position FIXED (reste visible pendant le scroll)
    2. Une TIMELINE GSAP contrôle son parcours complet
    3. Le ScrollTrigger démarre dès le DÉBUT de la section 1
    4. L'animation dure sur TOUTE la hauteur des 3 sections
    5. "scrub: 1.5" = le citron se déplace en suivant votre scroll
    
    ═══════════════════════════════════════════════════════════════════
    */

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section1Ref.current, // Démarre à la section 1
        start: "top top", // Quand le haut de section1 touche le haut de la fenêtre
        end: () => `+=${section1Ref.current.offsetHeight + section2Ref.current.offsetHeight + section3Ref.current.offsetHeight}`, // Dure sur les 3 sections
        scrub: 1, // Animation fluide liée au scroll
        markers: false, // Mettez "true" pour voir les repères de debug
      }
    });

    /* 
    ═══════════════════════════════════════════════════════════════════
    SECTION 1 - HERO (0% → 33% du scroll total)
    ═══════════════════════════════════════════════════════════════════
    Le citron apparaît au centre de l'écran, grand et majestueux
    */
    tl.fromTo(globalCitronRef.current, 
      {
        top: "50%",
        left: "50%",
        x: "-50%",
        y: "-50%",
        scale: 1.3,
        rotation: -45,
        opacity: 0,
      },
      {
        top: "50%",
        left: "50%",
        x: "-50%",
        y: "-50%",
        scale: 1.3,
        rotation: 0,
        opacity: 1,
        duration: 2, // Durée relative dans la timeline
        ease: "power2.out",
      }
    )

    /* 
    ═══════════════════════════════════════════════════════════════════
    TRANSITION SECTION 1 → SECTION 2 (33% → 50% du scroll)
    ═══════════════════════════════════════════════════════════════════
    Le citron voyage vers la section 2 (les cards)
    */
    .to(globalCitronRef.current, {
      top: "25%", // Monte vers le haut
      left: "15%", // Se déplace à gauche
      x: "0%",
      y: "0%",
      scale: 0.8,
      rotation: 180, // Fait un tour complet
      duration: 1.5,
      ease: "power1.inOut",
    })

    /* 
    ═══════════════════════════════════════════════════════════════════
    SECTION 2 - CARDS (50% → 66% du scroll)
    ═══════════════════════════════════════════════════════════════════
    Le citron se pose délicatement sur la première card
    */
    .to(globalCitronRef.current, {
      top: "25%",
      left: "12%",
      scale: 0.4,
      rotation: 360, // Continue la rotation
      duration: 1,
      ease: "back.out(1.7)", // Rebond léger
    })

    /* 
    ═══════════════════════════════════════════════════════════════════
    TRANSITION SECTION 2 → SECTION 3 (66% → 80% du scroll)
    ═══════════════════════════════════════════════════════════════════
    Le citron repart vers la section 3 (boîtes gauche/droite)
    */
    .to(globalCitronRef.current, {
      top: "70%",
      left: "25%",
      scale: 0.9,
      rotation: 540, // Encore plus de rotation
      duration: 1.5,
      ease: "power1.inOut",
    })

    /* 
    ═══════════════════════════════════════════════════════════════════
    SECTION 3 - BOÎTES (80% → 100% du scroll)
    ═══════════════════════════════════════════════════════════════════
    Le citron arrive dans la boîte de gauche, position finale
    */
    .to(globalCitronRef.current, {
      top: "73%",
      left: "22%",
      scale: 0.7,
      rotation: 720, // Deux tours complets au total
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    });

  }, []);

  const title = "Bienvenue sur AgroTool";

  return (
    <div className="bg-gray-50">
      <Header />
      
      {/* 
      ═══════════════════════════════════════════════════════════════════
      CITRON GLOBAL - Position Fixed, Z-index élevé
      ═══════════════════════════════════════════════════════════════════
      Ce citron est TOUJOURS visible et se déplace selon la timeline
      */}
      <div 
        ref={globalCitronRef}
        className="fixed w-48 h-48 z-50 pointer-events-none"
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

      {/* 
      ═══════════════════════════════════════════════════════════════════
      SECTION 1 - HERO (Point de départ du citron)
      ═══════════════════════════════════════════════════════════════════
      */}
      <section ref={section1Ref} className="bg-gradient-to-br from-emerald-100 to-emerald-200 py-24 relative overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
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
              className="mt-6 text-gray-700 text-xl md:text-2xl max-w-3xl mx-auto"
            >
              La meilleure plateforme pour trouver vos outils agricoles,
              machines modernes et équipements à prix avantageux.
            </p>
            <button
              ref={buttonRef}
              className="mt-8 px-10 py-4 bg-green-600 text-white text-lg font-semibold 
                         rounded-lg hover:bg-green-700 transition duration-300 shadow-xl"
            >
              Explorer nos Produits
            </button>
          </div>
        </div>
      </section>

      {/* 
      ═══════════════════════════════════════════════════════════════════
      SECTION 2 - CARDS (Le citron se pose sur la première card)
      ═══════════════════════════════════════════════════════════════════
      */}
      <section ref={section2Ref} className="bg-white py-24 relative overflow-visible min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Nos Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 avec image */}
            <div
              ref={(el) => (cardsRef.current[0] = el)}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img src={Card1Image} alt="Outils Modernes" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4 -mt-12 shadow-lg">
                  <span className="text-white text-2xl font-bold">🌱</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Outils Modernes
                </h3>
                <p className="text-gray-600">
                  Découvrez notre gamme d'outils agricoles de dernière génération pour optimiser vos récoltes.
                </p>
              </div>
            </div>

            {/* Card 2 avec image */}
            <div
              ref={(el) => (cardsRef.current[1] = el)}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img src={Card2Image} alt="Machines" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4 -mt-12 shadow-lg">
                  <span className="text-white text-2xl font-bold">🚜</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Machines Performantes
                </h3>
                <p className="text-gray-600">
                  Tracteurs, moissonneuses et équipements pour améliorer votre productivité.
                </p>
              </div>
            </div>

            {/* Card 3 avec image */}
            <div
              ref={(el) => (cardsRef.current[2] = el)}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img src={Card3Image} alt="Prix" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4 -mt-12 shadow-lg">
                  <span className="text-white text-2xl font-bold">💰</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Prix Compétitifs
                </h3>
                <p className="text-gray-600">
                  Des tarifs avantageux et des offres spéciales toute l'année pour nos clients.
                </p>
              </div>
            </div>

            {/* Card 4 avec image */}
            <div
              ref={(el) => (cardsRef.current[3] = el)}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <img src={Card4Image} alt="Support" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4 -mt-12 shadow-lg">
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
        </div>
      </section>

      {/* 
      ═══════════════════════════════════════════════════════════════════
      SECTION 3 - BOÎTES (Position finale du citron)
      ═══════════════════════════════════════════════════════════════════
      */}
      <section ref={section3Ref} className="bg-gradient-to-br from-emerald-50 to-emerald-100 py-24 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Boîte gauche - Zone pour le citron */}
            <div className="bg-white p-12 rounded-3xl shadow-2xl min-h-[500px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-100 opacity-50"></div>
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-6xl">🍋</span>
                </div>
                <p className="text-xl text-gray-600 font-medium">Le citron arrive ici !</p>
              </div>
            </div>

            {/* Boîte droite avec texte */}
            <div className="bg-white p-12 rounded-3xl shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Pourquoi Choisir AgroTool ?
              </h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Depuis plus de 10 ans, AgroTool accompagne les agriculteurs dans leur quête de modernisation et d'efficacité.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Nous proposons une sélection rigoureuse d'équipements testés et approuvés par des professionnels du secteur agricole.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-3">✓</span>
                  <span className="text-gray-700 text-lg">Garantie étendue sur tous nos produits</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-3">✓</span>
                  <span className="text-gray-700 text-lg">Livraison rapide partout au Sénégal</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-3">✓</span>
                  <span className="text-gray-700 text-lg">Formation gratuite à l'utilisation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-3">✓</span>
                  <span className="text-gray-700 text-lg">Service après-vente réactif</span>
                </li>
              </ul>
              <button className="px-10 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition duration-300 shadow-xl">
                En Savoir Plus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accueille