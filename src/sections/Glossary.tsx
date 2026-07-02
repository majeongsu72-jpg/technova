import { motion } from 'framer-motion'
import { Accordion } from '../components/ui/Accordion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { glossary } from '../data/glossary'

export function Glossary() {
  return (
    <section id="glossary" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Glossary"
          title="뉴스가 술술 읽히는 용어 사전"
          description="기사에 자주 나오지만 아무도 설명해 주지 않는 단어들. 클릭해서 펼쳐 보세요."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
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
