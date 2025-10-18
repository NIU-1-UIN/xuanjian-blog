import Hero from '@/components/Hero'
import ChapterList from '@/components/ChapterList'
import CharacterCarousel from '@/components/CharacterCarousel'
import WorldViewSection from '@/components/WorldViewSection'
import CommentSection from '@/components/CommentSection'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ChapterList />
      <CharacterCarousel />
      <WorldViewSection />
      <CommentSection />
    </div>
  )
}

