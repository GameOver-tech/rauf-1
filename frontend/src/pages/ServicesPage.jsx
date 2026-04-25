import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2, CheckCircle } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import ServiceCard from '../components/ServiceCard'

const API_URL = import.meta.env.VITE_API_URL || ''

const defaultServices = [
  { id: 1, title: 'Web Development', description: 'Building responsive, high-performance websites and web applications using modern frameworks like React, Next.js, and Vue.', icon: 'code' },
  { id: 2, title: 'UI/UX Design', description: 'Creating intuitive and visually stunning user interfaces that deliver exceptional user experiences and drive engagement.', icon: 'palette' },
  { id: 3, title: 'Mobile Apps', description: 'Developing cross-platform mobile applications with React Native and Flutter for iOS and Android.', icon: 'smartphone' },
  { id: 4, title: 'Cloud Solutions', description: 'Deploying scalable cloud infrastructure on AWS, GCP, and Azure with serverless architectures.', icon: 'globe' },
  { id: 5, title: 'Database Design', description: 'Designing efficient database schemas and optimizing queries for PostgreSQL, MongoDB, and Redis.', icon: 'database' },
  { id: 6, title: 'API Development', description: 'Building RESTful and GraphQL APIs with proper documentation, authentication, and rate limiting.', icon: 'layers' },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'Understanding your requirements, goals, and target audience.' },
  { step: '02', title: 'Planning', desc: 'Creating wireframes, architecture, and project roadmap.' },
  { step: '03', title: 'Development', desc: 'Building your product with clean, scalable code.' },
  { step: '04', title: 'Launch', desc: 'Deploying, testing, and optimizing for production.' },
]

export default function ServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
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

  const displayServices = services.length > 0 ? services : defaultServices

  return (
    <div className="relative min-h-screen pt-24">
      <AnimatedBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-accent text-sm font-medium mb-2">
            <Sparkles className="w-4 h-4" />
            Services
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            What I <span className="text-gradient">Offer</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive development services tailored to bring your vision to life 
            with cutting-edge technologies and best practices.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {displayServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        )}

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold">
            My <span className="text-gradient">Process</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="glass rounded-xl p-6 text-center relative"
            >
              <span className="text-5xl font-bold text-accent/20 absolute top-4 right-4">{item.step}</span>
              <h3 className="text-lg font-bold text-white mb-2 relative z-10">{item.title}</h3>
              <p className="text-gray-400 text-sm relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

