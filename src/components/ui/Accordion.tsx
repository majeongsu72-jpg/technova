import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export interface AccordionItem {
  title: string
  subtitle?: string
  badge?: string
  content: string
}

interface AccordionProps {
  items: AccordionItem[]
}

/** 헤어라인으로만 구분되는 미니멀 아코디언 (용어 사전) */
export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="border-t border-hairline">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.title} className="border-b border-hairline">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="group flex w-full cursor-pointer items-baseline gap-5 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="label w-10 shrink-0 text-[10px] text-gold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <span
                  className={`font-serif text-xl transition-colors duration-300 sm:text-2xl ${
                    isOpen ? 'text-gold' : 'text-cream group-hover:text-gold'
                  }`}
                >
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="label mt-1.5 block text-[10px] text-muted">
                    {item.subtitle}
                    {item.badge && <span className="text-gold"> / {item.badge}</span>}
                  </span>
                )}
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="shrink-0 self-center text-muted"
              >
                <Plus size={18} strokeWidth={1.25} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pl-15 text-sm leading-relaxed text-muted">
                    {item.content}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
