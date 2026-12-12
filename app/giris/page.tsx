'use client'

import { useActionState, useState } from 'react'
import { loginMember, loginWithGoogle } from '@/app/actions/auth'
import { ShoppingBag, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import TermsModal from '@/components/TermsModal'

export default function GirisPage() {
  const [error, action, pending] = useActionState(loginMember, null)
  const [termsOpen, setTermsOpen] = useState(false)
  const { language } = useLanguage()
  const isTurkish = language === 'tr'

  return (
    <div className="min-h-screen bg-[#f7f5ef] px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-stone-600 transition hover:text-stone-900">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <Link href="/" className="mt-6 block text-center font-[var(--font-playfair)] text-2xl font-semibold tracking-[0.06em] text-stone-900 sm:text-3xl">
          Kagenoir
        </Link>
      </div>
      <div className="mx-auto mt-10 max-w-sm sm:mt-14">
        <div className="w-full rounded-2xl border border-stone-300 bg-white/80 px-5 py-6 shadow-sm sm:px-7 sm:py-7">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-stone-300 bg-[#f7f5ef]">
              <ShoppingBag className="h-6 w-6 text-stone-700" />
            </div>
            <h1 className="font-[var(--font-playfair)] text-3xl font-normal text-stone-900">{isTurkish ? 'Giriş Yap' : 'Sign in'}</h1>
            <p className="mt-2 text-sm text-stone-500">{isTurkish ? 'Kagenoir hesabınıza giriş yapın' : 'Sign in to your Kagenoir account'}</p>
          </div>

          <form action={action} className="space-y-4 border-t border-stone-300 pt-5">
          <input type="hidden" name="language" value={language} />
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1.5">
              {isTurkish ? 'E-posta' : 'Email'}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm text-stone-900 outline-none focus:border-stone-700"
              placeholder={isTurkish ? 'ornek@email.com' : 'you@example.com'}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-stone-700 mb-1.5">
              {isTurkish ? 'Şifre' : 'Password'}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm text-stone-900 outline-none focus:border-stone-700"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white transition hover:bg-stone-700 disabled:opacity-60"
          >
            {pending && <Loader2 className="w-4 h-4 animate-spin" />}
            {pending ? (isTurkish ? 'Giriş yapılıyor...' : 'Signing in...') : (isTurkish ? 'Giriş Yap' : 'Sign in')}
          </button>
          </form>
          <form action={loginWithGoogle} className="mt-3">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-3 text-sm font-medium text-stone-800 transition hover:bg-stone-50"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full text-sm font-bold text-[#4285f4]">G</span>
              {isTurkish ? 'Google ile devam et' : 'Continue with Google'}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-stone-500">
            {isTurkish ? 'Hesabınız yok mu? ' : "Don't have an account? "}
            <Link href="/uye-ol" className="font-medium text-stone-900 underline underline-offset-4">
              {isTurkish ? 'Üye ol' : 'Create account'}
            </Link>
          </p>
          <Link
            href="/shop"
            className="mt-3 flex w-full items-center justify-center rounded-full border border-stone-300 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-700"
          >
            {isTurkish ? 'Misafir olarak devam et' : 'Continue as guest'}
          </Link>
          <p className="mt-4 text-center text-xs leading-relaxed text-stone-500">
            {isTurkish ? 'Devam ederek ' : 'By continuing, you agree to our '}
            <button type="button" onClick={() => setTermsOpen(true)} className="text-stone-800 underline underline-offset-2">
              {isTurkish ? 'Hizmet Şartlarımızı' : 'Terms of service'}
            </button>
            {isTurkish ? ' kabul etmiş olursunuz.' : '.'}
          </p>
        </div>
      </div>
      {termsOpen && <TermsModal onClose={() => setTermsOpen(false)} />}
    </div>
  )
}
