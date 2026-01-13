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
  }, []);

  const title = "Bienvenue sur AgroTool";

  return (
    <div>
      <Header />
      <section className="bg-emerald-100 py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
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
    </div>
  );
}

export default Accueille;