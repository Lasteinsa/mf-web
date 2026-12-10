export const BOOT_EXIT_TRANSITION = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1] as const,
}

export const SHELL_ENTER_TRANSITION = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1] as const,
}

export const PAGE_ENTER_TRANSITION = {
  duration: 0.18,
  ease: 'easeOut' as const,
}

export const PAGE_EXIT_TRANSITION = {
  duration: 0.09,
  ease: 'easeIn' as const,
}

export const DRAWER_TRANSITION = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1] as const,
}

export const PARALLAX_SPRING = {
  stiffness: 120,
  damping: 24,
  mass: 0.5,
}

export const PARALLAX_DEPTHS = {
  grid: -10,
  card: 4,
} as const
