import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D32F2F] font-semibold text-sm uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Lo que dicen de nosotros
          </span>
          <h2
            className="text-4xl lg:text-5xl font-black text-[#2C2C2C] mt-3"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Clientes <span className="text-[#D32F2F]">Felices</span>
          </h2>
          <div className="flex justify-center items-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-[#E67E22]" size={24} />
            ))}
            <span className="ml-2 text-[#2C2C2C] font-bold text-xl" style={{ fontFamily: 'Raleway, sans-serif' }}>5.0</span>
            <span className="text-[#2C2C2C]/50 text-sm ml-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>en Google</span>
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-[#FDDCB5]"
            >
              <FaQuoteLeft className="text-[#D32F2F]/20 mb-4" size={40} />
              <p
                className="text-[#2C2C2C]/70 text-lg leading-relaxed italic mb-6"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D32F2F] to-[#E67E22] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg" style={{ fontFamily: 'Raleway, sans-serif' }}>
                      {review.name[0]}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-[#2C2C2C]" style={{ fontFamily: 'Raleway, sans-serif' }}>
                      {review.name}
                    </div>
                    <div className="text-xs text-[#2C2C2C]/50" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {review.date}
                    </div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(review.stars)].map((_, j) => (
                    <FaStar key={j} className="text-[#E67E22]" size={16} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to leave review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-[#2C2C2C]/50 text-sm mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            ¿Ya visitaste nuestra tienda? ¡Comparte tu experiencia!
          </p>
          <a
            href="https://maps.app.goo.gl/benellibikepty"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            Dejar una reseña en Google
          </a>
        </motion.div>
      </div>
    </section>
  )
}
