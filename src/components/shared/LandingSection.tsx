import type { ReactNode } from 'react'

interface LandingSectionProps {
  id?: string
  className?: string
  children: ReactNode
}

export function LandingSection({ id, className = '', children }: LandingSectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 ${className}`}>
      {children}
    </section>
  )
}
