'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Users, Shield, Sword } from 'lucide-react'
import { Character } from '@/types'

export default function CharacterCarousel() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockCharacters: Character[] = [
      {
        id: '1',
        name: '李玄',
        title: '主角',
        description: '出身平凡，却有着不凡的修炼天赋。初入仙门时懵懂无知，但凭借坚韧不拔的意志和过人的悟性，在修仙路上不断突破自我。',
        cultivation: '筑基期',
        family: '李家',
        status: 'alive',
        importance: 'main',
        relationships: ['李家族人', '师父', '同门师兄弟'],
      },
      {
        id: '2',
        name: '苏婉儿',
        title: '女主角',
        description: '苏家大小姐，天赋异禀，美貌与智慧并重。与李玄相识于仙门，两人在修炼路上相互扶持，共同成长。',
        cultivation: '筑基期',
        family: '苏家',
        status: 'alive',
        importance: 'main',
        relationships: ['苏家族人', '李玄', '同门师姐妹'],
      },
      {
        id: '3',
        name: '王长老',
        title: '仙门长老',
        description: '仙门中的资深长老，修为高深，为人正直。看中李玄的潜力，收其为徒，悉心教导。',
        cultivation: '金丹期',
        family: '仙门',
        status: 'alive',
        importance: 'supporting',
        relationships: ['李玄师父', '其他长老', '仙门弟子'],
      },
      {
        id: '4',
        name: '赵无极',
        title: '反派',
        description: '赵家少主，天赋出众但心术不正。与李玄结下仇怨，在修炼路上多次阻挠李玄的成长。',
        cultivation: '筑基期',
        family: '赵家',
        status: 'alive',
        importance: 'supporting',
        relationships: ['赵家族人', '李玄仇敌', '同门师兄弟'],
      },
    ]
    
    setTimeout(() => {
      setCharacters(mockCharacters)
      setLoading(false)
    }, 1000)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === characters.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? characters.length - 1 : prevIndex - 1
    )
  }

  if (loading) {
    return (
      <section id="characters" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载角色中...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="characters" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">主要角色</h2>
          <p className="text-lg text-gray-600">了解故事中的关键人物</p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-lg">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {characters.map((character) => (
                <div key={character.id} className="w-full flex-shrink-0">
                  <div className="bg-white rounded-lg shadow-lg p-8 mx-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      {/* Character Image Placeholder */}
                      <div className="flex justify-center">
                        <div className="w-64 h-64 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                          <Users className="w-32 h-32 text-primary-600" />
                        </div>
                      </div>

                      {/* Character Info */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-3xl font-bold text-gray-900 mb-2">
                            {character.name}
                          </h3>
                          <p className="text-xl text-primary-600 font-medium">
                            {character.title}
                          </p>
                        </div>

                        <p className="text-gray-700 leading-relaxed">
                          {character.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <Shield className="w-5 h-5 text-primary-600" />
                            <div>
                              <p className="text-sm text-gray-500">修为境界</p>
                              <p className="font-medium">{character.cultivation}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Sword className="w-5 h-5 text-primary-600" />
                            <div>
                              <p className="text-sm text-gray-500">所属家族</p>
                              <p className="font-medium">{character.family}</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500 mb-2">重要关系</p>
                          <div className="flex flex-wrap gap-2">
                            {character.relationships.map((relation) => (
                              <span
                                key={relation}
                                className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                              >
                                {relation}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {characters.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

