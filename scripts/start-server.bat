@echo off
REM Script khởi động server RSVP cho Windows

echo ======================================
echo 💍 Wedding RSVP Server Starter
echo ======================================
echo.

REM Kiểm tra Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python chưa được cài đặt!
    echo Vui lòng cài đặt Python từ: https://www.python.org/
    pause
    exit /b 1
)

echo ✅ Tìm thấy Python
python --version
echo.

REM Kiểm tra virtual environment
if not exist "venv" (
    echo 📦 Tạo virtual environment...
    python -m venv venv
)

REM Kích hoạt virtual environment
echo 🔧 Kích hoạt virtual environment...
call venv\Scripts\activate.bat

REM Cài đặt dependencies
echo 📥 Cài đặt dependencies...
pip install -r ..\src\backend\requirements.txt --quiet

echo.
echo ======================================
echo 🚀 Khởi động server...
echo ======================================
echo.

REM Chạy server
cd ..\src\backend
python server.py

pause
