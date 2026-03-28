import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckSquare, Square, Flame, Footprints, Droplets, Moon, Utensils, Award } from 'lucide-react'

const ActivityTracker = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Drink 2L of water', completed: false, icon: Droplets, color: 'text-blue-400' },
    { id: 2, text: '30 min morning exercise', completed: true, icon: Flame, color: 'text-orange-400' },
    { id: 3, text: 'Walk 10,000 steps', completed: false, icon: Footprints, color: 'text-green-400' },
    { id: 4, text: '8 hours of sleep', completed: true, icon: Moon, color: 'text-purple-400' },
    { id: 5, text: 'Eat a balanced meal', completed: false, icon: Utensils, color: 'text-red-400' },
  ])

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = (completedCount / tasks.length) * 100

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <CheckSquare className="text-accent-success" size={32} /> Daily Health Tasks
          </h2>
          <p className="text-secondary">Track your daily wellness habits and stay consistent.</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-dim uppercase tracking-widest mb-1">Daily Progress</p>
          <div className="flex items-center gap-3">
            <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-accent-success shadow-[0_0_10px_rgba(0,255,136,0.5)]"
              />
            </div>
            <span className="font-bold text-accent-success">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Task List */}
        <div className="glass-panel p-8 space-y-4">
          <h3 className="text-xl font-bold mb-6 text-secondary flex items-center gap-2">
            Tasks Checklist
          </h3>
          <div className="space-y-3">
            {tasks.map((task) => (
              <motion.div 
                key={task.id}
                whileHover={{ x: 5 }}
                onClick={() => toggleTask(task.id)}
                className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all duration-300 ${
                  task.completed 
                    ? 'bg-accent-success/5 border-accent-success/20' 
                    : 'bg-white/5 border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg bg-white/5 ${task.color}`}>
                    <task.icon size={20} />
                  </div>
                  <span className={`font-medium ${task.completed ? 'text-secondary line-through' : 'text-primary'}`}>
                    {task.text}
                  </span>
                </div>
                {task.completed ? (
                  <CheckSquare size={20} className="text-accent-success" />
                ) : (
                  <Square size={20} className="text-dim" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Activity Summary */}
        <div className="space-y-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-8 relative overflow-hidden group"
          >
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Footprints size={120} />
            </div>
            <h3 className="text-secondary font-medium mb-2">Steps Today</h3>
            <div className="text-4xl font-bold flex items-baseline gap-2 mb-4">
              8,432 <span className="text-sm font-normal text-dim">/ 10,000</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '84%' }}
                className="h-full bg-accent-primary"
              />
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-8 relative overflow-hidden group border-orange-500/20"
          >
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Flame size={120} />
            </div>
            <h3 className="text-secondary font-medium mb-2">Active Calories</h3>
            <div className="text-4xl font-bold flex items-baseline gap-2 mb-4">
              450 <span className="text-sm font-normal text-dim">kcal</span>
            </div>
            <p className="text-xs text-secondary flex items-center gap-1">
              <Award size={14} className="text-orange-400" /> 150 kcal to reach daily goal
            </p>
          </motion.div>

          {progress === 100 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-accent-success/10 border border-accent-success/20 text-center"
            >
              <p className="text-accent-success font-bold flex items-center justify-center gap-2">
                <Award /> Today's Goals Achieved!
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ActivityTracker
