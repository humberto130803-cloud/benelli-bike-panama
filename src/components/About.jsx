import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const highlights = [
  'Distribuidores especializados de la marca Benelli en Panamá',
  'Atención personalizada para cada ciclista',
  'Modelos para todos los estilos y presupuestos',
  'Ubicados en el corazón de la Ciudad de Panamá',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#E67E22] font-semibold text-sm uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Nuestra Historia
            </span>
            <h2
              className="text-4xl lg:text-5xl font-black text-white mt-3 mb-6 leading-tight"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Pasión por el
              <span className="text-[#D32F2F]"> ciclismo</span>,<br />
              hecha tienda.
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              En Benelli Bike Panamá creemos que cada persona merece encontrar su bicicleta ideal. Por eso, combinamos la calidad incomparable de la marca italiana Benelli con una atención que va más allá de la simple venta.
            </p>
            <p className="text-white/60 text-base leading-relaxed mb-8" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Nuestro equipo de apasionados ciclistas está listo para acompañarte desde la elección del modelo hasta mucho después de tu primera pedaleada.
            </p>

            <ul className="flex flex-col gap-3 mb-10">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3 text-white/70 text-sm"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  <FaCheckCircle className="text-[#25D366] mt-0.5 flex-shrink-0" size={16} />
                  {h}
                </motion.li>
              ))}
            </ul>

            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#D32F2F] hover:bg-[#EF5350] text-white px-7 py-3.5 rounded-full font-bold transition-all hover:scale-105"
              style={{ fontFamily: 'Raleway, sans-serif' }}
            >
              Visítanos hoy
            </a>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate rounded-3xl" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/maps_photo_1.jpg"
                alt="Benelli Bike Panamá — tienda"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-[#D32F2F] text-white px-6 py-4 rounded-2xl shadow-xl">
              <div className="text-3xl font-black" style={{ fontFamily: 'Raleway, sans-serif' }}>5.0</div>
              <div className="text-xs opacity-90">⭐⭐⭐⭐⭐ Google</div>
            </div>
            {/* Decorative */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#E67E22]/20 rounded-full" />
            <div className="absolute top-1/3 -right-8 w-16 h-16 bg-[#D32F2F]/20 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
