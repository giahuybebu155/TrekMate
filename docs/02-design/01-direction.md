---
topic: Direction
status: draft
sources: [prior-DESIGN, team-design-notes, po-answers, decision-log, 02-personas, 04-vision]
updated: 2026-12-04
---

# Design Direction

> **Từ viết tắt trong file:** **P1/P2/P3** = persona (Minh nhóm trưởng, Lan tiết kiệm, Tuấn cuối tuần) · **JTBD** = việc người dùng cần làm · **POI** = địa điểm · **CTA** = nút kêu gọi hành động chính · **PROP / STK / DEC / INF** = đề xuất / lời PO / quyết định / suy luận · **T-n** = mục mượn từ repo nhóm (`sources/team-design-notes.md`). Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- Năm từ khoá: **Tươi trẻ · Ảnh là nhân vật chính · Đáng tin · Gọn để chốt nhanh · Một tay trên điện thoại**.
- Màu: **xanh lá rừng** cho thương hiệu và điều hướng, **vàng nắng** cho đúng một CTA mỗi màn và cho dấu hiệu AI. [STK: PO, 14/11/2026]
- Chữ: Be Vietnam Pro. Chỉ chế độ sáng ở MVP. Thiết kế ở 375 px trước. [DEC: D7 (sửa lần 2)]
- Cảm giác tổng thể: một người bạn đã đi nhiều, đưa lịch rõ ràng và nói thật chỗ nào chưa chắc.

## Từ khoá tính cách

| Từ khoá | Nghĩa là | Không có nghĩa là | Căn cứ |
|---|---|---|---|
| Tươi trẻ | Màu tươi, bo góc mềm, câu ngắn xưng "bạn" | Màu neon, tiếng lóng, emoji thay icon | [STK: PO, 14/11/2026] · P1, P2 khoảng 20–22 tuổi |
| Ảnh là nhân vật chính | Ảnh điểm đến lớn ở trang chủ, card, trang chuyến | Ảnh trang trí không liên quan, chữ trắng trên ảnh không có lớp tối | [STK: PO, 14/11/2026 "nhiều ảnh"] |
| Đáng tin | Nhãn "Đã xác minh" / "Chưa xác minh" / "AI đề xuất" luôn hiện; số tiền ghi "ước tính"; AI chỉ là bản nháp cho tới khi người dùng lưu (T-4) | Trình bày nội dung AI như sự thật; con số "chính xác" khi còn khoản chưa có giá (T-7) | Nguyên tắc 1 trong Vision · PAIN-3 · [DEC: D5] |
| Gọn để chốt nhanh | Form ngắn có mặc định, một hành động chính rõ ràng, chi phí/người thấy ngay | Bảng nhiều cột, menu sâu, quá 2 màu nhấn | JTBD-1, JTBD-6 · GAIN-5 |
| Một tay trên điện thoại | Hành động chính ở vùng ngón cái (thanh dưới, nút dính đáy), vùng chạm ≥ 44 px | Nút quan trọng ở góc trên, thao tác chỉ bằng hover | Bối cảnh dùng của P1, P3 · [DEC: D7 (sửa lần 2)] |

## Nên làm / Không nên làm

| Nên | Không nên |
|---|---|
| Mỗi màn tối đa **một** nút accent (vàng) | Hai CTA vàng cạnh nhau |
| Ghi rõ nhãn tin cậy bằng chữ + icon, không chỉ bằng màu | Phân biệt "đã xác minh" chỉ bằng màu xanh/xám |
| Chờ AI: skeleton đúng hình kết quả + thông điệp đổi theo bước (T-6) | Thanh % giả, spinner trơn quá 1 giây |
| AI lỗi: nói chuyện gì xảy ra + cho làm tiếp (thử lại, giữ bản cũ) (T-5) | Màn trắng, "Đã có lỗi" không có nút |
| Giữ dữ liệu người dùng đã nhập khi có lỗi (T-1) | Xoá form khi một ô sai |
| Chữ trên ảnh luôn có lớp `overlay` | Gradient tím–xanh kiểu "AI template", card lồng card |

