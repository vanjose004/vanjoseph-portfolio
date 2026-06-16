import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const timeline = [
  {
    period: '2026 — Present',
    role: 'AI-Powered Business Systems Developer',
    company: 'Freelance',
    bullets: [
      'Build complete web applications using Claude Code',
      '6 live production apps deployed on Vercel + Supabase',
      'AI chatbot setup, PDF automation, workflow systems',
    ],
  },
  {
    period: '2019 — Present',
    role: 'Business Owner & Operations Manager',
    company: 'Savor and Style Catering Services',
    bullets: [
      '200+ events in 2024',
      'Built 6 live apps to automate business operations',
      'Facebook Ads management — 6+ years',
    ],
  },
  {
    period: '2020 — 2022',
    role: 'Virtual Assistant',
    company: 'Olympus Peak Media',
    bullets: ['Remote work, admin tasks, chargebacks, disputes'],
  },
  {
    period: '2019 — 2020',
    role: 'Claims Loss File Set Specialist',
    company: 'Seven Seven Global Services',
    bullets: [],
  },
  {
    period: '2018 — 2019',
    role: 'Content Production Coder',
    company: 'Microsourcing',
    bullets: [],
  },
  {
    period: '2016 — 2017',
    role: 'Data Analyst',
    company: 'Accenture',
    bullets: [],
  },
]

function TimelineItem({ item, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-[#222222]" />

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
        className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#E65C00] ring-4 ring-[#0A0A0A]"
      />

      {/* Content */}
      <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-[#E65C00]/40 transition-colors duration-300">
        <span className="text-[#E65C00] text-xs font-semibold uppercase tracking-wider">{item.period}</span>
        <h3 className="text-white font-bold text-base mt-1 mb-0.5">{item.role}</h3>
        <p className="text-[#9CA3AF] text-sm mb-3">{item.company}</p>
        {item.bullets.length > 0 && (
          <ul className="space-y-1.5">
            {item.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-[#9CA3AF] text-sm">
                <span className="text-[#E65C00] mt-1 flex-shrink-0">›</span>
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-24 px-4 bg-[#111111]/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-[32px] font-bold text-white mb-3">Work Experience</h2>
          <div className="w-16 h-1 bg-[#E65C00] mx-auto rounded-full" />
        </motion.div>

        <div>
          {timeline.map((item, i) => (
            <TimelineItem key={item.period + item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
