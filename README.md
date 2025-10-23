# 💍 Wedding Invitation - Save The Date

Template thiệp mời đám cưới online sang trọng, thanh lịch với theme **Minimalist - Elegant - Natural White**.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📁 Cấu Trúc Project

```
savethedays/
├── 📂 src/
│   ├── 📂 frontend/          # Mã nguồn giao diện web
│   │   ├── index.html        # Trang chính
│   │   ├── wedding-config.js # ⚙️ File cấu hình (CHỈNH SỬA TẠI ĐÂY)
│   │   ├── wedding-app.js    # Logic JavaScript
│   │   └── wedding-styles.css # CSS styles
│   │
│   └── 📂 backend/           # Server Python (tùy chọn)
│       ├── server.py         # Flask server
│       └── requirements.txt  # Python dependencies
│
├── 📂 scripts/               # Scripts tiện ích
│   ├── start-server.sh       # Khởi động server (Mac/Linux)
│   └── start-server.bat      # Khởi động server (Windows)
│
├── 📂 docs/                  # Tài liệu
│   ├── SERVER_GUIDE.md       # Hướng dẫn server chi tiết
│   └── QUICKSTART.md         # Hướng dẫn nhanh
│
└── README.md                 # File này
```

---

## ✨ Tính Năng Chính

- 🎨 **Elegant Design** - Thiết kế trang nhã, tone trắng ngà pastel
- 💝 **Love Story Timeline** - Kể câu chuyện tình yêu qua 6 mốc quan trọng
- 🎭 **Beautiful Animations** - Cánh hoa rơi, confetti, sparkles
- 💌 **RSVP System** - Nhận xác nhận tham dự và lời chúc
- 📱 **Fully Responsive** - Hoàn hảo trên mọi thiết bị
- ⚙️ **Easy Config** - Tùy chỉnh qua 1 file JavaScript

---

## 🚀 Bắt Đầu Nhanh

### Bước 1: Mở file cấu hình

Mở file `src/frontend/wedding-config.js` và chỉnh sửa:

```javascript
const WEDDING_CONFIG = {
    bride: { name: "???" },           // 👈 Tên cô dâu
    groom: { name: "Quốc Đạt" },      // 👈 Tên chú rể

    wedding: {
        date: "15 • 12 • 2025",       // 👈 Ngày đám cưới
        time: "10:00 Sáng",
        venue: {
            name: "Nhà Hàng ABC",      // 👈 Địa điểm
            address: "123 Đường XYZ",
            city: "TP.HCM"
        }
    },

    timeline: [/* Câu chuyện của bạn */]
};
```

### Bước 2: Mở trang web

Mở file `src/frontend/index.html` bằng trình duyệt.

**Xong!** 🎉

---

## 📖 Hướng Dẫn Chi Tiết

### Tùy Chỉnh Timeline

Trong `wedding-config.js`, chỉnh sửa mảng `timeline`:

```javascript
timeline: [
    {
        year: "2019",
        title: "First Sight",
        titleVi: "Lần Đầu Gặp Gỡ",
        icon: "💫",
        emoticon: "❤️",
        shortDescription: "Mô tả ngắn...",
        fullDescription: "Mô tả đầy đủ khi click..."
    },
    // Thêm các mốc khác...
]
```

### Tùy Chỉnh Màu Sắc

```javascript
colors: {
    primary: "#f4d58d",      // Vàng pastel
    secondary: "#ffd9e0",    // Hồng phấn
    accent: "#2c2c2c",       // Đen nhẹ
    background: "#fffef9"    // Trắng ngà
}
```

### Bật/Tắt Hiệu Ứng

```javascript
animation: {
    enablePetals: true,      // Cánh hoa rơi
    enableConfetti: true,    // Confetti
    enableSparkles: true     // Sparkles
}
```

---

## 💌 Quản Lý RSVP

### Option 1: Lưu Local (Mặc định)

RSVPs được lưu trong `localStorage` của trình duyệt.

Xem danh sách: Mở Console (F12) → gõ `getWeddingRSVPs()`

### Option 2: Sử dụng Server Python

**Chạy server:**

```bash
# Mac/Linux
cd scripts
./start-server.sh

# Windows
cd scripts
start-server.bat
```

**Cấu hình frontend:**

Trong `wedding-config.js`:

```javascript
rsvp: {
    apiEndpoint: "http://localhost:5000/api/rsvp"  // Bỏ comment
}
```

Server sẽ tự động lưu RSVP vào:
- `rsvps.json` - Dữ liệu JSON
- `rsvps.md` - File Markdown dễ đọc

**📖 Chi tiết:** [docs/SERVER_GUIDE.md](docs/SERVER_GUIDE.md)

---

## 📱 Responsive Design

- **Desktop**: Timeline xen kẽ 2 bên
- **Tablet**: Timeline thu gọn
- **Mobile**: Timeline dọc bên trái

---

## 🎯 Tips & Tricks

1. **Giữ tên cô dâu bí mật**: Để `bride.name = "???"`
2. **Thêm Google Maps**: Cập nhật `venue.mapUrl`
3. **Tắt RSVP**: `rsvp.enabled = false`
4. **Export RSVPs**: Console → `getWeddingRSVPs()` → copy data

---

## 📝 Checklist Trước Khi Deploy

- [ ] Cập nhật tên cô dâu - chú rể
- [ ] Cập nhật ngày giờ đám cưới
- [ ] Cập nhật địa điểm
- [ ] Viết lại timeline stories
- [ ] Test RSVP form
- [ ] Test trên mobile
- [ ] Kiểm tra chính tả

---

## 🌐 Deploy Lên Internet

### Netlify (Miễn phí, dễ nhất)

1. Đăng ký tại [netlify.com](https://netlify.com)
2. Kéo thả folder `src/frontend` vào Netlify
3. Nhận link ngay! ✨

### Vercel

```bash
npm i -g vercel
cd src/frontend
vercel
```

### GitHub Pages

1. Push code lên GitHub
2. Settings → Pages → Source: `main` branch
3. Chọn folder `src/frontend`

---

## 🛠️ Troubleshooting

**Q: Làm sao thêm ảnh vào timeline?**
A: Hiện dùng emoji. Để thêm ảnh thật, cần chỉnh CSS.

**Q: RSVPs lưu ở đâu khi dùng local?**
A: Trong `localStorage` của browser. Xóa cache = mất data.

**Q: Có thể deploy server Python không?**
A: Có! Xem hướng dẫn trong [docs/SERVER_GUIDE.md](docs/SERVER_GUIDE.md)

---

## 💕 Credits

**Fonts:**
- Great Vibes (Script)
- Playfair Display (Serif)
- Montserrat (Sans-serif)

**Theme:**
- Minimalist White
- Pastel Yellow & Pink

---

## 📞 Support

Cần hỗ trợ? Tạo issue hoặc xem docs:
- [Quick Start Guide](docs/QUICKSTART.md)
- [Server Guide](docs/SERVER_GUIDE.md)

---

**Made with ❤️ for Quốc Đạt & ???**

*Chúc mừng hạnh phúc! 🎉*
