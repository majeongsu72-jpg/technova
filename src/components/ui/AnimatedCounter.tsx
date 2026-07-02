import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

interface AnimatedCounterProps {
  to: number
  suffix?: string
  duration?: number
  /** true면 천 단위 쉼표 없이 표시 (연도 등) */
  plain?: boolean
}

/** 화면에 보이는 순간 0부터 목표 숫자까지 차오르는 카운터 */
export function AnimatedCounter({
  to,
  suffix = '',
  duration = 1.6,
  plain = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {plain ? String(value) : value.toLocaleString('ko-KR')}
      {suffix}
    </span>
  )
}
