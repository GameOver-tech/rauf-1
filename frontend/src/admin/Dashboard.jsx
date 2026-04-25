import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FolderGit2, Layers, MessageSquare, TrendingUp, Eye } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || ''

const statsCards = [
  { label: 'Total Projects', icon: FolderGit2, color: 'from-blue-500/20 to-blue-600/10', textColor: 'text-blue-400' },
  { label: 'Services', icon: Layers, color: 'from-green-500/20 to-green-600/10', textColor: 'text-green-400' },
  { label: 'Testimonials', icon: MessageSquare, color: 'from-purple-500/20 to-purple-600/10', textColor: 'text-purple-400' },
  { label: 'Profile Views', icon: Eye, color: 'from-orange-500/20 to-orange-600/10', textColor: 'text-orange-400' },
]

export default function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, services: 0, testimonials: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [projectsRes, servicesRes, testimonialsRes] = await Promise.all([
        fetch(`${API_URL}/api/projects`),
        fetch(`${API_URL}/api/services`),
        fetch(`${API_URL}/api/testimonials`),
      ])

      const projects = projectsRes.ok ? await projectsRes.json() : []
      const services = servicesRes.ok ? await servicesRes.json() : []
      const testimonials = testimonialsRes.ok ? await testimonialsRes.json() : []

      setStats({
        projects: projects.length,
        services: services.length,
        testimonials: testimonials.length,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const values = [stats.projects, stats.services, stats.testimonials, 1240]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back to your portfolio admin panel.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-6 gradient-border"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                <card.icon className={`w-6 h-6 ${card.textColor}`} />
              </div>
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+12%</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">
              {loading ? '-' : values[index]}
            </p>
            <p className="text-gray-500 text-sm">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-xl p-6 gradient-border"
      >
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Update Profile', path: '/admin/profile', color: 'hover:bg-blue-500/10 hover:border-blue-500/30' },
            { label: 'Add Project', path: '/admin/projects', color: 'hover:bg-green-500/10 hover:border-green-500/30' },
            { label: 'Add Service', path: '/admin/services', color: 'hover:bg-purple-500/10 hover:border-purple-500/30' },
            { label: 'Add Testimonial', path: '/admin/testimonials', color: 'hover:bg-orange-500/10 hover:border-orange-500/30' },
          ].map((action) => (
            <a
              key={action.path}
              href={action.path}
              className={`p-4 rounded-xl border border-white/10 text-center transition-all duration-300 ${action.color}`}
            >
              <p className="text-white font-medium">{action.label}</p>
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

