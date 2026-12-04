// Dữ liệu 36 bức ảnh & 11 video kỷ niệm 3 năm quen nhau (11/12/2023 – 11/12/2026)
window.MEMORY_CHAPTERS = [
    { id: 'all', label: '✨ Tất cả', icon: '✨' },
    { id: 'studio', label: '🤍 Studio Áo Đôi', icon: '🤍' },
    { id: 'dates', label: '🏮 Hoa Lư & Hẹn Hò', icon: '🏮' },
    { id: 'trips', label: '🌲 Rừng Xanh & Du Lịch', icon: '🌲' },
    { id: 'muse', label: '🌸 Nàng Thơ — Em', icon: '🌸' },
    { id: 'daily', label: '🧸 Đời Thường Đáng Yêu', icon: '🧸' }
];

window.COUPLE_MEMORIES = [
    // --- CHƯƠNG 1: STUDIO ÁO ĐÔI (5 ảnh) ---
    {
        id: 1,
        img: '../image/love1.webp',
        chapter: 'studio',
        title: '11/12/2023 — Tựa Vai Nhau Bình Yên 💕',
        story: 'Khoảnh khắc ngồi cạnh nhau trong bộ đồ đôi trắng tinh khôi, vòng tay em ôm nhẹ bờ vai anh thật bình yên.',
        focusX: 0.5,
        focusY: 0.26
    },
    {
        id: 2,
        img: '../image/love2.webp',
        chapter: 'studio',
        title: 'Điểm Tựa Vững Chắc Của Em 🌸',
        story: 'Bờ vai anh sẽ luôn là điểm tựa bình yên nhất để em nghiêng đầu tựa vào suốt năm tháng về sau.',
        focusX: 0.5,
        focusY: 0.38
    },
    {
        id: 3,
        img: '../image/love3.webp',
        chapter: 'studio',
        title: 'Áo Đôi Tinh Khôi & Nụ Cười Của Em 🤍',
        story: 'Khoảnh khắc bàn tay em khẽ chạm má anh cùng nụ cười rạng rỡ làm tan chảy trái tim.',
        focusX: 0.5,
        focusY: 0.30
    },
    {
        id: 14,
        img: '../image/love14.webp',
        chapter: 'studio',
        title: 'Cùng Nhau Trong Khung Hình Studio 📸',
        story: 'Anh đứng phía sau che chở, em ngồi phía trước cười rạng rỡ — chỉ cần vậy thôi là đủ hạnh phúc cả một đời.',
        focusX: 0.5,
        focusY: 0.28
    },
    {
        id: 15,
        img: '../image/love15.webp',
        chapter: 'studio',
        title: 'Xoa Đầu Cô Bé Của Anh 🥰',
        story: 'Dù có qua bao nhiêu năm nữa, trong mắt anh em vẫn luôn là cô bé nhỏ nhắn đáng yêu cần được cưng chiều.',
        focusX: 0.5,
        focusY: 0.44
    },

    // --- CHƯƠNG 2: HOA LƯ & HẸN HÒ (14 ảnh) ---
    {
        id: 9,
        img: '../image/love9.webp',
        chapter: 'dates',
        title: 'Đêm Lung Linh Bên Cố Đô Hoa Lư 🏮',
        story: 'Ánh đèn rực rỡ in bóng xuống mặt hồ Hoa Lư buổi tối, vòng tay anh ôm lấy bờ vai em giữa trời đêm Ninh Bình.',
        focusX: 0.5,
        focusY: 0.56
    },
    {
        id: 10,
        img: '../image/love10.webp',
        chapter: 'dates',
        title: 'Ghép Trái Tim Giữa Đêm Ninh Bình 🫶✨',
        story: 'Hai bàn tay ghép thành hình trái tim nhỏ dưới ánh đèn tháp cổ — một kỷ niệm đẹp không bao giờ quên.',
        focusX: 0.5,
        focusY: 0.58
    },
    {
        id: 11,
        img: '../image/love11.webp',
        chapter: 'dates',
        title: 'Tạo Dáng Chữ V Rạng Rỡ ✌️🌙',
        story: 'Cả hai cùng cười tít mắt tạo dáng dưới bầu trời đêm Hoa Lư, hạnh phúc đôi khi chỉ giản đơn như thế.',
        focusX: 0.5,
        focusY: 0.56
    },
    {
        id: 20,
        img: '../image/love20.webp',
        chapter: 'dates',
        title: 'Đứng Cạnh Nhau Dưới Ánh Đèn Tháp Cổ 💫',
        story: 'Mỗi bức ảnh chụp cùng em ở Ninh Bình đều mang theo mùi gió mát và niềm vui ngập tràn.',
        focusX: 0.5,
        focusY: 0.58
    },
    {
        id: 17,
        img: '../image/love17.webp',
        chapter: 'dates',
        title: 'Bước Qua Con Đường Đèn Lồng 🏮💕',
        story: 'Đèn lồng lung linh phía sau cũng không sáng bằng nụ cười dịu dàng của em khi đứng sát bên anh.',
        focusX: 0.5,
        focusY: 0.40
    },
    {
        id: 18,
        img: '../image/love18.webp',
        chapter: 'dates',
        title: 'Đường Hầm Đèn Lồng Đầy Sắc Màu 🌈',
        story: 'Cùng nhau đi dạo qua đường hầm rực rỡ ánh đèn và lưu lại thật nhiều tấm selfie ngọt ngào.',
        focusX: 0.5,
        focusY: 0.38
    },
    {
        id: 19,
        img: '../image/love19.webp',
        chapter: 'dates',
        title: 'Khoác Vai Trước Bức Tranh Tường 🎨',
        story: 'Ánh mắt lấp lánh và nụ cười tươi rói của em khiến buổi đi chơi hôm đó trở nên thật đặc biệt.',
        focusX: 0.5,
        focusY: 0.48
    },
    {
        id: 6,
        img: '../image/love6.webp',
        chapter: 'dates',
        title: 'Vòng Tay Bình Yên Đêm Khuya 🌙🤗',
        story: 'Khoảnh khắc bình yên và ấm áp nhất là được ôm em từ phía sau, nắm chặt đôi bàn tay nhỏ nhắn của em.',
        focusX: 0.5,
        focusY: 0.40
    },
    {
        id: 8,
        img: '../image/love8.webp',
        chapter: 'dates',
        title: 'Hẹn Hò Đêm Trung Thu Lồng Đèn 🥮🏮',
        story: 'Quán cafe rực rỡ đèn lồng Trung Thu, ly bạc xỉu thơm lừng và nụ cười dịu dàng ngồi đối diện anh.',
        focusX: 0.5,
        focusY: 0.44
    },
    {
        id: 24,
        img: '../image/love24.webp',
        chapter: 'dates',
        title: 'Hẹn Hò Mùa Đông Ấm Áp ❄️🧣',
        story: 'Trời mùa đông có lạnh đến mấy, chỉ cần ngồi cạnh em trong chiếc áo len kem xinh xắn là lòng anh lại ấm áp.',
        focusX: 0.5,
        focusY: 0.48
    },
    {
        id: 32,
        img: '../image/love32.webp',
        chapter: 'dates',
        title: 'Trùm Khăn Đi Ăn Đêm Mùa Đông 🍢🌙',
        story: 'Gió lạnh mùa đông, trùm kín khăn choàng cùng mũ bảo hiểm đi lượn phố ăn xiên bẩn đêm khuya cùng nhau.',
        focusX: 0.5,
        focusY: 0.32
    },
    {
        id: 33,
        img: '../image/love33.webp',
        chapter: 'dates',
        title: 'Dạo Phố Đêm Đeo Khẩu Trang Đôi 😷🌃',
        story: 'Dù che khẩu trang kín mít vẫn thấy rõ ánh mắt cười rạng rỡ của hai đứa khi đi chơi buổi tối.',
        focusX: 0.5,
        focusY: 0.36
    },
    {
        id: 37,
        img: '../image/love37.webp',
        chapter: 'dates',
        title: 'Bữa Tối Ngọt Ngào Của Hai Đứa 🍣🤍',
        story: 'Em mặc áo trễ vai trắng, cài kính trên đầu chống cằm cười xinh xắn trong buổi đi ăn cùng anh.',
        focusX: 0.5,
        focusY: 0.58
    },
    {
        id: 39,
        img: '../image/love39.webp',
        chapter: 'dates',
        title: 'Vi Vu Trên Mọi Nẻo Đường 🛵💨',
        story: 'Chỉ cần em ngồi phía sau ôm eo, đường xa mấy anh cũng thấy thật gần và vui vẻ.',
        focusX: 0.5,
        focusY: 0.34
    },

    // --- CHƯƠNG 3: RỪNG XANH & DU LỊCH (5 ảnh) ---
    {
        id: 4,
        img: '../image/love4.webp',
        chapter: 'trips',
        title: 'Cùng Nhau Chinh Phục Mọi Cung Đường 🥾🌿',
        story: 'Băng rừng vượt dốc cùng nhau, mệt đến mấy chỉ cần quay lại thấy em giơ tay tạo dáng đáng yêu là khỏe lại ngay!',
        focusX: 0.5,
        focusY: 0.48
    },
    {
        id: 5,
        img: '../image/love5.webp',
        chapter: 'trips',
        title: 'Đồng Hành Giữa Rừng Xanh 🌲👍',
        story: 'Hai chiếc mũ đôi giữa núi rừng xanh mát, cùng giơ ngón cái quyết tâm đồng hành bên nhau trên mọi chặng đường.',
        focusX: 0.52,
        focusY: 0.55
    },
    {
        id: 21,
        img: '../image/love21.webp',
        chapter: 'trips',
        title: 'Lướt Qua Rừng Thông Xanh Mát 🍃😊',
        story: 'Chuyến đi đầy nắng gió giữa rừng thông, hai khuôn mặt rạng rỡ ghi dấu một ngày thật nhiều tiếng cười.',
        focusX: 0.5,
        focusY: 0.40
    },
    {
        id: 29,
        img: '../image/love29.webp',
        chapter: 'trips',
        title: 'Nụ Cười Rực Rỡ Giữa Núi Đá ⛰️✨',
        story: 'Giữa khung cảnh núi đá hùng vĩ, nụ cười trong trẻo của em khiến cả bức ảnh bừng sáng.',
        focusX: 0.5,
        focusY: 0.56
    },
    {
        id: 41,
        img: '../image/love41.webp',
        chapter: 'trips',
        title: 'Nắng Sớm & Nàng Thơ Mũ Bucket 😎🌿',
        story: 'Góc nghiêng thần thái giữa vườn cây xanh mướt dưới bầu trời trong veo — đẹp như một trang tạp chí!',
        focusX: 0.5,
        focusY: 0.62
    },

    // --- CHƯƠNG 4: NÀNG THƠ — EM (6 ảnh) ---
    {
        id: 26,
        img: '../image/love26.webp',
        chapter: 'muse',
        title: 'Nàng Thơ Mùa Thu & Cúc Họa Mi 🌼🤍',
        story: 'Em ôm bó cúc họa mi tinh khôi bên xe hoa rực rỡ sắc màu — nụ cười còn tươi hơn cả mùa thu Hà Nội.',
        focusX: 0.60,
        focusY: 0.56
    },
    {
        id: 31,
        img: '../image/love31.webp',
        chapter: 'muse',
        title: 'Góc Nghiêng Ngọt Ngào Bên Xe Hoa 💐☀️',
        story: 'Nắng xuyên qua tán cây, xe hoa ngập tràn sắc màu và góc nghiêng mỉm cười làm anh say đắm mãi không thôi.',
        focusX: 0.62,
        focusY: 0.54
    },
    {
        id: 38,
        img: '../image/love38.webp',
        chapter: 'muse',
        title: 'Váy Hoa Nhí Hồng & Đôi Má Ửng 🌸💖',
        story: 'Em trong chiếc váy hoa nhí dịu dàng, ôm hai má cười tít mắt giữa làn gió chiều mát rượi.',
        focusX: 0.5,
        focusY: 0.48
    },
    {
        id: 36,
        img: '../image/love36.webp',
        chapter: 'muse',
        title: 'Dịu Dàng Trong Tà Áo Dài Vàng Nhạt 🌼🎀',
        story: 'Chiếc áo dài gấm vàng nhạt điểm nút hồng tôn lên nét duyên dáng, dịu dàng rất riêng của em.',
        focusX: 0.60,
        focusY: 0.38
    },
    {
        id: 43,
        img: '../image/love43.webp',
        chapter: 'muse',
        title: 'Nắng Chiếu Trên Nụ Cười Áo Dài ☀️💛',
        story: 'Khoảnh khắc em bật cười tự nhiên dưới ánh nắng vàng rực rỡ — đẹp dịu dàng mà chẳng cần cầu kỳ.',
        focusX: 0.5,
        focusY: 0.34
    },
    {
        id: 45,
        img: '../image/love45.webp',
        chapter: 'muse',
        title: 'Ánh Nắng Xuyên Lá & Tà Áo Dài 🍂💛',
        story: 'Nắng chiều nhẹ nhàng vương trên mái tóc đen và nụ cười hiền — một khung hình đầy chất thơ.',
        focusX: 0.52,
        focusY: 0.50
    },

    // --- CHƯƠNG 5: ĐỜI THƯỜNG ĐÁNG YÊU (6 ảnh) ---
    {
        id: 7,
        img: '../image/love7.webp',
        chapter: 'daily',
        title: 'Nụ Cười Rạng Rỡ Góc Bàn Học ✨😊',
        story: 'Mỗi lần nhận được bức ảnh selfie cười tươi thế này từ em là mọi mệt mỏi trong ngày của anh tan biến hết.',
        focusX: 0.62,
        focusY: 0.38
    },
    {
        id: 13,
        img: '../image/love13.webp',
        chapter: 'daily',
        title: 'Bắn Tim Siêu Đáng Yêu 🫶💗',
        story: 'Đôi bàn tay nhỏ nhắn ghép hình trái tim gửi đến anh — chiếc vitamin hạnh phúc mỗi ngày của anh đây rồi!',
        focusX: 0.5,
        focusY: 0.45
    },
    {
        id: 27,
        img: '../image/love27.webp',
        chapter: 'daily',
        title: 'Gương Mặt Cận Cảnh Đáng Yêu 🥺💕',
        story: 'Kể cả những lúc chụp vội cận mặt không tạo dáng cầu kỳ, em trong mắt anh vẫn đáng yêu vô cùng.',
        focusX: 0.5,
        focusY: 0.46
    },
    {
        id: 30,
        img: '../image/love30.webp',
        chapter: 'daily',
        title: 'Nụ Cười Buổi Tối Ngọt Ngào 🌙💄',
        story: 'Một tấm selfie buổi tối với đôi mắt sáng long lanh và nụ cười làm trái tim anh lỗi nhịp.',
        focusX: 0.55,
        focusY: 0.42
    },
    {
        id: 42,
        img: '../image/love42.webp',
        chapter: 'daily',
        title: 'Nụ Cười Hiền Hậu Mỗi Ngày 🤍🌸',
        story: 'Đơn giản, trong trẻo và tràn đầy năng lượng tích cực — đó là điều anh yêu nhất ở em.',
        focusX: 0.52,
        focusY: 0.46
    },
    {
        id: 47,
        img: '../image/love47.webp',
        chapter: 'daily',
        title: 'Đôi Mắt Biết Cười Sau Lớp Khẩu Trang 👀💖',
        story: 'Dù đeo khẩu trang đi làm hay đi học, chỉ nhìn đôi mắt long lanh kia thôi là anh đã thấy thương thật nhiều.',
        focusX: 0.5,
        focusY: 0.38
    }
];

