#!/usr/bin/env python3
"""
Wedding RSVP Server
===================
Server đơn giản để nhận xác nhận tham dự đám cưới và lưu vào file Markdown.

Usage:
    python server.py

Server sẽ chạy tại: http://localhost:5000
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from datetime import datetime
import json
import os
from pathlib import Path

app = Flask(__name__)
CORS(app)  # Cho phép CORS để frontend có thể gọi API

# ============ CẤU HÌNH ============
RSVP_JSON_FILE = 'rsvps.json'
RSVP_MD_FILE = 'rsvps.md'
PORT = 5000
HOST = '0.0.0.0'  # Cho phép truy cập từ mạng LAN

# ============ HELPER FUNCTIONS ============

def load_rsvps():
    """Load danh sách RSVP từ file JSON"""
    if os.path.exists(RSVP_JSON_FILE):
        with open(RSVP_JSON_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

def save_rsvps(rsvps):
    """Lưu danh sách RSVP vào file JSON"""
    with open(RSVP_JSON_FILE, 'w', encoding='utf-8') as f:
        json.dump(rsvps, f, ensure_ascii=False, indent=2)

def save_rsvps_to_markdown(rsvps):
    """Lưu danh sách RSVP vào file Markdown"""

    # Header
    content = f"""# 💌 Danh Sách Xác Nhận Tham Dự

**Tổng số khách:** {len(rsvps)}
**Cập nhật lần cuối:** {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}

---

"""

    # Thống kê
    total_with_email = sum(1 for r in rsvps if r.get('email'))
    total_with_phone = sum(1 for r in rsvps if r.get('phone'))

    content += f"""## 📊 Thống kê

- **Tổng số khách xác nhận:** {len(rsvps)}
- **Có email:** {total_with_email}
- **Có số điện thoại:** {total_with_phone}

---

"""

    # Danh sách chi tiết
    content += "## 👥 Danh Sách Chi Tiết\n\n"

    for i, rsvp in enumerate(rsvps, 1):
        # Parse timestamp
        timestamp = rsvp.get('timestamp', '')
        try:
            dt = datetime.fromisoformat(timestamp.replace('Z', '+00:00'))
            formatted_time = dt.strftime('%d/%m/%Y %H:%M')
        except:
            formatted_time = timestamp

        content += f"""### {i}. {rsvp.get('name', 'N/A')}

**Thời gian xác nhận:** {formatted_time}
"""

        if rsvp.get('email'):
            content += f"**Email:** {rsvp['email']}  \n"

        if rsvp.get('phone'):
            content += f"**Số điện thoại:** {rsvp['phone']}  \n"

        content += f"""
**Lời chúc:**
> {rsvp.get('message', 'Không có lời chúc')}

---

