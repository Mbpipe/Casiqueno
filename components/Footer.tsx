'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 px-6">
      {/* Section divider top */}
      <div className="section-divider mb-12" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        {/* Logo text */}
        <p className="font-display text-2xl font-bold text-mint-300/80 mb-4">
          Casiqueno
        </p>

        {/* Copyright */}
        <p className="text-night-500 text-sm">
          © {currentYear} Casiqueno. Todos los derechos reservados.
        </p>

        {/* Decorative element */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-mint-400/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-coral-400/40" />
          <span className="w-2 h-2 rounded-full bg-mint-400/40" />
        </div>
      </motion.div>
    </footer>
  )
}

