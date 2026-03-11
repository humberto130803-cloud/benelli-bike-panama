import { FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/5 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#D32F2F] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>B</span>
              </div>
              <span className="text-white font-black text-lg" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Benelli Bike <span className="text-[#E67E22]">Panamá</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Tu tienda especializada en bicicletas Benelli. Calidad italiana, atención panameña.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-white/50 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <FaMapMarkerAlt className="text-[#D32F2F] mt-0.5 flex-shrink-0" size={14} />
                {siteConfig.address}
              </div>
              <div className="flex items-center gap-2.5 text-white/50 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <FaPhone className="text-[#E67E22] flex-shrink-0" size={13} />
                {siteConfig.phone}
              </div>
              <a
                href={siteConfig.whatsappMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#25D366] hover:text-[#1ebe57] text-sm transition-colors"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                <FaWhatsapp size={15} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Horario
            </h4>
            <div className="flex flex-col gap-2">
              {siteConfig.hours.map(h => (
                <div key={h.day} className="flex justify-between text-sm">
                  <span className="text-white/40" style={{ fontFamily: 'Open Sans, sans-serif' }}>{h.day}</span>
                  <span
                    className={h.time === 'Por confirmar' ? 'text-white/30' : 'text-[#25D366]'}
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            © 2025 Benelli Bike Panamá. Todos los derechos reservados.
          </p>
          <p className="text-white/25 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E67E22]/60 hover:text-[#E67E22] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
