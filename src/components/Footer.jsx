import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-10 px-4 border-t border-[#1A2A1A]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <div className="text-center sm:text-left">
          <p className="text-[#9CA3AF] text-sm">
            © 2026 <span className="text-white font-semibold">Van Joseph B. Estrella</span>
          </p>
          <p className="text-[#4A5C2A] text-xs mt-0.5">Built with Claude Code & React</p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/vanjose004"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1A0D] border border-[#1A2A1A]
                       text-[#9CA3AF] hover:text-white hover:border-[#4A7C59] transition-all duration-200 text-sm"
            aria-label="GitHub"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/vanjoseph"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1A0D] border border-[#1A2A1A]
                       text-[#9CA3AF] hover:text-white hover:border-[#4A7C59] transition-all duration-200 text-sm"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[#9CA3AF] hover:text-[#8DB33A] text-sm transition-colors"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
