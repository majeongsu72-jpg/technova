import { Sparkle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-cyan via-violet to-pink text-void">
            <Sparkle size={16} fill="currentColor" />
          </span>
          <span className="text-lg">
            TECH<span className="text-gradient">NOVA</span>
          </span>
        </a>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          미래를 만드는 기술을 누구나 이해할 수 있게. 이 사이트의 통계와 사례는
          이해를 돕기 위한 대략적인 수치로, 시점에 따라 달라질 수 있습니다.
        </p>
        <p className="text-xs text-muted/70">
          React · TypeScript · Tailwind CSS · Framer Motion · Three.js로 제작
        </p>
      </div>
    </footer>
  )
}
