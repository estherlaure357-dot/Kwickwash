import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
              K
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-gray-900">
              Kwick<span className="text-blue-600">wash</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#comment-ca-marche" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Comment ça marche
            </Link>
            <Link href="#tarifs" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Tarifs
            </Link>
            <Link href="#temoignages" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Témoignages
            </Link>
            <Link href="/reserver" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5">
              Réserver
            </Link>
          </div>
          
          {/* Mobile menu button (Simplified for landing page) */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-blue-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
