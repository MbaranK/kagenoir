'use client'

import { useActionState, useEffect, useState } from 'react'
import { loginMember, loginWithGoogle, registerMember } from '@/app/actions/auth'
import { Loader2, ShoppingBag, X } from 'lucide-react'

interface Props {
  initialMode: 'login' | 'register'
  onClose: () => void
  googleEnabled: boolean
}

export default function AccountModal({ initialMode, onClose, googleEnabled }: Props) {
  const [mode, setMode] = useState(initialMode)
  const [loginError, loginAction, loginPending] = useActionState(loginMember, null)
  const [registerError, registerAction, registerPending] = useActionState(registerMember, null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-stone-950/35 p-3 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'login' ? 'Giriş yap' : 'Üye ol'}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[28px] border border-stone-300 bg-[#f7f5ef] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white/90 text-stone-700"
          aria-label="Kapat"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-5 py-6 sm:px-7">
          <div className="mb-5 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-white">
              <ShoppingBag className="h-5 w-5 text-stone-700" />
            </div>
            <h2 className="font-[var(--font-playfair)] text-3xl text-stone-900">
              {mode === 'login' ? 'Giriş Yap' : 'Üye Ol'}
            </h2>
          </div>

          <div className="mb-5 grid grid-cols-2 rounded-full border border-stone-300 bg-white p-1">
            <button type="button" onClick={() => setMode('login')} className={`rounded-full py-2 text-sm ${mode === 'login' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}>
              Giriş Yap
            </button>
            <button type="button" onClick={() => setMode('register')} className={`rounded-full py-2 text-sm ${mode === 'register' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}>
              Üye Ol
            </button>
          </div>

          {googleEnabled ? (
            <form action={loginWithGoogle}>
              <button type="submit" className="mb-4 flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-3 text-sm font-medium text-stone-800">
                <span className="flex h-5 w-5 items-center justify-center text-sm font-bold text-[#4285f4]">G</span>
                {mode === 'login' ? 'Google ile giriş yap' : 'Gmail ile üye ol'}
              </button>
            </form>
          ) : (
            <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
              Google girişi şu anda yapılandırılmamış.
            </p>
          )}

          {mode === 'login' ? (
            <form action={loginAction} className="space-y-4 border-t border-stone-300 pt-5">
              {loginError && <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">{loginError}</div>}
              <div>
                <label htmlFor="account-email" className="mb-1.5 block text-sm font-medium text-stone-700">E-posta</label>
                <input id="account-email" name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
              </div>
              <div>
                <label htmlFor="account-password" className="mb-1.5 block text-sm font-medium text-stone-700">Şifre</label>
                <input id="account-password" name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
              </div>
              <button type="submit" disabled={loginPending} className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white disabled:opacity-60">
                {loginPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Giriş Yap
              </button>
            </form>
          ) : (
            <form action={registerAction} className="space-y-3 border-t border-stone-300 pt-5">
              {registerError && <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">{registerError}</div>}
              <div>
                <label htmlFor="account-name" className="mb-1 block text-sm font-medium text-stone-700">Ad Soyad</label>
                <input id="account-name" name="name" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-stone-700" />
              </div>
              <div>
                <label htmlFor="register-email" className="mb-1 block text-sm font-medium text-stone-700">E-posta</label>
                <input id="register-email" name="email" type="email" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-stone-700" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="register-password" className="mb-1 block text-sm font-medium text-stone-700">Şifre</label>
                  <input id="register-password" name="password" type="password" required minLength={8} className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-stone-700" />
                </div>
                <div>
                  <label htmlFor="register-password-confirm" className="mb-1 block text-sm font-medium text-stone-700">Şifre Tekrar</label>
                  <input id="register-password-confirm" name="passwordConfirm" type="password" required minLength={8} className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-stone-700" />
                </div>
              </div>
              <button type="submit" disabled={registerPending} className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white disabled:opacity-60">
                {registerPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Üye Ol
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
