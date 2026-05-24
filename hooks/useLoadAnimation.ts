'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useStaggerAnimation(options?: {
  y?: number
  duration?: number
  stagger?: number
  ease?: string
  childSelector?: string
  scrollTrigger?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const selector = options?.childSelector ?? ':scope > *'
    const children = el.querySelectorAll(selector)
    if (!children.length) return

    const ctx = gsap.context(() => {
      const anim = {
        opacity: 0,
        y: options?.y ?? 30,
      }
      const animTo = {
        opacity: 1,
        y: 0,
        duration: options?.duration ?? 0.7,
        stagger: options?.stagger ?? 0.12,
        ease: options?.ease ?? 'power2.out',
      }

      if (options?.scrollTrigger !== false) {
        gsap.fromTo(children, anim, {
          ...animTo,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      } else {
        gsap.fromTo(children, anim, animTo)
      }
    })

    return () => ctx.revert()
  }, [])

  return ref
}
