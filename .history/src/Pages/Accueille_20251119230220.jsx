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

    // Animation de l’image avec scroll
    gsap.from(imageRef.current, {
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 85%",
      },
      opacity: 0,
      y: 100,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  const title = "Bienvenue sur AgroTool";

  return (
    <div>
      <Header />

      <section className="bg-emerald-100 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Titre animé */}
          <div>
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
              className="mt-4 text-gray-700 text-lg md:text-xl"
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

          {/* Image animée */}
          <div className="flex justify-center">
            <img
              ref={imageRef}
              src={Citron}
              alt="Citron"
              loading="eager"
              decoding="async"
              className="w-full max-w-lg rounded-xl shadow-xl"
            />
          </div>

        </div>
      </section>
    </div>
  );
}

export default Accueille;
