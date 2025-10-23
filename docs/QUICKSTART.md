# 🚀 Quick Start Guide

## Chỉ cần 3 bước để có thiệp mời đám cưới của riêng bạn!

---

## ⚡ Bước 1: Mở file config (1 phút)

Mở file `wedding-config.js` bằng bất kỳ text editor nào.

---

## ✏️ Bước 2: Chỉnh sửa thông tin (5 phút)

### Thay đổi tên:

```javascript
bride: {
    name: "Mai Anh",  // 👈 Thay tên cô dâu ở đây
},

groom: {
    name: "Quốc Đạt",  // 👈 Đã có sẵn
}
```

### Thay đổi ngày và địa điểm:

```javascript
wedding: {
    date: "25 • 10 • 2025",  // 👈 Ngày đám cưới
    time: "17:00 Chiều, Thứ Bảy",  // 👈 Thời gian

    venue: {
        name: "Nhà Hàng ABC",  // 👈 Tên địa điểm
        address: "123 Đường XYZ",  // 👈 Địa chỉ
        city: "Hà Nội"  // 👈 Thành phố
    }
}
```

### Viết lại câu chuyện của bạn:

```javascript
timeline: [
    {
        year: "2018",  // 👈 Năm
        title: "First Sight",
        titleVi: "Lần Đầu Gặp Gỡ",
        icon: "💫",  // 👈 Emoji
        emoticon: "❤️",
        shortDescription: "Viết mô tả ngắn...",  // 👈 Hiển thị trên card
        fullDescription: "Viết đầy đủ câu chuyện..."  // 👈 Hiển thị trong popup
    },
    // Copy & paste block này để thêm mốc mới
]
```

---

## 🎉 Bước 3: Mở và xem (1 giây)

Kéo thả file `index.html` vào trình duyệt Chrome/Firefox.

**Xong!** 🎊

---

## 💡 Tips nhanh

### Muốn giữ tên cô dâu bí mật?
```javascript
bride: {
    name: "???",
}
```

### Muốn tắt hiệu ứng cánh hoa rơi?
```javascript
animation: {
    enablePetals: false,
}
```

### Muốn xem ai đã RSVP?
Nhấn `F12` → Console → Gõ:
```javascript
getWeddingRSVPs()
```

---

## 🎨 Muốn đổi màu?

Tìm đến phần `colors` trong config:

```javascript
colors: {
    primary: "#f4d58d",      // Màu chủ đạo
    secondary: "#ffd9e0",    // Màu phụ
    accent: "#2c2c2c",       // Màu text
    background: "#fffef9"    // Màu nền
}
```

Sử dụng [Color Picker](https://htmlcolorcodes.com/) để chọn màu yêu thích!

---

## 📱 Gửi cho khách mời

1. **Cách 1**: Deploy lên Netlify/Vercel (miễn phí)
2. **Cách 2**: Gửi file ZIP cho người khác mở
3. **Cách 3**: Host trên GitHub Pages

---

## ❓ Câu hỏi thường gặp

**Q: Làm sao thêm ảnh vào timeline?**
A: Hiện tại dùng emoji. Để thêm ảnh, cần chỉnh CSS trong `wedding-styles.css`.

**Q: Có thể đổi font chữ không?**
A: Có! Thay đổi Google Fonts link trong file `index.html`.

**Q: RSVP lưu ở đâu?**
A: Mặc định lưu trong localStorage của trình duyệt. Có thể config để gửi về server.

**Q: Có thể tùy chỉnh số lượng mốc timeline?**
A: Có! Thêm/bớt object trong mảng `timeline` thoải mái.

---

## 🎯 Ví dụ config hoàn chỉnh

```javascript
const WEDDING_CONFIG = {
    bride: {
        name: "Mai Anh",
        fullName: "Nguyễn Thị Mai Anh"
    },

    groom: {
        name: "Quốc Đạt",
        fullName: "Trần Quốc Đạt"
    },

    wedding: {
        date: "20 • 11 • 2025",
        fullDate: "Ngày 20 tháng 11 năm 2025",
        time: "18:00 Tối, Thứ Năm",

        venue: {
            name: "Khách Sạn Mường Thanh",
            address: "60 Nguyễn Huệ",
            city: "Đà Nẵng"
        }
    },

    timeline: [
        {
            year: "2019",
            title: "First Meeting",
            titleVi: "Lần Đầu Gặp Mặt",
            icon: "☕",
            emoticon: "😊",
            shortDescription: "Gặp nhau lần đầu tại công ty...",
            fullDescription: "Một buổi sáng bình thường, chúng mình gặp nhau tại phòng pantry..."
        }
        // Thêm các mốc khác...
    ]
};
```

---

**Chúc bạn có một đám cưới thật hạnh phúc! 💕**
