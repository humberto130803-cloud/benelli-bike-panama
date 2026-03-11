import { motion } from 'framer-motion'
import { FaBicycle, FaTools, FaShoppingBag, FaHandshake } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = { FaBicycle, FaTools, FaShoppingBag, FaHandshake }

export default function Services() {
  return (
    <section
      id="servicios"
      className="py-24 relative overflow-hidden isolate"
      style={{
        background: 'linear-gradient(135deg, #2C2C2C 0%, #1A1A1A 50%, #2C2C2C 100%)',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1400&q=60')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#E67E22] font-semibold text-sm uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Lo que hacemos
          </span>
          <h2
            className="text-4xl lg:text-5xl font-black text-white mt-3"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Nuestros <span className="text-[#D32F2F]">Servicios</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-base" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Todo lo que necesitas para tu vida ciclista, en un solo lugar.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white/5 hover:bg-[#D32F2F]/10 border border-white/10 hover:border-[#D32F2F]/40 rounded-2xl p-6 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#D32F2F]/20 group-hover:bg-[#D32F2F] rounded-xl flex items-center justify-center mb-4 transition-all duration-300">
                  {Icon && <Icon className="text-[#D32F2F] group-hover:text-white transition-colors" size={22} />}
                </div>
                <h3
                  className="text-white font-bold text-lg mb-3"
                  style={{ fontFamily: 'Raleway, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