window.COUPLE_VIDEOS = [
    {
        id: 1,
        src: '../image/video1.mp4',
        poster: '../image/love1.webp',
        title: 'Thước Phim Kỷ Niệm #1 — Bản Edit Đặc Biệt 🎬💖',
        caption: 'Những khung hình đẹp nhất được ghép lại thành bản phim kỷ niệm ngọt ngào của hai đứa mình.'
    },
    {
        id: 2,
        src: '../image/video2.mp4',
        poster: '../image/love9.webp',
        title: 'Thước Phim Kỷ Niệm #2 — Khoảnh Khắc Bên Nhau ✨',
        caption: 'Mỗi giây phút bên em đều là một đoạn phim mà anh muốn xem đi xem lại mãi.'
    },
    {
        id: 3,
        src: '../image/video3.mp4',
        poster: '../image/love14.webp',
        title: 'Thước Phim Kỷ Niệm #3 — Tiếng Cười Rộn Rã 🥰',
        caption: 'Lưu giữ lại tiếng cười và những khoảnh khắc tự nhiên nhất của chúng mình.'
    },
    {
        id: 4,
        src: '../image/video4.mp4',
        poster: '../image/love24.webp',
        title: 'Thước Phim Kỷ Niệm #4 — Ngày Dịu Dàng 💕',
        caption: 'Những khoảnh khắc đời thường giản dị nhưng chứa đựng biết bao yêu thương.'
    },
    {
        id: 5,
        src: '../image/video5.mp4',
        poster: '../image/love26.webp',
        title: 'Thước Phim Kỷ Niệm #5 — Rạng Rỡ Như Nắng 🌸',
        caption: 'Nụ cười tươi tắn của em làm bừng sáng cả một khung trời.'
    },
    {
        id: 6,
        src: '../image/video6.mp4',
        poster: '../image/love4.webp',
        title: 'Thước Phim Kỷ Niệm #6 — Hành Trình Đáng Nhớ 🌿',
        caption: 'Cùng nhau đi qua thật nhiều nơi đẹp và ghi lại từng bước chân đồng hành.'
    },
    {
        id: 7,
        src: '../image/video7.mp4',
        poster: '../image/love17.webp',
        title: 'Thước Phim Kỷ Niệm #7 — Lung Linh Sắc Màu 🏮',
        caption: 'Những buổi đi chơi ngập tràn ánh sáng, niềm vui và thật nhiều cái nắm tay.'
    },
    {
        id: 8,
        src: '../image/video8.mp4',
        poster: '../image/love21.webp',
        title: 'Thước Phim Kỷ Niệm #8 — Gió Mát Trời Xanh 🌤️',
        caption: 'Kỷ niệm đẹp không chỉ nằm trong ảnh mà còn sống động trong từng thước phim.'
    },
    {
        id: 9,
        src: '../image/video9.mp4',
        poster: '../image/love41.webp',
        title: 'Thước Phim Kỷ Niệm #9 — Niềm Vui Ngập Tràn 💫',
        caption: 'Mỗi chuyến đi cùng em đều để lại thật nhiều tiếng cười không thể nào quên.'
    },
    {
        id: 10,
        src: '../image/video10.mp4',
        poster: '../image/love36.webp',
        title: 'Thước Phim Kỷ Niệm #10 — Dịu Dàng Yêu Thương 🎀',
        caption: 'Lưu giữ nét dịu dàng và những khoảnh khắc đáng yêu nhất của em.'
    },
    {
        id: 11,
        src: '../image/video11.mp4',
        poster: '../image/love10.webp',
        title: 'Thước Phim Kỷ Niệm #11 — 3 Năm Mãi Bên Nhau 💍💖',
        caption: 'Cảm ơn em đã cùng anh viết nên 3 năm thanh xuân rực rỡ — và còn thật nhiều năm nữa phía trước!'
    }
];
