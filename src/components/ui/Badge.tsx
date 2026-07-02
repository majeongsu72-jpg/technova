import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
}

/** 에디토리얼 마이크로 라벨 — 장식 없이 작은 대문자 텍스트 */
export function Badge({ children }: BadgeProps) {
  return <span className="label text-[10px] text-muted">{children}</span>
}
