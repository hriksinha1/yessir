import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../motion/gsap.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import { TRIGGER } from '../../motion/tokens.js'

export default function CountUp({ to, format = 'number', suffix = '' }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const formatValue = (value) => {
    const rounded = Math.round(value)
    if (format === 'indian') return `${rounded.toLocaleString('en-IN')}${suffix}`
    return `${rounded}${suffix}`
  }
  const finalText = formatValue(to)
  const [display, setDisplay] = useState(finalText)

  useGSAP(() => {
    if (reducedMotion || !ref.current) {
      setDisplay(finalText)
      return
    }

    const counter = { value: 0 }
    gsap.to(counter, {
      value: to,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: TRIGGER.start,
        once: TRIGGER.once,
      },
      onUpdate: () => setDisplay(formatValue(counter.value)),
    })
  }, { scope: ref, dependencies: [reducedMotion, to, finalText] })

  return (
    <span ref={ref} className="count-up" role="text" aria-label={finalText}>
      <span className="count-up-reserve" aria-hidden="true">{finalText}</span>
      <span className="count-up-value" aria-hidden="true">{display}</span>
    </span>
  )
}
