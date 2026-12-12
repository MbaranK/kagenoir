'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Heart, Menu, Package, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react'
import AccountModal from '@/components/AccountModal'
import ProductCard from '@/components/ProductCard'
import ProductModal from '@/components/ProductModal'
import { PRODUCT_CATEGORIES } from '@/lib/productCategories'
import { useLanguage } from '@/components/LanguageProvider'

export type ShopItem = {
  id: string
  baslik: string
  aciklama: string
  fiyat: number
  kategori: string
  konum: string | null
  resimler: string
  aktif: boolean
  createdAt: Date | string
  updatedAt?: Date | string
  olculer?: string | null
  malzeme?: string | null
}

export default function ShopContent({
  initialIlanlar,
  googleEnabled,
}: {
  initialIlanlar: ShopItem[]
  googleEnabled: boolean
}) {
  const { language, setLanguage } = useLanguage()
  const isTurkish = language === 'tr'
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedIlan, setSelectedIlan] = useState<ShopItem | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [filterOpen, setFilterOpen] = useState(false)
  const [accountModal, setAccountModal] = useState<'login' | 'register' | null>(null)

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('kagenoir-sakura-theme', { detail: { mode: 'pink' } }))
  }, [selectedCategory])

  const filteredIlanlar = initialIlanlar
    .filter((ilan) => selectedCategory === 'All' || ilan.kategori === selectedCategory)
    .filter((ilan) => {
      const term = searchTerm.trim().toLowerCase()
      return !term || `${ilan.baslik} ${ilan.kategori}`.toLowerCase().includes(term)
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.fiyat - b.fiyat
      if (sortBy === 'price-high') return b.fiyat - a.fiyat
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      return 0
    })

  return (
    <div className="min-h-screen bg-[#f7f5ef]">
      <header className="sticky top-0 z-40 border-b border-stone-300/90 bg-[#f7f5ef]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-3 sm:px-6 lg:h-[82px] lg:px-10">
          <Link href="/" className="min-w-0 leading-none">
            <span className="block font-[var(--font-playfair)] text-xl font-semibold tracking-[0.06em] text-stone-900 sm:text-2xl">
              Kagenoir
            </span>
            <span className="mt-1 hidden text-[8px] uppercase tracking-[0.28em] text-stone-500 sm:block">
              {isTurkish ? 'Takı Atölyesi' : 'Jewelry Atelier'}
            </span>
          </Link>

          <div className="flex items-center gap-1 text-stone-700 sm:gap-2">
            <div className="mr-1 hidden items-center rounded-full border border-stone-300 bg-white/70 px-1.5 py-1 text-[9px] font-medium sm:flex">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={language === 'en' ? 'rounded-full bg-stone-900 px-2 py-1 text-white' : 'px-2 py-1 text-stone-500'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('tr')}
                className={language === 'tr' ? 'rounded-full bg-stone-900 px-2 py-1 text-white' : 'px-2 py-1 text-stone-500'}
              >
                TR
              </button>
            </div>
            <button type="button" aria-label={isTurkish ? 'Ara' : 'Search'} className="p-2">
              <Search className="h-5 w-5" />
            </button>
            <button type="button" aria-label={isTurkish ? 'Favoriler' : 'Favorites'} className="p-2">
              <Heart className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setAccountModal('login')} aria-label={isTurkish ? 'Giriş yap' : 'Sign in'} className="flex items-center gap-1.5 px-2 py-2 text-xs font-medium">
              <User className="h-5 w-5" />
              <span className="hidden sm:inline">{isTurkish ? 'Giriş yap' : 'Sign in'}</span>
            </button>
            <button type="button" onClick={() => setAccountModal('register')} className="hidden border-l border-stone-300 pl-3 text-xs font-medium text-stone-700 sm:block">
              {isTurkish ? 'Üye ol' : 'Join'}
            </button>
            <button type="button" aria-label={isTurkish ? 'Sepet' : 'Shopping bag'} className="relative p-2">
              <ShoppingBag className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setAccountModal('register')} aria-label={isTurkish ? 'Üye ol' : 'Join'} className="p-2 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-3 py-5 sm:px-6 sm:py-8 lg:px-10">
      <div className="mb-5 text-center sm:mb-8">
        <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-stone-700 sm:text-[16px] lg:text-lg">
          {isTurkish ? 'Kagenoir Koleksiyonu' : 'Kagenoir Collection'}
        </p>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3 border-b border-stone-300 pb-4">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-2 text-stone-700"
          aria-expanded={filterOpen}
          aria-label={isTurkish ? 'Filtrele' : 'Filters'}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="hidden text-sm sm:inline">{isTurkish ? 'Filtrele' : 'Filters'}</span>
        </button>

        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={isTurkish ? 'Ara...' : 'Search...'}
            className="h-10 w-52 rounded-full border border-stone-300 bg-white/70 pl-9 pr-3 text-sm text-stone-800 outline-none transition focus:border-stone-500"
          />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-xs text-stone-500 sm:inline">
            {filteredIlanlar.length} {isTurkish ? 'ürün' : 'products'}
          </span>
          <label className="flex items-center gap-2 text-xs text-stone-600">
            <span className="hidden sm:inline">{isTurkish ? 'Sırala:' : 'Sort by:'}</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-9 border-0 bg-transparent pr-6 text-sm text-stone-900 outline-none"
            >
              <option value="featured">{isTurkish ? 'Önerilen' : 'Featured'}</option>
              <option value="newest">{isTurkish ? 'En yeniler' : 'Newest'}</option>
              <option value="price-low">{isTurkish ? 'Fiyat: düşükten yükseğe' : 'Price: low to high'}</option>
              <option value="price-high">{isTurkish ? 'Fiyat: yüksekten düşüğe' : 'Price: high to low'}</option>
            </select>
          </label>
        </div>
      </div>

      <main className="min-w-0">
        {filteredIlanlar.length === 0 ? (
          <div className="py-20 text-center text-stone-500">
            <Package className="mx-auto mb-3 h-12 w-12 opacity-40" />
            <p className="text-base font-light text-stone-600">{isTurkish ? 'Henüz parça yok' : 'No pieces available yet'}</p>
            <p className="mt-1 text-sm text-stone-500">{isTurkish ? 'Yeni koleksiyonlar için yakında tekrar uğrayın.' : 'Check back soon for new collections.'}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 lg:grid-cols-3 xl:grid-cols-4 sm:gap-y-9">
              {filteredIlanlar.map((ilan) => (
                <ProductCard
                  key={ilan.id}
                  ilan={ilan}
                  onViewDetails={() => setSelectedIlan(ilan)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {filterOpen && (
        <div
          className="fixed inset-0 z-[70] bg-stone-950/30"
          onClick={() => setFilterOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 h-full w-[min(86vw,360px)] overflow-y-auto border-r border-stone-300 bg-[#f7f5ef] px-5 py-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={isTurkish ? 'Ürün filtreleri' : 'Product filters'}
          >
            <div className="mb-7 flex items-center justify-between">
              <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-stone-900">
                {isTurkish ? 'Filtrele' : 'Filters'}
              </h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700"
                aria-label={isTurkish ? 'Filtreleri kapat' : 'Close filters'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-700">
                {isTurkish ? 'Kategori' : 'Category'}
              </h3>
              <div className="space-y-1">
                {['All', ...PRODUCT_CATEGORIES].map((k) => {
                  const isActive = selectedCategory === k
                  const label = isTurkish
                    ? ({ All: 'Tümü', Male: 'Erkek', Woman: 'Kadın', 'Sakura Collection': 'Sakura Koleksiyonu', 'Shuriken Collection': 'Shuriken Koleksiyonu' }[k] ?? k)
                    : k
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSelectedCategory(k)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition-colors ${
                        isActive ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="mt-8 w-full rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white"
            >
              {filteredIlanlar.length} {isTurkish ? 'ürünü göster' : 'products'}
            </button>
          </aside>
        </div>
      )}

      {selectedIlan && (
        <ProductModal
          ilan={selectedIlan}
          onClose={() => setSelectedIlan(null)}
        />
      )}
      {accountModal && (
        <AccountModal
          initialMode={accountModal}
          onClose={() => setAccountModal(null)}
          googleEnabled={googleEnabled}
        />
      )}
      </div>
    </div>
  )
}
