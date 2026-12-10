export type ParallaxSetter = (x: number, y: number) => void

interface DeviceOrientationConstructor {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

interface MixerChannels {
  touchX: number
  touchY: number
  scrollY: number
  gyroX: number
  gyroY: number
}

export function clampUnit(value: number): number {
  return Math.max(-1, Math.min(1, value))
}

function getGyroConstructor(): DeviceOrientationConstructor | null {
  if (typeof window === 'undefined' || typeof window.DeviceOrientationEvent === 'undefined') {
    return null
  }
  return window.DeviceOrientationEvent as unknown as DeviceOrientationConstructor
}

export function canAutoAttachGyro(): boolean {
  const ctor = getGyroConstructor()
  return typeof window !== 'undefined' && window.isSecureContext && ctor !== null && typeof ctor.requestPermission !== 'function'
}

export function createParallaxMixer(set: ParallaxSetter) {
  const state: MixerChannels = { touchX: 0, touchY: 0, scrollY: 0, gyroX: 0, gyroY: 0 }

  const emit = () => {
    set(clampUnit(state.gyroX + state.touchX), clampUnit(state.gyroY + state.scrollY + state.touchY))
  }

  return {
    setTouch(x: number, y: number) {
      state.touchX = x
      state.touchY = y
      emit()
    },
    setScroll(y: number) {
      state.scrollY = y
      emit()
    },
    setGyro(x: number, y: number) {
      state.gyroX = x
      state.gyroY = y
      emit()
    },
    reset() {
      state.touchX = 0
      state.touchY = 0
      state.scrollY = 0
      state.gyroX = 0
      state.gyroY = 0
      set(0, 0)
    },
  }
}

export function attachPointerInput(set: ParallaxSetter): () => void {
  const handleMove = (event: PointerEvent) => {
    if (window.innerWidth === 0 || window.innerHeight === 0) return
    set(clampUnit((event.clientX / window.innerWidth) * 2 - 1), clampUnit((event.clientY / window.innerHeight) * 2 - 1))
  }

  const handleLeave = () => set(0, 0)

  window.addEventListener('pointermove', handleMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', handleLeave, { passive: true })

  return () => {
    window.removeEventListener('pointermove', handleMove)
    document.documentElement.removeEventListener('pointerleave', handleLeave)
  }
}

export function attachTouchScrollInput(mixer: ReturnType<typeof createParallaxMixer>): () => void {
  let startX = 0
  let startY = 0

  const handleScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    mixer.setScroll(maxScroll > 0 ? clampUnit((window.scrollY / maxScroll) * 0.9) : 0)
  }

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0]
    if (!touch) return
    startX = touch.clientX
    startY = touch.clientY
  }

  const handleTouchMove = (event: TouchEvent) => {
    const touch = event.touches[0]
    if (!touch) return
    mixer.setTouch(clampUnit((touch.clientX - startX) / 110), clampUnit((touch.clientY - startY) / 110))
  }

  const handleTouchEnd = () => mixer.setTouch(0, 0)

  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('touchstart', handleTouchStart, { passive: true })
  window.addEventListener('touchmove', handleTouchMove, { passive: true })
  window.addEventListener('touchend', handleTouchEnd, { passive: true })
  window.addEventListener('touchcancel', handleTouchEnd, { passive: true })

  return () => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('touchstart', handleTouchStart)
    window.removeEventListener('touchmove', handleTouchMove)
    window.removeEventListener('touchend', handleTouchEnd)
    window.removeEventListener('touchcancel', handleTouchEnd)
  }
}

export function attachGyroInput(mixer: ReturnType<typeof createParallaxMixer>): () => void {
  let baseBeta: number | null = null
  let baseGamma: number | null = null

  const handleOrientation = (event: DeviceOrientationEvent) => {
    if (document.hidden || event.beta === null || event.gamma === null) return

    if (baseBeta === null || baseGamma === null) {
      baseBeta = event.beta
      baseGamma = event.gamma
    }

    const dx = clampUnit((event.gamma - baseGamma) / 22)
    const dy = clampUnit((event.beta - baseBeta) / 22)
    baseGamma += (event.gamma - baseGamma) * 0.008
    baseBeta += (event.beta - baseBeta) * 0.008
    mixer.setGyro(dx, dy)
  }

  const handleVisibility = () => {
    if (document.hidden) {
      baseBeta = null
      baseGamma = null
      mixer.setGyro(0, 0)
    }
  }

  window.addEventListener('deviceorientation', handleOrientation, { passive: true })
  document.addEventListener('visibilitychange', handleVisibility)

  return () => {
    window.removeEventListener('deviceorientation', handleOrientation)
    document.removeEventListener('visibilitychange', handleVisibility)
  }
}
