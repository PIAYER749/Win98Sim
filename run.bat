@echo off
chcp 65001 >nul
title Windows 98 模拟器
cd /d "%~dp0"
echo 正在启动 Windows 98 模拟器...
echo 浏览器打开 http://127.0.0.1:5000
echo 关闭本窗口即可停止服务。
start "" http://127.0.0.1:5000
py app.py %1
pause