## Tham chiếu thị giác

Các tham chiếu dưới đây là sản phẩm có thật; phần "học điều gì" là `[INF]` của agent, chưa có buổi đánh giá với PO.

| Tham chiếu | Học điều gì | Không lấy điều gì | Nguồn |
|---|---|---|---|
| Wanderlog | Lịch theo ngày dạng danh sách có giờ, chuyển nhanh giữa các ngày | Mật độ thông tin cao, nhiều tính năng cộng tác | https://wanderlog.com |
| Airbnb (trang khám phá) | Card ảnh lớn bo góc, lưới cuộn ngang trên điện thoại, thanh dưới đơn giản | Bộ lọc toàn màn hình nhiều bước | https://www.airbnb.com |
| Traveloka (web điện thoại) | Người dùng Việt quen: định dạng tiền ₫, ngày kiểu Việt, nút dính đáy | Banner khuyến mãi dày đặc | https://www.traveloka.com/vi-vn |

## Hình ảnh và minh hoạ
- Tỷ lệ cố định: card 4:3, hero 16:9 (điện thoại 4:5), avatar 1:1. Ảnh luôn có `alt` mô tả.
- Ảnh POI do Admin tải lên hoặc Google Places (hiển thị ghi công theo điều khoản Google). Ảnh lỗi: nền `success-surface` + icon danh mục.
- Icon: chỉ `lucide-react`, nét 1,75. Không dùng emoji thay icon.
- Prototype dùng khối giữ chỗ có mô tả, không dùng ảnh trông như thật.

## Giọng văn
- Xưng **"bạn"**, câu ngắn, chủ động, thân thiện, không suồng sã.
- **Nút** = động từ + đối tượng: "Tạo lịch trình", "Lưu chuyến đi", "Chia sẻ chuyến đi". Không dùng "OK", "Submit".
- **Tiêu đề** nói người dùng đang ở đâu: "Chuyến đi của tôi", "Tạo chuyến đi".
- **Lỗi** = chuyện gì xảy ra + làm gì tiếp. Ví dụ: "Không tạo được lịch trình lúc này. Vui lòng thử lại sau ít phút." · "Email hoặc mật khẩu không đúng."
- **Empty state** = một câu nói thật + một nút. Ví dụ: "Bạn chưa có chuyến đi nào." + "Tạo chuyến đi đầu tiên" · "Chưa có bình luận nào. Hãy là người đầu tiên."
- **Nội dung AI** luôn có nhãn: "AI đề xuất", "Chi phí ước tính, có thể thay đổi".
- Định dạng theo `docs/00-process/conventions.md`: tiền `1.250.000 ₫`, ngày `T7, 21/12/2026`, giờ `08:30`, khoảng cách `1,2 km`, thời lượng `25 phút`.

## Nền tảng & mật độ
- Website responsive, **mobile-first**, không làm app riêng. [DEC: D7 (sửa lần 2)]
- Kích thước thiết kế chính **375 × 812 px**; kiểm tra thêm ở 768 px và 1280 px.
- Mật độ: vừa phải. Trên điện thoại mỗi thẻ lịch trình chỉ gồm giờ, tên, danh mục, nhãn tin cậy, chi phí/người; ghi chú AI thu gọn 2 dòng.
- Điều hướng bằng thanh dưới (điện thoại) và thanh trên (từ 1024 px). Khu quản trị tối ưu cho máy tính (≥ 1024 px), trên điện thoại chỉ cần xem được.

## Bàn giao
- **Tokens:** giữ bảng màu rừng + nắng, Be Vietnam Pro, bo góc 8/12/16/24, bóng nhẹ; thêm token cho cảnh báo và nhãn đã xác minh.
- **Components, Screens:** áp giọng văn, quy tắc một CTA vàng, nhãn tin cậy, bảng trạng thái T-1.
- **GĐ3:** chữ nguyên văn trong `04-screens.md` thay các chỗ `[chữ: chờ GĐ2]` trong user story.
