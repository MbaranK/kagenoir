'use client'

import { useActionState } from 'react'
import { loginWithGoogle, registerMember } from '@/app/actions/auth'
import { ArrowLeft, Loader2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function UyeOlPage() {
  const [error, action, pending] = useActionState(registerMember, null)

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
            <h1 className="font-[var(--font-playfair)] text-3xl font-normal text-stone-900">Üye Ol</h1>
            <p className="mt-2 text-sm text-stone-500">Kagenoir dünyasına katılın</p>
          </div>

          <form action={loginWithGoogle} className="mb-5">
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-3 text-sm font-medium text-stone-800">
              <span className="flex h-5 w-5 items-center justify-center rounded-full text-sm font-bold text-[#4285f4]">G</span>
              Gmail ile üye ol
            </button>
          </form>
          <Link
            href="/shop"
            className="mt-4 flex w-full items-center justify-center rounded-full border border-stone-300 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-700"
          >
            Misafir olarak devam et
          </Link>

          <div className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-stone-400">
            <span className="h-px flex-1 bg-stone-300" />
            veya
            <span className="h-px flex-1 bg-stone-300" />
          </div>

          <form action={action} className="space-y-4 border-t border-stone-300 pt-5">
            {error && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
            )}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">Ad Soyad</label>
              <input id="name" name="name" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">E-posta</label>
              <input id="email" name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">Şifre</label>
              <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <div>
              <label htmlFor="passwordConfirm" className="mb-1.5 block text-sm font-medium text-stone-700">Şifre Tekrar</label>
              <input id="passwordConfirm" name="passwordConfirm" type="password" required minLength={8} autoComplete="new-password" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <button type="submit" disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white disabled:opacity-60">
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {pending ? 'Kayıt oluşturuluyor...' : 'Üye Ol'}
            </button>
            <p className="text-center text-xs text-stone-500">
              Zaten hesabınız var mı? <Link href="/giris" className="font-medium text-stone-900 underline underline-offset-4">Giriş yap</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
