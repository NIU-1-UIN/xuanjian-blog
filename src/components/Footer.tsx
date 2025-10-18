import { BookOpen, Github, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">玄鉴仙族</span>
            </div>
            <p className="text-gray-400 text-sm">
              一个基于Next.js和Firebase构建的动态博客，展示修仙世界的精彩故事。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">快速导航</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#chapters" className="text-gray-400 hover:text-white transition-colors">章节列表</a></li>
              <li><a href="#characters" className="text-gray-400 hover:text-white transition-colors">角色介绍</a></li>
              <li><a href="#world" className="text-gray-400 hover:text-white transition-colors">世界观</a></li>
              <li><a href="#comments" className="text-gray-400 hover:text-white transition-colors">读者讨论</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">联系我们</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 玄鉴仙族 · 基于Next.js + Firebase构建</p>
        </div>
      </div>
    </footer>
  )
}

