'use client'

import { useActionState } from 'react'
import { login } from '@/app/actions/auth'
import { ArrowLeft, Loader2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function AdminGirisPage() {
  const [error, action, pending] = useActionState(login, null)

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
        <form action={action} className="w-full rounded-2xl border border-stone-300 bg-white/80 px-5 py-6 shadow-sm sm:px-7 sm:py-7">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-stone-300 bg-[#f7f5ef]">
              <ShoppingBag className="h-6 w-6 text-stone-700" />
            </div>
            <h1 className="font-[var(--font-playfair)] text-3xl font-normal text-stone-900">Yönetici Girişi</h1>
            <p className="mt-2 text-sm text-stone-500">Ürün yönetimi için giriş yapın</p>
          </div>
          <div className="space-y-4 border-t border-stone-300 pt-5">
            {error && <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">E-posta</label>
              <input id="email" name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">Şifre</label>
              <input id="password" name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
            </div>
            <button type="submit" disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white disabled:opacity-60">
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {pending ? 'Giriş yapılıyor...' : 'Yönetici Girişi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
