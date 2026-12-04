# Nhật ký quyết định (Decision Log)

| Mã | Ngày | Quyết định | Lý do | Người duyệt |
|---|---|---|---|---|
| D0.1 | 14/11/2026 | Làm mã nguồn từ đầu (chưa có code) | Báo cáo môn học chỉ có tài liệu quản trị; số liệu tiến độ chương 4 là giả lập | PO |
| D0.2 | 14/11/2026 | Stack: React + Vite + TypeScript + Tailwind + shadcn/ui + Firebase + Gemini + Google Maps | Giữ stack báo cáo, bổ sung TypeScript và shadcn/ui để AI code chính xác hơn | PO |
| D0.3 | 14/11/2026 | MVP trước: M1, M2, M3, M5, M7; sau đó M6, M8, M4, M9, M10, M11 | Giảm rủi ro, có sản phẩm demo sớm | PO |
| D0.4 | 14/11/2026 | Tài liệu bằng tiếng Việt, giữ thuật ngữ tiếng Anh; dành cho Claude Code | Theo yêu cầu PO | PO |
| D1–D8 | 14/11/2026 | Các quyết định của giai đoạn Research | Xem `docs/01-discovery/sources/prior-research.md` §2 | PO ✅ |
| Q1–Q5 | 14/11/2026 | Chi phí chia đều/người; Email+Google; link chỉ xem + Web Share; in-app + email; 8 điểm đến seed | Giữ MVP gọn, chi phí 0đ | PO ✅ |
| D7 (sửa) | 14/11/2026 | Làm website trước, desktop-first, responsive; app mobile để sau | Theo yêu cầu PO | PO ✅ |
| D-JTBD | 16/11/2026 | Dùng JTBD cổ điển ("Khi…, tôi muốn…, để…"), không dùng AJTBD | Đơn giản, đủ để truy vết tính năng cho đồ án | PO ✅ |
| D-BM | 16/11/2026 | Mô hình kinh doanh Freemium: miễn phí cơ bản, gói Premium trả phí. Ranh giới Free/Premium sẽ chốt trong Blueprint | Theo lựa chọn PO (G-2) | PO ✅ |
| D0.3 (sửa) | 16/11/2026 | MVP gồm M1, M2, M3, **M4**, M5, M7 và tính năng **comment dưới chuyến đi**; sau MVP: M6, M8, M9, M10, M11 | Theo yêu cầu PO; M4 có trong báo cáo, comment chuyến đi là tính năng mới | PO ✅ |
| D7 (sửa lần 2) | 16/11/2026 | Website responsive, thiết kế **mobile-first**; không desktop-first; không làm app riêng | Theo yêu cầu PO; thay D7 (sửa) ngày 14/11 | PO ✅ |
| D-GĐ2 | 16/11/2026 | Prototype là file HTML/React trong repo; elicitation và synthesis-contract dùng chung tại `.claude/skills/_shared/`; bản nháp design cũ làm nguồn | Theo khuyến nghị, PO đồng ý | PO ✅ |
| D-MVP-slice | 04/12/2026 | MVP gồm hai lát cắt: **chi phí/người chia đều** (F-M3-06, thuộc M6) và **link chỉ xem + Web Share + OG** (F-M10-01, thuộc M10). Phần còn lại của M6, M10 vẫn sau MVP | Trả lời PG-1 (GĐ3); JTBD-2, JTBD-3 và North Star KPI-1 cần hai lát cắt này | PO ✅ |
| D-AI-quota | 04/12/2026 | Gói miễn phí: **10 lượt AI/ngày**, đặt lại 00:00 giờ Việt Nam; tạo chuyến, tạo lại chuyến, tạo lại một ngày mỗi lần tính 1 lượt; lỗi do hệ thống không trừ lượt | Trả lời PG-3 (GĐ3); bảo vệ quota Gemini (R2). Ranh giới Premium vẫn chờ G-7 | PO ✅ |
| D-comment | 04/12/2026 | Bình luận dưới chuyến: **chỉ người đã đăng nhập mới được viết**; ai xem được chuyến (chủ chuyến, hoặc người có link khi link bật) thì đọc được; người viết và chủ chuyến xoá được | Trả lời G-6 (GĐ1) và DG-1 (GĐ2); thay giả định A-4 | PO ✅ |
