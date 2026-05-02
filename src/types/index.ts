export interface User {
  uid: string
  email: string | null
  displayName: string | null
}

export type PatientStatus = 'active' | 'critical' | 'inactive' | 'discharged'

export interface Patient {
  id: string
  mrn: string
  firstName: string
  lastName: string
  age: number
  gender: 'M' | 'F'
  email: string
  bloodType: string
  condition: string
  status: PatientStatus
  lastVisit: string
  assignedDoctor: string
  dob: string
  vitals: Vitals
  history: MedicalEvent[]
  notes: ClinicalNote[]
}

export interface Vitals {
  heartRate: number
  bloodPressure: string
  spo2: number
  temperature: number
}

export type MedicalEventType = 'prescription' | 'checkup' | 'surgery' | 'lab' | 'emergency'

export interface MedicalEvent {
  id: string
  date: string
  type: MedicalEventType
  title: string
  description: string
  doctor?: string
}

export interface ClinicalNote {
  id: string
  author: string
  timestamp: string
  content: string
}

export type ActivityType = 'checkin' | 'lab' | 'cancel' | 'note' | 'alert' | 'discharge'

export interface ActivityItem {
  id: string
  patientName: string
  action: string
  type: ActivityType
  timestamp: string
}

export interface KpiCard {
  label: string
  value: string
  trend: string
  trendUp: boolean
  icon: string
  accentColor: 'teal' | 'neutral' | 'red'
}

export type ViewMode = 'grid' | 'list'

export type DateRange = '7d' | '30d' | '90d'