"""

    # Lưu file
    with open(RSVP_MD_FILE, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"✅ Đã lưu {len(rsvps)} RSVP vào file {RSVP_MD_FILE}")

# ============ API ENDPOINTS ============

@app.route('/')
def index():
    """Trang chủ - hiển thị thông tin API"""
    return """
    <html>
    <head>
        <title>Wedding RSVP Server</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                max-width: 800px;
                margin: 50px auto;
                padding: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
            }
            .container {
                background: rgba(255,255,255,0.95);
                color: #333;
                padding: 40px;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            }
            h1 { color: #667eea; }
            code {
                background: #f4f4f4;
                padding: 2px 8px;
                border-radius: 4px;
                font-family: 'Courier New', monospace;
            }
            .endpoint {
                background: #f9f9f9;
                padding: 15px;
                margin: 10px 0;
                border-left: 4px solid #667eea;
                border-radius: 4px;
            }
            .success { color: #28a745; font-weight: bold; }
            a { color: #667eea; text-decoration: none; }
            a:hover { text-decoration: underline; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>💍 Wedding RSVP Server</h1>
            <p class="success">✅ Server đang chạy!</p>

            <h2>📡 API Endpoints</h2>

            <div class="endpoint">
                <strong>GET /api/rsvps</strong><br>
                Lấy danh sách tất cả RSVP
            </div>

            <div class="endpoint">
                <strong>POST /api/rsvp</strong><br>
                Gửi xác nhận tham dự mới<br>
                <small>Body: { "name", "email", "phone", "message", "timestamp" }</small>
            </div>

            <div class="endpoint">
                <strong>GET /api/stats</strong><br>
                Xem thống kê RSVP
            </div>

            <div class="endpoint">
                <strong>GET /rsvps.md</strong><br>
                Xem file Markdown danh sách RSVP
            </div>

            <h2>📝 Files</h2>
            <ul>
                <li><a href="/rsvps.md" target="_blank">rsvps.md</a> - Danh sách Markdown</li>
                <li><code>rsvps.json</code> - Dữ liệu JSON gốc</li>
            </ul>

            <h2>🔧 Cấu hình Frontend</h2>
            <p>Trong file <code>wedding-config.js</code>, thêm:</p>
            <code>apiEndpoint: "http://localhost:5000/api/rsvp"</code>
        </div>
    </body>
    </html>
    """

@app.route('/api/rsvp', methods=['POST'])
def receive_rsvp():
    """Nhận RSVP mới từ frontend"""
    try:
        data = request.get_json()

        # Validate dữ liệu
        if not data.get('name'):
            return jsonify({'error': 'Tên không được để trống'}), 400

        if not data.get('message'):
            return jsonify({'error': 'Lời chúc không được để trống'}), 400

        # Thêm timestamp nếu chưa có
        if not data.get('timestamp'):
            data['timestamp'] = datetime.now().isoformat()

        # Load danh sách cũ
        rsvps = load_rsvps()

        # Thêm RSVP mới
        rsvps.append(data)

        # Lưu vào JSON
        save_rsvps(rsvps)

        # Lưu vào Markdown
        save_rsvps_to_markdown(rsvps)

        print(f"✅ Nhận RSVP mới từ: {data.get('name')}")

        return jsonify({
            'success': True,
            'message': f'Cảm ơn {data.get("name")} đã xác nhận!',
            'total': len(rsvps)
        }), 200

    except Exception as e:
        print(f"❌ Lỗi: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/rsvps', methods=['GET'])
def get_rsvps():
    """Lấy danh sách tất cả RSVP"""
    rsvps = load_rsvps()
    return jsonify({
        'total': len(rsvps),
        'rsvps': rsvps
    })

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Lấy thống kê RSVP"""
    rsvps = load_rsvps()

    total = len(rsvps)
    with_email = sum(1 for r in rsvps if r.get('email'))
    with_phone = sum(1 for r in rsvps if r.get('phone'))

    # Thống kê theo ngày
    by_date = {}
    for rsvp in rsvps:
        try:
            dt = datetime.fromisoformat(rsvp.get('timestamp', '').replace('Z', '+00:00'))
            date = dt.strftime('%Y-%m-%d')
            by_date[date] = by_date.get(date, 0) + 1
        except:
            pass

    return jsonify({
        'total': total,
        'with_email': with_email,
        'with_phone': with_phone,
        'by_date': by_date,
        'latest_rsvp': rsvps[-1] if rsvps else None
    })

@app.route('/rsvps.md')
def serve_markdown():
    """Serve file Markdown"""
    if os.path.exists(RSVP_MD_FILE):
        return send_from_directory('.', RSVP_MD_FILE)
    return "Chưa có RSVP nào", 404

@app.route('/api/export', methods=['GET'])
def export_csv():
    """Export RSVP ra CSV"""
    import csv
    from io import StringIO

    rsvps = load_rsvps()

    output = StringIO()
    writer = csv.DictWriter(output, fieldnames=['name', 'email', 'phone', 'message', 'timestamp'])
    writer.writeheader()
    writer.writerows(rsvps)

    return output.getvalue(), 200, {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename=rsvps.csv'
    }

# ============ MAIN ============

if __name__ == '__main__':
    print("=" * 60)
    print("💍 Wedding RSVP Server")
    print("=" * 60)
    print(f"🌐 Server đang chạy tại: http://localhost:{PORT}")
    print(f"📱 Truy cập từ mạng LAN: http://<your-ip>:{PORT}")
    print(f"📝 File Markdown: {RSVP_MD_FILE}")
    print(f"💾 File JSON: {RSVP_JSON_FILE}")
    print("=" * 60)
    print("\n⚙️  Để sử dụng với frontend:")
    print(f'   Thêm vào wedding-config.js:')
    print(f'   apiEndpoint: "http://localhost:{PORT}/api/rsvp"')
    print("\n🛑 Nhấn Ctrl+C để dừng server\n")

    # Tạo file markdown rỗng nếu chưa có
    if not os.path.exists(RSVP_MD_FILE):
        save_rsvps_to_markdown([])

    app.run(host=HOST, port=PORT, debug=True)
