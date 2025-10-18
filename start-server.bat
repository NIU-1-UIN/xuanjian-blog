@echo off
echo 正在启动玄鉴仙族博客...
echo.

cd /d "F:\blog\xuanjian-blog"

echo 检查依赖...
if not exist "node_modules" (
    echo 安装依赖中...
    call npm install
    if errorlevel 1 (
        echo 依赖安装失败！
        pause
        exit /b 1
    )
)

echo.
echo 启动开发服务器...
echo 服务器将在 http://localhost:3000 启动
echo 按 Ctrl+C 停止服务器
echo.

call npx next dev

pause

