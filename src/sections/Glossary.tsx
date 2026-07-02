import { motion } from 'framer-motion'
import { Accordion } from '../components/ui/Accordion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { glossary } from '../data/glossary'

export function Glossary() {
  return (
    <section id="glossary" className="scroll-mt-20 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          eyebrow="Glossary"
          title="뉴스가 술술 읽히는 용어 사전"
          description="기사에 자주 나오지만 아무도 설명해 주지 않는 단어들."
        />

        <motion.div
          className="mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <Accordion
            items={glossary.map((g) => ({
              title: g.term,
              subtitle: g.english,
              badge: g.category,
              content: g.explanation,
            }))}
          />
        </motion.div>
      </div>
    </section>
  )
}
