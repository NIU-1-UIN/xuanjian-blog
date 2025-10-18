// 数据初始化脚本
// 运行此脚本来初始化Firebase数据库中的示例数据

const sampleData = {
  blogPosts: [
    {
      title: '第一章 初入仙门',
      content: '李玄站在仙门山脚下，仰望着高耸入云的山峰...',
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
      title: '第二章 修炼初成',
      content: '经过数月的修炼，李玄终于突破了第一层境界...',
      excerpt: '李玄在仙门中刻苦修炼，终于有所突破...',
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
  ],
  characters: [
    {
      name: '李玄',
      title: '主角',
      description: '出身平凡，却有着不凡的修炼天赋...',
      cultivation: '筑基期',
      family: '李家',
      status: 'alive',
      importance: 'main',
      relationships: ['李家族人', '师父', '同门师兄弟'],
    },
    {
      name: '苏婉儿',
      title: '女主角',
      description: '苏家大小姐，天赋异禀，美貌与智慧并重...',
      cultivation: '筑基期',
      family: '苏家',
      status: 'alive',
      importance: 'main',
      relationships: ['苏家族人', '李玄', '同门师姐妹'],
    },
  ],
  worldViews: [
    {
      category: 'cultivation',
      title: '修炼体系',
      content: '境界划分：练气期、筑基期、金丹期...',
      order: 1,
      isActive: true,
    },
    {
      category: 'families',
      title: '家族势力',
      content: '五大修仙家族：李家、苏家、赵家...',
      order: 2,
      isActive: true,
    },
  ],
  comments: [
    {
      postId: '1',
      author: '修仙爱好者',
      content: '李玄的成长历程真的很励志！',
      createdAt: new Date('2024-01-15'),
      isApproved: true,
    },
  ],
}

console.log('示例数据结构：')
console.log(JSON.stringify(sampleData, null, 2))

console.log('\n要使用此数据，请：')
console.log('1. 确保Firebase项目已配置')
console.log('2. 在Firebase Console中手动添加这些数据')
console.log('3. 或者创建一个管理界面来批量导入数据')

