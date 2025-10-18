'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock, BookOpen, User, ChevronLeft, ChevronRight } from 'lucide-react'
import { BlogPost } from '@/types'
import { formatDate, calculateReadTime } from '@/lib/utils'

export default function ChapterPage() {
  const params = useParams()
  const router = useRouter()
  const [chapter, setChapter] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [fontSize, setFontSize] = useState('base')

  // Mock data for demonstration
  useEffect(() => {
    const mockChapter: BlogPost = {
      id: params.id as string,
      title: '第一章 初入仙门',
      content: `
        <p>李玄站在仙门山脚下，仰望着高耸入云的山峰，心中既兴奋又忐忑。作为李家旁支的子弟，能够获得进入仙门修炼的机会，实属不易。</p>
        
        <p>"玄儿，此去仙门，定要勤修苦练，不可懈怠。"父亲李青山拍了拍李玄的肩膀，眼中满含期望。</p>
        
        <p>"父亲放心，孩儿定不负所望。"李玄郑重地点头。</p>
        
        <p>仙门山，乃是修仙界最大的宗门所在地。山上灵气浓郁，是修炼的绝佳之地。每年都有无数修士慕名而来，希望能够拜入仙门。</p>
        
        <p>李玄沿着石阶一步步向上攀登，每走一步，都能感受到周围灵气的流动。这种奇妙的感觉让他更加坚定了修炼的决心。</p>
        
        <p>来到山门前，只见两名身穿白色道袍的弟子正在值守。其中一人看到李玄，上前问道："来者何人？"</p>
        
        <p>"在下李玄，前来拜师学艺。"李玄恭敬地行礼。</p>
        
        <p>"可有推荐信？"</p>
        
        <p>李玄从怀中取出一封书信，双手奉上。那弟子接过书信，仔细查看后，点了点头："随我来。"</p>
        
        <p>进入仙门后，李玄被眼前的景象震撼了。亭台楼阁，仙气缭绕，各种奇花异草散发着淡淡的光芒。这里的一切都超出了他的想象。</p>
        
        <p>"从今日起，你便是仙门的外门弟子。记住，修炼之路漫长而艰辛，需要持之以恒的毅力。"带路的弟子说道。</p>
        
        <p>李玄深深一拜："弟子谨记教诲。"</p>
        
        <p>就这样，李玄开始了他在仙门的修炼生涯。他不知道的是，这将是他人生中最重要的转折点，也是他踏上修仙之路的开始。</p>
      `,
      excerpt: '少年李玄初入仙门，开始了他的修仙之路...',
      author: '作者',
      publishedAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
      tags: ['修仙', '入门'],
      volume: '第一卷',
      chapterNumber: 1,
      wordCount: 3000,
      readTime: 10,
      isPublished: true,
    }
    
    setTimeout(() => {
      setChapter(mockChapter)
      setLoading(false)
    }, 1000)
  }, [params.id])

  const fontSizeClasses = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载章节中...</p>
        </div>
      </div>
    )
  }

  if (!chapter) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">章节未找到</h2>
          <p className="text-gray-600 mb-4">抱歉，您要查看的章节不存在</p>
          <button
            onClick={() => router.back()}
            className="btn-primary"
          >
            返回
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>返回</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{chapter.readTime}分钟</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <BookOpen className="w-4 h-4" />
                <span>{chapter.wordCount}字</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Chapter Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                {chapter.volume}
              </span>
              <span className="text-sm text-gray-500">
                第{chapter.chapterNumber}章
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {chapter.title}
            </h1>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>{chapter.author}</span>
                </div>
                <span>•</span>
                <span>{formatDate(chapter.publishedAt)}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span>字体大小:</span>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                >
                  <option value="sm">小</option>
                  <option value="base">中</option>
                  <option value="lg">大</option>
                  <option value="xl">特大</option>
                </select>
              </div>
            </div>
          </div>

          {/* Chapter Body */}
          <div 
            className={`prose prose-lg max-w-none ${fontSizeClasses[fontSize as keyof typeof fontSizeClasses]} leading-relaxed`}
            dangerouslySetInnerHTML={{ __html: chapter.content }}
          />

          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {chapter.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ChevronLeft className="w-4 h-4" />
            <span>上一章</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors">
            <span>下一章</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

