import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  const body = await req.json()

  if (!body.adSoyad?.trim() || !body.email?.trim() || !body.telefon?.trim() || !body.adres?.trim() || !body.sehir?.trim()) {
    return NextResponse.json({ error: 'Zorunlu alanlar eksik' }, { status: 400 })
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return NextResponse.json({ error: 'Mail servisi yapılandırılmamış' }, { status: 503 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  })

  await transporter.sendMail({
    from: `"Kagenoir" <${process.env.GMAIL_USER}>`,
    to: 'barankalakoglu7@gmail.com',
    subject: `Yeni misafir siparişi: ${body.ilanBaslik}`,
    html: `
      <h2>Yeni Misafir Siparişi</h2>
      <p><strong>Ürün:</strong> ${body.ilanBaslik}</p>
      <p><strong>Fiyat:</strong> ${Number(body.ilanFiyat).toLocaleString('tr-TR')} ₺</p>
      <p><strong>Ad Soyad:</strong> ${body.adSoyad}</p>
      <p><strong>E-posta:</strong> ${body.email}</p>
      <p><strong>Telefon:</strong> ${body.telefon}</p>
      <p><strong>Adres:</strong> ${body.adres}</p>
      <p><strong>Şehir:</strong> ${body.sehir}</p>
      ${body.not ? `<p><strong>Not:</strong> ${body.not}</p>` : ''}
    `,
  })

  return NextResponse.json({ ok: true })
}
