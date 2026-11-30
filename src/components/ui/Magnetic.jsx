import { useRef } from 'react'
import { gsap, useGSAP } from '../../motion/gsap.js'
import useFinePointer from '../../hooks/useFinePointer.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

export default function Magnetic({ children, className = '' }) {
  const ref = useRef(null)
  const finePointer = useFinePointer()
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion || !finePointer || !ref.current) return
    const inner = ref.current.firstElementChild
    if (!inner) return
    const moveX = gsap.quickTo(inner, 'x', { duration: 0.8, ease: 'power3.out' })
    const moveY = gsap.quickTo(inner, 'y', { duration: 0.8, ease: 'power3.out' })
    const handleMove = (event) => {
      const bounds = ref.current.getBoundingClientRect()
      moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 8)
      moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 8)
    }
    const handleLeave = () => {
      moveX(0)
      moveY(0)
    }
    ref.current.addEventListener('pointermove', handleMove)
    ref.current.addEventListener('pointerleave', handleLeave)
    return () => {
      ref.current.removeEventListener('pointermove', handleMove)
      ref.current.removeEventListener('pointerleave', handleLeave)
    }
  }, { scope: ref, dependencies: [reducedMotion, finePointer] })

  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>
}
