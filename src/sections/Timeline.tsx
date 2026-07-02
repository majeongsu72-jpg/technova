import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { timeline } from '../data/timeline'

export function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Timeline"
          title="기술은 이렇게 달려왔다"
          description="알파고부터 휴머노이드 양산 전망까지 — 지난 10년의 결정적 순간들."
        />

        <div className="border-t border-hairline">
          {timeline.map((event) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group grid gap-3 border-b border-hairline py-8 transition-colors duration-500 hover:bg-panel sm:grid-cols-[10rem_1fr] sm:gap-10 sm:px-4"
            >
              <span className="font-serif text-3xl text-gold/70 transition-colors duration-500 group-hover:text-gold sm:text-4xl">
                {event.year}
              </span>
              <div>
                <h3 className="font-serif text-xl text-cream sm:text-2xl">
                  {event.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
