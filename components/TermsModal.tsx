'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { terms } from '@/lib/terms'

interface Props {
  onClose: () => void
}

export default function TermsModal({ onClose }: Props) {
  const { language } = useLanguage()
  const copy = terms[language]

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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/45 p-3 backdrop-blur-sm" onClick={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-stone-300 bg-[#f7f5ef] px-5 py-6 shadow-2xl sm:px-8 sm:py-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'tr' ? 'Şartları kapat' : 'Close terms'}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700"
        >
          <X className="h-4 w-4" />
        </button>
        <header className="mb-6 border-b border-stone-300 pb-5 pr-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500">{copy.eyebrow}</p>
          <h2 className="mt-2 font-[var(--font-playfair)] text-3xl text-stone-900">{copy.title}</h2>
          <p className="mt-3 text-sm leading-6 text-stone-600">{copy.intro}</p>
        </header>
        <div className="space-y-5">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h3 className="text-sm font-medium text-stone-900">{section.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-stone-600">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-6 border-t border-stone-300 pt-4 text-xs leading-5 text-stone-500">{copy.note}</p>
      </section>
    </div>
  )
}
