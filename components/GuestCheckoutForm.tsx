'use client'

import { useState } from 'react'
import { CheckCircle, Loader2, Send } from 'lucide-react'

interface Props {
  ilanId: string
  ilanBaslik: string
  ilanFiyat: number
}

export default function GuestCheckoutForm({ ilanId, ilanBaslik, ilanFiyat }: Props) {
  const [durum, setDurum] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')

  async function gonder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDurum('loading')

    const form = new FormData(event.currentTarget)
    const payload = {
      adSoyad: String(form.get('adSoyad') ?? ''),
      email: String(form.get('email') ?? ''),
      telefon: String(form.get('telefon') ?? ''),
      adres: String(form.get('adres') ?? ''),
      sehir: String(form.get('sehir') ?? ''),
      not: String(form.get('not') ?? ''),
      ilanId,
      ilanBaslik,
      ilanFiyat,
    }

    try {
      const res = await fetch('/api/siparis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      setDurum(res.ok ? 'ok' : 'error')
    } catch {
      setDurum('error')
    }
  }

  if (durum === 'ok') {
    return (
      <div className="mt-8 rounded-2xl border border-stone-300 bg-white/80 px-6 py-12 text-center">
        <CheckCircle className="mx-auto h-10 w-10 text-stone-700" />
        <h2 className="mt-4 font-[var(--font-playfair)] text-2xl text-stone-900">Siparişiniz alındı</h2>
        <p className="mt-2 text-sm text-stone-500">Kısa süre içinde siparişiniz için sizinle iletişime geçeceğiz.</p>
      </div>
    )
  }

  return (
    <form onSubmit={gonder} className="mt-8 rounded-2xl border border-stone-300 bg-white/80 p-5 sm:p-7">
      <div className="mb-6 border-b border-stone-300 pb-5">
        <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500">Seçilen ürün</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h2 className="font-[var(--font-playfair)] text-xl text-stone-900">{ilanBaslik}</h2>
          <span className="text-lg font-medium text-stone-800">{ilanFiyat.toLocaleString('tr-TR')} ₺</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="adSoyad" className="mb-1.5 block text-sm font-medium text-stone-700">Ad Soyad *</label>
          <input id="adSoyad" name="adSoyad" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
        <div>
          <label htmlFor="telefon" className="mb-1.5 block text-sm font-medium text-stone-700">Telefon *</label>
          <input id="telefon" name="telefon" type="tel" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">E-posta *</label>
          <input id="email" name="email" type="email" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="adres" className="mb-1.5 block text-sm font-medium text-stone-700">Teslimat adresi *</label>
          <textarea id="adres" name="adres" required rows={3} className="w-full resize-none rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
        <div>
          <label htmlFor="sehir" className="mb-1.5 block text-sm font-medium text-stone-700">Şehir *</label>
          <input id="sehir" name="sehir" required className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
        <div>
          <label htmlFor="not" className="mb-1.5 block text-sm font-medium text-stone-700">Sipariş notu</label>
          <input id="not" name="not" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm outline-none focus:border-stone-700" />
        </div>
      </div>

      {durum === 'error' && (
        <p className="mt-4 text-sm text-red-600">Sipariş gönderilemedi. Lütfen tekrar deneyin.</p>
      )}

      <button type="submit" disabled={durum === 'loading'} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white transition hover:bg-stone-700 disabled:opacity-60">
        {durum === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {durum === 'loading' ? 'Gönderiliyor...' : 'Siparişi Gönder'}
      </button>
    </form>
  )
}
