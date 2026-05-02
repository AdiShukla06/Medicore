import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import type { Patient } from '@/types'

const statusVariantMap = {
  active: 'active',
  critical: 'critical',
  inactive: 'inactive',
  discharged: 'muted',
} as const

const avatarColors = ['bg-[#E5ECE9] text-primary', 'bg-error-container text-error', 'bg-surface-variant text-on-surface-variant', 'bg-secondary-fixed/50 text-secondary']

interface PatientCardProps {
  patient: Patient
  index: number
}

export const PatientCard = memo(function PatientCard({ patient, index }: PatientCardProps) {
  const navigate = useNavigate()
  const initials = `${patient.firstName[0]}${patient.lastName[0]}`
  const colorClass = avatarColors[index % avatarColors.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-6 flex flex-col border border-white/80 hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)] transition-all group"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${colorClass}`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-pill-callout text-[16px] text-on-surface truncate">{patient.firstName} {patient.lastName}</h3>
          <p className="font-body-main text-[13px] text-outline mt-0.5 truncate">{patient.email}</p>
        </div>
        <Badge variant={statusVariantMap[patient.status]}>
          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-surface-container-low rounded-xl p-3">
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Age / Gender</p>
          <p className="font-pill-callout text-[13px] text-on-surface">{patient.age} / {patient.gender}</p>
        </div>
        <div className="bg-surface-container-low rounded-xl p-3">
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Blood Type</p>
          <p className="font-pill-callout text-[13px] text-on-surface">{patient.bloodType}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Condition</p>
        <p className="font-body-main text-[14px] text-on-surface truncate">{patient.condition}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/10">
        <div>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Last Visit</p>
          <p className="font-body-main text-[13px] text-on-surface mt-0.5">{patient.lastVisit}</p>
        </div>
        <button
          onClick={() => navigate(`/patients/${patient.id}`)}
          className="px-4 py-2 bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white rounded-full font-pill-callout text-[13px] transition-all"
        >
          View
        </button>
      </div>
    </motion.div>
  )
})
