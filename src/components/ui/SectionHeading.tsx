import { motion } from 'framer-motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

/** 섹션 상단 공통 제목 — 헤어라인 + 마이크로 라벨 + 대형 세리프 */
export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      className="mb-16 border-t border-hairline pt-8 md:mb-20"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
        <p className="label text-gold">
          {index} — {eyebrow}
        </p>
        <div>
          <h2 className="font-serif text-4xl leading-[1.12] font-medium text-balance text-cream sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {description && (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
