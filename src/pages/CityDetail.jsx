import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { cities } from "../data/cities";

export default function CityDetail() {
  const { id } = useParams();
  const city = cities.find((c) => c.id === id);
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPrediction = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city: city.name }),
      });
      const data = await response.json();
      setPrediction(data.prediction);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!city) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Ville non trouvée</p>
        <Link to="/home" className="ml-4 text-teal-500">Retour</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link to="/home" className="text-gray-400 hover:text-gray-600">
            ← Retour
          </Link>
          <span className="text-xl font-bold text-gray-800">ImmoTrend</span>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{city.name}</h1>
            <p className="text-gray-500">Analyse du marché immobilier</p>
          </div>
          <button 
            onClick={fetchPrediction}
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-600 disabled:bg-teal-300 text-white font-semibold py-3 px-6 rounded-xl"
          >
            {loading ? "Analyse en cours..." : "🤖 Voir prévisions IA"}
          </button>
        </div>

        {/* Prediction Result */}
        {prediction && (
          <div className="mb-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-6 text-white">
            <h2 className="text-xl font-bold mb-4">🤖 Prédiction IA</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-teal-100 text-sm">Prix estimé</p>
                <p className="text-2xl font-bold">{prediction.prix_estime} €/m²</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-teal-100 text-sm">Tendance</p>
                <p className="text-2xl font-bold">{prediction.tendance}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-teal-100 text-sm">Confiance</p>
                <p className="text-2xl font-bold">{prediction.confiance}%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-teal-100 text-sm">Intervalle</p>
                <p className="text-lg font-bold">{prediction.intervalle_bas} - {prediction.intervalle_haut} €</p>
              </div>
            </div>
            <div className="mt-4 bg-white/10 rounded-xl p-4">
              <p className="text-teal-100 text-sm mb-2">Analyse</p>
              <p>{prediction.analyse}</p>
            </div>
          </div>
        )}

        {/* Chart and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Évolution des prix</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={city.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mois" />
                  <YAxis domain={['dataMin - 100', 'dataMax + 100']} />
                  <Tooltip />
                  <Line type="monotone" dataKey="prix" stroke="#14b8a6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-gray-500 text-sm">Prix moyen</p>
              <p className="text-3xl font-bold text-gray-800">{city.prixMoyen} €/m²</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-gray-500 text-sm">Annonces</p>
              <p className="text-3xl font-bold text-gray-800">{city.annoncesEnVente}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}