'use client'

import { motion } from 'framer-motion'

const EMAIL = 'Aigralys.ai@gmail.com'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      {/* Section divider top */}
      <div className="section-divider mb-24" />

      <div className="max-w-2xl mx-auto text-center">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="inline-block text-sm font-display uppercase tracking-[0.3em] text-coral-400 mb-4">
            Hablemos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-mint-100 mb-4">
            Contacto
          </h2>
          <p className="text-night-300 text-lg">
            Press / Bookings / Colaboraciones
          </p>
        </motion.div>

        {/* Contact card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <a
            href={`mailto:${EMAIL}`}
            className="group block p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-night-900/60 to-night-950/80 border border-mint-400/10 backdrop-blur-sm transition-all duration-500 hover:border-mint-400/30 hover:shadow-[0_0_60px_rgba(94,235,200,0.15)]"
          >
            {/* Email icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-mint-400/10 mb-6 group-hover:bg-mint-400/20 transition-colors duration-300">
              <svg
                className="w-8 h-8 text-mint-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            </div>

            {/* Email address */}
            <span className="block font-display text-2xl sm:text-3xl font-semibold text-mint-200 group-hover:text-mint-100 transition-colors mb-4">
              {EMAIL}
            </span>

            {/* CTA hint */}
            <span className="inline-flex items-center gap-2 text-night-400 group-hover:text-mint-300 transition-colors">
              <span>Enviar email</span>
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </span>
          </a>

          {/* Decorative glow */}
          <div className="absolute -inset-4 bg-gradient-radial from-mint-400/10 via-transparent to-transparent blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
      </div>
    </section>
  )
}

