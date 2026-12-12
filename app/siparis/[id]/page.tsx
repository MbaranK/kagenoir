import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { defaultBracelets } from '@/lib/bracelets'
import GuestCheckoutForm from '@/components/GuestCheckoutForm'

export const dynamic = 'force-dynamic'

export default async function SiparisPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  let dbIlan = null

  try {
    dbIlan = await prisma.ilan.findUnique({ where: { id } })
  } catch {
    dbIlan = null
  }

  const ilan = dbIlan ?? defaultBracelets.find((item) => item.id === id) ?? null
  if (!ilan || !ilan.aktif) notFound()

  return (
    <div className="min-h-screen bg-[#f7f5ef] px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link href={`/ilan/${id}`} className="inline-flex items-center gap-2 text-sm text-stone-600 transition hover:text-stone-900">
          <ArrowLeft className="h-4 w-4" />
          Ürün detayına dön
        </Link>

        <div className="mt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.32em] text-stone-500">Misafir Siparişi</p>
          <h1 className="mt-2 font-[var(--font-playfair)] text-3xl font-normal text-stone-900 sm:text-4xl">Sipariş Bilgileri</h1>
        </div>

        <GuestCheckoutForm
          ilanId={ilan.id}
          ilanBaslik={ilan.baslik}
          ilanFiyat={ilan.fiyat}
        />
      </div>
    </div>
  )
}
