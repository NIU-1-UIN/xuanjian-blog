# 玄鉴仙族 - 动态博客

一个基于 Next.js 和 Firebase 构建的玄鉴仙族主题动态博客系统。

## 功能特性

- 📚 **章节管理**: 支持多卷章节，按卷分类展示
- 👥 **角色系统**: 角色介绍和关系展示
- 🌍 **世界观**: 修炼体系、家族势力、法宝神器等设定
- 💬 **评论系统**: 读者讨论和互动
- 📱 **响应式设计**: 适配各种设备
- 🔥 **实时数据**: 基于 Firebase 的实时数据同步
- 🎨 **现代UI**: 使用 Tailwind CSS 构建的美观界面

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **开发语言**: TypeScript
- **样式框架**: Tailwind CSS
- **后端服务**: Firebase
  - Firestore (数据库)
  - Authentication (用户认证)
  - Storage (文件存储)
- **图标库**: Lucide React
- **部署平台**: Vercel

## 项目结构

```
xuanjian-blog/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css     # 全局样式
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页
│   ├── components/         # React 组件
│   │   ├── Navbar.tsx      # 导航栏
│   │   ├── Footer.tsx      # 页脚
│   │   ├── Hero.tsx        # 首页横幅
│   │   ├── ChapterList.tsx # 章节列表
│   │   ├── CharacterCarousel.tsx # 角色轮播
│   │   ├── WorldViewSection.tsx  # 世界观
│   │   └── CommentSection.tsx    # 评论系统
│   ├── lib/               # 工具库
│   │   ├── firebase.ts    # Firebase 配置
│   │   └── firebaseService.ts # Firebase 服务
│   └── types/             # TypeScript 类型定义
│       └── index.ts
├── public/                # 静态资源
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Firebase

1. 在 [Firebase Console](https://console.firebase.google.com/) 创建新项目
2. 启用 Firestore Database
3. 启用 Authentication
4. 启用 Storage
5. 复制项目配置到 `.env.local` 文件

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 部署

### Vercel 部署

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com/) 导入项目
3. 配置环境变量
4. 部署

### 手动部署

```bash
npm run build
npm start
```

## 数据模型

### BlogPost (博客文章)
- `id`: 文章ID
- `title`: 标题
- `content`: 内容
- `excerpt`: 摘要
- `author`: 作者
- `publishedAt`: 发布时间
- `updatedAt`: 更新时间
- `tags`: 标签
- `volume`: 卷名
- `chapterNumber`: 章节号
- `wordCount`: 字数
- `readTime`: 阅读时间
- `isPublished`: 是否发布
- `coverImage`: 封面图片

### Character (角色)
- `id`: 角色ID
- `name`: 姓名
- `title`: 称号
- `description`: 描述
- `image`: 头像
- `cultivation`: 修炼境界
- `family`: 所属家族
- `status`: 状态
- `importance`: 重要性
- `relationships`: 关系

### WorldView (世界观)
- `id`: ID
- `category`: 分类
- `title`: 标题
- `content`: 内容
- `order`: 排序
- `isActive`: 是否激活

### Comment (评论)
- `id`: 评论ID
- `postId`: 关联文章ID
- `author`: 作者
- `content`: 内容
- `createdAt`: 创建时间
- `isApproved`: 是否审核通过
- `parentId`: 父评论ID

## 开发指南

### 添加新功能

1. 在 `src/types/index.ts` 中定义类型
2. 在 `src/lib/firebaseService.ts` 中添加服务方法
3. 在 `src/components/` 中创建组件
4. 在页面中使用组件

### 样式定制

项目使用 Tailwind CSS，可以在 `tailwind.config.ts` 中自定义主题。

### 数据库规则

建议设置以下 Firestore 安全规则：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 博客文章 - 只读
    match /blogPosts/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // 角色 - 只读
    match /characters/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // 世界观 - 只读
    match /worldViews/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // 评论 - 可读可写
    match /comments/{document} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }
  }
}
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

