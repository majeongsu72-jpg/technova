import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
}

/** 좌우 끝이 자연스럽게 사라지며 무한히 흐르는 띠 */
export function Marquee({ children }: MarqueeProps) {
  return (
    <div className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="animate-marquee flex w-max items-center gap-10">
        {children}
        {children}
      </div>
    </div>
  )
}
