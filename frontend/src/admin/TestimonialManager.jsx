import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, X, Save, Loader2, Upload, Star } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

const API_URL = import.meta.env.VITE_API_URL || ''

const emptyTestimonial = { id: null, name: '', feedback: '', rating: 5 }

export default function TestimonialManager() {
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(emptyTestimonial)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => { fetchTestimonials() }, [])

  const fetchTestimonials = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/testimonials`)
      if (res.ok) {
        const data = await res.json()
        setTestimonials(data)
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error)
    } finally {
      setLoading(false)
    }
  }

  const openAdd = () => {
    setForm(emptyTestimonial)
    setImageFile(null)
    setImagePreview('')
    setEditing(false)
    setModalOpen(true)
    setMessage({ type: '', text: '' })
  }

  const openEdit = (item) => {
    setForm(item)
    setImageFile(null)
    setImagePreview(item.image || '')
    setEditing(true)
    setModalOpen(true)
    setMessage({ type: '', text: '' })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage({ type: '', text: '' })

    try {
      const token = (await supabase.auth.getSession()).data.session?.access_token
      const formData = new FormData()
      formData.append('name', form.name)
      formData.append('feedback', form.feedback)
      formData.append('rating', form.rating)
      if (imageFile) formData.append('image', imageFile)

      const url = editing ? `${API_URL}/api/testimonials/${form.id}` : `${API_URL}/api/testimonials`
      const method = editing ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      if (res.ok) {
        setMessage({ type: 'success', text: editing ? 'Testimonial updated!' : 'Testimonial created!' })
        setTimeout(() => {
          setModalOpen(false)
          fetchTestimonials()
        }, 1000)
      } else {
        const err = await res.json()
        setMessage({ type: 'error', text: err.error || 'Failed to save testimonial' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return
    try {
      const token = (await supabase.auth.getSession()).data.session?.access_token
      await fetch(`${API_URL}/api/testimonials/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchTestimonials()
    } catch (error) {
      console.error('Error deleting testimonial:', error)
    }
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Testimonials</h1>
          <p className="text-gray-400 mt-1">Manage client testimonials and reviews.</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-6 gradient-border group relative"
            >
              <div className="flex items-start justify-between mb-4">
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                />
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(item)} className="w-8 h-8 rounded-lg hover:bg-accent/20 flex items-center justify-center transition-colors">
                    <Pencil className="w-4 h-4 text-accent" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="w-8 h-8 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < item.rating ? 'text-accent fill-accent' : 'text-gray-600'}`} />
                ))}
              </div>

              <p className="text-gray-400 text-sm line-clamp-4 mb-3 italic">"{item.feedback}"</p>
              <p className="text-white font-medium text-sm">{item.name}</p>
            </motion.div>
          ))}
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
              className="glass-strong rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">{editing ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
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
                  <label className="block text-sm font-medium text-gray-400 mb-2">Client Photo</label>
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full mx-auto bg-dark-700/50 border border-white/10 border-dashed flex items-center justify-center overflow-hidden">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Upload className="w-8 h-8 text-gray-500" />
                      )}
                    </div>
                    <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Client Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" required />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setForm({ ...form, rating: star })}
                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:bg-white/5">
                        <Star className={`w-6 h-6 ${star <= form.rating ? 'text-accent fill-accent' : 'text-gray-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Feedback</label>
                  <textarea value={form.feedback} onChange={(e) => setForm({ ...form, feedback: e.target.value })} rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none resize-none" required />
                </div>

                <button type="submit" disabled={saving} className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editing ? 'Update Testimonial' : 'Create Testimonial'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

