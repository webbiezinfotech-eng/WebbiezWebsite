import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { BellRing, X, ArrowRight } from 'lucide-react'
import { scrollToSection } from '../lib/scroll.js'

const KEY = 'wi-launch-toast-dismissed'
const IDS = ['ai-graphics-generator', 'ai-sales-crm']

export default function LaunchToast() {
  const [show, setShow] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    let gone = false
    try { gone = sessionStorage.getItem(KEY) === '1' } catch (e) { /* storage unavailable */ }
    if (gone) return undefined
    const t = setTimeout(() => setShow(true), 6500)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    setShow(false)
    try { sessionStorage.setItem(KEY, '1') } catch (e) { /* ignore */ }
  }

  const book = () => {
    const onPage = window.location.hash.includes('future-scopes')
    if (!onPage) window.location.hash = '#/future-scopes'
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('webbiez:pick-product', { detail: IDS }))
      scrollToSection('early-access')
    }, onPage ? 0 : 800)
    close()
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[9200] w-[calc(100vw-6.5rem)] max-w-sm rounded-2xl border border-amber-brand/30 bg-ink-800/95 p-4 shadow-glow backdrop-blur-xl sm:left-5 sm:w-full"
        >
          <button type="button" onClick={close} aria-label="Dismiss notification" className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-brand-100/50 transition-colors hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-start gap-3 pr-5">
            <motion.span
              animate={reduce ? {} : { rotate: [0, -14, 12, -8, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.4 }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-brand/15 text-amber-brand"
            >
              <BellRing className="h-4 w-4" />
            </motion.span>
            <div className="min-w-0">
              <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.2em] text-amber-brand">Launching very soon</p>
              <p className="mt-1 text-[13px] leading-snug text-brand-100/80">
                AI Graphics Generator and AI Sales CRM for Business are almost here. Book your early-access spot now.
              </p>
              <button type="button" onClick={book} className="mt-3 inline-flex items-center gap-1.5 font-display text-[12.5px] font-bold text-brand-300 transition-colors hover:text-white">
                Book now <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
