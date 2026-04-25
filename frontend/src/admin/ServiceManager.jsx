import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, X, Save, Loader2, Code2, Palette, Smartphone, Globe, Database, Layers } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

const API_URL = import.meta.env.VITE_API_URL || ''

const iconOptions = [
  { value: 'code', label: 'Code', icon: Code2 },
  { value: 'palette', label: 'Design', icon: Palette },
  { value: 'smartphone', label: 'Mobile', icon: Smartphone },
  { value: 'globe', label: 'Web', icon: Globe },
  { value: 'database', label: 'Database', icon: Database },
  { value: 'layers', label: 'Stack', icon: Layers },
]

const emptyService = { id: null, title: '', description: '', icon: 'code' }

export default function ServiceManager() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(emptyService)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => { fetchServices() }, [])

  const fetchServices = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/services`)
      if (res.ok) {
        const data = await res.json()
        setServices(data)
      }
    } catch (error) {
      console.error('Error fetching services:', error)
    } finally {
      setLoading(false)
    }
  }

  const openAdd = () => {
    setForm(emptyService)
    setEditing(false)
    setModalOpen(true)
    setMessage({ type: '', text: '' })
  }

  const openEdit = (service) => {
    setForm(service)
    setEditing(true)
    setModalOpen(true)
    setMessage({ type: '', text: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage({ type: '', text: '' })

    try {
      const token = (await supabase.auth.getSession()).data.session?.access_token
      const url = editing ? `${API_URL}/api/services/${form.id}` : `${API_URL}/api/services`
      const method = editing ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          icon: form.icon,
        }),
      })

      if (res.ok) {
        setMessage({ type: 'success', text: editing ? 'Service updated!' : 'Service created!' })
        setTimeout(() => {
          setModalOpen(false)
          fetchServices()
        }, 1000)
      } else {
        const err = await res.json()
        setMessage({ type: 'error', text: err.error || 'Failed to save service' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this service?')) return
    try {
      const token = (await supabase.auth.getSession()).data.session?.access_token
      await fetch(`${API_URL}/api/services/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchServices()
    } catch (error) {
      console.error('Error deleting service:', error)
    }
  }

  const SelectedIcon = iconOptions.find((i) => i.value === form.icon)?.icon || Code2

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Services</h1>
          <p className="text-gray-400 mt-1">Manage your service offerings.</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComp = iconOptions.find((i) => i.value === service.icon)?.icon || Code2
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-xl p-6 gradient-border group relative"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <IconComp className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(service)} className="w-8 h-8 rounded-lg hover:bg-accent/20 flex items-center justify-center transition-colors">
                      <Pencil className="w-4 h-4 text-accent" />
                    </button>
                    <button onClick={() => handleDelete(service.id)} className="w-8 h-8 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
                <h3 className="text-white font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-3">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl p-6 w-full max-w-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">{editing ? 'Edit Service' : 'Add Service'}</h2>
                <button onClick={() => setModalOpen(false)} className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {message.text && (
                <div className={`p-3 rounded-xl text-sm mb-4 ${message.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none resize-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Icon</label>
                  <div className="grid grid-cols-3 gap-2">
                    {iconOptions.map((opt) => {
                      const OptIcon = opt.icon
                      return (
                        <button key={opt.value} type="button"
                          onClick={() => setForm({ ...form, icon: opt.value })}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-all ${
                            form.icon === opt.value
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-white/10 text-gray-400 hover:border-white/20'
                          }`}>
                          <OptIcon className="w-4 h-4" />
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <button type="submit" disabled={saving} className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editing ? 'Update Service' : 'Create Service'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

