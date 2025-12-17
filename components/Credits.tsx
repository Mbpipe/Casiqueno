'use client'

import { motion } from 'framer-motion'

const credits = [
  { role: 'Co-Producer', name: 'Fede Crespo' },
  { role: 'Co-Producer', name: 'Gonzalo Abadía' },
  { role: 'Lyrics', name: 'Gonzalo Abadía' },
  { role: 'Guitars', name: 'Gonzalo Abadía' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function Credits() {
  return (
    <section id="credits" className="relative py-24 px-6">
      {/* Section divider top */}
      <div className="section-divider mb-24" />

      <div className="max-w-3xl mx-auto">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-display uppercase tracking-[0.3em] text-coral-400 mb-4">
            Detrás del Sonido
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-mint-100">
            Créditos
          </h2>
        </motion.div>

        {/* Credits grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {credits.map((credit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative p-6 rounded-2xl bg-night-900/40 border border-night-800/50 backdrop-blur-sm transition-all duration-300 hover:bg-night-900/60 hover:border-mint-400/20"
            >
              {/* Decorative accent */}
              <div className="absolute top-0 left-6 w-12 h-1 bg-gradient-to-r from-mint-400 to-mint-600 rounded-b-full opacity-60 group-hover:opacity-100 transition-opacity" />
              
              <span className="block text-sm font-display uppercase tracking-wider text-coral-300/80 mb-2">
                {credit.role}
              </span>
              <span className="block text-xl sm:text-2xl font-display font-semibold text-mint-50 group-hover:text-mint-200 transition-colors">
                {credit.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

