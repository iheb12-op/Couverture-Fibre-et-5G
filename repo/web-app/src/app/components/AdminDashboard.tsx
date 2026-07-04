import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, MapPin, Activity } from 'lucide-react';
import { regionalStats } from '../data/regionalData';

export default function AdminDashboard() {
  const totalAddresses = regionalStats.reduce((sum, region) => sum + region.totalAddresses, 0);
  const fiberCovered = regionalStats.reduce((sum, region) => sum + region.fiberCoverage, 0);
  const mobile5gCovered = regionalStats.reduce((sum, region) => sum + region.mobile5gCoverage, 0);

  const avgFiberCoverage = ((fiberCovered / totalAddresses) * 100).toFixed(1);
  const avg5gCoverage = ((mobile5gCovered / totalAddresses) * 100).toFixed(1);

  const coverageByRegion = regionalStats.map(region => ({
    name: region.region,
    Fibre: ((region.fiberCoverage / region.totalAddresses) * 100).toFixed(1),
    '5G': ((region.mobile5gCoverage / region.totalAddresses) * 100).toFixed(1),
  }));

  const globalCoverage = [
    { name: 'Fibre', value: fiberCovered, color: '#3b82f6' },
    { name: '5G', value: mobile5gCovered, color: '#8b5cf6' },
    { name: 'Non couvert', value: totalAddresses - Math.max(fiberCovered, mobile5gCovered), color: '#e5e7eb' },
  ];

  const qualityDistribution = regionalStats.flatMap(region => [
    { name: 'Excellent', value: region.excellentQuality },
    { name: 'Bon', value: region.goodQuality },
    { name: 'Moyen', value: region.moderateQuality },
  ]).reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.name);
    if (existing) {
      existing.value += curr.value;
    } else {
      acc.push(curr);
    }
    return acc;
  }, [] as Array<{ name: string; value: number }>);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b'];

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm text-gray-600">Adresses totales</h3>
          </div>
          <p className="text-3xl text-gray-900">{totalAddresses.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm text-gray-600">Couverture Fibre</h3>
          </div>
          <p className="text-3xl text-gray-900">{avgFiberCoverage}%</p>
          <p className="text-xs text-gray-500 mt-1">{fiberCovered.toLocaleString()} adresses</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-sm text-gray-600">Couverture 5G</h3>
          </div>
          <p className="text-3xl text-gray-900">{avg5gCoverage}%</p>
          <p className="text-xs text-gray-500 mt-1">{mobile5gCovered.toLocaleString()} adresses</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-sm text-gray-600">Gouvernorats</h3>
          </div>
          <p className="text-3xl text-gray-900">{regionalStats.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Coverage by Region */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-900 mb-4">Couverture par Gouvernorat</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={coverageByRegion}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis label={{ value: 'Couverture (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Fibre" fill="#3b82f6" />
              <Bar dataKey="5G" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quality Distribution */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-900 mb-4">Distribution de Qualité</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={qualityDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {qualityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Details Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Détails par Gouvernorat</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  Gouvernorat
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  Adresses
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  Fibre
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  5G
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  Qualité Excellente
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                  Taux de couverture
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {regionalStats.map((region, index) => {
                const fiberRate = ((region.fiberCoverage / region.totalAddresses) * 100).toFixed(1);
                const mobile5gRate = ((region.mobile5gCoverage / region.totalAddresses) * 100).toFixed(1);
                const overallRate = Math.max(parseFloat(fiberRate), parseFloat(mobile5gRate));

                return (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{region.region}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{region.totalAddresses.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="text-sm text-gray-900">{fiberRate}%</div>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${fiberRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="text-sm text-gray-900">{mobile5gRate}%</div>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: `${mobile5gRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{region.excellentQuality.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 rounded-full ${
                        overallRate >= 80 ? 'bg-green-100 text-green-800' :
                        overallRate >= 60 ? 'bg-blue-100 text-blue-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {overallRate.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
