@echo off
echo 安装玄鉴仙族博客依赖...
echo.
powershell -ExecutionPolicy Bypass -Command "npm install"
echo.
echo 安装完成！
echo.
echo 现在可以运行 start.bat 启动项目
pause

