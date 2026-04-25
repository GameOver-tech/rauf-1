import { motion } from 'framer-motion'
import { Code2, Database, Globe, Layout, Server, Smartphone, Sparkles, Star, Zap } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'

const skills = [
  { name: 'React / Next.js', level: 95, icon: Code2 },
  { name: 'Node.js / Express', level: 90, icon: Server },
  { name: 'TypeScript', level: 88, icon: Code2 },
  { name: 'PostgreSQL / MongoDB', level: 85, icon: Database },
  { name: 'Tailwind CSS', level: 92, icon: Layout },
  { name: 'React Native', level: 80, icon: Smartphone },
  { name: 'AWS / Cloud', level: 78, icon: Globe },
  { name: 'Docker / CI/CD', level: 75, icon: Zap },
]

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '100%', label: 'Client Satisfaction' },
]

export default function AboutPage() {
  return (
    <div className="relative min-h-screen pt-24">
      <AnimatedBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-accent text-sm font-medium mb-2">
            <Sparkles className="w-4 h-4" />
            About Me
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Know Who <span className="text-gradient">I Am</span>
          </h1>
        </motion.div>

        {/* Bio Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                alt="Ali Hassan"
                className="relative rounded-2xl w-full max-w-md mx-auto border border-white/10"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4">Full Stack Developer & UI Designer</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              I'm Ali Hassan, a passionate Full Stack Developer with over 5 years of experience 
              building digital products. I specialize in creating modern web applications that are 
              fast, scalable, and user-friendly.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              My journey in tech started with a curiosity about how things work on the web. Today, 
              I help businesses transform their ideas into reality through clean code and thoughtful 
              design. I believe in writing maintainable code and creating experiences that users love.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <p className="text-2xl font-bold text-accent">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-center mb-12">
            Technical <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <skill.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="font-medium">{skill.name}</span>
                <span className="ml-auto text-accent font-bold">{skill.level}%</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

