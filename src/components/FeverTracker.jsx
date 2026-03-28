import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Thermometer, Plus, History, TrendingUp, AlertTriangle } from 'lucide-react'

const FeverTracker = () => {
  const [temp, setTemp] = useState(36.6)
  const [logs, setLogs] = useState([
    { date: '2026-03-24 09:00', value: 36.5 },
    { date: '2026-03-24 21:00', value: 36.8 },
    { date: '2026-03-25 08:00', value: 37.1 },
    { date: '2026-03-25 14:00', value: 36.9 },
  ])

  const addLog = () => {
    const newLog = {
      date: new Date().toLocaleString('en-CA', { hour12: false }).replace(',', ''),
      value: parseFloat(temp)
    }
    setLogs([...logs, newLog])
  }

  // Simple SVG Line Chart calculation
  const chartWidth = 500
  const chartHeight = 200
  const minTemp = 35
  const maxTemp = 41
  
  const getX = (index) => (index / (logs.length - 1)) * chartWidth
  const getY = (value) => chartHeight - ((value - minTemp) / (maxTemp - minTemp)) * chartHeight

  const points = logs.map((log, i) => `${getX(i)},${getY(log.value)}`).join(' ')

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Fever Tracker</h2>
          <p className="text-secondary">Monitor your body temperature trends over time.</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-dim uppercase tracking-widest mb-1">Status</p>
          <div className="flex items-center gap-2 text-success font-medium">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" /> Normal Range
          </div>
        </div>
      </div>

      <div className="grid-cols-2 mb-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.01 }}
          className="glass-panel p-8"
        >
          <h3 className="text-xl mb-6 flex items-center gap-2">
            <Plus className="text-accent-primary" /> Log Temperature
          </h3>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 relative">
              <input 
                type="number" 
                step="0.1"
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-6 text-4xl font-bold focus:outline-none focus:border-accent-primary transition-all pr-16"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl text-secondary">°C</span>
            </div>
          </div>

          <div className="flex gap-2 mb-8">
            {[36.6, 37.5, 38.5, 39.5].map(val => (
              <motion.button 
                key={val} 
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTemp(val)}
                className="flex-1 py-3 rounded-xl bg-white/5 border border-white/5 text-sm transition-all"
              >
                {val}
              </motion.button>
            ))}
          </div>

          <button 
            onClick={addLog}
            className="w-full glass-button justify-center py-4 bg-accent-primary/10 border-accent-primary/30 hover:bg-accent-primary hover:text-dark text-lg"
          >
            Add Record
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.01 }}
          className="glass-panel p-8"
        >
          <h3 className="text-xl mb-6 flex items-center gap-2">
            <TrendingUp className="text-accent-secondary" /> Analytics
          </h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-secondary">Average (24h)</span>
              <span className="text-xl font-bold">36.8°C</span>
            </div>
            <div className="flex justify-between items-center text-accent-warning">
              <span className="flex items-center gap-2"><AlertTriangle size={16} /> Peak Temp</span>
              <span className="text-xl font-bold">37.1°C</span>
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-xs text-secondary leading-relaxed">
                Normal body temperature is typically around 37°C (98.6°F), but it can vary. A fever is usually considered 38°C (100.4°F) or higher.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="glass-panel p-8">
        <h3 className="text-xl mb-8 flex items-center gap-2">
          <History className="text-accent-primary" /> Temperature Trend
        </h3>
        
        <div className="relative h-64 w-full mb-8">
          <svg 
            viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            {/* Grid Lines */}
            {[36, 37, 38, 39, 40].map(t => (
              <g key={t}>
                <line 
                  x1="0" y1={getY(t)} x2={chartWidth} y2={getY(t)} 
                  className="stroke-white/5" strokeWidth="1" 
                />
                <text x="-30" y={getY(t) + 4} className="fill-dim text-[10px]">{t}°</text>
              </g>
            ))}

            {/* Area under curve */}
            <path 
              d={`M 0,${chartHeight} ${points} L ${chartWidth},${chartHeight} Z`}
              className="fill-accent-primary/5"
            />
            
            {/* Line */}
            <polyline
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={points}
            />

            {/* Data Points */}
            {logs.map((log, i) => (
              <circle 
                key={i} 
                cx={getX(i)} cy={getY(log.value)} r="5" 
                className="fill-accent-primary stroke-bg-dark" strokeWidth="2" 
              />
            ))}
          </svg>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-dim text-xs uppercase tracking-widest border-b border-white/5">
                <th className="pb-4 font-medium">Timestamp</th>
                <th className="pb-4 font-medium">Temperature</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {logs.slice().reverse().map((log, i) => (
                <tr key={i} className="border-b border-white/5 last:border-0">
                  <td className="py-4 text-secondary">{log.date}</td>
                  <td className="py-4 font-bold">{log.value}°C</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold ${
                      log.value >= 38 ? 'bg-accent-warning/20 text-accent-warning' : 'bg-success/20 text-success'
                    }`}>
                      {log.value >= 38 ? 'Fever' : 'Normal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default FeverTracker
