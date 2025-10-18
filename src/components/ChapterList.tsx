'use client'

import { useState, useEffect } from 'react'
import { BookOpen, Clock, User, Filter } from 'lucide-react'
import { BlogPost } from '@/types'

export default function ChapterList() {
  const [chapters, setChapters] = useState<BlogPost[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockChapters: BlogPost[] = [
      {
        id: '1',
        title: '第一章 初入仙门',
        content: '这是一个关于修仙的故事...',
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
      },
      {
        id: '2',
        title: '第二章 修炼初成',
        content: '李玄在仙门中刻苦修炼...',
        excerpt: '经过数月的修炼，李玄终于突破了第一层境界...',
        author: '作者',
        publishedAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02'),
        tags: ['修炼', '突破'],
        volume: '第一卷',
        chapterNumber: 2,
        wordCount: 3500,
        readTime: 12,
        isPublished: true,
      },
      {
        id: '3',
        title: '第三章 家族试炼',
        content: '李玄参加家族试炼...',
        excerpt: '为了证明自己的实力，李玄决定参加家族试炼...',
        author: '作者',
        publishedAt: new Date('2024-01-03'),
        updatedAt: new Date('2024-01-03'),
        tags: ['试炼', '家族'],
        volume: '第一卷',
        chapterNumber: 3,
        wordCount: 4000,
        readTime: 15,
        isPublished: true,
      },
    ]
    
    setTimeout(() => {
      setChapters(mockChapters)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredChapters = chapters.filter(chapter => 
    filter === 'all' || chapter.volume === filter
  )

  const volumes = ['all', '第一卷', '第二卷', '第三卷']

  if (loading) {
    return (
      <section id="chapters" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载章节中...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="chapters" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">章节列表</h2>
          
          <div className="flex flex-wrap gap-2">
            {volumes.map((volume) => (
              <button
                key={volume}
                onClick={() => setFilter(volume)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === volume
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {volume}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChapters.map((chapter) => (
            <div key={chapter.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-medium text-primary-600 bg-primary-100 px-2 py-1 rounded">
                  {chapter.volume}
                </span>
                <span className="text-sm text-gray-500">
                  第{chapter.chapterNumber}章
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {chapter.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {chapter.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{chapter.readTime}分钟</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{chapter.wordCount}字</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>{chapter.author}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {chapter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <button className="w-full btn-primary">
                开始阅读
              </button>
            </div>
          ))}
        </div>

        {filteredChapters.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无章节</h3>
            <p className="text-gray-600">该卷暂时没有发布章节</p>
          </div>
        )}
      </div>
    </section>
  )
}

