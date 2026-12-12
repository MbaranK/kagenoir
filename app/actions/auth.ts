'use server'

import { compare } from 'bcryptjs'
import { createSession, deleteSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signIn } from '@/auth'

export async function login(prevState: string | null, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (email !== process.env.ADMIN_EMAIL) {
    return 'E-posta veya şifre hatalı.'
  }

  const passwordHash = process.env.ADMIN_PASSWORD_HASH!
  const isValid = await compare(password, passwordHash)

  if (!isValid) {
    return 'E-posta veya şifre hatalı.'
  }

  await createSession()
  redirect('/admin')
}

export async function logout() {
  await deleteSession()
  redirect('/')
}

export async function loginMember(prevState: string | null, formData: FormData): Promise<string | null> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) return 'E-posta ve şifre gereklidir.'

  await signIn('credentials', { email, password, redirectTo: '/shop' })
  return null
}

export async function registerMember(prevState: string | null, formData: FormData): Promise<string | null> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const passwordConfirm = String(formData.get('passwordConfirm') ?? '')

  if (!name || !email || !password) return 'Tüm alanları doldurun.'
  if (password.length < 8) return 'Şifre en az 8 karakter olmalıdır.'
  if (password !== passwordConfirm) return 'Şifreler eşleşmiyor.'

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return 'Bu e-posta adresi zaten kayıtlı.'

  const passwordHash = await hash(password, 12)
  await prisma.user.create({
    data: { name, email, passwordHash, provider: 'credentials' },
  })

  redirect('/giris?kayit=basarili')
}

export async function loginWithGoogle() {
  await signIn('google', { redirectTo: '/shop' })
}
