'use client'

import { useState } from 'react'
import { Plus, BookOpen, Users, Mountain, MessageCircle, Settings } from 'lucide-react'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('posts')

  const tabs = [
    { id: 'posts', name: '文章管理', icon: BookOpen },
    { id: 'characters', name: '角色管理', icon: Users },
    { id: 'worldview', name: '世界观管理', icon: Mountain },
    { id: 'comments', name: '评论管理', icon: MessageCircle },
    { id: 'settings', name: '设置', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">管理后台</h1>
          <p className="text-gray-600">管理玄鉴仙族博客的内容</p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow">
          {activeTab === 'posts' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">文章管理</h2>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>新建文章</span>
                </button>
              </div>
              
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">文章管理功能</h3>
                <p className="text-gray-600">这里将显示文章列表和管理功能</p>
              </div>
            </div>
          )}

          {activeTab === 'characters' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">角色管理</h2>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>新建角色</span>
                </button>
              </div>
              
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">角色管理功能</h3>
                <p className="text-gray-600">这里将显示角色列表和管理功能</p>
              </div>
            </div>
          )}

          {activeTab === 'worldview' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">世界观管理</h2>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>新建世界观</span>
                </button>
              </div>
              
              <div className="text-center py-12">
                <Mountain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">世界观管理功能</h3>
                <p className="text-gray-600">这里将显示世界观列表和管理功能</p>
              </div>
            </div>
          )}

          {activeTab === 'comments' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">评论管理</h2>
                <div className="text-sm text-gray-500">
                  共 0 条评论
                </div>
              </div>
              
              <div className="text-center py-12">
                <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">评论管理功能</h3>
                <p className="text-gray-600">这里将显示评论列表和管理功能</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">系统设置</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    博客标题
                  </label>
                  <input
                    type="text"
                    defaultValue="玄鉴仙族"
                    className="input-field max-w-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    博客描述
                  </label>
                  <textarea
                    defaultValue="一个基于Next.js和Firebase构建的玄鉴仙族主题动态博客"
                    className="input-field max-w-md"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    作者信息
                  </label>
                  <input
                    type="text"
                    defaultValue="作者"
                    className="input-field max-w-md"
                  />
                </div>
                
                <button className="btn-primary">
                  保存设置
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

