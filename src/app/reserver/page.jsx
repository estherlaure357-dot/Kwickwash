"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ReservationForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    nom: "",
    telephone: "",
    vehicule: "",
    forfait: "Complet",
    date: "",
    adresse: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const plan = searchParams.get("plan");
    if (plan) {
      setFormData(prev => ({ ...prev, forfait: plan }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Réservation Confirmée !</h2>
          <p className="text-gray-600 mb-8">
            Merci {formData.nom}. Votre demande de lavage a bien été prise en compte. Notre équipe vous contactera sous peu au {formData.telephone} pour confirmer les détails.
          </p>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header minimal */}
      <header className="bg-white border-b border-gray-100 py-4 px-6 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
            K
          </div>
          <span className="font-extrabold text-xl tracking-tight text-gray-900">
            Kwick<span className="text-blue-600">wash</span>
          </span>
        </Link>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 py-12">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-blue-600 px-8 py-10 text-white text-center">
            <h1 className="text-3xl font-extrabold mb-2">Réservez votre lavage</h1>
            <p className="text-blue-100 text-lg">Remplissez le formulaire ci-dessous, nous nous occupons du reste.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Nom */}
              <div>
                <label htmlFor="nom" className="block text-sm font-semibold text-gray-700 mb-2">Nom complet</label>
                <input type="text" id="nom" name="nom" required value={formData.nom} onChange={handleChange} 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" 
                  placeholder="Jean Dupont" />
              </div>
              
              {/* Téléphone */}
              <div>
                <label htmlFor="telephone" className="block text-sm font-semibold text-gray-700 mb-2">Numéro de téléphone</label>
                <input type="tel" id="telephone" name="telephone" required value={formData.telephone} onChange={handleChange} 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" 
                  placeholder="+237 600 00 00 00" />
              </div>

              {/* Véhicule */}
              <div className="sm:col-span-2">
                <label htmlFor="vehicule" className="block text-sm font-semibold text-gray-700 mb-2">Modèle du véhicule</label>
                <input type="text" id="vehicule" name="vehicule" required value={formData.vehicule} onChange={handleChange} 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" 
                  placeholder="Ex: Toyota Corolla, Hyundai Tucson..." />
              </div>

              {/* Forfait */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Forfait choisi</label>
                <div className="grid grid-cols-3 gap-3">
                  {["Basique", "Complet", "Premium"].map(forfait => (
                    <div key={forfait} 
                      onClick={() => setFormData(prev => ({ ...prev, forfait }))}
                      className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-center font-bold transition-all ${
                        formData.forfait === forfait 
                          ? "border-blue-600 bg-blue-50 text-blue-700" 
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      }`}
                    >
                      {forfait}
                    </div>
                  ))}
                </div>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">Date souhaitée</label>
                <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-gray-700" />
              </div>

              {/* Adresse */}
              <div className="sm:col-span-2">
                <label htmlFor="adresse" className="block text-sm font-semibold text-gray-700 mb-2">Adresse / Lieu du lavage</label>
                <textarea id="adresse" name="adresse" required value={formData.adresse} onChange={handleChange} rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none" 
                  placeholder="Où devons-nous intervenir ?" />
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 transform hover:-translate-y-1 mt-6">
              Confirmer la réservation
            </button>
            <p className="text-xs text-center text-gray-500 mt-4">
              En confirmant, vous acceptez d'être recontacté(e) pour valider le rendez-vous. Le paiement se fait sur place après prestation.
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

export default function ReservationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Chargement...</div>}>
      <ReservationForm />
    </Suspense>
  );
}
