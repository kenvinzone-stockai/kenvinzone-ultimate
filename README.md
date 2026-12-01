# KZ AURORA PRO × BABYBUMP ULTIMATE (`ultimate.kenvinzone.com`)

Trang giới thiệu và hướng dẫn sử dụng chính thức cho phiên bản **ULTIMATE COMMERCIAL EDITION V1.0** — hợp nhất trọn bộ **AURORA PRO V15.4** (SMC, 1st/2nd Break, SUNNY, Pullback, Family Score V11) và **BABYBUMP PRO SCALPER V1.6** (DUAL-1234, Kumo Cloud, Vùng Bão ⛈, 2 đường Stop T-SL1/T-SL2) trong một chỉ báo TradingView duy nhất.

## Cấu trúc thư mục
- `index.html` — Trang chủ Flagship (song ngữ VI / EN, Dark & Light mode tự đồng bộ `.kenvinzone.com`).
- `huong-dan.html` — Hướng dẫn sử dụng V1.2: đọc biểu đồ, Mây Kumo & Vùng Bão, minh họa từng tín hiệu (1st/2nd BREAK, Pullback, SUNNY, SMC RETEST/SWEEP/IFVG, BabyBump 1–4), quản lý lệnh 60/40 + thoát T-SL2, Score, Dashboard, cảnh báo V1.2 & Webhook JSON, khung video YouTube.
- `assets/guide.css`, `assets/guide.js` — Giao diện riêng của trang hướng dẫn và bộ vẽ hình minh họa SVG (tự đổi màu Sáng/Tối). Gắn video: điền ID YouTube vào `data-yt="..."` của khung video trong mục 11.
- `assets/site.css` — Hệ thống thiết kế Gold × Emerald × Violet × Cyan chuẩn KenvinZone Unified Layer.
- `assets/app.js` — Canvas nền động 12 mẫu nến Nhật tách râu sạch + Mây Kumo, Terminal chuyển 3 chế độ trực tiếp, Bộ gợi ý Preset, Modal đăng ký (nối Apps Script + Telegram fallback) & song ngữ VI/EN.
- `CNAME`, `robots.txt`, `sitemap.xml` — Cấu hình tên miền `ultimate.kenvinzone.com` & SEO cho GitHub Pages.

## Cách đưa lên GitHub Pages (`ultimate.kenvinzone.com`)
1. Tạo repository mới trên GitHub (ví dụ `kenvinzone-stockai/kenvinzone-ultimate`).
2. Push thư mục này lên nhánh `main` và bật **Settings → Pages → Deploy from branch `main`**.
3. Trỏ bản ghi DNS `CNAME` của tên miền `ultimate` về `kenvinzone-stockai.github.io`.
