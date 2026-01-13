import React from "react"
import Header from "../Components/Header"
import Footer from "../Components/Footer"

// Images
import Citron from "../assets/agro_tool/citron_moitier.png"
import Papaya from "../assets/agro_tool/papaya_moitier.png"
import Pompelmousse from "../assets/agro_tool/pompelmousemoitier.png"
import PanierFruits from "../assets/agro_tool/panier_fruits.png"
import Banana from "../assets/agro_tool/banana.jpg"
import Pomme from "../assets/agro_tool/pomme et moitier.jpg"
import Pastheque from "../assets/agro_tool/pastheque et moitier.jpg"

function Accueil() {
  const phoneNumber = "221781521012" // 🔴 remplace par ton numéro WhatsApp
  const whatsappLink = (product) =>
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      `Bonjour AgroTool, je souhaite commander : ${product}`
    )}`

  const products = [
    { img: Papaya, icon: "🥭", title: "Papaye fraîche", desc: "Riche en vitamines et fibres." },
    { img: Citron, icon: "🍋", title: "Citron naturel", desc: "Détox et boost immunitaire." },
    { img: Pompelmousse, icon: "🍊", title: "Pamplemousse", desc: "Idéal pour le matin." },
    { img: Banana, icon: "🍌", title: "Banane mûre", desc: "Source d’énergie naturelle." },
    { img: Pomme, icon: "🍎", title: "Pomme croquante", desc: "Fraîche et savoureuse." },
    { img: Pastheque, icon: "🍉", title: "Pastèque", desc: "Hydratation parfaite." }
  ]

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Header />

      {/* ================= HERO ================= */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center px-6"
        style={{
          backgroundImage: `url(${PanierFruits})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Des fruits frais,{" "}
            <span className="text-yellow-300">du champ à votre table</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-100 mb-8">
            AgroTool vous livre des fruits et légumes locaux,
            récoltés à maturité et livrés rapidement à Dakar.
          </p>

          <a
            href={whatsappLink("des fruits et légumes")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold"
          >
            Commander via WhatsApp
          </a>
        </div>
      </section>

      {/* ================= PRODUITS ================= */}
      <section className="py-20 bg-yellow-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Nos produits phares
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Des produits frais, locaux et soigneusement sélectionnés
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition overflow-hidden"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-48 object-contain p-4"
                />

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <span>{p.icon}</span> {p.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{p.desc}</p>

                  <a
                    href={whatsappLink(p.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold"
                  >
                    Commander sur WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION CITRON ================= */}
      <section className="py-24 bg-gradient-to-br from-yellow-50 to-orange-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              🍋 Les bienfaits du citron
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Le citron AgroTool est cultivé localement, sans produits nocifs,
              et livré frais pour préserver toutes ses propriétés naturelles.
            </p>

            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3">
                <span className="text-green-500 font-bold">✓</span>
                Renforce le système immunitaire
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500 font-bold">✓</span>
                Facilite la digestion
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500 font-bold">✓</span>
                Détoxifie naturellement le corps
              </li>
            </ul>

            <a
              href={whatsappLink("Citron")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Commander le citron
            </a>
          </div>

          <div className="flex justify-center">
            <img
              src={Citron}
              alt="Citron AgroTool"
              className="w-[70%] max-w-md drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Accueil
