import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, Search, Plus, X, ShieldAlert } from 'lucide-react'

const SYMPTOMS_LIST = [
  'Headache', 'Fever', 'Cough', 'Fatigue', 'Shortness of breath',
  'Sore throat', 'Nasel congestion', 'Loss of taste or smell',
  'Muscle pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Chills',
  'Dizziness', 'Chest pain', 'Back pain'
]

const SymptomChecker = () => {
  const [step, setStep] = useState(1)
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [severity, setSeverity] = useState(50)
  const [duration, setDuration] = useState('1-2 days')

  const filteredSymptoms = SYMPTOMS_LIST.filter(s => 
    s.toLowerCase().includes(searchQuery.toLowerCase()) && !selectedSymptoms.includes(s)
  )

  const toggleSymptom = (s) => {
    if (selectedSymptoms.includes(s)) {
      setSelectedSymptoms(selectedSymptoms.filter(item => item !== s))
    } else {
      setSelectedSymptoms([...selectedSymptoms, s])
    }
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const calculateRisk = () => {
    let score = selectedSymptoms.length * 10
    if (severity > 70) score += 20
    if (selectedSymptoms.includes('Shortness of breath')) score += 30
    if (selectedSymptoms.includes('Chest pain')) score += 40
    return Math.min(score, 100)
  }

  const riskScore = calculateRisk()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-3xl font-bold mb-2">Health Assessment</h2>
          <p className="text-secondary">Step {step} of 3: {step === 1 ? 'Symptom Selection' : step === 2 ? 'Details' : 'Results'}</p>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-12 h-1.5 rounded-full transition-colors duration-500 ${step >= i ? 'bg-accent-primary' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            key="step1"
            className="glass-panel p-8"
          >
            <h3 className="text-xl mb-6 font-medium">What symptoms are you experiencing?</h3>
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dim" size={18} />
              <input 
                type="text" 
                placeholder="Search symptoms..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-accent-primary transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedSymptoms.map(s => (
                <button 
                  key={s} 
                  onClick={() => toggleSymptom(s)}
                  className="px-4 py-2 bg-accent-primary/20 border border-accent-primary/50 text-accent-primary rounded-full text-sm flex items-center gap-2"
                >
                  {s} <X size={14} />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {filteredSymptoms.slice(0, 9).map(s => (
                <motion.button 
                  key={s} 
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleSymptom(s)}
                  className="p-4 bg-white/5 border border-white/10 rounded-2xl text-sm text-left transition-all flex items-center justify-between group"
                >
                  {s} <Plus size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-accent-primary" />
                </motion.button>
              ))}
            </div>

            <button 
              disabled={selectedSymptoms.length === 0}
              onClick={nextStep}
              className="w-full glass-button justify-center py-4 bg-accent-primary/10 border-accent-primary/30 hover:bg-accent-primary hover:text-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue <ChevronRight size={18} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            key="step2"
            className="glass-panel p-8"
          >
            <h3 className="text-xl mb-8 font-medium">Tell us more about your symptoms</h3>
            
            <div className="mb-8">
              <label className="block text-secondary text-sm mb-4">Severity: {severity}%</label>
              <input 
                type="range" 
                className="w-full accent-accent-primary" 
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
              />
              <div className="flex justify-between text-xs text-dim mt-2">
                <span>Mild</span>
                <span>Moderate</span>
                <span>Severe</span>
              </div>
            </div>

            <div className="mb-10">
              <label className="block text-secondary text-sm mb-4">Duration</label>
              <div className="grid grid-cols-2 gap-3">
                {['Less than 24h', '1-2 days', '3-5 days', 'Over a week'].map(d => (
                  <button 
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`p-4 rounded-xl border transition-all text-sm ${
                      duration === d ? 'bg-accent-secondary/20 border-accent-secondary text-white' : 'bg-white/5 border-white/10 text-secondary'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 glass-button justify-center py-4">
                Back
              </button>
              <button 
                onClick={nextStep}
                className="flex-[2] glass-button justify-center py-4 bg-accent-primary/10 border-accent-primary/30 hover:bg-accent-primary hover:text-dark"
              >
                Analyze Symptoms <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key="step3"
            className="glass-panel p-10 text-center"
          >
            <div className={`w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center ${
              riskScore > 60 ? 'bg-accent-warning/20 text-accent-warning' : riskScore > 30 ? 'bg-accent-secondary/20 text-accent-secondary' : 'bg-accent-success/20 text-accent-success'
            }`}>
              {riskScore > 60 ? <AlertCircle size={48} /> : <CheckCircle2 size={48} />}
            </div>

            <h3 className="text-2xl font-bold mb-2">Analysis Complete</h3>
            <p className="text-secondary mb-8">Based on your reported symptoms</p>

            <div className="mb-10">
              <div className="text-5xl font-bold mb-2 accent-text">{riskScore}%</div>
              <p className="text-sm font-medium tracking-widest uppercase opacity-60">Health Risk Score</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left mb-10">
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <ShieldAlert size={18} className="text-accent-primary" /> Recommendation
              </h4>
              <p className="text-sm text-secondary leading-relaxed">
                {riskScore > 60 
                  ? "Your symptoms indicate a high risk level. We recommend contacting a healthcare professional immediately for a formal evaluation."
                  : riskScore > 30
                  ? "Your symptoms are moderate. Monitor your condition closely, rest, and consider consulting a doctor if they persist or worsen."
                  : "Your symptoms appear mild. Continue to monitor and stay hydrated. If new symptoms develop, please reassess."
                }
              </p>
            </div>

            <button 
              onClick={() => { setStep(1); setSelectedSymptoms([]); }}
              className="w-full glass-button justify-center py-4"
            >
              Start New Assessment
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SymptomChecker
