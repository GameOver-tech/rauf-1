import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import ContactSection from '../components/ContactSection'

export default function ContactPage() {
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
            Get In Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Contact <span className="text-gradient">Me</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? I'm always open to discussing 
            new projects, creative ideas, or opportunities.
          </p>
        </motion.div>

        <ContactSection />
      </div>
    </div>
  )
}

