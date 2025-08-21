import { Filter, MapPin, Building2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Sidebar = ({
  selectedBank,
  setSelectedBank,
  selectedProvince,
  setSelectedProvince,
  selectedStatus,
  setSelectedStatus,
  data
}) => {
  const banks = [
    'Millennium BIM',
    'Standard Bank',
    'BCI',
    'FNB Moçambique',
    'Banco Terra',
    'Ecobank',
    'Absa Bank',
    'Banco Único'
  ]

  const provinces = [
    'Maputo',
    'Gaza',
    'Inhambane',
    'Sofala',
    'Manica',
    'Tete',
    'Zambézia',
    'Nampula',
    'Cabo Delgado',
    'Niassa'
  ]

  const statusOptions = [
    { value: 'online', label: 'Online', color: 'text-green-600' },
    { value: 'offline', label: 'Offline', color: 'text-red-600' },
    { value: 'manutencao', label: 'Manutenção', color: 'text-yellow-600' }
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Building2 className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-xl font-bold text-gray-900">ATMs Dashboard</h1>
            <p className="text-sm text-gray-600">Moçambique</p>
          </div>
        </div>

        {/* Estatísticas Rápidas */}
        {data.estatisticas && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Resumo Geral</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total:</span>
                <span className="font-medium">{data.estatisticas.total_equipamentos}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-green-600">Online:</span>
                <span className="font-medium text-green-600">{data.estatisticas.online}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-red-600">Offline:</span>
                <span className="font-medium text-red-600">{data.estatisticas.offline}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-yellow-600">Manutenção:</span>
                <span className="font-medium text-yellow-600">{data.estatisticas.manutencao}</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Uptime Médio:</span>
                  <span className="font-medium text-blue-600">{data.estatisticas.uptime_medio}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filtros */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <Filter className="w-4 h-4" />
            <span>Filtros</span>
          </div>

          {/* Filtro por Banco */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Banco
            </label>
            <select
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="todos">Todos os bancos</option>
              {banks.map(bank => (
                <option key={bank} value={bank}>{bank}</option>
              ))}
            </select>
          </div>

          {/* Filtro por Província */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Província
            </label>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="todas">Todas as províncias</option>
              {provinces.map(province => (
                <option key={province} value={province}>{province}</option>
              ))}
            </select>
          </div>

          {/* Filtro por Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="todos">Todos os status</option>
              {statusOptions.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Legenda de Status */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Legenda</h3>
          <div className="space-y-2">
            {statusOptions.map(status => (
              <div key={status.value} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  status.value === 'online' ? 'bg-green-500' :
                  status.value === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
                }`}></div>
                <span className={`text-sm ${status.color}`}>{status.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar

