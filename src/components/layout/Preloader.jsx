import { useRef } from 'react'
import { gsap, useGSAP } from '../../motion/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { useMotionStore } from '../../store/useMotionStore.js'

export default function Preloader() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion) {
      useMotionStore.getState().setPreloaderDone(true)
      return
    }
    if (window.location.hash) {
      useMotionStore.getState().setPreloaderDone(true)
      if (ref.current) ref.current.style.display = 'none'
      return
    }

    let seen = false
    try {
      seen = sessionStorage.getItem('yessir-preloader-seen') === 'true'
    } catch {
      seen = false
    }
    if (seen) {
      useMotionStore.getState().setPreloaderDone(true)
      if (ref.current) ref.current.style.display = 'none'
      return
    }

    const markSeen = () => {
      try {
        sessionStorage.setItem('yessir-preloader-seen', 'true')
      } catch {}
    }

    const lenis = useMotionStore.getState().lenis
    lenis?.stop()
    const mark = ref.current?.querySelector('.preloader-mark')
    const word = ref.current?.querySelector('.preloader-word')
    const timeline = gsap.timeline({
      defaults: { ease: 'expo.out' },
      onComplete: () => {
        markSeen()
        lenis?.start()
        useMotionStore.getState().setPreloaderDone(true)
      },
    })

    timeline
      .from(mark, { scale: 0.7, clipPath: 'inset(100% 0 0 0)', duration: 0.35 })
      .from(word, { yPercent: 110, duration: 0.35 }, 0.35)
      .to(ref.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power4.inOut' }, 0.7)
      .set(ref.current, { display: 'none' })

    const failsafe = window.setTimeout(() => {
      timeline.kill()
      if (ref.current) ref.current.style.display = 'none'
      markSeen()
      lenis?.start()
      useMotionStore.getState().setPreloaderDone(true)
    }, 2500)

    return () => {
      window.clearTimeout(failsafe)
      timeline.kill()
    }
  }, { scope: ref, dependencies: [reducedMotion] })

  if (reducedMotion) return null

  return (
    <div className="preloader" ref={ref} aria-hidden="true" inert={true}>
      <span className="preloader-mark">Y</span>
      <span className="preloader-word-wrap"><span className="preloader-word">YES-SIR</span></span>
    </div>
  )
}
