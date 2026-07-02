import { motion } from 'framer-motion'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { SectionHeading } from '../components/ui/SectionHeading'
import { technologies } from '../data/technologies'

export function DeepDives() {
  return (
    <section id="deep" className="scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Deep Dive"
          title="여섯 기술, 조금 더 깊이"
          description="정의 → 비유 → 왜 중요한가 → 실제 사례의 순서로 하나씩 차근차근."
        />

        <div>
          {technologies.map((tech, i) => (
            <article
              key={tech.id}
              id={`tech-${tech.id}`}
              className="grid scroll-mt-24 gap-10 border-t border-hairline py-16 lg:grid-cols-12 lg:gap-16 lg:py-20"
            >
              {/* 설명 영역 */}
              <motion.div
                className="lg:col-span-7"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-6xl text-gold/35 sm:text-7xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl text-cream sm:text-4xl">
                      {tech.name}
                    </h3>
                    <p className="label mt-2 text-[10px] text-muted">{tech.english}</p>
                  </div>
                </div>

                <p className="mt-8 text-lg leading-relaxed font-light text-cream/90 sm:text-xl">
                  {tech.definition}
                </p>

                {/* 비유 — 골드 헤어라인 인용문 */}
                <blockquote className="mt-8 border-l border-gold/60 pl-6">
                  <p className="label mb-3 text-[10px] text-gold">비유로 이해하면</p>
                  <p className="font-serif text-lg leading-relaxed text-cream/85 sm:text-xl">
                    {tech.analogy}
                  </p>
                </blockquote>

                <p className="label mt-10 mb-3 text-[10px] text-muted">
                  왜 중요할까
                </p>
                <p className="max-w-xl text-sm leading-relaxed text-muted">{tech.why}</p>
              </motion.div>

              {/* 사례 + 통계 영역 */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="label mb-2 text-[10px] text-muted">대표 사례</p>
                <ul>
                  {tech.examples.map((example, j) => (
                    <li
                      key={example}
                      className="flex items-baseline gap-4 border-b border-hairline py-4"
                    >
                      <span className="label shrink-0 text-[10px] text-gold">
                        {String(j + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-relaxed text-cream/85">
                        {example}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* 거대한 세리프 숫자 통계 */}
                <div className="mt-10 grid grid-cols-3 gap-6">
                  {tech.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-serif text-3xl text-cream sm:text-4xl">
                        <AnimatedCounter
                          to={stat.value}
                          suffix={stat.suffix}
                          plain={stat.plain}
                        />
                      </p>
                      <p className="mt-2 text-[11px] leading-snug text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
