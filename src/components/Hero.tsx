'use client'

import { BookOpen, Mountain, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            玄鉴仙族
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            探索修仙世界的奥秘，体验仙族之间的恩怨情仇，感受修炼路上的艰辛与成长
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#chapters"
              className="btn-primary flex items-center space-x-2 px-8 py-3 text-lg"
            >
              <BookOpen className="w-5 h-5" />
              <span>开始阅读</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#world"
              className="btn-secondary flex items-center space-x-2 px-8 py-3 text-lg"
            >
              <Mountain className="w-5 h-5" />
              <span>探索世界</span>
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary-300 rounded-full opacity-10"></div>
        <div className="absolute top-1/2 left-5 w-16 h-16 bg-primary-400 rounded-full opacity-15"></div>
      </div>
    </section>
  )
}

