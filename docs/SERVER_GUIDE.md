# 🖥️ Hướng Dẫn Sử Dụng Server RSVP

Server Python Flask đơn giản để nhận xác nhận tham dự và lưu vào file Markdown.

---

## 🚀 Cài Đặt và Chạy Server

### Bước 1: Cài đặt Python

Đảm bảo đã cài Python 3.7+ trên máy:

```bash
python --version
# hoặc
python3 --version
```

### Bước 2: Cài đặt dependencies

```bash
pip install -r requirements.txt
# hoặc
pip3 install -r requirements.txt
```

### Bước 3: Chạy server

```bash
python server.py
# hoặc
python3 server.py
```

Server sẽ chạy tại: **http://localhost:5000**

---

## ⚙️ Cấu Hình Frontend

Trong file `wedding-config.js`, bỏ comment và cập nhật:

```javascript
rsvp: {
    enabled: true,
    saveToLocal: true,
    apiEndpoint: "http://localhost:5000/api/rsvp"  // 👈 Thêm dòng này
}
```

**Lưu ý:** Nếu deploy server lên hosting, thay `localhost:5000` bằng domain thực tế.

---

## 📡 API Endpoints

### 1. Nhận RSVP mới

```
POST /api/rsvp
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "email@example.com",
  "phone": "0123456789",
  "message": "Chúc hai bạn hạnh phúc!",
  "timestamp": "2025-10-23T10:30:00"
}
```

### 2. Lấy danh sách RSVP

```
GET /api/rsvps
```

Response:
```json
{
  "total": 10,
  "rsvps": [...]
}
```

### 3. Xem thống kê

```
GET /api/stats
```

Response:
```json
{
  "total": 10,
  "with_email": 8,
  "with_phone": 7,
  "by_date": {
    "2025-10-23": 3,
    "2025-10-24": 7
  },
  "latest_rsvp": {...}
}
```

### 4. Export CSV

```
GET /api/export
```

Tải xuống file CSV chứa tất cả RSVP.

### 5. Xem file Markdown

```
GET /rsvps.md
```

Xem file danh sách RSVP dạng Markdown.

---

## 📁 Files Được Tạo Ra

Khi server chạy, sẽ tự động tạo các file sau:

```
📄 rsvps.json      # Dữ liệu JSON gốc
📄 rsvps.md        # Danh sách dạng Markdown (dễ đọc)
```

### Ví dụ file `rsvps.md`:

```markdown
# 💌 Danh Sách Xác Nhận Tham Dự

**Tổng số khách:** 5
**Cập nhật lần cuối:** 23/10/2025 14:30:00

---

## 📊 Thống kê

- **Tổng số khách xác nhận:** 5
- **Có email:** 4
- **Có số điện thoại:** 3

---

## 👥 Danh Sách Chi Tiết

### 1. Nguyễn Văn A

**Thời gian xác nhận:** 23/10/2025 10:15
**Email:** email@example.com
**Số điện thoại:** 0123456789

**Lời chúc:**
> Chúc hai bạn trăm năm hạnh phúc!

---
```

---

## 🌐 Truy Cập Từ Mạng LAN

Để bạn bè có thể truy cập từ cùng WiFi:

1. Tìm IP của máy bạn:

**Windows:**
```bash
ipconfig
# Tìm IPv4 Address
```

**Mac/Linux:**
```bash
ifconfig | grep inet
# hoặc
ip addr show
```

2. Chia sẻ link cho bạn bè:
```
http://<your-ip>:5000
```

Ví dụ: `http://192.168.1.100:5000`

---

## 🚀 Deploy Lên Internet

### Option 1: Railway.app (Miễn phí)

1. Tạo tài khoản tại [railway.app](https://railway.app)
2. Kết nối GitHub repo
3. Deploy tự động

### Option 2: Render.com (Miễn phí)

1. Tạo tài khoản tại [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `python server.py`

### Option 3: Heroku

1. Cài Heroku CLI
2. Tạo file `Procfile`:
```
web: python server.py
```

3. Deploy:
```bash
heroku create wedding-rsvp
git push heroku main
```

---

## 🔒 Bảo Mật (Nâng cao)

### Thêm API Key

Sửa trong `server.py`:

```python
API_KEY = "your-secret-key"

@app.route('/api/rsvp', methods=['POST'])
def receive_rsvp():
    # Kiểm tra API key
    if request.headers.get('X-API-Key') != API_KEY:
        return jsonify({'error': 'Unauthorized'}), 401
    # ...
```

Trong frontend:

```javascript
fetch(apiEndpoint, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'X-API-Key': 'your-secret-key'
    },
    body: JSON.stringify(formData)
})
```

---

## 📊 Xem RSVPs Realtime

Mở browser console và gõ:

```javascript
// Xem danh sách
fetch('http://localhost:5000/api/rsvps')
  .then(r => r.json())
  .then(data => console.table(data.rsvps))

// Xem thống kê
fetch('http://localhost:5000/api/stats')
  .then(r => r.json())
  .then(data => console.log(data))
```

---

## 🛠️ Troubleshooting

### Lỗi: "Address already in use"

Port 5000 đã được sử dụng. Sửa trong `server.py`:

```python
PORT = 5001  # Đổi port khác
```

### Lỗi: CORS

Đảm bảo đã cài `flask-cors`:

```bash
pip install flask-cors
```

### Lỗi: "Module not found"

Cài lại dependencies:

```bash
pip install -r requirements.txt --force-reinstall
```

---

## 💡 Tips

1. **Backup dữ liệu:** Copy `rsvps.json` thường xuyên
2. **Auto-reload:** Server tự động reload khi sửa code (debug=True)
3. **Log requests:** Xem terminal để theo dõi requests
4. **Export Excel:** Mở file CSV bằng Excel/Google Sheets

---

## 🎯 Các Tính Năng Nâng Cao (Tùy Chọn)

### Gửi email thông báo

Khi có RSVP mới, gửi email cho bạn:

```python
import smtplib
from email.mime.text import MIMEText

def send_notification(rsvp_data):
    msg = MIMEText(f"RSVP mới từ: {rsvp_data['name']}")
    msg['Subject'] = 'RSVP Mới!'
    msg['From'] = 'your@email.com'
    msg['To'] = 'your@email.com'

    # Gửi qua Gmail SMTP
    server = smtplib.SMTP('smtp.gmail.com', 587)
    server.starttls()
    server.login('your@email.com', 'password')
    server.send_message(msg)
    server.quit()
```

### Lưu vào Google Sheets

Sử dụng Google Sheets API để sync data.

### Dashboard thống kê

Thêm trang dashboard với charts để xem thống kê đẹp hơn.

---

## ❓ FAQ

**Q: Server có tự động lưu file không?**
A: Có! Mỗi lần nhận RSVP, tự động lưu vào cả JSON và Markdown.

**Q: Có thể chạy server 24/7 không?**
A: Nên deploy lên cloud (Railway, Render) để chạy lâu dài.

**Q: File Markdown có format đẹp không?**
A: Có! Xem trực tiếp tại `/rsvps.md` hoặc mở bằng editor hỗ trợ Markdown.

**Q: Có giới hạn số lượng RSVP không?**
A: Không! Nhưng nên backup file `rsvps.json` thường xuyên.

---

**Chúc bạn thành công! 🎉**
