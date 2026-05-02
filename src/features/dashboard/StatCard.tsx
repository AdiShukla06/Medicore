import { memo } from 'react'
import { motion } from 'framer-motion'
import type { KpiCard } from '@/types'

const accentMap = {
  teal: {
    icon: 'bg-primary-container/10 text-primary-container',
    badge: 'bg-primary-container/10 text-primary-container',
    trend: 'text-primary-container',
    glow: 'bg-primary-container/5',
  },
  neutral: {
    icon: 'bg-surface-variant/40 text-on-surface',
    badge: 'bg-surface-container-high text-on-surface-variant',
    trend: 'text-on-surface-variant',
    glow: 'bg-surface-variant/10',
  },
  red: {
    icon: 'bg-error/10 text-error',
    badge: 'bg-error/10 text-error',
    trend: 'text-error',
    glow: 'bg-error/5',
  },
}

interface StatCardProps {
  card: KpiCard
  index: number
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4, ease: 'easeOut' } }),
}

export const StatCard = memo(function StatCard({ card, index }: StatCardProps) {
  const accent = accentMap[card.accentColor]
  const trendIcon = card.trendUp ? 'trending_up' : 'priority_high'

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-8 flex flex-col justify-between h-full relative overflow-hidden group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all border border-white/80"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${accent.icon}`}>
          <span className="material-symbols-outlined text-[22px]">{card.icon}</span>
        </div>
        <span className={`font-label-caps text-label-caps px-3 py-1.5 rounded-full ${accent.badge}`}>
          {card.accentColor === 'red' ? 'CRITICAL' : card.accentColor === 'neutral' ? 'TODAY' : 'ACTIVE'}
        </span>
      </div>

      <div>
        <p className="font-label-caps text-label-caps text-on-surface-variant mb-2 uppercase tracking-wider">{card.label}</p>
        <h3 className="font-h2-bold text-h2-bold text-on-surface">{card.value}</h3>
      </div>

      <div className={`mt-6 flex items-center gap-1.5 font-pill-callout text-pill-callout ${accent.trend}`}>
        <span className="material-symbols-outlined text-[18px]">{trendIcon}</span>
        <span>{card.trend}</span>
      </div>

      {/* Hover glow */}
      <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full blur-2xl transition-colors ${accent.glow} group-hover:scale-150`} />
    </motion.div>
  )
})
