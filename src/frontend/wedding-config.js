// ==========================================
// WEDDING INVITATION CONFIGURATION
// ==========================================
// Chỉnh sửa file này để thay đổi thông tin đám cưới
// Sau đó mở file wedding-invitation.html để xem kết quả

const WEDDING_CONFIG = {
  // ============ THÔNG TIN CÔ DÂU - CHÚ RỂ ============
  bride: {
    name: "???", // Tên cô dâu (để ??? nếu muốn giữ bí mật)
    fullName: "Nguyễn Thị ???", // Tên đầy đủ (tùy chọn)
  },

  groom: {
    name: "Quốc Đạt",
    fullName: "Nguyễn Quốc Đạt", // Tên đầy đủ (tùy chọn)
  },

  // ============ THÔNG TIN ĐÁM CƯỚI ============
  wedding: {
    date: "15 • 12 • 2025", // Ngày hiển thị ở hero
    fullDate: "Ngày 15 tháng 12 năm 2025", // Ngày đầy đủ
    time: "10:00 Sáng, Chủ Nhật",

    venue: {
      name: "Nhà hàng Tiệc Cưới Hạnh Phúc",
      address: "123 Đường Tình Yêu, Quận Hạnh Phúc",
      city: "Thành phố Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=...", // Google Maps URL (tùy chọn)
    },
  },

  // ============ TIMELINE - CÂU CHUYỆN TÌNH YÊU ============
  // Có thể thêm/bớt/chỉnh sửa các mốc theo ý muốn
  timeline: [
    {
      year: "2019",
      title: "First Sight",
      titleVi: "Lần Đầu Sét Đánh Không Chết",
      icon: "💫",
      emoticon: "❤️",
      shortDescription:
        "Một buổi chiều thu lãng mạn tại quán cà phê nhỏ, ánh mắt chúng mình chạm nhau...",
      fullDescription:
        "Một buổi chiều thu lãng mạn tại quán cà phê nhỏ, ánh mắt chúng mình chạm nhau. Đó là khoảnh khắc định mệnh, khi trái tim bắt đầu thổn thức vì một người. Ánh mắt đầu tiên, và từ đó mọi thứ thay đổi…",
    },
    {
      year: "2020",
      title: "Our First Date",
      titleVi: "Ngày Đầu Hẹn Hò",
      icon: "☕",
      emoticon: "🌸",
      shortDescription:
        "Một ngày đặc biệt, hai ta ngại ngùng cười suốt buổi chiều hôm đó...",
      fullDescription:
        "Một ngày đặc biệt không thể nào quên. Cả hai ngại ngùng cười suốt buổi chiều hôm đó. Ly cà phê nóng, những câu chuyện tưởng như không bao giờ hết, và cảm giác ấm áp lan tỏa trong tim.",
    },
    {
      year: "2021",
      title: "The Journey Begins",
      titleVi: "Chuyến Đi Đầu Tiên",
      icon: "✈️",
      emoticon: "✨",
      shortDescription:
        "Đà Lạt - nơi những chuyến đi khiến hai trái tim gần nhau hơn...",
      fullDescription:
        "Đà Lạt - thành phố sương mù đã chứng kiến những kỷ niệm đẹp nhất của chúng mình. Những chuyến đi khiến hai trái tim gần nhau hơn. Cùng nhau đi khắp các con đường, cùng ngắm hoàng hôn, cùng mơ về tương lai.",
    },
    {
      year: "2022",
      title: "Stronger Together",
      titleVi: "Vượt Qua Thử Thách",
      icon: "🌧️",
      emoticon: "🌈",
      shortDescription:
        "Có lúc giận hờn, có lúc xa cách, nhưng tình yêu vẫn lớn dần...",
      fullDescription:
        "Có lúc giận hờn, có lúc xa cách, có lúc tưởng chừng như sẽ buông tay. Nhưng tình yêu vẫn lớn dần mỗi ngày. Sau cơn mưa, chúng ta tìm thấy cầu vồng và nhận ra rằng mình không thể thiếu nhau.",
    },
    {
      year: "2023",
      title: "The Proposal",
      titleVi: "Lời Cầu Hôn",
      icon: "💍",
      emoticon: "💕",
      shortDescription: "Khoảnh khắc ấy, chỉ còn hai ta và lời hứa trọn đời...",
      fullDescription:
        'Bên bờ biển dưới ánh trăng, anh đã quỳ gối và hỏi em một câu hỏi quan trọng nhất đời anh. Khoảnh khắc ấy, chỉ còn hai ta và lời hứa trọn đời. Nước mắt hạnh phúc lăn dài khi em gật đầu "Đồng ý!".',
    },
    {
      year: "15.12.2035",
      title: "Forever Begins",
      titleVi: "Bắt Đầu Mãi Mãi",
      icon: "💒",
      emoticon: "🎉",
      shortDescription: "Chặng đường mới bắt đầu – cùng nhau mãi mãi...",
      fullDescription:
        "Hôm nay, chúng mình sẽ nắm tay nhau bước vào lễ đường, hứa hẹn yêu thương và sát cánh bên nhau trọn đời. Chặng đường mới bắt đầu – cùng nhau mãi mãi. Hạnh phúc sẽ trọn vẹn hơn khi có bạn bè và người thân ở bên!",
    },
  ],

  // ============ TÙYCHỈNH GỬI LỜI CHÚC ============
  rsvp: {
    enabled: true, // true/false - bật/tắt chức năng RSVP
    saveToLocal: true, // Lưu vào localStorage
    // Nếu muốn gửi về server, thêm URL API:
    apiEndpoint: null, // "https://your-api.com/rsvp"
  },

  // ============ MÀU SẮC CHỦ ĐẠO ============
  colors: {
    primary: "#f4d58d", // Vàng pastel
    secondary: "#ffd9e0", // Hồng phấn
    accent: "#2c2c2c", // Đen nhẹ
    background: "#fffef9", // Trắng ngà
  },

  // ============ ANIMATION SETTINGS ============
  animation: {
    enablePetals: true, // Bật/tắt hiệu ứng cánh hoa rơi
    enableConfetti: true, // Bật/tắt hiệu ứng confetti
    enableSparkles: true, // Bật/tắt hiệu ứng sparkles
  },
};

// Export để sử dụng trong HTML
if (typeof module !== "undefined" && module.exports) {
  module.exports = WEDDING_CONFIG;
}
