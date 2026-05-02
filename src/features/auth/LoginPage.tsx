import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from './useAuth'

interface FormErrors {
  email?: string
  password?: string
  general?: string
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [showPassword, setShowPassword] = useState(false)

  const validate = (): FormErrors => {
    const errs: FormErrors = {}
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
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
      await login(email, password)
      navigate('/dashboard')
    } catch {
      setErrors({ general: 'Incorrect credentials. Please check your email and password.' })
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
            <h2 className="font-h2-bold text-[22px] text-on-surface">Sign In</h2>
            <p className="font-body-main text-[14px] text-on-surface-variant mt-1">Access your secure healthcare dashboard.</p>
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
                  placeholder="admin@medicore.com"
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
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className={`font-label-caps text-label-caps uppercase tracking-wider ${errors.password ? 'text-error' : 'text-on-surface'}`}>
                  Password
                </label>
                <button type="button" className="font-pill-callout text-pill-callout text-primary-container hover:text-primary transition-colors">
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-[20px] ${errors.password ? 'text-error' : 'text-outline'}`}>lock</span>
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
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

            {/* Remember me */}
            <div className="flex items-center gap-3 pt-1">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 text-primary-container border-outline-variant rounded focus:ring-primary-container bg-surface cursor-pointer"
              />
              <label htmlFor="remember" className="font-body-main text-[14px] text-on-surface-variant cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 py-3.5 px-6 rounded-full bg-primary text-white font-pill-callout text-pill-callout hover:bg-primary-container transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-surface-variant text-center">
            <p className="font-body-main text-[14px] text-on-surface-variant">
              Don't have an account?{' '}
              <Link to="/signup" className="font-pill-callout text-pill-callout text-primary-container hover:text-primary transition-colors">
                Sign up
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
