import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-20 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1400&q=80')` }}
      />
      <div className="absolute inset-0 bg-[#D32F2F]/85" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            ¡Tu próxima aventura comienza<br />
            <span className="text-[#FDDCB5]">con la bici correcta!</span>
          </h2>
          <p
            className="text-white/80 text-lg mb-10 max-w-xl mx-auto"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Contáctanos por WhatsApp y te ayudamos a encontrar la bicicleta Benelli perfecta para ti.
          </p>
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-[#D32F2F] hover:bg-[#FDDCB5] px-10 py-5 rounded-full text-lg font-black transition-all hover:scale-105 shadow-2xl"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            <FaWhatsapp size={24} className="text-[#25D366]" />
            Escríbenos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
