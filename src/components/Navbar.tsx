import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'

const links = [
  { href: '#tech', label: '핵심 기술', en: 'Technologies' },
  { href: '#deep', label: '깊이 알기', en: 'Deep Dive' },
  { href: '#timeline', label: '연대기', en: 'Timeline' },
  { href: '#glossary', label: '용어 사전', en: 'Glossary' },
  { href: '#built', label: '제작 노트', en: 'Making Of' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 60))

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? 'border-hairline bg-void/85 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#top" className="font-serif text-xl tracking-wide text-cream">
            Technova<span className="text-gold">.</span>
          </a>

          {/* 데스크톱 메뉴 */}
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="label text-[10px] text-muted transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* 모바일 메뉴 버튼 */}
          <button
            type="button"
            className="label cursor-pointer text-[10px] text-cream md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="메뉴 열기"
          >
            Menu +
          </button>
        </nav>

        {/* 스크롤 진행바 — 헤어라인 위 골드 선 */}
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-gold/70"
          style={{ scaleX: progress }}
        />
      </header>

      {/* 전체 화면 오버레이 메뉴 (모바일) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-60 flex flex-col bg-void px-6 py-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-cream">
                Technova<span className="text-gold">.</span>
              </span>
              <button
                type="button"
                className="label cursor-pointer text-[10px] text-muted"
                onClick={() => setMenuOpen(false)}
                aria-label="메뉴 닫기"
              >
                Close ×
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-hairline py-5"
                >
                  <span className="label w-8 text-[10px] text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-3xl text-cream transition-colors group-hover:text-gold">
                    {link.label}
                  </span>
                  <span className="label ml-auto text-[10px] text-muted">{link.en}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
