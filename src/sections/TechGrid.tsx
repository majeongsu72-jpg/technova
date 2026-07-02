import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { technologies } from '../data/technologies'

export function TechGrid() {
  return (
    <section id="tech" className="relative scroll-mt-24 px-5 py-24">
      {/* 배경 장식 빛 번짐 */}
      <div
        aria-hidden="true"
        className="absolute top-20 left-1/2 -z-10 h-105 w-105 -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]"
      />

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Core Technologies"
          title="지금 세상을 바꾸는 6가지 기술"
          description="뉴스 헤드라인을 장식하는 기술들을 카드 한 장으로 요약했습니다. 카드를 눌러 더 깊이 들어가 보세요."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, i) => {
            const Icon = tech.icon
            return (
              <motion.a
                key={tech.id}
                href={`#tech-${tech.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: 'easeOut' }}
                className="group block h-full"
              >
                <GlassCard hover className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between">
                    <span
                      className="grid size-12 place-items-center rounded-xl border"
                      style={{
                        color: tech.color,
                        backgroundColor: `color-mix(in srgb, ${tech.color} 12%, transparent)`,
                        borderColor: `color-mix(in srgb, ${tech.color} 30%, transparent)`,
                      }}
                    >
                      <Icon size={22} />
                    </span>
                    <ArrowDownRight
                      size={18}
                      className="text-muted/50 transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-body"
                    />
                  </div>

                  <h3 className="mt-5 text-xl font-bold">{tech.name}</h3>
                  <p className="text-xs font-medium tracking-wide text-muted/70 uppercase">
                    {tech.english}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {tech.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {tech.keywords.map((keyword) => (
                      <Badge key={keyword} color={tech.color}>
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </GlassCard>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
