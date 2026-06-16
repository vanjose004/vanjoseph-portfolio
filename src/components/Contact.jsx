import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

const contactDetails = [
  {
    icon: <Mail size={18} className="text-[#E65C00]" />,
    label: 'Email',
    value: 'vanjose004@gmail.com',
    href: 'mailto:vanjose004@gmail.com',
  },
  {
    icon: <Phone size={18} className="text-[#E65C00]" />,
    label: 'Phone / WhatsApp',
    value: '+63 948-599-2866',
    href: 'tel:+639485992866',
  },
  {
    icon: <MapPin size={18} className="text-[#E65C00]" />,
    label: 'Location',
    value: 'Sta. Clara, Santa Maria, Bulacan, Philippines',
    href: null,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-[32px] font-bold text-white mb-3">Let's Work Together</h2>
          <div className="w-16 h-1 bg-[#E65C00] mx-auto rounded-full mb-5" />
          <p className="text-[#9CA3AF] text-base mb-5">
            Available for full-time remote work, freelance projects, and long-term collaborations.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] border border-[#222222] mb-12">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-sm font-medium text-[#10B981]">Available for Work</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <a
            href="mailto:vanjose004@gmail.com"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#E65C00] hover:bg-[#FF7A2F]
                       text-white font-semibold text-base transition-all duration-200
                       hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5"
          >
            <Mail size={20} />
            Email Me
          </a>
          <a
            href="https://wa.me/639485992866"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-[#E65C00]
                       text-[#E65C00] hover:bg-[#E65C00] hover:text-white font-semibold text-base
                       transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle size={20} />
            WhatsApp Me
          </a>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-col gap-4"
        >
          {contactDetails.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#111111] border border-[#222222] text-left"
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <div>
                <p className="text-[#9CA3AF] text-xs mb-0.5">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-white text-sm font-medium hover:text-[#E65C00] transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-white text-sm font-medium">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
