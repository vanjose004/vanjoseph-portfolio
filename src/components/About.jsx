import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'

const whatIDo = [
  {
    icon: '🔴',
    title: 'Business Portals',
    description: 'CRM, client management, contracts, payments',
  },
  {
    icon: '🌐',
    title: 'Marketing Websites',
    description: 'Landing pages, quotation generators',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description: 'Chatbots, workflows, Meta Business AI',
  },
  {
    icon: '📣',
    title: 'Facebook Ads',
    description: '6+ years running and scaling campaigns',
  },
]

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-[32px] font-bold text-white mb-3">About Me</h2>
          <div className="w-16 h-1 bg-[#E65C00] mx-auto rounded-full" />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: photo + bio */}
          <FadeIn delay={0.1}>
            <div className="flex flex-col items-center lg:items-start gap-8">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border border-[#222222] glow-orange flex-shrink-0 flex items-center justify-center bg-[#111111]">
                {imgError ? (
                  <span className="text-5xl font-bold text-[#E65C00]">VJE</span>
                ) : (
                  <img
                    src="/profile.jpg"
                    alt="Van Joseph B. Estrella"
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
              <div>
                <p className="text-[#9CA3AF] text-base leading-relaxed">
                  I'm Van Joseph, an AI-powered developer from the Philippines who builds complete business
                  systems using Claude Code and AI tools. I'm also a catering business owner — which means
                  I don't just build systems theoretically. I build them because I needed them myself.
                  That real-world perspective is what makes my work different.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right: What I Do cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whatIDo.map((item, i) => (
              <FadeIn key={item.title} delay={0.15 + i * 0.1}>
                <div className="p-6 rounded-xl bg-[#111111] border border-[#222222] hover:border-[#E65C00] transition-all duration-300 glow-orange-hover group cursor-default h-full">
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <h3 className="text-white font-semibold text-base mb-2 group-hover:text-[#E65C00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
