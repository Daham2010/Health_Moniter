import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Thermometer, ShieldAlert, Pill, CheckCircle2 } from 'lucide-react'

const Timeline = () => {
  const events = [
    {
      id: 1,
      type: 'medication',
      title: 'Medication Taken',
      description: 'Amoxicillin 500mg',
      time: 'Today, 08:00 AM',
      icon: Pill,
      color: 'text-accent-secondary',
      bg: 'bg-accent-secondary/10',
      border: 'border-accent-secondary/30'
    },
    {
      id: 2,
      type: 'fever',
      title: 'Fever Logged',
      description: 'Temperature recorded at 37.1°C',
      time: 'Yesterday, 08:00 PM',
      icon: Thermometer,
      color: 'text-accent-warning',
      bg: 'bg-accent-warning/10',
      border: 'border-accent-warning/30'
    },
    {
      id: 3,
      type: 'symptom',
      title: 'Symptom Check',
      description: 'Reported: Headache, Fatigue. Risk Score: 32 (Moderate)',
      time: 'Yesterday, 02:30 PM',
      icon: Activity,
      color: 'text-accent-primary',
      bg: 'bg-accent-primary/10',
      border: 'border-accent-primary/30'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Initialized',
      description: 'Created account and set baseline health metrics.',
      time: 'March 20, 2026',
      icon: ShieldAlert,
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/30'
    }
  ]

  return (
    <div className="max-w-3xl mx-auto animate-fade-in relative">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">Activity Timeline</h2>
        <p className="text-secondary">A chronological record of your health logs and system activities.</p>
      </div>

      <div className="relative border-l-2 border-white/10 ml-6 space-y-12 pb-12">
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-10"
          >
            {/* Timeline Dot */}
            <div className={`absolute -left-[25px] top-1 w-12 h-12 rounded-full ${event.bg} border-2 ${event.border} flex items-center justify-center shadow-lg shadow-black/50 backdrop-blur-md`}>
              <event.icon size={20} className={event.color} />
            </div>

            {/* Event Card */}
            <div className="glass-panel p-6 hover:-translate-y-1 transition-transform">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3 gap-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  {event.title}
                  {event.type === 'system' && <CheckCircle2 size={16} className="text-success" />}
                </h3>
                <span className="text-xs font-medium tracking-widest text-dim uppercase bg-white/5 px-3 py-1 rounded-full border border-white/5 w-fit">
                  {event.time}
                </span>
              </div>
              <p className="text-secondary leading-relaxed">
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
