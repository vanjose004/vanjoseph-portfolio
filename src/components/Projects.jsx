import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    icon: '🔴',
    title: 'Business Management Portal',
    description: 'Full CRM, client portal, staff management, contract PDF generation, payment tracking',
    tech: ['React', 'Supabase', 'Vercel', 'Claude Code'],
    link: 'https://savor-and-style-portal.vercel.app',
  },
  {
    icon: '🌐',
    title: 'Marketing Landing Page',
    description: 'Mobile-first marketing website with gallery, testimonials, and multiple CTAs',
    tech: ['React', 'Framer Motion', 'Vercel', 'Claude Code'],
    link: 'https://savor-and-style-landing.vercel.app',
  },
  {
    icon: '💰',
    title: 'Quotation Generator',
    description: 'Interactive package builder with real-time pricing, PDF generation, and Messenger integration',
    tech: ['React', 'jsPDF', 'Vercel', 'Claude Code'],
    link: 'https://savor-and-style-quotation.vercel.app',
  },
  {
    icon: '📅',
    title: 'Contract Signing Scheduler',
    description: 'Scheduling request system with Google Meet and face-to-face options, sends to Messenger',
    tech: ['React', 'Vercel', 'Claude Code'],
    link: 'https://savor-and-style-scheduler.vercel.app',
  },
  {
    icon: '📊',
    title: 'Accounting Tracker',
    description: 'Business accounting dashboard with income, expenses, payables, and monthly reports',
    tech: ['React', 'Supabase', 'Recharts', 'Vercel', 'Claude Code'],
    link: 'https://savor-and-style-accounting.vercel.app',
  },
  {
    icon: '🍽️',
    title: 'Catering Business Ecosystem',
    description: 'Complete digital ecosystem for a catering business — 5 interconnected apps built with Claude Code',
    tech: ['React', 'Supabase', 'Vercel', 'Meta Business AI', 'Claude Code'],
    link: 'https://savor-and-style-landing.vercel.app',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      whileHover={{ y: -6 }}
      className="flex flex-col p-6 rounded-2xl bg-[#111111] border border-[#222222] hover:border-[#E65C00]
                 transition-all duration-300 glow-orange-hover group"
    >
      <div className="text-4xl mb-4">{project.icon}</div>
      <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#E65C00] transition-colors leading-snug">
        {project.title}
      </h3>
      <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-md bg-[#0A0A0A] border border-[#333333] text-[#9CA3AF] text-xs font-medium"
          >
            {t}
          </span>
        ))}
      </div>

      {/* View Live */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E65C00] text-[#E65C00]
                   hover:bg-[#E65C00] hover:text-white text-sm font-semibold transition-all duration-200 self-start"
      >
        View Live
        <ExternalLink size={14} />
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl sm:text-[32px] font-bold text-white mb-3">Live Projects in Production</h2>
          <div className="w-16 h-1 bg-[#E65C00] mx-auto rounded-full mb-4" />
          <p className="text-[#9CA3AF] text-base">All built with Claude Code — live and running</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
