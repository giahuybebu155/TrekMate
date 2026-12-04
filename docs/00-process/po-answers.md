---
source: Trao đổi với Product Owner trong chat với Claude
kind: stakeholder-account
period: 14/11/2026 – 04/12/2026
note: Ghi lại câu trả lời của PO. Câu trả lời nào trở thành quyết định đã duyệt thì được ghi thêm vào docs/00-process/decision-log.md.
---

# Câu trả lời của Product Owner

| Ngày | Câu hỏi | Câu trả lời của PO |
|---|---|---|
| 14/11/2026 | Đã có mã nguồn chưa? | Chưa có, làm từ đầu. |
| 14/11/2026 | Stack | Giữ stack báo cáo và chuẩn hoá: React + Vite + TypeScript + Tailwind + shadcn/ui + Firebase + Gemini + Google Maps. |
| 14/11/2026 | Phạm vi bản đầu tiên | MVP trước, rồi mở rộng: M1, M2, M3, M5, M7 trước; sau đó M6, M8, M4, M9, M10, M11. |
| 14/11/2026 | Ngôn ngữ tài liệu | Tiếng Việt, giữ thuật ngữ tiếng Anh. |
| 14/11/2026 | Coding agent | Claude Code. |
| 14/11/2026 | Phạm vi địa lý MVP | Việt Nam. |
| 14/11/2026 | Nguồn dữ liệu địa điểm (POI) | Kết hợp: Admin nhập vào Firestore, Google Places bổ sung. |
| 14/11/2026 | AI lập lịch trình từ đâu | Ưu tiên POI có trong cơ sở dữ liệu. |
| 14/11/2026 | Persona ưu tiên | Nhóm bạn đi chung chia chi phí; sinh viên / người trẻ đi tiết kiệm; dân văn phòng đi cuối tuần ngắn ngày. |
| 14/11/2026 | Chi phí nhóm trong MVP | Chỉ chi phí/người, chia đều. |
| 14/11/2026 | Cách đăng nhập | Email/mật khẩu + Google. |
| 14/11/2026 | Chia sẻ mạng xã hội | Link chỉ xem + nút Share. |
| 14/11/2026 | Thông báo | In-app + email. |
| 14/11/2026 | Nền tảng | Triển khai website trước. |
| 14/11/2026 | Phong cách thị giác (cho Giai đoạn 2) | Tươi trẻ, nhiều ảnh; xanh lá rừng + vàng nắng; chỉ chế độ sáng, token dark để sẵn; chưa có Figma. |
| 16/11/2026 | Kiến trúc skill | Theo cấu trúc skill `run-product-discovery` của Codex: một skill điều phối, các module theo chủ đề, câu hỏi bám bằng chứng, V1 sớm rồi cải thiện. |
| 16/11/2026 | Chuẩn JTBD (G-4) | JTBD cổ điển: "Khi [tình huống], tôi muốn [việc], để [kết quả]". Không dùng AJTBD. |
| 16/11/2026 | Kế hoạch thu tiền (G-2) | Freemium: miễn phí tính năng cơ bản, có gói Premium trả phí. |
| 16/11/2026 | Khảo sát người dùng (G-5) | Chưa khảo sát hay phỏng vấn người dùng thật. |
| 16/11/2026 | Ý tưởng tính năng | Người dùng có thể để lại comment dưới mỗi chuyến đi. (Chưa rõ: comment trên trang chia sẻ công khai hay trong nhóm đi cùng; thuộc MVP hay sau MVP.) |
| 16/11/2026 | Comment (G-6) | Cả hai, đều trong MVP: (1) M4 Đánh giá địa điểm (sao + nhận xét) như báo cáo; (2) comment dưới mỗi chuyến đi. |
| 16/11/2026 | Nền tảng (sửa D7) | Website responsive, thiết kế mobile-first; không chuyển sang desktop-first. Không làm app riêng. |
| 16/11/2026 | Giai đoạn 2 | Prototype là file HTML/React trong repo; elicitation và synthesis-contract dùng chung cho mọi giai đoạn; bản nháp design cũ đưa vào sources. |
| 04/12/2026 | PG-1: giữ lát cắt chi phí/người và link chia sẻ trong MVP? | Đồng ý giữ cả hai trong MVP và ghi vào decision-log (trả lời "oke" cho đề xuất). |
| 04/12/2026 | PG-3: 10 lượt AI/ngày, tạo lại một ngày tính 1 lượt? | Đồng ý (trả lời "OK" cho đề xuất). |
| 04/12/2026 | Chạy GĐ2: có tận dụng design của repo nhóm F5 không? | Dùng bản nháp `prior-*` của repo này làm gốc, chỉ mượn có chọn lọc phần quy tắc (trạng thái, DoR/DoD màn hình, nguyên tắc UX) từ repo nhóm; không lấy token, danh sách màn hình hay ID của repo nhóm. |
| 04/12/2026 | DG-1 / G-6: ai được bình luận dưới chuyến? | Người đã đăng nhập. |
| 04/12/2026 | DG-2: duyệt cảm giác thị giác qua prototype? | Chấp nhận V1, chưa thử prototype; ưu tiên skill chuẩn chỉnh hơn việc test prototype. |
