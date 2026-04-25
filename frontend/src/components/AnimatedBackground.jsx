import { motion } from 'framer-motion'

const FloatingOrb = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
    animate={{
      x: [0, 100, 0, -100, 0],
      y: [0, -50, 50, -50, 0],
      scale: [1, 1.2, 0.8, 1.1, 1],
    }}
    transition={{
      duration: 20,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
)

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900 to-dark-800" />
      
      {/* Floating orbs */}
      <FloatingOrb 
        className="w-96 h-96 bg-accent/30 top-0 left-1/4" 
        delay={0} 
      />
      <FloatingOrb 
        className="w-80 h-80 bg-orange-500/20 top-1/3 right-1/4" 
        delay={5} 
      />
      <FloatingOrb 
        className="w-72 h-72 bg-yellow-500/20 bottom-1/4 left-1/3" 
        delay={10} 
      />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />
    </div>
  )
}

