import { motion } from 'framer-motion'
import { Code2, Palette, Smartphone, Globe, Database, Layers } from 'lucide-react'

const iconMap = {
  code: Code2,
  palette: Palette,
  smartphone: Smartphone,
  globe: Globe,
  database: Database,
  layers: Layers,
}

export default function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon] || Code2

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative p-6 rounded-2xl glass gradient-border h-full card-hover">
        {/* Icon */}
        <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4
                      group-hover:bg-accent group-hover:border-accent transition-all duration-500">
          <Icon className="w-6 h-6 text-accent group-hover:text-dark-900 transition-colors duration-500" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {service.description}
        </p>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  )
}

