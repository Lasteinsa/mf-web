import { useEffect, useState } from 'react'
import { useMotionValue, useReducedMotion, useSpring, type MotionValue } from 'motion/react'
import { PARALLAX_SPRING } from '@/constants/motion'
import {
  attachGyroInput,
  attachPointerInput,
  attachTouchScrollInput,
  canAutoAttachGyro,
  createParallaxMixer,
} from '@/lib/parallax-input'

export interface PointerParallax {
  x: MotionValue<number>
  y: MotionValue<number>
}

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function useIsFinePointer(): boolean {
  const [fine, setFine] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(FINE_POINTER_QUERY).matches : true,
  )

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER_QUERY)
    const handleChange = () => setFine(media.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return fine
}

export function usePointerParallax(): PointerParallax {
  const prefersReducedMotion = useReducedMotion()
  const isFinePointer = useIsFinePointer()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, PARALLAX_SPRING)
  const y = useSpring(rawY, PARALLAX_SPRING)

  useEffect(() => {
    const setCoords = (nextX: number, nextY: number) => {
      rawX.set(nextX)
      rawY.set(nextY)
    }

    if (prefersReducedMotion) {
      setCoords(0, 0)
      return
    }

    if (isFinePointer) {
      return attachPointerInput(setCoords)
    }

    const mixer = createParallaxMixer(setCoords)
    const detachTouchScroll = attachTouchScrollInput(mixer)
    const detachGyro = canAutoAttachGyro() ? attachGyroInput(mixer) : null

    return () => {
      detachTouchScroll()
      detachGyro?.()
      mixer.reset()
    }
  }, [prefersReducedMotion, isFinePointer, rawX, rawY])

  return { x, y }
}
