import { useState } from 'react';
import { Wifi, Shield, User } from 'lucide-react';
import UserSearch from './components/UserSearch';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [mode, setMode] = useState<'user' | 'admin'>('user');

  return (
    <div className="size-full bg-gradient-to-br from-blue-50 to-indigo-100 overflow-auto">
      <div className="min-h-full p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-600 rounded-2xl">
                  <Wifi className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl text-gray-900">Système de Vérification Fibre / 5G</h1>
                  <p className="text-gray-600 mt-1">
                    {mode === 'user'
                      ? 'Vérifiez la disponibilité de la Fibre et de la 5G en Tunisie'
                      : 'Tableau de bord administrateur - Analyse et reporting par gouvernorat'
                    }
                  </p>
                </div>
              </div>

              {/* Mode Toggle */}
              <div className="flex gap-2 bg-white rounded-xl shadow p-1">
                <button
                  onClick={() => setMode('user')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    mode === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Utilisateur
                </button>
                <button
                  onClick={() => setMode('admin')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    mode === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Admin
                </button>
              </div>
            </div>

            {/* Features Banner */}
            <div className="grid md:grid-cols-4 gap-3">
              <div className="bg-white/80 backdrop-blur rounded-lg p-3 text-sm">
                <p className="text-gray-900">✓ Vérification couverture par adresse</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-lg p-3 text-sm">
                <p className="text-gray-900">✓ Algorithme de recherche géographique</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-lg p-3 text-sm">
                <p className="text-gray-900">✓ Reporting par gouvernorat</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-lg p-3 text-sm">
                <p className="text-gray-900">✓ Simulation zones sur carte</p>
              </div>
            </div>
          </div>

          {/* Content */}
          {mode === 'user' ? <UserSearch /> : <AdminDashboard />}
        </div>
      </div>
    </div>
  );
}