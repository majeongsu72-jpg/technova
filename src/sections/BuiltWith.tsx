import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { learningPath, stack } from '../data/stack'

export function BuiltWith() {
  return (
    <section id="built" className="scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          eyebrow="Making Of"
          title="이 사이트, 이렇게 만들었다"
          description="지금 보고 있는 이 페이지도 최신 웹 기술의 전시장입니다. 어떤 도구가 어떤 역할을 했는지 초보자의 눈높이로."
        />

        <div className="grid border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col border-r border-b border-hairline p-8 transition-colors duration-500 hover:bg-panel"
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
                <h3 className="mt-8 font-serif text-2xl text-cream">{item.name}</h3>
                <p className="label mt-2 text-[10px] text-gold/80">{item.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            )
          })}

          {/* 학습 로드맵 — 격자의 마지막 두 칸을 차지 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="border-r border-b border-hairline bg-panel p-8 sm:col-span-2 lg:col-span-2"
          >
            <p className="label text-[10px] text-gold">직접 만들어 보고 싶다면</p>
            <h3 className="mt-3 font-serif text-2xl text-cream">추천 학습 순서</h3>
            <ol className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {learningPath.map((path, i) => (
                <li key={path.step} className="flex items-baseline gap-4">
                  <span className="font-serif text-xl text-gold/60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">{path.step}</p>
                    <p className="mt-0.5 text-xs text-muted">{path.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
