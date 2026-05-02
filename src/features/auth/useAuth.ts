import { useEffect } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { setUser } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch'

export function useAuth() {
  const dispatch = useAppDispatch()
  const { user, loading } = useAppSelector((s) => s.auth)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email, displayName: firebaseUser.displayName }))
      } else {
        dispatch(setUser(null))
      }
    })
    return unsubscribe
  }, [dispatch])

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password)
  }

  const signup = async (email: string, password: string, displayName: string) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName })
  }

  const logout = async () => {
    await signOut(auth)
  }

  return { user, loading, login, signup, logout }
}
