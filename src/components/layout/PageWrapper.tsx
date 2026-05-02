import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

interface PageWrapperProps {
  children: ReactNode
  title: string
  badge?: string
  subtitle?: string
}

export function PageWrapper({ children, title, badge, subtitle }: PageWrapperProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Background orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary-container/8 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-tertiary-container/8 rounded-full blur-[150px] pointer-events-none z-0" />

      <Sidebar />
      <TopBar title={title} badge={badge} subtitle={subtitle} />

      <main className="ml-[260px] mt-[72px] min-h-[calc(100vh-72px)] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="p-10 max-w-[1400px] mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
