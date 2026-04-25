import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const defaultTestimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    feedback: 'Ali delivered an exceptional website that exceeded our expectations. His attention to detail and technical expertise made the entire process smooth and efficient.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    feedback: 'Working with Ali was a game-changer for our startup. He built a scalable platform that helped us grow our user base by 300% in just six months.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Davis',
    feedback: 'The best developer I have worked with. Ali understood our vision perfectly and delivered a product that our customers love. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
]

export default function TestimonialSlider({ testimonials = defaultTestimonials }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (testimonials.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="relative p-8 sm:p-12 rounded-3xl glass-strong gradient-border"
        >
          <Quote className="absolute top-6 left-6 w-12 h-12 text-accent/20" />
          
          <div className="relative z-10 text-center">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < testimonial.rating
                      ? 'text-accent fill-accent'
                      : 'text-gray-600'
                  }`}
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 italic">
              "{testimonial.feedback}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <img
                src={testimonial.image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'}
                alt={testimonial.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
              />
              <div className="text-left">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">Verified Client</p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {testimonials.length > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full glass flex items-center justify-center
                     hover:bg-accent hover:text-dark-900 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-accent' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={next}
            className="w-10 h-10 rounded-full glass flex items-center justify-center
                     hover:bg-accent hover:text-dark-900 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
}

