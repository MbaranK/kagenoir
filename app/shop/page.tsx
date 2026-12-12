import { prisma } from '@/lib/prisma'
import { defaultBracelets } from '@/lib/bracelets'
import ShopContent from '@/components/ShopContent'

export const dynamic = 'force-dynamic'

export default async function ShopPage() {
  let ilanlar = defaultBracelets

  try {
    const dbIlanlar = await prisma.ilan.findMany({
      where: { aktif: true },
      orderBy: { createdAt: 'desc' },
    })

    if (dbIlanlar.length > 0) {
      ilanlar = dbIlanlar
    }
  } catch (error) {
    console.error('Unable to load listings from the database; using default listings.', error)
  }

  return (
    <div className="min-h-screen bg-[#f7f5ef]">
      <ShopContent
        initialIlanlar={ilanlar}
        googleEnabled={Boolean(
          (process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID) &&
          (process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET)
        )}
      />
    </div>
  )
}
