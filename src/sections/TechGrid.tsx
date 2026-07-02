import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { technologies } from '../data/technologies'

export function TechGrid() {
  return (
    <section id="tech" className="scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="01"
          eyebrow="Index"
          title="지금 세상을 바꾸는 여섯 기술"
          description="뉴스 헤드라인을 장식하는 기술들의 색인. 각 항목을 선택하면 깊이 읽기로 이어집니다."
        />

        {/* 헤어라인 격자 — 카드가 아니라 지면을 나누는 선 */}
        <div className="grid border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, i) => {
            const Icon = tech.icon
            return (
              <motion.a
                key={tech.id}
                href={`#tech-${tech.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex min-h-72 flex-col border-r border-b border-hairline p-8 transition-colors duration-500 hover:bg-panel"
              >
                <div className="flex items-start justify-between">
                  <span className="label text-[10px] text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon
                    size={20}
                    strokeWidth={1.25}
                    className="text-muted transition-colors duration-500 group-hover:text-gold"
                  />
                </div>

                <h3 className="mt-10 font-serif text-3xl text-cream transition-colors duration-500 group-hover:text-gold">
                  {tech.name}
                </h3>
                <p className="label mt-2 text-[10px] text-muted">{tech.english}</p>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">
                  {tech.tagline}
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <span className="label text-[10px] text-muted/70">
                    {tech.keywords.slice(0, 3).join(' / ')}
                  </span>
                  <ArrowDownRight
                    size={16}
                    strokeWidth={1.25}
                    className="text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:text-gold"
                  />
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
