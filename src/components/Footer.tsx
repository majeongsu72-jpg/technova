export function Footer() {
  return (
    <footer className="mt-10 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* 거대한 세리프 워드마크 */}
        <a href="#top" className="block py-14 text-center sm:py-20">
          <span className="font-serif text-[16vw] leading-none tracking-tight text-cream/90 sm:text-[13vw]">
            Technova<span className="text-gold">.</span>
          </span>
        </a>

        <div className="flex flex-col items-center gap-4 border-t border-hairline py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="label text-[10px] text-muted">
            Future Tech Archive — 2026
          </p>
          <p className="max-w-md text-xs leading-relaxed text-muted/80">
            통계와 사례는 이해를 돕기 위한 대략적인 수치로, 시점에 따라 달라질 수
            있습니다.
          </p>
          <p className="label text-[10px] text-muted">
            React · Tailwind · Motion · Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
