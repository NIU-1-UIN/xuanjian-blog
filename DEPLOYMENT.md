# 部署指南

## 本地开发

### 1. 安装依赖
```bash
# 方法1: 使用批处理文件（Windows）
install.bat

# 方法2: 使用PowerShell绕过执行策略
powershell -ExecutionPolicy Bypass -Command "npm install"

# 方法3: 使用node直接执行
node -e "const { execSync } = require('child_process'); execSync('npm install', {stdio: 'inherit'});"
```

### 2. 配置环境变量
复制 `env.example` 文件为 `.env.local` 并填入你的Firebase配置：

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. 启动开发服务器
```bash
# 方法1: 使用npm
npm run dev

# 方法2: 使用npx
npx next dev

# 方法3: 使用批处理文件（Windows）
start.bat
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## Firebase 配置

### 1. 创建Firebase项目
1. 访问 [Firebase Console](https://console.firebase.google.com/)
2. 点击"创建项目"
3. 输入项目名称（如：xuanjian-blog）
4. 选择是否启用Google Analytics（可选）

### 2. 启用服务
- **Firestore Database**: 用于存储博客数据
- **Authentication**: 用于用户认证（可选）
- **Storage**: 用于存储图片文件（可选）

### 3. 获取配置信息
1. 在项目设置中找到"Web应用"
2. 点击"添加应用"选择Web
3. 复制配置信息到 `.env.local`

### 4. 设置数据库规则
在Firestore规则中设置：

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

## Vercel 部署

### 1. 准备代码
确保代码已推送到GitHub仓库。

### 2. 连接Vercel
1. 访问 [Vercel](https://vercel.com/)
2. 使用GitHub账号登录
3. 点击"New Project"
4. 选择你的GitHub仓库

### 3. 配置环境变量
在Vercel项目设置中添加环境变量：
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### 4. 部署
点击"Deploy"按钮，Vercel会自动构建和部署你的应用。

## 其他部署选项

### Netlify
1. 连接GitHub仓库
2. 设置构建命令：`npm run build`
3. 设置发布目录：`.next`
4. 配置环境变量

### 自托管
1. 构建应用：`npm run build`
2. 启动生产服务器：`npm start`
3. 使用Nginx等反向代理

## 故障排除

### 常见问题

1. **PowerShell执行策略错误**
   ```bash
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. **依赖安装失败**
   ```bash
   # 清除缓存
   npm cache clean --force
   # 删除node_modules和package-lock.json
   rm -rf node_modules package-lock.json
   # 重新安装
   npm install
   ```

3. **Firebase连接失败**
   - 检查环境变量是否正确
   - 确认Firebase项目配置
   - 检查网络连接

4. **构建失败**
   - 检查TypeScript错误
   - 确认所有依赖已安装
   - 查看构建日志

### 获取帮助
- 查看 [Next.js文档](https://nextjs.org/docs)
- 查看 [Firebase文档](https://firebase.google.com/docs)
- 查看 [Vercel文档](https://vercel.com/docs)

