import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, User, Loader2, Upload } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

const API_URL = import.meta.env.VITE_API_URL || ''

export default function ProfileManager() {
  const [profile, setProfile] = useState({
    name: '',
    title: '',
    bio: '',
    email: '',
    phone: '',
    social_links: { github: '', linkedin: '', twitter: '' },
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/profile`)
      if (res.ok) {
        const data = await res.json()
        setProfile({
          name: data.name || '',
          title: data.title || '',
          bio: data.bio || '',
          email: data.email || '',
          phone: data.phone || '',
          social_links: data.social_links || { github: '', linkedin: '', twitter: '' },
        })
        if (data.profile_image) setImagePreview(data.profile_image)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('social_')) {
      const key = name.replace('social_', '')
      setProfile((prev) => ({
        ...prev,
        social_links: { ...prev.social_links, [key]: value },
      }))
    } else {
      setProfile((prev) => ({ ...prev, [name]: value }))
    }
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
      Object.keys(profile).forEach((key) => {
        if (key === 'social_links') {
          formData.append(key, JSON.stringify(profile[key]))
        } else {
          formData.append(key, profile[key])
        }
      })
      if (imageFile) formData.append('image', imageFile)

      const res = await fetch(`${API_URL}/api/profile`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      if (res.ok) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' })
      } else {
        const err = await res.json()
        setMessage({ type: 'error', text: err.error || 'Failed to update profile' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-white">Profile Management</h1>
        <p className="text-gray-400 mt-1">Update your personal information and contact details.</p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="max-w-3xl glass rounded-xl p-8 gradient-border space-y-6"
        >
          {message.text && (
            <div className={`p-4 rounded-xl text-sm ${
              message.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}>
              {message.text}
            </div>
          )}

          {/* Image Upload */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent/30 bg-dark-700">
                {imagePreview ? (
                  <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-10 h-10 text-gray-500" />
                  </div>
                )}
              </div>
              <label className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:bg-accent-light transition-colors">
                <Upload className="w-4 h-4 text-dark-900" />
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
            <div>
              <p className="text-white font-medium">Profile Photo</p>
              <p className="text-sm text-gray-500">Recommended: 400x400px</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input name="name" value={profile.name} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
              <input name="title" value={profile.title} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
            <textarea name="bio" value={profile.bio} onChange={handleChange} rows={4}
              className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none resize-none" />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input name="email" type="email" value={profile.email} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
              <input name="phone" value={profile.phone} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-white font-medium mb-4">Social Links</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">GitHub</label>
                <input name="social_github" value={profile.social_links.github} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">LinkedIn</label>
                <input name="social_linkedin" value={profile.social_links.linkedin} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Twitter</label>
                <input name="social_twitter" value={profile.social_links.twitter} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white focus:border-accent focus:outline-none" />
              </div>
            </div>
          </div>

          <button type="submit" disabled={saving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </motion.form>
      )}
    </div>
  )
}

