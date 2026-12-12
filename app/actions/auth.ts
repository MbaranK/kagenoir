'use server'

import { compare } from 'bcryptjs'
import { createSession, deleteSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { signIn } from '@/auth'
import { AuthError } from 'next-auth'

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
  const isTurkish = formData.get('language') === 'tr'

  if (!email || !password) return isTurkish ? 'E-posta ve şifre gereklidir.' : 'Email and password are required.'

  try {
    await signIn('credentials', { email, password, redirectTo: '/shop' })
    return null
  } catch (error) {
    if (error instanceof AuthError) {
      return isTurkish ? 'E-posta veya şifre hatalı.' : 'Incorrect email or password.'
    }
    throw error
  }
}

export async function registerMember(prevState: string | null, formData: FormData): Promise<string | null> {
  const isTurkish = formData.get('language') === 'tr'
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  const passwordConfirm = String(formData.get('passwordConfirm') ?? '')

  if (!name || !email || !password) return isTurkish ? 'Tüm alanları doldurun.' : 'Please complete all required fields.'
  if (password.length < 8) return isTurkish ? 'Şifre en az 8 karakter olmalıdır.' : 'Password must be at least 8 characters.'
  if (password !== passwordConfirm) return isTurkish ? 'Şifreler eşleşmiyor.' : 'Passwords do not match.'

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return isTurkish ? 'Bu e-posta adresi zaten kayıtlı.' : 'This email address is already registered.'

  const passwordHash = await hash(password, 12)
  await prisma.user.create({
    data: { name, email, passwordHash, provider: 'credentials' },
  })

  redirect('/giris?kayit=basarili')
}

export async function loginWithGoogle() {
  await signIn('google', { redirectTo: '/shop' })
}
