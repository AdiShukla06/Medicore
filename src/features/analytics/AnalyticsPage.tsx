import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from 'recharts'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { admissionsData, departmentData, analyticsMetrics } from '@/lib/mockData'
import type { DateRange } from '@/types'

const dateRanges: { label: string; value: DateRange }[] = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
]

const lineData = [
  { day: 'Mon', heartRate: 72, bloodPressure: 80 },
  { day: 'Tue', heartRate: 68, bloodPressure: 82 },
  { day: 'Wed', heartRate: 74, bloodPressure: 79 },
  { day: 'Thu', heartRate: 80, bloodPressure: 85 },
  { day: 'Fri', heartRate: 76, bloodPressure: 81 },
  { day: 'Sat', heartRate: 70, bloodPressure: 78 },
  { day: 'Sun', heartRate: 69, bloodPressure: 77 },
]

const topMetrics = [
  { label: 'TOTAL REVENUE', value: '$1.24M', delta: '+8.4%', positive: true },
  { label: 'PATIENT GROWTH', value: '+452', delta: '+12.1%', positive: true },
  { label: 'BED OCCUPANCY', value: '78%', delta: '-2.3%', positive: false },
]

export function AnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>('7d')

  const barData = admissionsData[dateRange].map((d) => ({ name: d.day, Admissions: d.visits }))
  const deptData = departmentData.map((d) => ({ name: d.dept, Admissions: d.admissions }))

  return (
    <PageWrapper title="Analytics" badge="Insights" subtitle="Review key performance indicators and patient data.">
      {/* Filters row */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2 bg-white/80 border border-outline-variant/20 p-1 rounded-full shadow-sm backdrop-blur-sm">
          {dateRanges.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setDateRange(value)}
              className={`px-5 py-2 rounded-full font-pill-callout text-pill-callout transition-all ${
                dateRange === value
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <select className="appearance-none bg-white/80 border border-outline-variant/30 rounded-xl px-5 py-2.5 pr-10 font-body-main text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 cursor-pointer shadow-sm">
            <option>All Departments</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Emergency</option>
          </select>
        </div>
      </div>

      {/* Top KPI Metrics */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {topMetrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-white/90 backdrop-blur-md border border-white rounded-[16px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col gap-3 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow"
          >
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">{m.label}</span>
            <div className="flex items-end gap-3">
              <span className="font-h2-bold text-h2-bold text-on-surface">{m.value}</span>
              <span className={`font-pill-callout text-pill-callout px-2.5 py-1 rounded-full flex items-center gap-1 mb-1.5 ${
                m.positive ? 'text-primary-container bg-primary-container/15' : 'text-error bg-error/10'
              }`}>
                <span className="material-symbols-outlined text-[14px]">{m.positive ? 'arrow_upward' : 'arrow_downward'}</span>
                {m.delta}
              </span>
            </div>
            <p className="font-body-main text-[14px] text-on-surface-variant">vs. previous period</p>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Patient Admissions Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-white/90 backdrop-blur-md border border-white rounded-[16px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-h3-bold text-h3-bold text-on-surface">Patient Admissions Over Time</h2>
            <button className="text-on-surface-variant hover:text-on-surface w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#bcc9ca30" />
              <XAxis dataKey="name" tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontFamily: 'Manrope', fontSize: 13, borderRadius: 12, border: '1px solid #bcc9ca40', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              />
              <Line type="monotone" dataKey="Admissions" stroke="#0ea5ae" strokeWidth={3} dot={{ r: 4, fill: '#0ea5ae' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Department Load Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.4 }}
          className="bg-white/90 backdrop-blur-md border border-white rounded-[16px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-h3-bold text-h3-bold text-on-surface">Department Load</h2>
            <button className="text-on-surface-variant hover:text-on-surface w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={deptData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#bcc9ca30" />
              <XAxis dataKey="name" tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontFamily: 'Manrope', fontSize: 13, borderRadius: 12, border: '1px solid #bcc9ca40', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              />
              <Bar dataKey="Admissions" fill="#0ea5ae" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Vitals Trend Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.4 }}
          className="bg-white/90 backdrop-blur-md border border-white rounded-[16px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] col-span-2"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-h3-bold text-h3-bold text-on-surface">Vitals Trend — Population Average</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#bcc9ca30" />
              <XAxis dataKey="day" tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'Manrope', fontSize: 12, fill: '#6d797a' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontFamily: 'Manrope', fontSize: 13, borderRadius: 12, border: '1px solid #bcc9ca40', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              />
              <Legend wrapperStyle={{ fontFamily: 'Manrope', fontSize: 13 }} />
              <Line type="monotone" dataKey="heartRate" name="Heart Rate (bpm)" stroke="#0ea5ae" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="bloodPressure" name="Avg BP (diastolic)" stroke="#4953bc" strokeWidth={2.5} dot={false} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Metric tiles */}
      <div className="grid grid-cols-4 gap-6">
        {analyticsMetrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.06, duration: 0.35 }}
            className="bg-white/90 border border-white rounded-[16px] p-6 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow"
          >
            <p className="font-label-caps text-label-caps text-on-surface-variant mb-3 uppercase tracking-wider">{m.label}</p>
            <p className="font-h3-bold text-h3-bold text-on-surface mb-2">{m.value}</p>
            <span className={`font-pill-callout text-[12px] px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
              m.positive ? 'text-primary-container bg-primary-container/10' : 'text-error bg-error/10'
            }`}>
              <span className="material-symbols-outlined text-[13px]">{m.positive ? 'arrow_upward' : 'arrow_downward'}</span>
              {m.delta}
            </span>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  )
}
