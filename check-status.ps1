# 玄鉴仙族博客状态检查脚本
Write-Host "检查玄鉴仙族博客状态..." -ForegroundColor Yellow
Write-Host ""

# 检查端口3000是否在监听
$port3000 = netstat -an | findstr ":3000"
if ($port3000) {
    Write-Host "端口3000正在监听" -ForegroundColor Green
} else {
    Write-Host "端口3000未监听" -ForegroundColor Red
}

# 检查Node.js进程
$nodeProcesses = tasklist | findstr node
if ($nodeProcesses) {
    Write-Host "Node.js进程正在运行" -ForegroundColor Green
    Write-Host "进程信息:" -ForegroundColor Cyan
    $nodeProcesses | ForEach-Object { Write-Host "  $_" -ForegroundColor Gray }
} else {
    Write-Host "没有Node.js进程在运行" -ForegroundColor Red
}

# 测试HTTP响应
Write-Host ""
Write-Host "测试HTTP响应..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5
    Write-Host "HTTP响应成功" -ForegroundColor Green
    Write-Host "状态码: $($response.StatusCode)" -ForegroundColor Cyan
    Write-Host "响应大小: $($response.Content.Length) 字符" -ForegroundColor Cyan
    
    # 提取页面标题
    $title = $response.Content | Select-String -Pattern '<title>(.*?)</title>'
    if ($title) {
        Write-Host "页面标题: $($title.Matches[0].Groups[1].Value)" -ForegroundColor Cyan
    }
} catch {
    Write-Host "HTTP响应失败: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "访问地址:" -ForegroundColor Yellow
Write-Host "  主页: http://localhost:3000" -ForegroundColor Cyan
Write-Host "  管理后台: http://localhost:3000/admin" -ForegroundColor Cyan
Write-Host "  章节阅读: http://localhost:3000/chapter/1" -ForegroundColor Cyan

Write-Host ""
Write-Host "管理命令:" -ForegroundColor Yellow
Write-Host "  停止服务器: 在命令行窗口按 Ctrl+C" -ForegroundColor Gray
Write-Host "  重新启动: 运行 start-server.bat" -ForegroundColor Gray
Write-Host "  检查状态: 运行此脚本" -ForegroundColor Gray