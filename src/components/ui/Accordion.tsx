import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Badge } from './Badge'

export interface AccordionItem {
  title: string
  subtitle?: string
  badge?: string
  content: string
}

interface AccordionProps {
  items: AccordionItem[]
}

/** 클릭하면 부드럽게 펼쳐지는 아코디언 (용어 사전에 사용) */
export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div
            key={item.title}
            className={`glass overflow-hidden rounded-xl transition-colors duration-300 ${
              isOpen ? 'border-violet/40' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{item.title}</span>
                  {item.badge && <Badge color="var(--color-violet)">{item.badge}</Badge>}
                </div>
                {item.subtitle && (
                  <span className="mt-0.5 block text-xs text-muted">{item.subtitle}</span>
                )}
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="shrink-0 text-muted"
              >
                <ChevronDown size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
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
