# 玄鉴仙族博客启动脚本
Write-Host "正在启动玄鉴仙族博客..." -ForegroundColor Green
Write-Host ""

# 检查是否在正确目录
if (!(Test-Path "package.json")) {
    Write-Host "错误: 未找到package.json文件，请确保在项目根目录运行此脚本" -ForegroundColor Red
    exit 1
}

# 检查node_modules是否存在
if (!(Test-Path "node_modules")) {
    Write-Host "正在安装依赖..." -ForegroundColor Yellow
    try {
        npm install
        Write-Host "依赖安装完成!" -ForegroundColor Green
    } catch {
        Write-Host "依赖安装失败: $_" -ForegroundColor Red
        exit 1
    }
}

Write-Host "启动开发服务器..." -ForegroundColor Yellow
Write-Host "服务器将在 http://localhost:3000 启动" -ForegroundColor Cyan
Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Gray
Write-Host ""

try {
    npx next dev
} catch {
    Write-Host "启动失败: $_" -ForegroundColor Red
    Write-Host "请尝试手动运行: npx next dev" -ForegroundColor Yellow
}

