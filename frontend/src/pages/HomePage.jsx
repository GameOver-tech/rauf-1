import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import HeroSection from '../components/HeroSection'
import ProjectCard from '../components/ProjectCard'
import ServiceCard from '../components/ServiceCard'
import TestimonialSlider from '../components/TestimonialSlider'

const featuredProjects = [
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
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with real-time data visualization, user management, and reporting tools.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    live_url: '#',
    github_url: '#',
  },
  {
    id: 3,
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric auth, transactions, and budget tracking.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    live_url: '#',
    github_url: '#',
  },
]

const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Building responsive, high-performance websites and web applications using modern frameworks.',
    icon: 'code',
  },
  {
    id: 2,
    title: 'UI/UX Design',
    description: 'Creating intuitive and visually stunning user interfaces that deliver exceptional experiences.',
    icon: 'palette',
  },
  {
    id: 3,
    title: 'Mobile Apps',
    description: 'Developing cross-platform mobile applications with native-like performance and feel.',
    icon: 'smartphone',
  },
  {
    id: 4,
    title: 'Cloud Solutions',
    description: 'Deploying scalable cloud infrastructure and serverless architectures for your applications.',
    icon: 'globe',
  },
]

export default function HomePage() {
  return (
    <div className="relative">
      <AnimatedBackground />
      
      {/* Hero */}
      <HeroSection />

      {/* Featured Projects */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                <Sparkles className="w-4 h-4" />
                Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Featured <span className="text-gradient">Projects</span>
              </h2>
            </div>
            <Link to="/projects" className="hidden sm:flex items-center gap-2 text-accent hover:text-accent-light transition-colors">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 text-accent text-sm font-medium mb-2">
              <Sparkles className="w-4 h-4" />
              What I Do
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              My <span className="text-gradient">Services</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 text-accent text-sm font-medium mb-2">
              <Sparkles className="w-4 h-4" />
              Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Client <span className="text-gradient">Feedback</span>
            </h2>
          </motion.div>

          <TestimonialSlider />
        </div>
      </section>
    </div>
  )
}

