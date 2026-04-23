import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Drone, Sprout, Thermometer, Droplets, Sun, Wind, Map, AlertTriangle, CheckCircle, TrendingUp, Satellite } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [cropData, setCropData] = useState([])
  const [fields, setFields] = useState([])

  useEffect(() => {
    const generateCropData = () => {
      const data = []
      for (let i = 0; i < 12; i++) {
        data.push({
          week: `Week ${i + 1}`,
          ndvi: (Math.random() * 0.3 + 0.5).toFixed(2),
            moisture: Math.floor(Math.random() * 30 + 50),
          temperature: Math.floor(Math.random() * 10 + 20),
          growth: Math.floor(Math.random() * 15 + 5)
        })
      }
      setCropData(data)
    }

    const generateFields = () => {
      const fieldData = [
        { id: 'F1', name: 'North Field', crop: 'Corn', area: '120 ha', health: 92, moisture: 68, ndvi: 0.78 },
        { id: 'F2', name: 'East Field', crop: 'Wheat', area: '85 ha', health: 78, moisture: 52, ndvi: 0.65 },
        { id: 'F3', name: 'South Field', crop: 'Soybeans', area: '95 ha', health: 88, moisture: 71, ndvi: 0.82 },
        { id: 'F4', name: 'West Field', crop: 'Rice', area: '60 ha', health: 45, moisture: 85, ndvi: 0.42 }
      ]
      setFields(fieldData)
    }

    generateCropData()
    generateFields()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-lime-500 to-green-600">
              <Drone className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-lime-400 to-green-500 bg-clip-text text-transparent">
                AgroDrone
              </h1>
              <p className="text-gray-400 text-sm">Multispectral Crop Analysis from Drone Data</p>
            </div>
          </div>
          <div className="flex gap-2">
            {['dashboard', 'fields', 'analytics'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-lime-500 to-green-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Area', value: '360 ha', icon: Map, color: 'lime' },
                  { label: 'Avg NDVI', value: '0.67', icon: Satellite, color: 'green' },
                  { label: 'Soil Moisture', value: '69%', icon: Droplets, color: 'blue' },
                  { label: 'Crop Health', value: '76%', icon: Sprout, color: 'emerald' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-lime-400" />
                    NDVI Trend (12 Weeks)
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={cropData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="week" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Area type="monotone" dataKey="ndvi" stroke="#84cc16" fill="#84cc16" fillOpacity={0.3} name="NDVI" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-lime-400" />
                    Environmental Conditions
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={cropData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="week" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Line type="monotone" dataKey="moisture" stroke="#3b82f6" strokeWidth={2} name="Moisture %" />
                      <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} name="Temperature °C" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-lime-400" />
                  Field Alerts
                </h2>
                <div className="space-y-3">
                  {[
                    { type: 'warning', message: 'West Field showing low NDVI - potential nutrient deficiency', field: 'F4' },
                    { type: 'info', message: 'Optimal conditions in North Field - schedule harvest in 2 weeks', field: 'F1' },
                    { type: 'warning', message: 'East Field moisture below threshold - recommend irrigation', field: 'F2' },
                    { type: 'success', message: 'South Field growth rate 15% above average', field: 'F3' }
                  ].map((alert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-4 rounded-xl border flex items-center gap-4 ${
                        alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                        alert.type === 'success' ? 'bg-green-500/10 border-green-500/30' :
                        'bg-blue-500/10 border-blue-500/30'
                      }`}
                    >
                      {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
                      {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
                      {alert.type === 'info' && <Satellite className="w-5 h-5 text-blue-400" />}
                      <div className="flex-1">
                        <p className="font-medium">{alert.message}</p>
                        <p className="text-gray-400 text-sm">Field: {alert.field}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'fields' && (
            <motion.div
              key="fields"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Map className="w-5 h-5 text-lime-400" />
                Field Management
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fields.map((field, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className={`p-6 rounded-xl border ${
                      field.health > 80 ? 'bg-green-500/10 border-green-500/30' :
                      field.health > 60 ? 'bg-yellow-500/10 border-yellow-500/30' :
                      'bg-red-500/10 border-red-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Sprout className="w-6 h-6 text-lime-400" />
                        <div>
                          <h3 className="font-semibold text-lg">{field.name}</h3>
                          <p className="text-gray-400 text-sm">{field.crop} • {field.area}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        field.health > 80 ? 'bg-green-500/20 text-green-400' :
                        field.health > 60 ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {field.health}% Health
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Moisture</p>
                        <p className="font-semibold">{field.moisture}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400">NDVI</p>
                        <p className="font-semibold">{field.ndvi}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Status</p>
                        <p className={`font-medium ${
                          field.health > 80 ? 'text-green-400' :
                          field.health > 60 ? 'text-yellow-400' :
                          'text-red-400'
                        }`}>
                          {field.health > 80 ? 'Excellent' : field.health > 60 ? 'Good' : 'Needs Attention'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-lime-400" />
                Crop Analytics
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Growth Rate Comparison</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={fields}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Bar dataKey="health" fill="#84cc16" name="Health %" />
                      <Bar dataKey="moisture" fill="#3b82f6" name="Moisture %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-4">NDVI Distribution</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={fields}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Bar dataKey="ndvi" fill="#22c55e" name="NDVI" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Avg Yield Prediction', value: '8.2 t/ha' },
                  { label: 'Water Usage', value: '450 mm' },
                  { label: 'Fertilizer Efficiency', value: '87%' },
                  { label: 'Drone Coverage', value: '98%' }
                ].map((metric, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-bold text-lime-400">{metric.value}</p>
                    <p className="text-gray-400 text-sm">{metric.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
