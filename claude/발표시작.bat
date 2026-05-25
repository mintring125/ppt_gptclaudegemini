@echo off
chcp 65001 >nul
title 더배움공동체 - Claude 프리젠테이션
cd /d "%~dp0"

echo.
echo   더배움공동체 - Claude 인터랙티브 프리젠테이션을 시작합니다...
echo.

REM Node.js가 있으면 로컬 서버로 실행 (가장 안정적)
where node >nul 2>nul
if %errorlevel%==0 (
    echo   [방법 1] 로컬 서버로 실행합니다.
    echo   잠시 후 브라우저가 자동으로 열립니다.
    echo.
    REM 브라우저를 먼저 예약 실행 후 서버 시작
    start "" http://localhost:8080
    node server.js
) else (
    echo   [방법 2] Node.js가 없어 파일을 바로 엽니다.
    echo   ^(글꼴/3D 라이브러리는 인터넷 연결이 필요합니다^)
    echo.
    start "" "index.html"
    echo   브라우저가 열리지 않으면 index.html 파일을 더블클릭하세요.
    echo.
    pause
)
