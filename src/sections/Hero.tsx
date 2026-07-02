import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Marquee } from '../components/ui/Marquee'

// 3D 씬은 용량이 커서 따로 나눠 불러온다 (코드 스플리팅)
const Hero3D = lazy(() => import('../components/Hero3D'))

const marqueeWords = [
  'Generative AI',
  'Quantum Computing',
  'Humanoid Robotics',
  'Spatial Computing',
  'Autonomous Driving',
  'Space Technology',
]

interface HeroProps {
  /** 프리로더가 끝난 뒤에 등장 애니메이션 시작 */
  started: boolean
}

/** 한 줄씩 마스크 안에서 올라오며 나타나는 텍스트 */
function RevealLine({
  children,
  started,
  delay,
  className = '',
}: {
  children: React.ReactNode
  started: boolean
  delay: number
  className?: string
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '115%' }}
        animate={started ? { y: '0%' } : {}}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero({ started }: HeroProps) {
  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden">
      {/* 금빛 나선 3D 배경 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* 가장자리를 어둡게 눌러주는 비네트 */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 55% 40%, transparent 0%, rgba(7,7,6,0.5) 62%, var(--color-void) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-32 pb-14 lg:px-10">
        <div className="max-w-4xl">
          <motion.p
            className="label flex items-center gap-4 text-gold"
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.15 }}
          >
            <span className="inline-block h-px w-12 bg-gold/60" />
            Future Tech Archive — 2026
          </motion.p>

          <h1 className="mt-8 font-serif text-[13vw] leading-[1.06] font-medium tracking-tight text-cream sm:text-7xl md:text-8xl">
            <RevealLine started={started} delay={0.3}>
              미래를 만드는 기술,
            </RevealLine>
            <RevealLine started={started} delay={0.42}>
              <span className="text-gold">가장 우아하게</span> 읽다
            </RevealLine>
          </h1>

          <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <motion.p
              className="max-w-md text-sm leading-relaxed text-muted sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.65 }}
            >
              생성형 AI부터 양자 컴퓨팅, 휴머노이드 로봇, 우주 기술까지 — 뉴스에
              매일 나오지만 어렵게 느껴졌던 여섯 가지 기술을 비유와 사례로
              기록합니다.
            </motion.p>

            <motion.div
              className="flex shrink-0 flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.8 }}
            >
              <a href="#tech" className="btn-outline">
                아카이브 열기 <span aria-hidden="true">↓</span>
              </a>
              <a href="#built" className="btn-outline border-transparent">
                제작 노트 <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 거대한 세리프 이탤릭 마퀴 */}
      <motion.div
        className="relative z-10 border-t border-hairline py-6"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 1 }}
      >
        <Marquee>
          {marqueeWords.map((word) => (
            <span
              key={word}
              className="flex items-center gap-16 font-serif text-6xl leading-none whitespace-nowrap italic sm:text-7xl"
            >
              <span className="text-cream/12">{word}</span>
              <span aria-hidden="true" className="text-lg text-gold/40 not-italic">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  )
}
