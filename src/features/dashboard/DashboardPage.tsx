import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { StatCard } from './StatCard'
import { mockKpis, mockActivity, admissionsData } from '@/lib/mockData'
import { useNotifications } from '@/hooks/useNotifications'
import { Button } from '@/components/ui/Button'
import type { ActivityItem } from '@/types'

const activityIconMap: Record<ActivityItem['type'], { icon: string; bg: string; color: string }> = {
  checkin: { icon: 'how_to_reg', bg: 'bg-primary-container/10', color: 'text-primary-container' },
  lab: { icon: 'science', bg: 'bg-secondary-fixed/40', color: 'text-secondary' },
  alert: { icon: 'warning', bg: 'bg-error/10', color: 'text-error' },
  cancel: { icon: 'event_busy', bg: 'bg-error/10', color: 'text-error' },
  note: { icon: 'note_add', bg: 'bg-tertiary-fixed-dim/30', color: 'text-tertiary' },
  discharge: { icon: 'logout', bg: 'bg-surface-variant/50', color: 'text-on-surface-variant' },
}


export function DashboardPage() {
  const { permission, requestPermission, showNotification } = useNotifications()
  const [chartRange, setChartRange] = useState<'7d' | '30d'>('7d')

  const chartData = admissionsData[chartRange]
  const maxVisits = Math.max(...chartData.map((d) => d.visits))
  const highlightIndex = chartData.findIndex((d) => d.visits === maxVisits)

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      void requestPermission()
    }
  }, [requestPermission])

  const handleTestNotification = () => {
    void showNotification('MediCore Alert', 'Patient James D. has a critical update — SpO2 at 91%. Immediate review required.')
  }

  return (
    <PageWrapper title="Dashboard" badge="Overview" subtitle="Real-time facility metrics and recent activities.">
      {/* Header actions */}
      <div className="flex justify-between items-center mb-8">
        <div />
        <div className="flex gap-3">
          <Button variant="secondary" icon="add">New Patient</Button>
          <Button variant="secondary" icon="calendar_month">Schedule Appt</Button>
          <Button variant="primary" icon="summarize">Generate Report</Button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* KPI Cards */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-6">
          {mockKpis.map((card, i) => (
            <StatCard key={card.label} card={card} index={i} />
          ))}
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="col-span-12 lg:col-span-4 bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col border border-white/80 overflow-hidden"
        >
          <div className="p-6 border-b border-outline-variant/15 flex justify-between items-center bg-white/50">
            <h3 className="font-h3-bold text-h3-bold text-on-surface">Recent Activity</h3>
            <button className="text-on-surface-variant hover:text-on-surface transition-colors p-1 rounded-full hover:bg-surface-variant/30">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-outline-variant/10">
            {mockActivity.map((item) => {
              const style = activityIconMap[item.type]
              return (
                <div key={item.id} className="p-5 flex gap-4 hover:bg-surface-container-low/30 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center mt-1 ${style.bg}`}>
                    <span className={`material-symbols-outlined text-[20px] ${style.color}`}>{style.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-body-main text-[14px] text-on-surface">
                      <span className="font-bold">{item.patientName}</span>{' '}
                      <span className="text-on-surface-variant">{item.action}</span>
                    </p>
                    <p className="font-label-caps text-label-caps text-on-surface-variant mt-1.5 opacity-70 uppercase">{item.timestamp}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="p-4 border-t border-outline-variant/15 text-center bg-white/50">
            <button className="font-pill-callout text-pill-callout text-primary-container hover:text-primary transition-colors">
              View All Activity
            </button>
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="col-span-12 bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-white/80 p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-h3-bold text-h3-bold text-on-surface mb-1">Weekly Patient Visits</h3>
              <p className="font-body-main text-[14px] text-on-surface-variant">Volume across all departments.</p>
            </div>
            <div className="flex gap-1 bg-surface-container-low p-1 rounded-full">
              {(['Week', 'Month'] as const).map((label) => {
                const range = label === 'Week' ? '7d' : '30d'
                const active = chartRange === range
                return (
                  <button
                    key={label}
                    onClick={() => setChartRange(range)}
                    className={`px-5 py-1.5 rounded-full font-pill-callout text-pill-callout transition-colors ${
                      active ? 'bg-white shadow-sm text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Bar chart */}
          <div className="h-[280px] w-full flex items-end justify-around gap-4 pt-8 pb-6 relative border-b border-outline-variant/20">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between pointer-events-none">
              {[400, 300, 200, 100, 0].map((v) => (
                <span key={v} className="font-label-caps text-label-caps text-on-surface-variant/60">{v}</span>
              ))}
            </div>

            {chartData.map((d, i) => {
              const height = (d.visits / 420) * 100
              const isHighlight = i === highlightIndex
              return (
                <div key={d.day} className="flex flex-col items-center gap-3 ml-8 flex-1 group h-full justify-end">
                  <div
                    className={`w-full max-w-[52px] rounded-t-xl relative cursor-pointer transition-all duration-300 ${
                      isHighlight
                        ? 'bg-primary-container shadow-[0_0_20px_rgba(14,165,174,0.3)] group-hover:bg-primary'
                        : 'bg-outline-variant/30 group-hover:bg-primary-container/50'
                    }`}
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-brand-dark text-white px-2.5 py-1 rounded-lg text-xs font-pill-callout opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md z-10">
                      {d.visits} visits
                    </div>
                  </div>
                  <span className={`font-label-caps text-label-caps opacity-80 ${isHighlight ? 'text-primary-container font-bold' : 'text-on-surface-variant'}`}>
                    {d.day}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Notification section */}
        <div className="col-span-12">
          <div className="bg-white rounded-[16px] p-6 border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container text-[20px]">notifications_active</span>
              </div>
              <div>
                <p className="font-pill-callout text-pill-callout text-on-surface">Push Notifications</p>
                {permission === 'denied' ? (
                  <p className="font-body-main text-[13px] text-on-surface-variant mt-0.5">Notifications disabled — enable them in browser settings.</p>
                ) : (
                  <p className="font-body-main text-[13px] text-on-surface-variant mt-0.5">Get real-time alerts for critical patient events.</p>
                )}
              </div>
            </div>
            {permission === 'denied' ? (
              <span className="font-pill-callout text-pill-callout text-on-surface-variant bg-surface-variant px-4 py-2 rounded-full">Notifications disabled</span>
            ) : (
              <Button variant="primary" icon="notifications_active" onClick={handleTestNotification}>
                Test Notification
              </Button>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
