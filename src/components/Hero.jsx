import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowDown } from 'lucide-react'

const stats = [
  { value: '6+', label: 'Live Apps in Production' },
  { value: '200+', label: 'Events Automated' },
  { value: '6+', label: 'Years FB Ads Experience' },
  { value: 'Remote', label: 'Available Full-Time' },
]

export default function Hero() {
  const [imgError, setImgError] = useState(false)

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#E65C00] opacity-5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-[#FF7A2F] opacity-5 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] border border-[#222222]"
        >
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-sm font-medium text-[#9CA3AF]">Available for Work</span>
        </motion.div>

        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 relative"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-[#E65C00] glow-orange flex items-center justify-center bg-[#111111]">
            {imgError ? (
              <span className="text-3xl font-bold text-[#E65C00]">VJE</span>
            ) : (
              <img
                src="/profile.jpg"
                alt="Van Joseph B. Estrella"
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            )}
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-tight mb-4"
        >
          Van Joseph B. Estrella
        </motion.h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl font-semibold gradient-text mb-4"
        >
          AI-Powered Developer & Claude Code Specialist
        </motion.p>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#9CA3AF] text-lg max-w-2xl leading-relaxed mb-10"
        >
          I build complete business systems, websites, and automations using Claude Code —
          delivering results in days, not months.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#E65C00] hover:bg-[#FF7A2F] text-white font-semibold text-base transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5"
          >
            View My Work
            <ArrowDown size={18} />
          </button>
          <a
            href="https://drive.google.com/file/d/1PiFni1Anl5guKS26FyXS9muz9Agk9QOk/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#E65C00] text-[#E65C00] hover:bg-[#E65C00] hover:text-white font-semibold text-base transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 w-full max-w-3xl"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="flex flex-col items-center p-4 rounded-xl bg-[#111111] border border-[#222222]"
            >
              <span className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</span>
              <span className="text-xs sm:text-sm text-[#9CA3AF] text-center mt-1 leading-snug">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
