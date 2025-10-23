# 🚀 Getting Started - Bắt Đầu Nhanh

## Chỉ 3 bước để có thiệp mời đám cưới!

---

## 📍 Bước 1: Chỉnh sửa thông tin

Mở file: `src/frontend/wedding-config.js`

```javascript
const WEDDING_CONFIG = {
    // 1️⃣ Thay tên
    bride: { name: "Tên Cô Dâu" },
    groom: { name: "Quốc Đạt" },

    // 2️⃣ Thay ngày & địa điểm
    wedding: {
        date: "15 • 12 • 2025",
        time: "10:00 Sáng",
        venue: {
            name: "Nhà Hàng ABC",
            address: "123 Đường XYZ",
            city: "TP.HCM"
        }
    },

    // 3️⃣ Viết lại câu chuyện của bạn
    timeline: [...]
};
```

---

## 🌐 Bước 2: Mở trang web

Mở file: `src/frontend/index.html` bằng trình duyệt.

---

## 🎉 Bước 3: Hoàn thành!

Vậy là xong! Giờ bạn có thể:

- ✅ Xem trước trang web
- ✅ Chia sẻ link cho khách mời
- ✅ Deploy lên internet

---

## 💡 Muốn làm gì tiếp theo?

### Tùy chỉnh màu sắc

Trong `wedding-config.js`:

```javascript
colors: {
    primary: "#f4d58d",      // Màu chủ
    secondary: "#ffd9e0",    // Màu phụ
}
```

### Nhận RSVP từ khách mời

**Option 1:** Lưu local (đơn giản)
- Mở Console (F12) → `getWeddingRSVPs()`

**Option 2:** Dùng server (chuyên nghiệp)
- Chạy: `cd scripts && ./start-server.sh`
- Xem chi tiết: [docs/SERVER_GUIDE.md](docs/SERVER_GUIDE.md)

### Deploy lên internet

**Netlify (Dễ nhất):**
1. Vào [netlify.com](https://netlify.com)
2. Kéo thả folder `src/frontend`
3. Nhận link ngay!

**Vercel:**
```bash
cd src/frontend
npx vercel
```

**GitHub Pages:**
1. Push code lên GitHub
2. Settings → Pages
3. Chọn source: `main` branch, folder: `src/frontend`

---

## ❓ Câu hỏi thường gặp

**Q: File nào tôi cần chỉnh sửa?**
A: Chỉ cần file `src/frontend/wedding-config.js`

**Q: Tôi không biết code, có làm được không?**
A: Được! Chỉ cần thay text trong file config, không cần code.

**Q: Làm sao thêm ảnh?**
A: Hiện tại dùng emoji. Để thêm ảnh thật cần chỉnh CSS (nâng cao).

**Q: RSVPs lưu ở đâu?**
A:
- **Local**: Trong browser (localStorage)
- **Server**: File `rsvps.json` và `rsvps.md`

---

## 📚 Tài liệu chi tiết

- **Hướng dẫn nhanh**: [docs/QUICKSTART.md](docs/QUICKSTART.md)
- **Hướng dẫn server**: [docs/SERVER_GUIDE.md](docs/SERVER_GUIDE.md)
- **README chính**: [README.md](README.md)

---

**Chúc bạn thành công! 💕**
