import { motion } from 'framer-motion'
import { CheckCircle2, Lightbulb } from 'lucide-react'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { technologies } from '../data/technologies'

export function DeepDives() {
  return (
    <section id="deep" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Deep Dive"
          title="여섯 기술, 조금 더 깊이"
          description="정의 → 비유 → 왜 중요한가 → 실제 사례 순서로, 하나씩 차근차근 이해해 봅니다."
        />

        <div className="space-y-8">
          {technologies.map((tech, i) => {
            const Icon = tech.icon
            const reversed = i % 2 === 1
            return (
              <article
                key={tech.id}
                id={`tech-${tech.id}`}
                className="grid scroll-mt-28 items-center gap-8 py-10 lg:grid-cols-2 lg:gap-14"
              >
                {/* 설명 영역 */}
                <motion.div
                  initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={reversed ? 'lg:order-2' : ''}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="text-5xl font-black opacity-30"
                      style={{ color: tech.color }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
                        <Icon size={24} style={{ color: tech.color }} />
                        {tech.name}
                      </h3>
                      <p className="text-xs font-medium tracking-wide text-muted/70 uppercase">
                        {tech.english}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-lg leading-relaxed font-medium text-balance">
                    {tech.definition}
                  </p>

                  {/* 비유 콜아웃 */}
                  <div
                    className="mt-5 rounded-xl border-l-2 p-5"
                    style={{
                      borderColor: tech.color,
                      backgroundColor: `color-mix(in srgb, ${tech.color} 7%, transparent)`,
                    }}
                  >
                    <p
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase"
                      style={{ color: tech.color }}
                    >
                      <Lightbulb size={14} />
                      비유로 이해하면
                    </p>
                    <p className="text-sm leading-relaxed text-body/90">{tech.analogy}</p>
                  </div>

                  <p className="mt-5 text-sm font-bold tracking-wide text-muted uppercase">
                    왜 중요할까?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tech.why}</p>
                </motion.div>

                {/* 사례 + 통계 영역 */}
                <motion.div
                  initial={{ opacity: 0, x: reversed ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                  className={reversed ? 'lg:order-1' : ''}
                >
                  <GlassCard className="p-6 sm:p-8">
                    <p className="text-sm font-bold tracking-wide text-muted uppercase">
                      대표 사례
                    </p>
                    <ul className="mt-4 space-y-3">
                      {tech.examples.map((example) => (
                        <li key={example} className="flex items-start gap-2.5 text-sm leading-relaxed">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0"
                            style={{ color: tech.color }}
                          />
                          <span className="text-body/90">{example}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 grid grid-cols-3 gap-3 border-t border-line/60 pt-6">
                      {tech.stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                          <p
                            className="text-xl font-extrabold sm:text-2xl"
                            style={{ color: tech.color }}
                          >
                            <AnimatedCounter
                              to={stat.value}
                              suffix={stat.suffix}
                              plain={stat.plain}
                            />
                          </p>
                          <p className="mt-1 text-[11px] leading-snug text-muted">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
