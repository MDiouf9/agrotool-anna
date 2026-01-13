import React, { useEffect, useRef } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Images
import Citron from "../assets/agro_tool/citron_moitier.png";
import Papaya from "../assets/agro_tool/papaya_moitier.png";
import Banana from "../assets/agro_tool/banana.jpg";
import Pomme from "../assets/agro_tool/pomme et moitier.jpg";
import Pompelmousse from "../assets/agro_tool/pompelmousemoitier.png";
import Pastheque from "../assets/agro_tool/pastheque et moitier.jpg";

import Patate from "../assets/agro_tool/patate douce.jpg";
import Carotte from "../assets/agro_tool/carotte.jpg";
import Manioc from "../assets/agro_tool/manioc.png";
import Navet from "../assets/agro_tool/navet.png";
import Hibiscus from "../assets/agro_tool/hibiscus blanc.jpg";
import Aubergine from "../assets/agro_tool/aubergine.jpg";
import Piment from "../assets/agro_tool/piment.jpg";

import Delivery from "../assets/agro_tool/delivery agrotool.png";
import Local from "../assets/agro_tool/local2.jpg";
import Fraicheur from "../assets/agro_tool/fraicheur.jpg";
import Commander from "../assets/agro_tool/commander.png";

import PanierFruits from "../assets/agro_tool/panier_fruits.png";
import PanierLegumes from "../assets/agro_tool/panier_legumes.png";

gsap.registerPlugin(ScrollTrigger);

