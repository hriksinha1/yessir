import { useRef } from 'react'
import { gsap, useGSAP } from '../../motion/gsap.js'
import { DIST, DUR, TRIGGER } from '../../motion/tokens.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

export default function Reveal({ as: Tag = 'div', y = DIST.md, delay = 0, stagger = 0, children, className, ...props }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (reducedMotion) return
    const targets = stagger ? ref.current?.children : ref.current
    if (!targets) return
    gsap.from(targets, {
      opacity: 0,
      y,
      duration: DUR.base,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })
  }, { scope: ref, dependencies: [reducedMotion, y, delay, stagger] })

  return <Tag ref={ref} data-reveal="" className={className} {...props}>{children}</Tag>
}
