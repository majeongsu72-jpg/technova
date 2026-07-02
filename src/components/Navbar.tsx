import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { Menu, Sparkle, X } from 'lucide-react'

const links = [
  { href: '#tech', label: '핵심 기술' },
  { href: '#deep', label: '깊이 알기' },
  { href: '#timeline', label: '연대기' },
  { href: '#glossary', label: '용어 사전' },
  { href: '#built', label: '제작 기술' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // 페이지 전체 스크롤 진행도 (0~1)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      {/* 스크롤 진행바 */}
      <motion.div
        className="absolute top-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-cyan via-violet to-pink"
        style={{ scaleX: progress }}
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-cyan via-violet to-pink text-void">
            <Sparkle size={16} fill="currentColor" />
          </span>
          <span className="text-lg">
            TECH<span className="text-gradient">NOVA</span>
          </span>
        </a>

        {/* 데스크톱 메뉴 */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-body"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 모바일 햄버거 버튼 */}
        <button
          type="button"
          className="grid size-10 cursor-pointer place-items-center rounded-lg text-body md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* 모바일 드롭다운 메뉴 */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass overflow-hidden border-t border-white/5 md:hidden"
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-6 py-3.5 text-sm font-medium text-muted hover:text-body"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
