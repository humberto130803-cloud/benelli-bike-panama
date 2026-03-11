import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden isolate"
      style={{ minHeight: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80')`,
        }}
      />
      {/* Dark overlay with red gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/95 via-[#1A1A1A]/80 to-[#D32F2F]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center" style={{ minHeight: '100dvh' }}>
        <div className="max-w-2xl pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-[#D32F2F]/20 border border-[#D32F2F]/40 text-[#E67E22] px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            ⭐ Calificación 5.0 en Google
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Tu bicicleta
            <span className="block text-[#D32F2F]">Benelli</span>
            <span className="block text-[#E67E22]">te espera.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Descubre la colección completa de bicicletas Benelli en Panamá. Asesoría personalizada, calidad premium y la mejor experiencia ciclista.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe57] text-white px-8 py-4 rounded-full text-base font-bold transition-all hover:scale-105 shadow-lg shadow-green-900/30"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              <FaWhatsapp size={20} />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full text-base font-semibold transition-all hover:bg-white/10"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Ver Servicios
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-white/40"
        >
          <FaChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
