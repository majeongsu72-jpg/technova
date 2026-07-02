import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  /** 포인트 컬러 (CSS 변수 문자열) */
  color?: string
}

/** 키워드·카테고리 표시용 작은 알약 배지 */
export function Badge({ children, color = 'var(--color-muted)' }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
      style={{
        color,
        borderColor: 'color-mix(in srgb, ' + color + ' 35%, transparent)',
        backgroundColor: 'color-mix(in srgb, ' + color + ' 10%, transparent)',
      }}
    >
      {children}
    </span>
  )
}
