import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import ProjectCard from '../components/ProjectCard'

const API_URL = import.meta.env.VITE_API_URL || ''

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const res = await fetch(`${API_URL}/api/projects`)
      if (res.ok) {
        const data = await res.json()
        setProjects(data)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const defaultProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with real-time inventory, payment processing, and admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
    {
      id: 2,
      title: 'SaaS Analytics Dashboard',
      description: 'Real-time analytics dashboard with data visualization, user management, and automated reporting tools.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication, transactions, and budget tracking.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
    {
      id: 4,
      title: 'AI Content Platform',
      description: 'AI-powered content generation platform with custom models, templates, and collaboration features.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
    {
      id: 5,
      title: 'Social Media Manager',
      description: 'All-in-one social media management tool with scheduling, analytics, and team collaboration.',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
    {
      id: 6,
      title: 'Real Estate Marketplace',
      description: 'Property listing platform with virtual tours, mortgage calculators, and agent matching.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
      live_url: '#',
      github_url: '#',
    },
  ]

  const displayProjects = projects.length > 0 ? projects : defaultProjects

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
            My Work
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects I've worked on. Each project represents a unique challenge 
            and solution in the world of web development.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

