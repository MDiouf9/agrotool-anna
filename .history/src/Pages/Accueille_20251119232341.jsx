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
  const imageRef = useRef(null);
  const bgCitronRef = useRef(null);
  const floatingCitronRef = useRef(null);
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

    // Animation de l'image principale avec parallax et rotation au scroll
    gsap.to(imageRef.current, {
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
      rotation: 5,
      ease: "none",
    });

    // Animation du citron en arrière-plan avec mouvement inverse
    gsap.to(bgCitronRef.current, {
      scrollTrigger: {
        trigger: bgCitronRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: 150,
      rotation: -10,
      scale: 1.5,
      ease: "none",
    });

    // Animation d'entrée initiale de l'image
    gsap.from(imageRef.current, {
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 85%",
        once: true,
      },
      opacity: 0,
      scale: 0.8,
      duration: 1,
      ease: "power3.out",
    });

    // Animation d'entrée du citron en arrière-plan
    gsap.from(bgCitronRef.current, {
      scrollTrigger: {
        trigger: bgCitronRef.current,
        start: "top 85%",
        once: true,
      },
      opacity: 0,
      scale: 0.9,
      rotation: -15,
      duration: 1.2,
      ease: "power3.out",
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

    // Animation du citron flottant qui se pose sur une card au scroll
    gsap.fromTo(floatingCitronRef.current, 
      {
        y: -200,
        x: -100,
        rotation: -45,
        scale: 0.5,
        opacity: 0,
      },
      {
        scrollTrigger: {
          trigger: cardsRef.current[0],
          start: "top 60%",
          end: "top 20%",
          scrub: 2,
        },
        y: 0,
        x: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        ease: "power2.out",
      }
    );
  }, []);

  const title = "Bienvenue sur AgroTool";

  return (
    <div>
      <Header />
      
      {/* SECTION 1 - Hero sans marges */}
      <section className="bg-emerald-100 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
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

          {/* Container avec image principale et citron en arrière-plan */}
          <div className="relative flex justify-center items-center min-h-[400px]">
            {/* Citron en arrière-plan (plus grand et derrière) */}
            <img
              ref={bgCitronRef}
              src={Citron}
              alt="Background Citron"
              loading="eager"
              decoding="async"
              className="absolute w-full max-w-2xl opacity-30 blur-sm z-0"
              style={{ transform: 'scale(1.3)' }}
            />

            {/* Image principale au centre (devant) */}
            <img
              ref={imageRef}
              src={Citron}
              alt="Citron"
              loading="eager"
              decoding="async"
              className="relative w-full max-w-lg rounded-xl shadow-2xl z-10"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2 - Cards avec citron flottant */}
      <section className="bg-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Nos Services
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Citron flottant qui se pose sur la première card */}
            <div 
              ref={floatingCitronRef}
              className="absolute top-0 left-0 w-32 h-32 z-20 pointer-events-none"
              style={{ transformOrigin: 'center' }}
            >
              <img
                src={Citron}
                alt="Floating Citron"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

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
      <section className="bg-emerald-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Boîte gauche avec image */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <img
                src={Citron}
                alt="Citron Product"
                className="w-full h-auto rounded-xl"
              />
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