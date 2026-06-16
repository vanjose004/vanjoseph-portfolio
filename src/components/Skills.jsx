import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'AI & Automation',
    skills: ['Claude Code ⭐', 'Cowork (Anthropic) ⭐', 'Prompt Engineering', 'Meta Business AI', 'AI Workflow Automation'],
  },
  {
    title: 'Development',
    skills: ['React', 'Vite', 'JavaScript', 'Supabase', 'PostgreSQL', 'REST APIs', 'PDF Generation', 'Git', 'GitHub'],
  },
  {
    title: 'Deployment',
    skills: ['Vercel', 'Supabase Cloud', 'GitHub CI/CD', 'Auto-deployment'],
  },
  {
    title: 'Marketing',
    skills: ['Facebook Ads', 'Meta Ads Manager', 'Social Media Management', 'Ad Copywriting'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 px-4 bg-[#111111]/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-[32px] font-bold text-white mb-3">Skills & Tech Stack</h2>
          <div className="w-16 h-1 bg-[#E65C00] mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col gap-10">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + catIdx * 0.12 }}
            >
              <h3 className="text-[#E65C00] font-semibold text-sm uppercase tracking-widest mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + catIdx * 0.1 + skillIdx * 0.04 }}
                    className="px-4 py-2 rounded-full bg-[#111111] border border-[#222222] text-[#9CA3AF] text-sm font-medium
                               hover:border-[#E65C00] hover:text-white transition-all duration-200 cursor-default select-none"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
