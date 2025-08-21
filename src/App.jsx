import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import { MapPin, Activity, AlertTriangle } from 'lucide-react'

function App() {
  const [data, setData] = useState({
    atms: [],
    agencias: [],
    historico: [],
    estatisticas: null
  })
  const [loading, setLoading] = useState(true)
  const [selectedBank, setSelectedBank] = useState('todos')
  const [selectedProvince, setSelectedProvince] = useState('todas')
  const [selectedStatus, setSelectedStatus] = useState('todos')

  useEffect(() => {
    const loadData = async () => {
      try {
        const [atmsResponse, agenciasResponse, historicoResponse] = await Promise.all([
          import('./assets/atms_data.json'),
          import('./assets/agencias_data.json'),
          import('./assets/historico_data.json')
        ])
        
        setData({
          atms: atmsResponse.atms,
          agencias: agenciasResponse.agencias,
          historico: historicoResponse.historico,
          estatisticas: historicoResponse.estatisticas_gerais
        })
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const allEquipments = [...data.atms, ...data.agencias]
  
  const filteredEquipments = allEquipments.filter(equipment => {
    const bankMatch = selectedBank === 'todos' || equipment.banco === selectedBank
    const provinceMatch = selectedProvince === 'todas' || equipment.provincia === selectedProvince
    const statusMatch = selectedStatus === 'todos' || equipment.status === selectedStatus
    
    return bankMatch && provinceMatch && statusMatch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-green-600'
      case 'offline': return 'text-red-600'
      case 'manutencao': return 'text-yellow-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return <Activity className="w-4 h-4" />
      case 'offline': return <AlertTriangle className="w-4 h-4" />
      case 'manutencao': return <MapPin className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando dados...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar
          selectedBank={selectedBank}
          setSelectedBank={setSelectedBank}
          selectedProvince={selectedProvince}
          setSelectedProvince={setSelectedProvince}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          data={data}
        />
        <main className="flex-1 ml-64">
          <Dashboard
            data={data}
            filteredEquipments={filteredEquipments}
            getStatusColor={getStatusColor}
            getStatusIcon={getStatusIcon}
          />
        </main>
      </div>
    </div>
  )
}

export default App
