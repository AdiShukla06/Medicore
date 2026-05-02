import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Badge } from '@/components/ui/Badge'
import { mockPatients } from '@/lib/mockData'
import type { MedicalEventType } from '@/types'

const eventTypeConfig: Record<MedicalEventType, { icon: string; color: string; bg: string }> = {
  prescription: { icon: 'medication', color: 'text-primary-container', bg: 'border-primary' },
  checkup: { icon: 'stethoscope', color: 'text-secondary', bg: 'border-outline-variant' },
  surgery: { icon: 'surgical', color: 'text-error', bg: 'border-error' },
  lab: { icon: 'science', color: 'text-tertiary', bg: 'border-outline-variant' },
  emergency: { icon: 'emergency', color: 'text-error', bg: 'border-error' },
}

const vitalCards = [
  { key: 'bloodPressure' as const, label: 'Blood Pressure', unit: 'mmHg', icon: 'favorite', iconColor: 'text-secondary' },
  { key: 'heartRate' as const, label: 'Heart Rate', unit: 'bpm', icon: 'ecg', iconColor: 'text-secondary' },
  { key: 'temperature' as const, label: 'Temperature', unit: '°F', icon: 'device_thermostat', iconColor: 'text-outline' },
  { key: 'spo2' as const, label: 'SpO2', unit: '%', icon: 'air', iconColor: 'text-error' },
]

