#!/bin/bash
# Script khởi động server RSVP nhanh

echo "======================================"
echo "💍 Wedding RSVP Server Starter"
echo "======================================"
echo ""

# Kiểm tra Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 chưa được cài đặt!"
    echo "Vui lòng cài đặt Python3 từ: https://www.python.org/"
    exit 1
fi

echo "✅ Tìm thấy Python3: $(python3 --version)"
echo ""

# Kiểm tra và cài đặt dependencies
if [ ! -d "venv" ]; then
    echo "📦 Tạo virtual environment..."
    python3 -m venv venv
fi

echo "🔧 Kích hoạt virtual environment..."
source venv/bin/activate

echo "📥 Cài đặt dependencies..."
pip install -r ../src/backend/requirements.txt --quiet

echo ""
echo "======================================"
echo "🚀 Khởi động server..."
echo "======================================"
echo ""

# Chạy server
cd ../src/backend
python3 server.py
