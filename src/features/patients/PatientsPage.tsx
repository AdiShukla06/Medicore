import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { PatientCard } from './PatientCard'
import { Badge } from '@/components/ui/Badge'
import { mockPatients } from '@/lib/mockData'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'
import { setViewMode, setSearchQuery } from '@/store/patientsSlice'
import type { Patient } from '@/types'

const statusVariantMap = {
  active: 'active',
  critical: 'critical',
  inactive: 'inactive',
  discharged: 'muted',
} as const

const avatarColors = ['bg-[#E5ECE9] text-primary', 'bg-error-container text-error', 'bg-surface-variant text-on-surface-variant', 'bg-secondary-fixed/50 text-secondary']

export function PatientsPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { viewMode, searchQuery } = useAppSelector((s) => s.patients)

  const filtered = mockPatients.filter((p) => {
    const q = searchQuery.toLowerCase()
    return (
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
      p.mrn.toLowerCase().includes(q) ||
      p.condition.toLowerCase().includes(q)
    )
  })

  return (
    <PageWrapper
      title="Patient"
      badge="Management"
      subtitle="Manage and view patient directory securely and efficiently."
    >
      {/* Toolbar */}
      <div className="flex justify-between items-center mb-6">
        <div />
        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex items-center bg-white/80 rounded-full border border-outline-variant/30 p-1 shadow-sm backdrop-blur-sm">
            <button
              onClick={() => dispatch(setViewMode('list'))}
              className={`p-2.5 rounded-full flex items-center justify-center transition-all ${
                viewMode === 'list' ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">list</span>
            </button>
            <button
              onClick={() => dispatch(setViewMode('grid'))}
              className={`p-2.5 rounded-full flex items-center justify-center transition-all ${
                viewMode === 'grid' ? 'bg-primary text-white shadow-sm' : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
            </button>
          </div>
          <button className="bg-primary text-white hover:bg-primary-container px-5 py-2.5 rounded-full font-pill-callout text-pill-callout flex items-center gap-2 transition-all shadow-sm">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Patient
          </button>
        </div>
      </div>

      {/* Search & controls bar */}
      <div className="bg-white/80 p-4 rounded-2xl border border-outline-variant/20 flex justify-between items-center mb-6 backdrop-blur-sm shadow-sm">
        <div className="relative w-96">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search by name, ID, or condition..."
            className="w-full pl-11 pr-4 py-2.5 bg-surface-container-low border-none rounded-full font-body-main text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2.5 bg-surface-container-low text-on-surface rounded-full font-pill-callout text-pill-callout flex items-center gap-2 hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>Filter
          </button>
          <button className="px-4 py-2.5 bg-surface-container-low text-on-surface rounded-full font-pill-callout text-pill-callout flex items-center gap-2 hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span>Export
          </button>
        </div>
      </div>

      {/* Patients content */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-3 gap-6"
          >
            {filtered.map((patient, i) => (
              <PatientCard key={patient.id} patient={patient} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-[#FCFBFA] rounded-3xl border border-outline-variant/20 overflow-hidden shadow-sm"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/20">
                  {['Patient Name', 'MRN', 'Age / Gender', 'Condition', 'Status', 'Last Visit', ''].map((h) => (
                    <th key={h} className="py-5 px-6 font-label-caps text-label-caps text-outline uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {filtered.map((patient: Patient, i) => {
                  const initials = `${patient.firstName[0]}${patient.lastName[0]}`
                  const colorClass = avatarColors[i % avatarColors.length]
                  return (
                    <tr
                      key={patient.id}
                      className="hover:bg-surface-container-lowest transition-colors cursor-pointer group"
                      onClick={() => navigate(`/patients/${patient.id}`)}
                    >
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${colorClass}`}>
                            {initials}
                          </div>
                          <div>
                            <p className="font-pill-callout text-[15px] text-on-surface">{patient.firstName} {patient.lastName}</p>
                            <p className="font-body-main text-[12px] text-outline mt-0.5">{patient.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-6 font-body-main text-[14px] text-on-surface-variant">{patient.mrn}</td>
                      <td className="py-5 px-6 font-body-main text-[14px] text-on-surface-variant">{patient.age} / {patient.gender}</td>
                      <td className="py-5 px-6 font-body-main text-[14px] text-on-surface max-w-[180px] truncate">{patient.condition}</td>
                      <td className="py-5 px-6">
                        <Badge variant={statusVariantMap[patient.status]}>
                          {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="py-5 px-6 font-body-main text-[14px] text-on-surface-variant whitespace-nowrap">{patient.lastVisit}</td>
                      <td className="py-5 px-6 text-right">
                        <button className="w-8 h-8 flex items-center justify-center rounded-full text-outline hover:bg-surface-variant hover:text-on-surface transition-colors ml-auto">
                          <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="border-t border-outline-variant/20 px-6 py-4 flex items-center justify-between">
              <p className="font-body-main text-[14px] text-outline">
                Showing <span className="font-semibold text-on-surface">1</span> to{' '}
                <span className="font-semibold text-on-surface">{filtered.length}</span> of{' '}
                <span className="font-semibold text-on-surface">{filtered.length}</span> results
              </p>
              <div className="flex gap-2">
                <button disabled className="px-4 py-2 border border-outline-variant/30 rounded-full font-pill-callout text-[13px] text-outline disabled:opacity-40 cursor-not-allowed">
                  Previous
                </button>
                <button disabled className="px-4 py-2 border border-outline-variant/30 rounded-full font-pill-callout text-[13px] text-on-surface disabled:opacity-40 cursor-not-allowed">
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
