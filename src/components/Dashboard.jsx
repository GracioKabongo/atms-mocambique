import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import { 
  Activity, 
  AlertTriangle, 
  MapPin, 
  Building2, 
  CreditCard,
  TrendingUp,
  Clock,
  AlertCircle
} from 'lucide-react'

const Dashboard = ({ data, filteredEquipments, getStatusColor, getStatusIcon }) => {
  const [selectedView, setSelectedView] = useState('overview')

  // Preparar dados para gráficos
  const statusData = [
    { name: 'Online', value: data.estatisticas?.online || 0, color: '#10b981' },
    { name: 'Offline', value: data.estatisticas?.offline || 0, color: '#ef4444' },
    { name: 'Manutenção', value: data.estatisticas?.manutencao || 0, color: '#f59e0b' }
  ]

  const bankData = data.estatisticas?.estatisticas_por_banco?.map(bank => ({
    name: bank.banco.replace(' Moçambique', '').replace('Millennium ', ''),
    online: bank.online,
    offline: bank.offline,
    manutencao: bank.manutencao,
    uptime: bank.uptime_medio
  })) || []

  const provinceData = {}
  filteredEquipments.forEach(equipment => {
    if (!provinceData[equipment.provincia]) {
      provinceData[equipment.provincia] = { online: 0, offline: 0, manutencao: 0 }
    }
    provinceData[equipment.provincia][equipment.status]++
  })

  const provinceChartData = Object.entries(provinceData).map(([provincia, counts]) => ({
    name: provincia,
    ...counts
  }))

  const getStatusBadge = (status) => {
    const variants = {
      online: 'bg-green-100 text-green-800 border-green-200',
      offline: 'bg-red-100 text-red-800 border-red-200',
      manutencao: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
    
    const labels = {
      online: 'Online',
      offline: 'Offline',
      manutencao: 'Manutenção'
    }

    return (
      <Badge className={`${variants[status]} border`}>
        {labels[status]}
      </Badge>
    )
  }

  const formatLastCheck = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMinutes = Math.floor((now - date) / (1000 * 60))
    
    if (diffMinutes < 1) return 'Agora mesmo'
    if (diffMinutes < 60) return `${diffMinutes}min atrás`
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h atrás`
    return `${Math.floor(diffMinutes / 1440)}d atrás`
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard ATMs/Agências</h1>
          <p className="text-gray-600 mt-1">
            Monitoramento em tempo real • {filteredEquipments.length} equipamentos
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>Última atualização: {new Date().toLocaleTimeString('pt-MZ')}</span>
        </div>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Equipamentos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {data.estatisticas?.total_equipamentos || 0}
                </p>
              </div>
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Online</p>
                <p className="text-2xl font-bold text-green-600">
                  {data.estatisticas?.online || 0}
                </p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Offline</p>
                <p className="text-2xl font-bold text-red-600">
                  {data.estatisticas?.offline || 0}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Uptime Médio</p>
                <p className="text-2xl font-bold text-blue-600">
                  {data.estatisticas?.uptime_medio || 0}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs para diferentes visualizações */}
      <Tabs value={selectedView} onValueChange={setSelectedView}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="analytics">Análises</TabsTrigger>
          <TabsTrigger value="equipment">Equipamentos</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Gráfico de Status */}
            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Gráfico por Província */}
            <Card>
              <CardHeader>
                <CardTitle>Status por Província</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={provinceChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      fontSize={12}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="online" fill="#10b981" name="Online" />
                    <Bar dataKey="offline" fill="#ef4444" name="Offline" />
                    <Bar dataKey="manutencao" fill="#f59e0b" name="Manutenção" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance por Banco */}
            <Card>
              <CardHeader>
                <CardTitle>Performance por Banco</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={bankData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      fontSize={12}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="uptime" fill="#3b82f6" name="Uptime %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Alertas Recentes */}
            <Card>
              <CardHeader>
                <CardTitle>Alertas Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredEquipments
                    .filter(eq => eq.status === 'offline' || eq.problemas.length > 0)
                    .slice(0, 5)
                    .map(equipment => (
                      <div key={equipment.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-red-900">
                            {equipment.banco} - {equipment.cidade}
                          </p>
                          <p className="text-sm text-red-700">
                            {equipment.problemas.length > 0 
                              ? equipment.problemas[0] 
                              : 'Equipamento offline'
                            }
                          </p>
                          <p className="text-xs text-red-600 mt-1">
                            {formatLastCheck(equipment.ultimaVerificacao)}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-6">
          {/* Lista de Equipamentos */}
          <Card>
            <CardHeader>
              <CardTitle>Lista de Equipamentos</CardTitle>
              <p className="text-sm text-gray-600">
                {filteredEquipments.length} equipamentos encontrados
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">ID</th>
                      <th className="text-left p-3">Banco</th>
                      <th className="text-left p-3">Tipo</th>
                      <th className="text-left p-3">Localização</th>
                      <th className="text-left p-3">Status</th>
                      <th className="text-left p-3">Uptime</th>
                      <th className="text-left p-3">Última Verificação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEquipments.slice(0, 10).map(equipment => (
                      <tr key={equipment.id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-mono text-xs">{equipment.id}</td>
                        <td className="p-3">{equipment.banco}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {equipment.tipo === 'ATM' ? 
                              <CreditCard className="w-4 h-4" /> : 
                              <Building2 className="w-4 h-4" />
                            }
                            {equipment.tipo}
                          </div>
                        </td>
                        <td className="p-3">
                          <div>
                            <p className="font-medium">{equipment.cidade}</p>
                            <p className="text-xs text-gray-600">{equipment.provincia}</p>
                          </div>
                        </td>
                        <td className="p-3">
                          {getStatusBadge(equipment.status)}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  equipment.uptime >= 95 ? 'bg-green-500' :
                                  equipment.uptime >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${equipment.uptime}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium">
                              {equipment.uptime.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-xs text-gray-600">
                          {formatLastCheck(equipment.ultimaVerificacao)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Dashboard

