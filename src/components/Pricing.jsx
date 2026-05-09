import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Basique",
      price: "5 000",
      description: "Idéal pour un entretien rapide de l'extérieur.",
      features: [
        "Lavage extérieur",
        "Nettoyage des jantes",
        "Séchage microfibre",
        "Brillant pneus"
      ],
      popular: false,
      buttonText: "Choisir Basique"
    },
    {
      name: "Complet",
      price: "10 000",
      description: "Notre formule la plus demandée pour un véhicule impeccable.",
      features: [
        "Lavage extérieur complet",
        "Aspiration intérieur & coffre",
        "Dépoussiérage plastiques",
        "Lavage vitres (int/ext)",
        "Parfum habitacle"
      ],
      popular: true,
      buttonText: "Choisir Complet"
    },
    {
      name: "Premium",
      price: "25 000",
      description: "Le soin ultime avec protection durable de votre véhicule.",
      features: [
        "Tout de la formule Complet",
        "Shampoing sièges/moquettes",
        "Lustrage carrosserie Express",
        "Traitement plastiques",
        "Désinfection habitacle"
      ],
      popular: false,
      buttonText: "Choisir Premium"
    }
  ];

  return (
    <section id="tarifs" className="py-24 bg-white relative">
      <div className="absolute top-0 inset-x-0 h-64 bg-blue-600 rounded-b-[4rem] z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 text-white">
          <span className="font-semibold tracking-wider uppercase text-sm text-blue-200">Tarification Transparente</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">
            Des forfaits adaptés à vos besoins
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Choisissez l'offre qui correspond le mieux à l'état de votre véhicule.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 items-center">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-3xl bg-white p-8 sm:p-10 transition-all duration-300 relative ${
                plan.popular 
                  ? "shadow-2xl shadow-blue-900/20 border-2 border-blue-500 transform md:-translate-y-4 z-20" 
                  : "shadow-xl shadow-gray-200/50 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 z-10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-sm font-bold uppercase tracking-widest py-1 px-4 rounded-full shadow-md">
                    Le plus populaire
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-xl font-medium text-gray-500">FCFA</span>
                </div>
                <p className="text-sm text-gray-500 mt-4 h-10">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className={`w-5 h-5 mr-3 shrink-0 ${plan.popular ? 'text-blue-600' : 'text-blue-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={`/reserver?plan=${plan.name}`} className={`w-full py-4 rounded-xl font-bold transition-all inline-block text-center ${
                plan.popular 
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30" 
                  : "bg-blue-50 hover:bg-blue-100 text-blue-700"
              }`}>
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
