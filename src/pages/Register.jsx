import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-teal-700 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center text-white p-12">
        <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/>
          </svg>
        </div>
        <h1 className="text-4xl font-bold mb-4">ImmoTrend</h1>
        <p className="text-xl opacity-90 text-center max-w-sm">
          Rejoignez-nous et anticipez les évolutions du marché immobilier
        </p>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-12">
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-teal-600">ImmoTrend</h1>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Inscription</h2>
          <p className="text-gray-500 mb-8">Créez votre compte gratuitement</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pseudo</label>
              <input
                type="text"
                placeholder="Votre pseudo"
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-6 rounded-xl transition text-lg"
            >
              Créer mon compte
            </button>
          </form>

          <p className="text-center mt-8 text-gray-600">
            Déjà inscrit ?{" "}
            <Link to="/login" className="text-teal-600 font-semibold hover:underline">
              Se connecter
            </Link>
          </p>
          <Link to="/" className="block text-center mt-4 text-gray-400 hover:text-gray-600">
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}