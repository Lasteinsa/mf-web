import { useParams } from 'react-router-dom'
import { findGuideBySlug } from '@/data/guides'
import { GuideArticle } from '@/features/guide/guide-article'
import NotFoundPage from '@/pages/not-found'

export default function GuideDetailPage() {
  const { slug } = useParams()
  const doc = findGuideBySlug(slug)

  if (!doc) {
    return <NotFoundPage />
  }

  return <GuideArticle doc={doc} />
}
