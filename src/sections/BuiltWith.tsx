import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { learningPath, stack } from '../data/stack'

export function BuiltWith() {
  return (
    <section id="built" className="relative scroll-mt-24 px-5 py-24">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-pink/10 blur-[140px]"
      />

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How It's Made"
          title="이 웹사이트, 이렇게 만들었어요"
          description="지금 보고 계신 이 사이트도 최신 웹 기술의 전시장입니다. 어떤 도구들이 어떤 역할을 했는지 초보자의 눈높이로 소개합니다."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: 'easeOut' }}
                className="h-full"
              >
                <GlassCard hover className="flex h-full flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid size-11 place-items-center rounded-xl border"
                      style={{
                        color: item.color,
                        backgroundColor: `color-mix(in srgb, ${item.color} 12%, transparent)`,
                        borderColor: `color-mix(in srgb, ${item.color} 30%, transparent)`,
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-bold">{item.name}</h3>
                      <Badge color={item.color}>{item.role}</Badge>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            )
          })}

          {/* 학습 로드맵 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="h-full sm:col-span-2 lg:col-span-2"
          >
            <GlassCard className="h-full border-violet/30 p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl border border-violet/40 bg-violet/15 text-violet">
                  <GraduationCap size={20} />
                </span>
                <div>
                  <h3 className="font-bold">직접 만들어 보고 싶다면?</h3>
                  <p className="text-xs text-muted">추천 학습 순서</p>
                </div>
              </div>
              <ol className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {learningPath.map((path, i) => (
                  <li key={path.step} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cyan to-violet text-[11px] font-black text-void">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{path.step}</p>
                      <p className="text-xs text-muted">{path.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
