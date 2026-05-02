import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from './useAuth'
import { useNotifications } from '@/hooks/useNotifications'

interface FormErrors {
  fullName?: string
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

export function SignupPage() {
  const { signup } = useAuth()
  const { showNotification } = useNotifications()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const validate = (): FormErrors => {
    const errs: FormErrors = {}
    if (!fullName || fullName.trim().length < 2) {
      errs.fullName = 'Full name must be at least 2 characters.'
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = 'Passwords do not match'
    }
    return errs
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setLoading(true)
    try {
      await signup(email, password, fullName.trim())
      void showNotification('Welcome to MediCore', `Account created for ${fullName.trim()}. You're now signed in.`)
      navigate('/dashboard')
    } catch (err: unknown) {
      const code = (err as { code?: string }).code
      let message = 'Something went wrong. Please try again.'
      if (code === 'auth/email-already-in-use') message = 'Email already in use.'
      else if (code === 'auth/invalid-email') message = 'Invalid email address.'
      else if (code === 'auth/weak-password') message = 'Password is too weak.'
      setErrors({ general: message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-fixed/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary-fixed/25 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-4 shadow-md">
            <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              ecg_heart
            </span>
          </div>
          <h1 className="font-h1-editorial text-h1-editorial text-primary leading-none">MediCore</h1>
          <p className="font-body-main text-body-main text-on-surface-variant mt-2">Enterprise Health Platform</p>
        </div>

        {/* Card */}
        <div className="bg-surface-container-lowest border border-outline-variant/25 rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.05)]">
          <div className="mb-6 text-center">
            <h2 className="font-h2-bold text-[22px] text-on-surface">Create Account</h2>
            <p className="font-body-main text-[14px] text-on-surface-variant mt-1">Join MediCore to access the healthcare dashboard.</p>
          </div>

          {/* General error */}
          {errors.general && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-4 bg-error-container/50 border border-error/20 rounded-xl flex items-start gap-3"
            >
              <span className="material-symbols-outlined text-error text-[20px] mt-0.5 flex-shrink-0">error</span>
              <p className="font-body-main text-[14px] text-error">{errors.general}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block font-label-caps text-label-caps text-on-surface mb-2 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-[20px] ${errors.fullName ? 'text-error' : 'text-outline'}`}>person</span>
                </div>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Smith"
                  className={`block w-full pl-11 pr-4 py-3 border rounded-xl bg-surface-container-low font-body-main text-[15px] text-on-surface transition-all outline-none ${
                    errors.fullName
                      ? 'border-error bg-error-container/10 focus:ring-2 focus:ring-error/30'
                      : 'border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20'
                  }`}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 font-body-main text-[13px] text-error flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">error</span>
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block font-label-caps text-label-caps text-on-surface mb-2 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-[20px] ${errors.email ? 'text-error' : 'text-outline'}`}>mail</span>
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@medicore.com"
                  className={`block w-full pl-11 pr-4 py-3 border rounded-xl bg-surface-container-low font-body-main text-[15px] text-on-surface transition-all outline-none ${
                    errors.email
                      ? 'border-error bg-error-container/10 focus:ring-2 focus:ring-error/30'
                      : 'border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 font-body-main text-[13px] text-error flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">error</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={`block font-label-caps text-label-caps mb-2 uppercase tracking-wider ${errors.password ? 'text-error' : 'text-on-surface'}`}>
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-[20px] ${errors.password ? 'text-error' : 'text-outline'}`}>lock</span>
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`block w-full pl-11 pr-12 py-3 border rounded-xl bg-surface-container-low font-body-main text-[15px] text-on-surface transition-all outline-none ${
                    errors.password
                      ? 'border-error bg-error-container/10 focus:ring-2 focus:ring-error/30'
                      : 'border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 font-body-main text-[13px] text-error flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">error</span>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className={`block font-label-caps text-label-caps mb-2 uppercase tracking-wider ${errors.confirmPassword ? 'text-error' : 'text-on-surface'}`}>
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-[20px] ${errors.confirmPassword ? 'text-error' : 'text-outline'}`}>lock_reset</span>
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`block w-full pl-11 pr-12 py-3 border rounded-xl bg-surface-container-low font-body-main text-[15px] text-on-surface transition-all outline-none ${
                    errors.confirmPassword
                      ? 'border-error bg-error-container/10 focus:ring-2 focus:ring-error/30'
                      : 'border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">{showConfirmPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 font-body-main text-[13px] text-error flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">error</span>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 py-3.5 px-6 rounded-full bg-primary text-white font-pill-callout text-pill-callout hover:bg-primary-container transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-surface-variant text-center">
            <p className="font-body-main text-[14px] text-on-surface-variant">
              Already have an account?{' '}
              <Link to="/login" className="font-pill-callout text-pill-callout text-primary-container hover:text-primary transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-body-main text-[13px] text-on-surface-variant">All systems operational</span>
        </div>
      </motion.div>
    </div>
  )
}
