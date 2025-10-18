'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Send, User, Clock, ThumbsUp, Reply } from 'lucide-react'
import { Comment } from '@/types'

export default function CommentSection() {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState({
    author: '',
    content: '',
    chapter: '',
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockComments: Comment[] = [
      {
        id: '1',
        postId: '1',
        author: '修仙爱好者',
        content: '李玄的成长历程真的很励志，从平凡少年到修仙强者，每一步都充满了挑战和机遇。',
        createdAt: new Date('2024-01-15'),
        isApproved: true,
      },
      {
        id: '2',
        postId: '1',
        author: '苏家粉丝',
        content: '苏婉儿和李玄的感情线发展得很自然，两人相互扶持的修炼之路让人感动。',
        createdAt: new Date('2024-01-14'),
        isApproved: true,
      },
      {
        id: '3',
        postId: '2',
        author: '修炼达人',
        content: '作者对修炼体系的设定很详细，境界划分清晰，让人很容易理解修仙的层次。',
        createdAt: new Date('2024-01-13'),
        isApproved: true,
      },
      {
        id: '4',
        postId: '1',
        author: '赵家支持者',
        content: '赵无极这个反派角色塑造得很成功，虽然心术不正，但实力确实不容小觑。',
        createdAt: new Date('2024-01-12'),
        isApproved: true,
      },
    ]
    
    setTimeout(() => {
      setComments(mockComments)
      setLoading(false)
    }, 1000)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.author.trim() || !newComment.content.trim()) return

    setSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      const comment: Comment = {
        id: Date.now().toString(),
        postId: newComment.chapter || undefined,
        author: newComment.author,
        content: newComment.content,
        createdAt: new Date(),
        isApproved: true,
      }
      
      setComments(prev => [comment, ...prev])
      setNewComment({ author: '', content: '', chapter: '' })
      setSubmitting(false)
    }, 1000)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  if (loading) {
    return (
      <section id="comments" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载评论中...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="comments" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">读者讨论</h2>
          <p className="text-lg text-gray-600">分享你的想法，与其他读者交流</p>
        </div>

        {/* Comment Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                  昵称 *
                </label>
                <input
                  type="text"
                  id="author"
                  value={newComment.author}
                  onChange={(e) => setNewComment(prev => ({ ...prev, author: e.target.value }))}
                  className="input-field"
                  placeholder="请输入你的昵称"
                  required
                />
              </div>
              <div>
                <label htmlFor="chapter" className="block text-sm font-medium text-gray-700 mb-2">
                  相关章节
                </label>
                <select
                  id="chapter"
                  value={newComment.chapter}
                  onChange={(e) => setNewComment(prev => ({ ...prev, chapter: e.target.value }))}
                  className="input-field"
                >
                  <option value="">选择章节（可选）</option>
                  <option value="1">第一章 初入仙门</option>
                  <option value="2">第二章 修炼初成</option>
                  <option value="3">第三章 家族试炼</option>
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                留言内容 *
              </label>
              <textarea
                id="content"
                value={newComment.content}
                onChange={(e) => setNewComment(prev => ({ ...prev, content: e.target.value }))}
                className="input-field min-h-[100px] resize-none"
                placeholder="分享你的想法..."
                required
              />
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>发表中...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>发表评论</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Comments List */}
        <div className="space-y-6">
          {comments.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无评论</h3>
              <p className="text-gray-600">成为第一个发表评论的读者吧！</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{comment.author}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(comment.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-400 hover:text-primary-600 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                    <button className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Reply className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed">{comment.content}</p>
                
                {comment.postId && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      相关章节：第{comment.postId}章
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

