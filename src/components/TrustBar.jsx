import { motion } from 'framer-motion'
import { FaMedal, FaUserFriends, FaShieldAlt, FaLeaf } from 'react-icons/fa'

const items = [
  { icon: FaMedal, label: 'Marca Premium Italiana' },
  { icon: FaUserFriends, label: 'Atención Personalizada' },
  { icon: FaShieldAlt, label: 'Calidad Garantizada' },
  { icon: FaLeaf, label: 'Movilidad Sostenible' },
]

export default function TrustBar() {
  return (
    <div className="bg-[#D32F2F] py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-12">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-2.5 text-white"
            >
              <item.icon size={18} className="opacity-90" />
              <span className="text-sm font-semibold" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
