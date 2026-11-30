import { useEffect, useState } from 'react'
import { useMotionStore } from '../store/useMotionStore.js'

export default function useReducedMotion() {
  const [reducedMotion, setLocalReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setLocalReducedMotion(media.matches)
      useMotionStore.getState().setReducedMotion(media.matches)
      document.documentElement.classList.toggle('motion-ok', !media.matches)
      document.documentElement.classList.toggle('motion-failed', false)
      if (media.matches) {
        useMotionStore.getState().lenis?.stop()
        window.scrollTo({ top: window.scrollY, behavior: 'auto' })
      } else {
        useMotionStore.getState().lenis?.start()
      }
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reducedMotion
}
