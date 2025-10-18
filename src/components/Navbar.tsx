'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, BookOpen, Mountain, Users, MessageCircle } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">玄鉴仙族</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#chapters" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
              <BookOpen className="w-4 h-4" />
              <span>章节</span>
            </Link>
            <Link href="#characters" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
              <Users className="w-4 h-4" />
              <span>角色</span>
            </Link>
            <Link href="#world" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
              <Mountain className="w-4 h-4" />
              <span>世界观</span>
            </Link>
            <Link href="#comments" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>讨论</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 border-t border-gray-200">
              <Link
                href="#chapters"
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors block px-3 py-2"
                onClick={() => setIsOpen(false)}
              >
                <BookOpen className="w-4 h-4" />
                <span>章节</span>
              </Link>
              <Link
                href="#characters"
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors block px-3 py-2"
                onClick={() => setIsOpen(false)}
              >
                <Users className="w-4 h-4" />
                <span>角色</span>
              </Link>
              <Link
                href="#world"
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors block px-3 py-2"
                onClick={() => setIsOpen(false)}
              >
                <Mountain className="w-4 h-4" />
                <span>世界观</span>
              </Link>
              <Link
                href="#comments"
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors block px-3 py-2"
                onClick={() => setIsOpen(false)}
              >
                <MessageCircle className="w-4 h-4" />
                <span>讨论</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

