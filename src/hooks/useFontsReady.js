import { useEffect, useState } from 'react'

export default function useFontsReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    const timeout = window.setTimeout(() => {
      if (active) setReady(true)
    }, 1500)
    Promise.resolve(document.fonts?.ready).then(() => {
      window.clearTimeout(timeout)
      if (active) setReady(true)
    }).catch(() => {
      window.clearTimeout(timeout)
      if (active) setReady(true)
    })
    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [])

  return ready
}
