import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** 마우스를 한 박자 늦게 따라오는 골드 링 커서 (데스크톱 전용) */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 })
  const [hovering, setHovering] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // 터치 기기에서는 표시하지 않음
    if (window.matchMedia('(pointer: coarse)').matches) return
    setEnabled(true)

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as Element | null
      setHovering(!!el?.closest?.('a, button'))
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-90"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-gold"
        animate={{
          width: hovering ? 48 : 24,
          height: hovering ? 48 : 24,
          opacity: hovering ? 0.9 : 0.5,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
    </motion.div>
  )
}