function Produits() {
  const titleRef = useRef([]);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const section4Ref = useRef(null);
  const section5Ref = useRef(null);
  const globalCitronRef = useRef(null);
  const leftBoxRef = useRef(null);

  useEffect(() => {
    // Animation du titre
    gsap.from(titleRef.current, {
      opacity: 0.6,
      y: 20,
      stagger: 0.05,
      duration: 0.6,
      scrollTrigger: {
        trigger: section1Ref.current,
        start: "top 80%",
        once: true,
      },
    });

    // Animation du citron
    const citron = globalCitronRef.current;
    
    // Section 1 (Hero) - Invisible
    ScrollTrigger.create({
      trigger: section1Ref.current,
      start: "top top",
      end: "bottom top",
      onEnter: () => gsap.to(citron, { opacity: 0, duration: 0.1 }),
      onEnterBack: () => gsap.to(citron, { opacity: 0, duration: 0.1 }),
    });

    // Section 2 (Fruits) - Transparent (opacity 0.2)
    ScrollTrigger.create({
      trigger: section2Ref.current,
      start: "top center",
      end: "bottom center",
      onEnter: () => gsap.to(citron, { opacity: 0.6, duration: 0.5 }),
      onEnterBack: () => gsap.to(citron, { opacity: 0.2, duration: 0.5 }),
    });

    // Section 3 (Légumes) - Transparent (opacity 0.2)
    ScrollTrigger.create({
      trigger: section3Ref.current,
      start: "top center",
      end: "bottom center",
      onEnter: () => gsap.to(citron, { opacity: 0.6, duration: 0.5 }),
      onEnterBack: () => gsap.to(citron, { opacity: 0.2, duration: 0.5 }),
    });

    // Section 4 (Avantages) et après - Disparition
    ScrollTrigger.create({
      trigger: section4Ref.current,
      start: "top center",
      onEnter: () => gsap.to(citron, { opacity: 0, duration: 0.5 }),
    });

  }, []);

  /* =======================
     DATA
  ======================= */

  const fruits = [
    { img: Papaya, icon: "🥭", title: "Papaye", desc: "Riche en vitamines" },
    { img: Citron, icon: "🍋", title: "Citron", desc: "Idéal pour les jus" },
    { img: Pastheque, icon: "🍉", title: "Pastèque", desc: "Très rafraîchissante" },
    { img: Pomme, icon: "🍎", title: "Pomme", desc: "Croquante et saine" },
    { img: Banana, icon: "🍌", title: "Banane", desc: "Énergétique" },
    { img: Pompelmousse, icon: "🍊", title: "Pamplemousse", desc: "Vitaminé" },
  ];

  const legumes = [
    { img: Patate, icon: "🍠", title: "Patate douce", desc: "Nutritive" },
    { img: Carotte, icon: "🥕", title: "Carotte", desc: "Riche en bêta-carotène" },
    { img: Manioc, icon: "🌾", title: "Manioc", desc: "Produit local" },
    { img: Navet, icon: "🥔", title: "Navet", desc: "Tendre" },
    { img: Hibiscus, icon: "🌺", title: "Hibiscus", desc: "Pour le bissap" },
    { img: Aubergine, icon: "🍆", title: "Aubergine", desc: "Charnue" },
    { img: Piment, icon: "🌶️", title: "Piment", desc: "Relevé" },
  ];

  const avantages = [
    { img: Delivery, icon: "🚚", title: "Livraison Express", desc: "Même jour à Dakar" },
    { img: Local, icon: "♻️", title: "100% Local", desc: "Producteurs sénégalais" },
    { img: Fraicheur, icon: "💚", title: "Fraîcheur Garantie", desc: "Ou remboursé" },
    { img: Commander, icon: "📱", title: "Commande Facile", desc: "Site ou WhatsApp" },
  ];

  /* Duplication pour scroll infini */
  const fruitsScroll = fruits.concat([...Array(2)].flatMap(() => fruits));
  const legumesScroll = legumes.concat([...Array(2)].flatMap(() => legumes));
  const avantagesScroll = avantages.concat([...Array(2)].flatMap(() => avantages));

  const title = "FRUITS & LÉGUMES FRAIS DE QUALITÉ";

  return (
    <div className="bg-gray-50">
      <Header />

      {/* ================= CSS RESPONSIVE SCROLL ================= */}
      <style>{`
        @keyframes scrollX {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scrollX 70s linear infinite;
        }

        @media (hover: hover) {
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        }

        @media (max-width: 1024px) {
          .animate-scroll { animation-duration: 50s; }
        }

        @media (max-width: 640px) {
          .animate-scroll { animation-duration: 50s; }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-scroll { animation: none; }
        }
      `}</style>

      {/* ================= CITRON GLOBAL ================= */}
      <div
        ref={globalCitronRef}
        className="fixed w-40 sm:w-48 z-10 pointer-events-none"
        style={{ 
          top: "50%", 
          left: "50%", 
          transform: "translate(-50%, -50%)",
          opacity: 0 
        }}
      >
        <img src={Citron} alt="Citron" className="w-full object-contain" />
      </div>

      {/* ================= HERO ================= */}
      <section
        ref={section1Ref}
        className="min-h-screen flex items-center justify-center text-white relative"
        style={{
          backgroundImage: `url(${PanierFruits})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold">
            {title.split("").map((l, i) => (
              <span key={i} ref={(el) => (titleRef.current[i] = el)}>
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-6 text-lg sm:text-xl">
            Produits frais directement des producteurs sénégalais
          </p>
        </div>
      </section>

      {/* ================= FRUITS ================= */}
      <div ref={section2Ref}>
        <CarouselSection title="Nos Fruits" data={fruitsScroll} />
      </div>

      {/* ================= LÉGUMES ================= */}
      <div ref={section3Ref}>
        <CarouselSection title="Nos Légumes" data={legumesScroll} />
      </div>

      {/* ================= AVANTAGES ================= */}
      <div ref={section4Ref}>
        <CarouselSection title="Pourquoi nous choisir ?" data={avantagesScroll} />
      </div>

      {/* ================= FINAL ================= */}
       <section ref={section5Ref} className="bg-gradient-to-br from-emerald-50 to-emerald-100 py-24 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Boîte gauche - Zone pour le citron */}
            <div 
              ref={leftBoxRef} 
              className="bg-white p-12 rounded-3xl shadow-2xl min-h-[500px] flex items-center justify-center relative overflow-hidden" 
              style={{
                backgroundImage: `url(${PanierLegumes})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-100 opacity-30"></div>
              <div className="relative z-10 text-center">
                {/* Zone où le citron arrive */}
              </div>
            </div>

            {/* Boîte droite avec texte */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-6">
                Pourquoi Choisir AgroTool ?
              </h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                AgroTool vous connecte directement aux meilleurs producteurs du Sénégal pour des produits frais, savoureux et à prix juste.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Nous sélectionnons chaque jour les fruits et légumes les plus beaux pour garantir votre satisfaction.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-2">✓</span>
                  <span className="text-gray-700 text-lg">Fraîcheur garantie ou remboursé</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-2">✓</span>
                  <span className="text-gray-700 text-lg">Livraison express à Dakar (même jour)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-2">✓</span>
                  <span className="text-gray-700 text-lg">100% produits locaux et de saison</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 font-bold text-xl mr-2">✓</span>
                  <span className="text-gray-700 text-lg">Prix directs producteurs sans intermédiaire</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ================= CAROUSEL SECTION ================= */
function CarouselSection({ title, data }) {
  return (
    <section className="py-24 overflow-hidden">
      <h2 className="text-center text-3xl sm:text-4xl font-bold mb-10">
        {title}
      </h2>
      <div className="animate-scroll gap-4 sm:gap-6 px-4">
        {data.map((card, i) => (
          <Card key={i} {...card} />
        ))}
      </div>
    </section>
  );
}

/* ================= CARD ================= */
function Card({ img, icon, title, desc }) {
  return (
    <div className="flex-none w-56 sm:w-72 md:w-80 bg-white rounded-2xl shadow-xl">
      <img
        src={img}
        alt={title}
        className="w-full h-36 sm:h-44 md:h-48 object-contain"
      />
      <div className="p-4 sm:p-6">
        <div className="text-3xl sm:text-4xl mb-2">{icon}</div>
        <h3 className="text-base sm:text-lg md:text-xl font-bold">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600">{desc}</p>
      </div>
    </div>
  );
}

export default Produits;