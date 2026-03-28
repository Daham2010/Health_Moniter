import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Pill, Plus, CheckCircle2, Circle, Clock } from 'lucide-react'

const MedicationTracker = () => {
  const [meds, setMeds] = useState([
    { id: 1, name: 'Amoxicillin', dosage: '500mg', time: '08:00 AM', taken: true },
    { id: 2, name: 'Ibuprofen', dosage: '200mg', time: '02:00 PM', taken: false },
    { id: 3, name: 'Vitamin D', dosage: '1000 IU', time: '08:00 PM', taken: false },
  ])

  const toggleTaken = (id) => {
    setMeds(meds.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ))
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Pill className="text-accent-secondary" size={32} /> Medication Tracker
          </h2>
          <p className="text-secondary">Keep track of your daily prescriptions and supplements.</p>
        </div>
        <button className="glass-button text-sm py-3 px-6 bg-accent-secondary/10 border-accent-secondary/30 hover:bg-accent-secondary hover:text-white">
          <Plus size={16} /> Add Med
        </button>
      </div>

      <div className="space-y-4">
        {meds.map((med) => (
          <motion.div 
            key={med.id}
            whileHover={{ scale: 1.01 }}
            className={`glass-panel p-6 flex items-center justify-between transition-colors duration-300 ${
              med.taken ? 'border-success/30 bg-success/5' : ''
            }`}
          >
            <div className="flex items-center gap-6">
              <button 
                onClick={() => toggleTaken(med.id)}
                className="transition-transform active:scale-95"
              >
                {med.taken ? (
                  <CheckCircle2 size={32} className="text-success shadow-[0_0_15px_rgba(0,255,136,0.3)] rounded-full" />
                ) : (
                  <Circle size={32} className="text-secondary hover:text-accent-secondary transition-colors" />
                )}
              </button>
              
              <div>
                <h3 className={`text-xl font-bold ${med.taken ? 'text-secondary line-through' : 'text-primary'}`}>
                  {med.name} <span className="text-sm font-normal text-dim ml-2">{med.dosage}</span>
                </h3>
                <div className="flex items-center gap-2 text-sm text-secondary mt-1">
                  <Clock size={14} className={med.taken ? 'text-dim' : 'text-accent-primary'} />
                  <span>Scheduled for {med.time}</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              {med.taken ? (
                <span className="text-xs font-bold tracking-widest text-success uppercase bg-success/10 px-3 py-1 rounded-md">Taken</span>
              ) : (
                <span className="text-xs font-bold tracking-widest text-accent-warning uppercase bg-accent-warning/10 px-3 py-1 rounded-md">Pending</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {meds.every(m => m.taken) && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 p-6 glass-panel border-success/30 bg-success/10 text-center rounded-2xl"
        >
          <p className="text-success font-medium flex items-center justify-center gap-2">
            <CheckCircle2 /> All medications taken for today. Great job!
          </p>
        </motion.div>
      )}
    </div>
  )
}

export default MedicationTracker
