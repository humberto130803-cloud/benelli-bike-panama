import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#E67E22] font-semibold text-sm uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Encuéntranos
          </span>
          <h2
            className="text-4xl lg:text-5xl font-black text-white mt-3"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Nuestra <span className="text-[#D32F2F]">Ubicación</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-5"
            >
              <div className="w-12 h-12 bg-[#D32F2F]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[#D32F2F]" size={20} />
              </div>
              <div>
                <div className="text-white font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>Dirección</div>
                <div className="text-white/60 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {siteConfig.address}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-5"
            >
              <div className="w-12 h-12 bg-[#E67E22]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-[#E67E22]" size={18} />
              </div>
              <div>
                <div className="text-white font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>Teléfono</div>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  {siteConfig.phone}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex gap-5 mb-4">
                <div className="w-12 h-12 bg-[#D32F2F]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-[#D32F2F]" size={18} />
                </div>
                <div className="text-white font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  Horario de Atención
                </div>
              </div>
              <div className="flex flex-col gap-2.5 pl-1">
                {siteConfig.hours.map(h => (
                  <div key={h.day} className="flex justify-between items-center border-b border-white/5 pb-2.5">
                    <span className="text-white/60 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{h.day}</span>
                    <span
                      className={`text-sm font-semibold ${h.time === 'Por confirmar' ? 'text-[#E67E22]/60' : 'text-[#25D366]'}`}
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-3 italic" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                * Horario completo por confirmar. Contáctanos para más información.
              </p>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden isolate h-80 lg:h-[400px] border border-white/10"
            style={{ WebkitTransform: 'translateZ(0)' }}
          >
            <iframe
              title="Benelli Bike Panamá mapa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7!2d-79.532!3d8.994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBenelli+Bike+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1000000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
