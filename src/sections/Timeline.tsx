import { motion } from 'framer-motion'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { timeline } from '../data/timeline'

export function Timeline() {
  return (
    <section id="timeline" className="relative scroll-mt-24 px-5 py-24">
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-0 -z-10 h-96 w-96 rounded-full bg-cyan/10 blur-[140px]"
      />

      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Timeline"
          title="기술은 이렇게 달려왔다"
          description="알파고부터 휴머노이드 양산 전망까지 — 지난 10년의 결정적 순간들."
        />

        <div className="relative">
          {/* 세로 연결선 */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-cyan/60 via-violet/60 to-pink/60 md:left-1/2"
          />

          {timeline.map((event, i) => {
            const left = i % 2 === 0 // 데스크톱에서 왼쪽에 배치할지
            return (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className={`relative mb-8 pl-12 md:w-[calc(50%-2rem)] md:pl-0 ${
                  left ? '' : 'md:ml-auto'
                }`}
              >
                {/* 연결선 위의 점 */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-4 size-3 -translate-x-1/2 rounded-full md:top-7 ${
                    left ? 'md:left-[calc(100%+2rem)]' : 'md:-left-8'
                  }`}
                  style={{
                    backgroundColor: event.color,
                    boxShadow: `0 0 14px 2px color-mix(in srgb, ${event.color} 60%, transparent)`,
                  }}
                />

                <GlassCard hover className="p-5 sm:p-6">
                  <span
                    className="text-sm font-black tracking-widest"
                    style={{ color: event.color }}
                  >
                    {event.year}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
