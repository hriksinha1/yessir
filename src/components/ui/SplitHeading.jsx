import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../../motion/gsap.js'
import { DUR, STAGGER, TRIGGER } from '../../motion/tokens.js'
import useFontsReady from '../../hooks/useFontsReady.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

export default function SplitHeading({ as: Tag = 'h2', children, className, ...props }) {
  const ref = useRef(null)
  const fontsReady = useFontsReady()
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    if (!fontsReady || reducedMotion || !ref.current) return
    let split
    try {
      split = new SplitText(ref.current, {
        type: 'lines',
        mask: 'lines',
        aria: 'hidden',
        autoSplit: true,
      })
    } catch {
      return
    }

    gsap.from(split.lines, {
      yPercent: 110,
      duration: DUR.slow,
      stagger: STAGGER.base,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
    })

    return () => split?.revert()
  }, { scope: ref, dependencies: [fontsReady, reducedMotion, children] })

  return <Tag ref={ref} data-split-heading="" aria-label={typeof children === 'string' ? children : undefined} className={className} {...props}>{children}</Tag>
}
