'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { terms } from '@/lib/terms'

export default function TermsOfServicePage() {
  const { language } = useLanguage()
  const copy = terms[language]

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-4 py-6 sm:px-8 sm:py-10">
      <article className="mx-auto max-w-3xl">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-stone-600 transition hover:text-stone-900">
          <ArrowLeft className="h-4 w-4" />
          {copy.back}
        </Link>
        <header className="mb-8 mt-10 border-b border-stone-300 pb-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500">{copy.eyebrow}</p>
          <h1 className="mt-3 font-[var(--font-playfair)] text-3xl text-stone-900 sm:text-4xl">{copy.title}</h1>
          <p className="mt-4 text-sm leading-7 text-stone-600">{copy.intro}</p>
        </header>
        <div className="space-y-7">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-medium text-stone-900">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-10 border-t border-stone-300 pt-5 text-xs leading-6 text-stone-500">{copy.note}</p>
      </article>
    </main>
  )
}
