'use client'

import { usePathname } from 'next/navigation'

export default function LandingVideo() {
  const pathname = usePathname()

  if (pathname !== '/') return null

  return (
    <>
      <video
        className="landing-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/landingvideo.mp4" type="video/mp4" />
      </video>
      <div className="landing-video-overlay" aria-hidden="true" />
    </>
  )
}
