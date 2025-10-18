'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Mountain, Users, Gem, MapPin } from 'lucide-react'
import { WorldView } from '@/types'

export default function WorldViewSection() {
  const [worldViews, setWorldViews] = useState<WorldView[]>([])
  const [activeTab, setActiveTab] = useState('cultivation')
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockWorldViews: WorldView[] = [
      {
        id: '1',
        category: 'cultivation',
        title: '修炼体系',
        content: `
          <h4 class="text-lg font-semibold mb-3">境界划分</h4>
          <ul class="space-y-2 mb-4">
            <li><strong>练气期：</strong>修仙入门，感应天地灵气，初步掌握修炼法门</li>
            <li><strong>筑基期：</strong>筑建修炼根基，体内形成灵力循环，寿元延长至200年</li>
            <li><strong>金丹期：</strong>凝聚金丹，灵力质变，可御空飞行，寿元500年</li>
            <li><strong>元婴期：</strong>金丹化婴，神识大增，可夺舍重生，寿元1000年</li>
            <li><strong>化神期：</strong>元婴化神，掌握空间之力，寿元2000年</li>
            <li><strong>合体期：</strong>元神与肉身完美融合，可开辟小世界</li>
            <li><strong>大乘期：</strong>接近仙人境界，可飞升仙界</li>
          </ul>
          <h4 class="text-lg font-semibold mb-3">修炼资源</h4>
          <p>修炼需要各种天材地宝，如灵石、丹药、法宝等。不同境界需要不同的修炼资源，越高级的资源越珍贵稀有。</p>
        `,
        order: 1,
        isActive: true,
      },
      {
        id: '2',
        category: 'families',
        title: '家族势力',
        content: `
          <h4 class="text-lg font-semibold mb-3">五大修仙家族</h4>
          <div class="space-y-4">
            <div class="border-l-4 border-primary-500 pl-4">
              <h5 class="font-semibold text-primary-700">李家</h5>
              <p class="text-sm text-gray-600">以剑修闻名，家族剑法精妙绝伦，在五大家族中实力中等，但潜力巨大。</p>
            </div>
            <div class="border-l-4 border-red-500 pl-4">
              <h5 class="font-semibold text-red-700">苏家</h5>
              <p class="text-sm text-gray-600">擅长炼丹术，家族丹药生意遍布修仙界，财力雄厚。</p>
            </div>
            <div class="border-l-4 border-yellow-500 pl-4">
              <h5 class="font-semibold text-yellow-700">赵家</h5>
              <p class="text-sm text-gray-600">以阵法见长，家族护山大阵威力无穷，防御力极强。</p>
            </div>
            <div class="border-l-4 border-green-500 pl-4">
              <h5 class="font-semibold text-green-700">王家</h5>
              <p class="text-sm text-gray-600">精通符箓之术，家族符箓在修仙界享有盛名。</p>
            </div>
            <div class="border-l-4 border-purple-500 pl-4">
              <h5 class="font-semibold text-purple-700">孙家</h5>
              <p class="text-sm text-gray-600">以炼器闻名，家族法宝品质上乘，深受修士喜爱。</p>
            </div>
          </div>
        `,
        order: 2,
        isActive: true,
      },
      {
        id: '3',
        category: 'artifacts',
        title: '法宝神器',
        content: `
          <h4 class="text-lg font-semibold mb-3">法宝等级</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-gray-50 p-4 rounded-lg">
              <h5 class="font-semibold text-gray-800">法器</h5>
              <p class="text-sm text-gray-600">最低级的法宝，适合练气期修士使用</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h5 class="font-semibold text-blue-800">灵器</h5>
              <p class="text-sm text-blue-600">筑基期和金丹期修士的主要法宝</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h5 class="font-semibold text-purple-800">宝器</h5>
              <p class="text-sm text-purple-600">元婴期修士使用的强大法宝</p>
            </div>
            <div class="bg-yellow-50 p-4 rounded-lg">
              <h5 class="font-semibold text-yellow-800">仙器</h5>
              <p class="text-sm text-yellow-600">传说中的神器，威力无穷</p>
            </div>
          </div>
          <h4 class="text-lg font-semibold mb-3">著名法宝</h4>
          <ul class="space-y-2">
            <li><strong>玄天剑：</strong>李家的镇族之宝，威力无穷</li>
            <li><strong>九转金丹炉：</strong>苏家的炼丹神器</li>
            <li><strong>万阵图：</strong>赵家的阵法至宝</li>
            <li><strong>天符笔：</strong>王家的符箓神器</li>
            <li><strong>炼器鼎：</strong>孙家的炼器至宝</li>
          </ul>
        `,
        order: 3,
        isActive: true,
      },
      {
        id: '4',
        category: 'locations',
        title: '重要地点',
        content: `
          <h4 class="text-lg font-semibold mb-3">修仙界地理</h4>
          <div class="space-y-4">
            <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
              <h5 class="font-semibold text-blue-800">仙门山</h5>
              <p class="text-sm text-blue-700">修仙界最大的宗门所在地，灵气浓郁，是修仙者的圣地</p>
            </div>
            <div class="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
              <h5 class="font-semibold text-green-800">万妖森林</h5>
              <p class="text-sm text-green-700">妖兽聚集的危险地带，但也是天材地宝的产地</p>
            </div>
            <div class="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg">
              <h5 class="font-semibold text-red-800">魔域</h5>
              <p class="text-sm text-red-700">魔修聚集的邪恶之地，充满危险和机遇</p>
            </div>
            <div class="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
              <h5 class="font-semibold text-purple-800">天机城</h5>
              <p class="text-sm text-purple-700">修仙界的商业中心，各种交易和情报的集散地</p>
            </div>
          </div>
        `,
        order: 4,
        isActive: true,
      },
    ]
    
    setTimeout(() => {
      setWorldViews(mockWorldViews)
      setLoading(false)
    }, 1000)
  }, [])

  const categories = [
    { id: 'cultivation', name: '修炼体系', icon: Mountain },
    { id: 'families', name: '家族势力', icon: Users },
    { id: 'artifacts', name: '法宝神器', icon: Gem },
    { id: 'locations', name: '重要地点', icon: MapPin },
  ]

  const activeContent = worldViews.find(wv => wv.category === activeTab)

  if (loading) {
    return (
      <section id="world" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载世界观中...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="world" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">世界观</h2>
          <p className="text-lg text-gray-600">深入了解修仙世界的设定和规则</p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="bg-gray-50 rounded-lg p-8">
          {activeContent ? (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                {(() => {
                  const Icon = categories.find(c => c.id === activeTab)?.icon || Mountain
                  return <Icon className="w-6 h-6 mr-3 text-primary-600" />
                })()}
                {activeContent.title}
              </h3>
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: activeContent.content }}
              />
            </div>
          ) : (
            <div className="text-center py-12">
              <Mountain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无内容</h3>
              <p className="text-gray-600">该分类暂时没有内容</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

