export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Réservez votre lavage",
      description: "Choisissez le service qui vous convient et planifiez un rendez-vous en quelques clics via notre plateforme ou par appel.",
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: "02",
      title: "Nous venons à vous",
      description: "Notre équipe de professionnels se déplace à votre domicile ou bureau avec tout l'équipement nécessaire pour le lavage.",
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: "03",
      title: "Profitez d'une voiture éclatante",
      description: "Retrouvez votre véhicule propre, brillant et protégé. Notre finition haut de gamme vous garantit une satisfaction totale.",
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    }
  ];

  return (
    <section id="comment-ca-marche" className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Processus Simple</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Comment ça marche ?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Un service conçu pour vous simplifier la vie en 3 étapes faciles.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl shadow-blue-900/5 flex items-center justify-center border-4 border-gray-50 group-hover:border-blue-100 transition-all duration-300 transform group-hover:-translate-y-2 mb-6 relative">
                <div className="absolute inset-0 rounded-full bg-blue-50 scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></div>
                <div className="relative z-10">
                  {step.icon}
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-lg shadow-blue-500/40">
                  {step.id}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