export function PatientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    return (
      <PageWrapper title="Patient" badge="Not Found">
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-4">person_search</span>
          <h3 className="font-h3-bold text-h3-bold text-on-surface mb-2">Patient not found</h3>
          <button onClick={() => navigate('/patients')} className="mt-4 px-6 py-3 bg-primary-container text-white rounded-full font-pill-callout text-pill-callout hover:bg-primary transition-colors">
            Back to Patients
          </button>
        </div>
      </PageWrapper>
    )
  }

  const initials = `${patient.firstName[0]}${patient.lastName[0]}`
  const spo2Low = patient.vitals.spo2 < 95

  return (
    <PageWrapper title="Patient" badge="Profile">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
        <div className="flex items-center gap-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl shadow-md flex-shrink-0"
          >
            {initials}
          </motion.div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <button
                onClick={() => navigate('/patients')}
                className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface font-pill-callout text-pill-callout transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Patients
              </button>
              <span className="text-outline-variant">/</span>
            </div>
            <h3 className="font-h2-bold text-h2-bold text-on-surface">{patient.firstName} {patient.lastName}</h3>
            <div className="flex items-center gap-3 mt-1.5 text-on-surface-variant font-body-main text-[14px]">
              <span>{patient.age} years old</span>
              <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
              <span>{patient.gender === 'M' ? 'Male' : 'Female'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
              <span className="font-mono">MRN: #{patient.mrn}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-full border border-primary text-primary font-pill-callout text-pill-callout hover:bg-primary/5 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">edit</span>Edit
          </button>
          <button className="px-4 py-2 rounded-full border border-primary text-primary font-pill-callout text-pill-callout hover:bg-primary/5 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">notifications_active</span>Notify
          </button>
          <button className="px-4 py-2 rounded-full bg-primary text-white font-pill-callout text-pill-callout hover:bg-primary-container transition-colors flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[18px]">download</span>Export
          </button>
        </div>
      </div>

      {/* 12-column grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left — Profile card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="col-span-12 lg:col-span-3 space-y-6"
        >
          <div className="bg-white rounded-2xl border border-outline-variant/20 p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            <h3 className="font-h3-bold text-[16px] text-on-surface mb-4 pb-3 border-b border-outline-variant/15">Patient Info</h3>
            <div className="space-y-4">
              {[
                { label: 'Date of Birth', value: patient.dob },
                { label: 'Blood Type', value: patient.bloodType },
                { label: 'Assigned Doctor', value: patient.assignedDoctor },
                { label: 'Condition', value: patient.condition },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
                  <p className="font-body-main text-[14px] text-on-surface">{value}</p>
                </div>
              ))}
              <div>
                <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-1">Status</p>
                <Badge variant={patient.status === 'active' ? 'active' : patient.status === 'critical' ? 'critical' : 'inactive'}>
                  {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                </Badge>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center — Vitals + Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="col-span-12 lg:col-span-6 space-y-6"
        >
          {/* Vitals grid */}
          <div className="grid grid-cols-2 gap-4">
            {vitalCards.map(({ key, label, unit, icon, iconColor }) => {
              const rawValue = patient.vitals[key]
              const value = typeof rawValue === 'number' ? rawValue.toString() : rawValue
              const isLow = key === 'spo2' && spo2Low
              return (
                <div key={key} className="bg-white rounded-xl border border-outline-variant/20 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">{label}</span>
                    <span className={`material-symbols-outlined text-[22px] ${isLow ? 'text-error' : iconColor}`}>{icon}</span>
                  </div>
                  <div className={`font-h2-bold text-[28px] mb-2 ${isLow ? 'text-error' : 'text-on-surface'}`}>
                    {value}{key === 'temperature' || key === 'spo2' ? '' : ''}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full font-pill-callout text-[12px] ${isLow ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'}`}>
                      {isLow ? 'Low' : 'Normal'}
                    </span>
                    <span className="text-[12px] text-on-surface-variant">{unit}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Medical History Timeline */}
          <div className="bg-white rounded-2xl border border-outline-variant/20 p-8 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-outline-variant/15">
              <h3 className="font-h3-bold text-h3-bold text-on-surface">Medical History</h3>
              <button className="text-primary-container hover:text-primary font-pill-callout text-[13px] transition-colors">View Full Record</button>
            </div>

            <div className="relative pl-8 space-y-8 before:absolute before:inset-0 before:ml-3 before:h-full before:w-px before:bg-gradient-to-b before:from-outline-variant before:to-transparent">
              {patient.history.map((event) => {
                const cfg = eventTypeConfig[event.type]
                return (
                  <div key={event.id} className="relative flex items-start gap-5">
                    <div className={`absolute left-[-33px] w-5 h-5 rounded-full bg-white border-2 z-10 mt-1 ${cfg.bg}`} />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-pill-callout text-[15px] text-on-surface">{event.title}</h4>
                        <span className="font-body-main text-[12px] text-on-surface-variant whitespace-nowrap ml-4">{event.date}</span>
                      </div>
                      <p className="font-body-main text-[14px] text-on-surface-variant mb-2">{event.description}</p>
                      {event.doctor && (
                        <span className="inline-flex px-3 py-1 bg-surface border border-outline-variant rounded-full text-[12px] text-on-surface-variant font-medium">
                          {event.doctor}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Right — Clinician Notes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="col-span-12 lg:col-span-3"
        >
          <div className="bg-white rounded-2xl border border-outline-variant/20 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col h-full">
            <div className="p-5 border-b border-outline-variant/15 flex items-center justify-between">
              <h3 className="font-h3-bold text-[16px] text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">speaker_notes</span>
                Clinician Notes
              </h3>
              <button className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-variant transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {patient.notes.length === 0 ? (
                <p className="font-body-main text-[14px] text-on-surface-variant text-center py-8">No clinical notes yet.</p>
              ) : (
                patient.notes.map((note) => (
                  <div key={note.id} className="bg-surface border border-outline-variant rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-pill-callout text-[14px] text-on-surface">{note.author}</span>
                      <span className="font-body-main text-[11px] text-on-surface-variant">{note.timestamp}</span>
                    </div>
                    <p className="font-body-main text-[13px] text-on-surface-variant">{note.content}</p>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 border-t border-outline-variant/15">
              <div className="relative">
                <textarea
                  rows={3}
                  placeholder="Type a new clinical note..."
                  className="w-full border border-outline-variant rounded-xl p-4 text-[13px] text-on-surface bg-surface focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none resize-none font-body-main"
                />
                <button className="absolute bottom-3 right-3 px-4 py-1.5 bg-primary text-white rounded-full text-[12px] font-semibold hover:bg-primary-container transition-colors shadow-sm">
                  Save
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}
