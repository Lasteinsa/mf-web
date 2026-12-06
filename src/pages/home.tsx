import { CommunityCta } from '@/features/home/community-cta'
import { FeatureGrid } from '@/features/home/feature-grid'
import { Hero } from '@/features/home/hero'

export default function HomePage() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <Hero />
      <FeatureGrid />
      <CommunityCta />
    </div>
  )
}
