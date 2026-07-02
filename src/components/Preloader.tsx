import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface PreloaderProps {
  onDone: () => void
}

/** 0 → 100 카운터가 올라간 뒤 커튼처럼 걷히는 인트로 */
export function Preloader({ onDone }: PreloaderProps) {
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const duration = 1700
    let raf: number

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3) // 끝으로 갈수록 느려지는 이징
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setExiting(true), 250)
    }

    raf = requestAnimationFrame(tick)

    // 백그라운드 탭 등에서 애니메이션이 멈춰도 반드시 끝나도록 하는 안전장치
    const failsafe = setTimeout(() => {
      setCount(100)
      setExiting(true)
    }, 3200)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(failsafe)
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-void"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="label text-muted">Technova — Future Archive</p>
          <p className="mt-8 font-serif text-8xl font-medium text-cream tabular-nums sm:text-9xl">
            {count}
          </p>
          <div className="mt-8 h-px w-40 overflow-hidden bg-cream/10">
            <div
              className="h-full bg-gold transition-[width] duration-100"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
