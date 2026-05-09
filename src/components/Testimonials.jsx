export default function Testimonials() {
  const reviews = [
    {
      name: "Jean Paul M.",
      role: "Chef d'entreprise",
      content: "Service incroyable ! Ils sont venus à mon bureau pendant ma réunion. Quand je suis sorti, ma voiture était comme neuve. Un gain de temps précieux.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Marie S.",
      role: "Mère de famille",
      content: "Très professionnels et ponctuels. Le lavage intérieur a été fait avec un tel soin que même les taches sur les sièges arrière ont disparu. Je recommande vivement !",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=5"
    },
    {
      name: "Alain T.",
      role: "Chauffeur VTC",
      content: "Pour mon activité, avoir une voiture propre est primordial. Kwickwash m'offre l'abonnement idéal avec des résultats toujours impeccables. Merci à l'équipe.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=15"
    }
  ];

  return (
    <section id="temoignages" className="py-24 bg-blue-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-blue-100 opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-200 opacity-40 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Avis Clients</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Ce qu'ils pensent de nous
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            La satisfaction de nos clients est notre meilleure publicité.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-900/5 hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-300 border border-gray-100 flex flex-col h-full">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 italic mb-8 flex-grow">"{review.content}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border-2 border-blue-100 object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
