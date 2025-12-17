'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const SPOTIFY_EMBED_URL = 'https://open.spotify.com/embed/album/31QiKUfH4T9ILKTEDw5EUA?utm_source=generator&theme=0'
const BASE_PATH = '/Casiqueno'

export default function Release() {
  return (
    <section id="release" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-display uppercase tracking-[0.3em] text-coral-400 mb-4">
            Nuevo Lanzamiento
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-mint-100 text-glow-mint">
            Ojalá Menta
          </h2>
        </motion.div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Album artwork */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden card-glow">
              <Image
                src={`${BASE_PATH}/Cover-Mentolado.png`}
                alt="Ojalá Menta - Single Cover"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-night-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Decorative glow behind */}
            <div className="absolute -inset-4 bg-gradient-radial from-mint-400/20 via-transparent to-transparent blur-2xl -z-10 opacity-50" />
          </motion.div>

          {/* Album info and player */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {/* Description */}
            <div>
              <p className="text-xl sm:text-2xl text-night-200 font-light leading-relaxed mb-6">
                Una brisa mentolada en medio de la noche cálida.
                <span className="text-mint-300"> Groove suave,</span>
                <span className="text-coral-300"> melodías que flotan.</span>
              </p>
              <p className="text-night-400 text-lg">
                Un viaje sonoro entre el funk setentero y los sintetizadores nostálgicos.
              </p>
            </div>

            {/* Spotify embed */}
            <div className="spotify-embed-wrapper rounded-xl overflow-hidden bg-night-900/50 backdrop-blur-sm border border-mint-400/10">
              <iframe
                src={SPOTIFY_EMBED_URL}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Ojalá Menta - Spotify Player"
              />
            </div>

            {/* Release info pills */}
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-night-800/60 border border-night-700/50 text-night-300 text-sm">
                🎵 Single
              </span>
              <span className="px-4 py-2 rounded-full bg-night-800/60 border border-night-700/50 text-night-300 text-sm">
                2024
              </span>
              <span className="px-4 py-2 rounded-full bg-night-800/60 border border-night-700/50 text-night-300 text-sm">
                Disco Funk
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

