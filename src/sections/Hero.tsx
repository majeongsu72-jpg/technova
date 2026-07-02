import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Sparkle, Wrench } from 'lucide-react'
import { Marquee } from '../components/ui/Marquee'

// 3D 씬은 용량이 커서 따로 나눠 불러온다 (코드 스플리팅)
const Hero3D = lazy(() => import('../components/Hero3D'))

const marqueeKeywords = [
  '생성형 AI',
  'LLM',
  '양자 컴퓨팅',
  '휴머노이드 로봇',
  '공간 컴퓨팅',
  '자율주행',
  '재사용 로켓',
  'AI 에이전트',
  '디지털 트윈',
  '위성 인터넷',
  '큐비트',
  '피지컬 AI',
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden">
      {/* 3D 배경 (마우스를 움직여 보세요) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* 가독성을 위한 그라디언트 오버레이 */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, transparent 0%, rgba(5,6,15,0.55) 70%, var(--color-void) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-32 pb-16 text-center">
        <motion.span
          {...fadeUp}
          transition={{ duration: 0.6 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-cyan"
        >
          <Sparkle size={14} fill="currentColor" />
          2026 최신 기술 가이드 — 어려운 개념 없이, 비유로 쉽게
        </motion.span>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-7 text-4xl leading-[1.15] font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl"
        >
          미래를 만드는 기술,
          <br />
          <span className="text-gradient">지금 가장 쉽게</span> 만나다
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          생성형 AI부터 양자 컴퓨팅, 휴머노이드 로봇, 우주 기술까지.
          뉴스에 매일 나오지만 어렵게 느껴졌던 최신 기술을
          비유와 실제 사례로 풀어 드립니다.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.36 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#tech"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan via-violet to-pink px-7 py-3.5 text-sm font-bold text-void shadow-[0_10px_40px_-10px_rgba(139,123,255,0.6)] transition-transform hover:scale-[1.04] active:scale-[0.98]"
          >
            핵심 기술 살펴보기
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#built"
            className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-body transition-colors hover:border-white/25"
          >
            <Wrench size={15} />
            이 사이트를 만든 기술
          </a>
        </motion.div>
      </div>

      {/* 흐르는 키워드 띠 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative z-10 border-y border-line/50 bg-deep/40 backdrop-blur-sm"
      >
        <Marquee>
          {marqueeKeywords.map((keyword) => (
            <span
              key={keyword}
              className="inline-flex items-center gap-10 text-sm font-semibold tracking-widest whitespace-nowrap text-muted/80 uppercase"
            >
              {keyword}
              <Sparkle size={10} className="text-violet/60" fill="currentColor" />
            </span>
          ))}
        </Marquee>
      </motion.div>

      {/* 스크롤 유도 표시 */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-20 left-1/2 z-10 hidden -translate-x-1/2 text-muted/70 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.div>
    </section>
  )
}
