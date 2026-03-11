import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function FAQItem({ item, isOpen, toggle }) {
  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-white font-semibold text-base pr-4" style={{ fontFamily: 'Raleway, sans-serif' }}>
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#D32F2F] flex-shrink-0"
        >
          <FaChevronDown size={16} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-5 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#E67E22] font-semibold text-sm uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Preguntas Frecuentes
          </span>
          <h2
            className="text-4xl lg:text-5xl font-black text-white mt-3"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            ¿Tienes <span className="text-[#D32F2F]">dudas</span>?
          </h2>
          <p className="text-white/40 mt-3 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Encontramos las respuestas a las preguntas más comunes.
          </p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {siteConfig.faqs.map((item, i) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <FAQItem
                item={item}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
