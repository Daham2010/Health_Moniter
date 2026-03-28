import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SymptomChecker from './components/SymptomChecker'
import FeverTracker from './components/FeverTracker'
import MedicationTracker from './components/MedicationTracker'
import Timeline from './components/Timeline'
import ActivityTracker from './components/ActivityTracker'
import { Activity, ShieldAlert, Thermometer, LayoutDashboard, History, Settings, Menu, X, HeartPulse, User, Pill, CheckSquare } from 'lucide-react'

// Placeholder components for features
const Dashboard = () => {
  const [score, setScore] = useState(0)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const target = 98
      const increment = () => {
        if (current < target) {
          current += 1
          setScore(current)
          setTimeout(increment, 20)
        }
      }
      increment()
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="animate-fade-in">
      <header className="mb-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold accent-text mb-3"
        >
          Welcome back,
        </motion.h1>
        <p className="text-secondary text-lg">Your health vitals are looking great today.</p>
      </header>

      <div className="grid-cols-2">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass-panel p-10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <HeartPulse size={80} className="text-accent-primary" />
          </div>
          <h3 className="flex items-center gap-3 mb-6 text-xl font-medium text-secondary">
            <HeartPulse className="text-accent-primary" /> Health Score
          </h3>
          <div className="text-7xl font-bold mb-3 flex items-baseline gap-2">
            {score}<span className="text-3xl text-dim font-light">/100</span>
          </div>
          <p className="text-success flex items-center gap-2 font-medium">
            <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(0,255,136,0.5)]" />
            Optimum Condition
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass-panel p-10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Thermometer size={80} className="text-accent-secondary" />
          </div>
          <h3 className="flex items-center gap-3 mb-6 text-xl font-medium text-secondary">
            <Thermometer className="text-accent-secondary" /> Core Temp
          </h3>
          <div className="text-7xl font-bold mb-3">36.6<span className="text-3xl text-dim font-light">°C</span></div>
          <p className="text-secondary flex items-center gap-2 font-medium">
            <History size={16} /> Last checked: 2h ago
          </p>
        </motion.div>
      </div>

      <section className="mt-8 glass-panel p-8">
        <h3 className="flex items-center gap-2 mb-6 text-xl">
          <Activity className="text-accent-primary" /> Recent Activity
        </h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-accent-primary/10 flex items-center justify-center">
                  <ShieldAlert size={20} className="text-accent-primary" />
                </div>
                <div>
                  <p className="font-medium text-white">Daily Check-in Complete</p>
                  <p className="text-xs text-secondary">March 25, 2026 - 09:30 AM</p>
                </div>
              </div>
              <button className="text-xs text-accent-primary hover:underline">View Details</button>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-12 p-6 glass-panel border-accent-warning/20 bg-accent-warning/5">
        <div className="flex gap-3">
          <ShieldAlert className="text-accent-warning shrink-0" />
          <div>
            <h4 className="text-accent-warning text-sm uppercase tracking-wider mb-1">Medical Disclaimer</h4>
            <p className="text-xs text-secondary leading-relaxed">
              This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
              Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const SidebarLink = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 transition-all duration-300 ${active ? 'text-accent-primary bg-accent-primary/5' : 'text-secondary hover:text-white hover:bg-white/5'
      }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
    {active && <motion.div layoutId="active" className="ml-auto w-1 h-6 bg-accent-primary rounded-full" />}
  </button>
)

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'symptoms', label: 'Symptom Checker', icon: Activity },
    { id: 'fever', label: 'Fever Tracker', icon: Thermometer },
    { id: 'meds', label: 'Medications', icon: Pill },
    { id: 'activities', label: 'Activities', icon: CheckSquare },
    { id: 'history', label: 'Timeline', icon: History },
  ]

  return (
    <div className="flex min-h-screen relative">
      <div className="noise" />

      {/* Sidebar */}
      <aside className={`glass-panel border-r border-white/5 rounded-none w-72 flex flex-col transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${isSidebarOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-primary to-accent-secondary flex items-center justify-center">
            <ShieldAlert className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">SICK<span className="font-light">SCANNER</span></span>
        </div>

        <nav className="flex-1 mt-8">
          {tabs.map((tab) => (
            <SidebarLink
              key={tab.id}
              {...tab}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            />
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-white/5">
          <button className="flex items-center gap-3 text-secondary hover:text-white transition-colors">
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <nav className="p-6 flex justify-between items-center sticky top-0 z-10 bg-dark/80 backdrop-blur-md">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium"></p>
              <p className="text-xs text-secondary">Premium Member</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-accent-secondary/20 border border-accent-secondary/30 flex items-center justify-center">
              <User size={20} className="text-accent-secondary" />
            </div>
          </div>
        </nav>

        <div className="container py-8 max-w-4xl">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard />
              </motion.div>
            )}
            {activeTab === 'symptoms' && (
              <motion.div
                key="symptoms"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <SymptomChecker />
              </motion.div>
            )}
            {activeTab === 'fever' && (
              <motion.div
                key="fever"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <FeverTracker />
              </motion.div>
            )}
            {activeTab === 'meds' && (
              <motion.div
                key="meds"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <MedicationTracker />
              </motion.div>
            )}
            {activeTab === 'activities' && (
              <motion.div
                key="activities"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ActivityTracker />
              </motion.div>
            )}
            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Timeline />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

export default App
