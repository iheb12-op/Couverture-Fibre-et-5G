import { useState } from 'react';
import { Search, MapPin, Wifi, Signal } from 'lucide-react';
import CoverageMap from './CoverageMap';
import CoverageResult from './CoverageResult';
import { getCoverageByAddress, type CoverageData } from '../data/mockData';

export default function UserSearch() {
  const [address, setAddress] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [coverageData, setCoverageData] = useState<CoverageData | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setAddress(searchQuery);
    const data = getCoverageByAddress(searchQuery);
    setCoverageData(data);
    setSearched(true);
  };

  const quickCities = ['Tunis', 'Sfax', 'Sousse', 'Kairouan', 'Bizerte', 'Gabès', 'Ariana', 'Nabeul', 'Monastir'];
  const defaultCoords = { lat: 34.0, lng: 9.0 };

  return (
    <div className="space-y-8">
      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="relative">
          <div className="flex items-center gap-2 bg-white rounded-xl shadow-lg p-2">
            <MapPin className="w-5 h-5 text-gray-400 ml-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Entrez une ville tunisienne (Tunis, Sfax, Sousse...)"
              className="flex-1 px-3 py-3 outline-none text-gray-900"
            />
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Search className="w-5 h-5" />
              Vérifier
            </button>
          </div>
        </form>

        {/* Quick City Buttons */}
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {quickCities.map(city => (
            <button
              key={city}
              onClick={() => {
                setSearchQuery(city);
                setAddress(city);
                const data = getCoverageByAddress(city);
                setCoverageData(data);
                setSearched(true);
              }}
              className="px-4 py-2 bg-white rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {searched && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Coverage Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h2 className="text-gray-900">Résultats pour : {address}</h2>
              </div>

              {coverageData ? (
                <div className="space-y-3">
                  <CoverageResult
                    type="fiber"
                    available={coverageData.fiber.available}
                    quality={coverageData.fiber.quality}
                    speed={coverageData.fiber.speed}
                    provider={coverageData.fiber.provider}
                  />
                  <CoverageResult
                    type="5g"
                    available={coverageData.mobile5g.available}
                    quality={coverageData.mobile5g.quality}
                    speed={coverageData.mobile5g.speed}
                    provider={coverageData.mobile5g.provider}
                  />
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600">
                    Aucune donnée disponible pour cette adresse
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Essayez une grande ville tunisienne
                  </p>
                </div>
              )}
            </div>

            {/* Legend */}
            {coverageData && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-gray-900 mb-3">Légende</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-700">Excellente couverture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-gray-700">Bonne couverture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-gray-700">Couverture moyenne</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-gray-900 mb-4">Carte de Couverture</h2>
            <div className="h-[500px] rounded-lg overflow-hidden">
              <CoverageMap
                latitude={coverageData?.coordinates.lat || defaultCoords.lat}
                longitude={coverageData?.coordinates.lng || defaultCoords.lng}
                coverageZones={coverageData?.coverageZones || []}
              />
            </div>
          </div>
        </div>
      )}

      {/* Initial State */}
      {!searched && (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="p-6 bg-blue-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-900 mb-2">Fibre Optique</h3>
              <p className="text-sm text-gray-600">
                Vérifiez la disponibilité de la fibre optique avec des débits jusqu'à 1 Gb/s
              </p>
            </div>
            <div className="p-6 bg-indigo-50 rounded-xl">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Signal className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-900 mb-2">Réseau 5G</h3>
              <p className="text-sm text-gray-600">
                Consultez la couverture 5G mobile avec des vitesses ultra-rapides
              </p>
            </div>
          </div>
          <p className="text-gray-500">
            Entrez une adresse ci-dessus pour commencer la vérification
          </p>
        </div>
      )}
    </div>
  );
}
