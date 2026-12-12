'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const pinkColors = ['#ff9bb3', '#ffb1c3', '#ffc0d1', '#ff8ca8', '#ffb7c5', '#ffd3df']
export default function SakuraFalling() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname === '/') {
      return
    }

    const layer = document.createElement('div')
    layer.className = 'sakura-layer'
    document.body.appendChild(layer)

    const getColor = () => {
      return pinkColors[Math.floor(Math.random() * pinkColors.length)]
    }

    const createPetal = () => {
      const petal = document.createElement('span')
      const size = Math.random() * 16 + 10
      const color = getColor()

      petal.className = 'sakura-petal'
      petal.style.width = `${size}px`
      petal.style.height = `${size * 1.45}px`
      petal.style.background = `linear-gradient(135deg, ${color}, rgba(255, 255, 255, 0.12))`

      const left = Math.random() * 100
      const drift = (Math.random() - 0.5) * 200
      const duration = Math.random() * 10 + 14
      const delay = Math.random() * 4

      petal.style.left = `${left}%`
      petal.style.setProperty('--drift', `${drift}px`)
      petal.style.animationDuration = `${duration}s`
      petal.style.animationDelay = `${delay}s`

      layer.appendChild(petal)

      const life = (Number.parseFloat(petal.style.animationDuration || '14') * 1000) + 1500

      setTimeout(() => {
        petal.remove()
      }, life)
    }

    const spawnPetal = () => {
      createPetal()
    }

    let timer = 0

    const tick = () => {
      const perBurst = 2 + Math.floor(Math.random() * 2)
      for (let i = 0; i < perBurst; i += 1) {
        spawnPetal()
      }
      timer = window.setTimeout(tick, 900 + Math.random() * 1400)
    }

    tick()

    return () => {
      window.clearTimeout(timer)
      layer.remove()
    }
  }, [pathname])

  if (pathname === '/') return null

  return null
}
