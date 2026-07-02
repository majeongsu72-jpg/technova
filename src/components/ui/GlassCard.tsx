import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  /** 호버 시 살짝 떠오르는 효과 */
  hover?: boolean
}

/** 반투명 유리 질감의 카드 — 사이트 전반에서 재사용 */
export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`glass rounded-2xl ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_20px_60px_-20px_rgba(139,123,255,0.35)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
